#import <Foundation/Foundation.h>
#import <AVFoundation/AVFoundation.h>
#import <CoreMedia/CoreMedia.h>
#import <CoreVideo/CoreVideo.h>
#import <CoreGraphics/CoreGraphics.h>
#import <ImageIO/ImageIO.h>
#import <AudioToolbox/AudioToolbox.h>
#import <UniformTypeIdentifiers/UniformTypeIdentifiers.h>
#include <math.h>
#include <string.h>

static inline double Clamp01(double v) {
    if (v < 0.0) return 0.0;
    if (v > 1.0) return 1.0;
    return v;
}

static CGImageRef LoadCGImageFromPath(NSString *path) {
    if (!path || path.length == 0) return NULL;
    NSURL *url = [NSURL fileURLWithPath:path];
    CGImageSourceRef src = CGImageSourceCreateWithURL((__bridge CFURLRef)url, NULL);
    if (!src) return NULL;
    CGImageRef img = CGImageSourceCreateImageAtIndex(src, 0, NULL);
    CFRelease(src);
    return img;
}

static BOOL LoadFloat32StereoWav(NSString *path, float **outSamples, NSInteger *outFrameCount) {
    NSData *data = [NSData dataWithContentsOfFile:path];
    if (!data || data.length < 44) return NO;
    const uint8_t *bytes = (const uint8_t *)data.bytes;
    NSUInteger len = data.length;
    if (memcmp(bytes, "RIFF", 4) != 0 || memcmp(bytes + 8, "WAVE", 4) != 0) return NO;

    uint16_t audioFormat = 0, numChannels = 0, bitsPerSample = 0;
    NSUInteger dataOffset = 0;
    uint32_t dataSize = 0;
    NSUInteger pos = 12;

    while (pos + 8 <= len) {
        const char *chunkId = (const char *)(bytes + pos);
        uint32_t chunkSize = 0;
        memcpy(&chunkSize, bytes + pos + 4, 4);
        NSUInteger payloadPos = pos + 8;
        if (payloadPos + chunkSize > len) break;

        if (memcmp(chunkId, "fmt ", 4) == 0 && chunkSize >= 16) {
            memcpy(&audioFormat, bytes + payloadPos, 2);
            memcpy(&numChannels, bytes + payloadPos + 2, 2);
            memcpy(&bitsPerSample, bytes + payloadPos + 14, 2);
        } else if (memcmp(chunkId, "data", 4) == 0) {
            dataOffset = payloadPos;
            dataSize = chunkSize;
            break;
        }
        pos = payloadPos + chunkSize + (chunkSize & 1u);
    }

    if (dataOffset == 0 || dataSize == 0 || numChannels == 0) return NO;

    if (audioFormat == 3 && bitsPerSample == 32 && numChannels == 2) {
        NSInteger frames = (NSInteger)(dataSize / (sizeof(float) * 2));
        float *buf = (float *)malloc((size_t)frames * 2 * sizeof(float));
        if (!buf) return NO;
        memcpy(buf, bytes + dataOffset, (size_t)frames * 2 * sizeof(float));
        *outSamples = buf;
        *outFrameCount = frames;
        return YES;
    }
    return NO;
}

static void SynthesizeUpbeatLaunchAudio(float *outStereo,
                                        NSInteger startFrame,
                                        NSInteger frameCount,
                                        double sampleRate,
                                        double totalDuration,
                                        double bpm,
                                        NSArray<NSNumber *> *transitionTimes,
                                        const float *voiceBuffer,
                                        const float *duckEnvBuffer,
                                        NSInteger totalAudioFrames) {
    // Warm corporate Rhodes/pad progression: Cmaj7 -> G6 -> Am7 -> Fmaj7
    static const double kRoots[4] = {65.41, 49.00, 55.00, 43.65};
    static const double kThird[4] = {1.2599, 1.2599, 1.1892, 1.2599};
    static const double kSeventh[4] = {1.8877, 1.6818, 1.7818, 1.8877};
    static const double kBellNotes[8] = {4.0, 5.0, 6.0, 7.55, 6.0, 5.0, 4.0, 6.0};

    double beatDur = 60.0 / bpm;
    double stepDur = beatDur * 0.5;
    BOOL hasVoice = (voiceBuffer != NULL && duckEnvBuffer != NULL);

    // Warm single-pole low-pass state per stereo channel (~1.4 kHz cutoff)
    static double lpL = 0.0, lpR = 0.0;
    if (startFrame == 0) { lpL = 0.0; lpR = 0.0; }
    double lpAlpha = 1.0 - exp(-2.0 * M_PI * 1450.0 / sampleRate);

    for (NSInteger i = 0; i < frameCount; i++) {
        NSInteger sampleIdx = startFrame + i;
        double t = (double)sampleIdx / sampleRate;

        double envIn = Clamp01(t / 0.35);
        double envOut = Clamp01((totalDuration - t) / 0.90);
        double masterEnv = envIn * envOut;

        double beatPos = t / beatDur;
        double barBeat = fmod(beatPos, 16.0);
        NSInteger chordIdx = ((NSInteger)(barBeat / 4.0)) % 4;
        double chordLocal = fmod(barBeat, 4.0);
        double root = kRoots[chordIdx];

        // 1. Soft warm sub-kick on beats 1 & 3 (not robotic 4-on-floor)
        double halfBar = fmod(beatPos, 2.0);
        double kickEnv = exp(-halfBar * 7.5);
        double kickPitch = 52.0 + 48.0 * exp(-halfBar * 16.0);
        double kick = sin(2.0 * M_PI * kickPitch * halfBar * beatDur) * 0.28 * kickEnv;

        // 2. Smooth warm bass foundation
        double bassEnv = Clamp01(chordLocal / 0.08) * exp(-chordLocal * 0.6);
        double bass = sin(2.0 * M_PI * (root * 2.0) * t) * 0.14 * bassEnv;

        // 3. Warm Rhodes electric-piano chord swell (soft fundamental + subtle 2nd harmonic)
        double p1 = root * 4.0;
        double p2 = p1 * kThird[chordIdx];
        double p3 = p1 * 1.4983;
        double p4 = p1 * kSeventh[chordIdx];
        double chordEnv = Clamp01(chordLocal / 0.06) * (0.45 + 0.55 * exp(-chordLocal * 0.85));
        double rhodesL = (sin(2.0 * M_PI * p1 * t) + 0.6 * sin(2.0 * M_PI * (p2 * 0.999) * t)
                        + 0.45 * sin(2.0 * M_PI * (p3 * 1.001) * t) + 0.35 * sin(2.0 * M_PI * p4 * t)) * 0.085 * chordEnv;
        double rhodesR = (sin(2.0 * M_PI * p1 * t) + 0.6 * sin(2.0 * M_PI * (p2 * 1.001) * t)
                        + 0.45 * sin(2.0 * M_PI * (p3 * 0.999) * t) + 0.35 * sin(2.0 * M_PI * p4 * t)) * 0.085 * chordEnv;

        // 4. Gentle muted corporate pluck (soft sine envelope, never harsh)
        NSInteger stepIdx = (NSInteger)(t / stepDur);
        double stepFrac = fmod(t, stepDur) / stepDur;
        double bellFreq = root * kBellNotes[stepIdx % 8];
        double bellEnv = Clamp01(stepFrac / 0.04) * exp(-stepFrac * 5.2);
        double bell = sin(2.0 * M_PI * bellFreq * t) * 0.055 * bellEnv;

        // 5. Light warm brushed shaker (soft filtered texture)
        uint32_t hash = (uint32_t)(sampleIdx * 1103515245u + 12345u);
        double noise = ((double)(hash & 0xFFFF) / 32768.0) - 1.0;
        double offBeat = fmod(beatPos + 0.5, 1.0);
        double brush = noise * 0.022 * exp(-offBeat * 18.0);

        // 6. Soft filtered air swell at scene transitions
        double airSwell = 0.0;
        for (NSNumber *tr in transitionTimes) {
            double dt = t - tr.doubleValue;
            if (dt > -0.22 && dt < 0.22) {
                double wEnv = exp(-(dt * dt) / 0.014);
                airSwell += noise * 0.040 * wEnv;
            }
        }

        double rawL = (kick + bass + rhodesL + bell * 0.85 + brush + airSwell) * masterEnv;
        double rawR = (kick + bass + rhodesR + bell * 1.0 + brush + airSwell) * masterEnv;
        lpL += lpAlpha * (rawL - lpL);
        lpR += lpAlpha * (rawR - lpR);
        double musicL = lpL;
        double musicR = lpR;

        if (hasVoice && sampleIdx < totalAudioFrames) {
            double duck = (double)duckEnvBuffer[sampleIdx];
            double vL = (double)voiceBuffer[sampleIdx * 2];
            double vR = (double)voiceBuffer[sampleIdx * 2 + 1];
            double mixedL = vL * 0.98 + musicL * duck;
            double mixedR = vR * 0.98 + musicR * duck;
            outStereo[i * 2] = (float)(tanh(mixedL * 1.05) * 0.93);
            outStereo[i * 2 + 1] = (float)(tanh(mixedR * 1.05) * 0.93);
        } else {
            outStereo[i * 2] = (float)(tanh(musicL) * 0.50);
            outStereo[i * 2 + 1] = (float)(tanh(musicR) * 0.50);
        }
    }
}

static int RenderLaunchReel(NSString *manifestPath, NSString *outputPath) {
    NSData *data = [NSData dataWithContentsOfFile:manifestPath];
    if (!data) {
        fprintf(stderr, "Failed to read manifest: %s\n", manifestPath.UTF8String);
        return 1;
    }
    NSError *jsonErr = nil;
    NSDictionary *manifest = [NSJSONSerialization JSONObjectWithData:data options:0 error:&jsonErr];
    if (!manifest || jsonErr) {
        fprintf(stderr, "Invalid manifest JSON: %s\n", jsonErr.localizedDescription.UTF8String);
        return 1;
    }

    NSInteger width = [manifest[@"width"] integerValue] ?: 1080;
    NSInteger height = [manifest[@"height"] integerValue] ?: 1920;
    NSInteger fps = [manifest[@"fps"] integerValue] ?: 30;
    double bpm = [manifest[@"bpm"] doubleValue] ?: 124.0;
    double totalDuration = [manifest[@"totalDuration"] doubleValue];
    NSInteger totalFrames = [manifest[@"totalFrames"] integerValue];
    NSString *framesDir = manifest[@"framesDir"];
    NSArray *rawScenes = manifest[@"scenes"];

    if (!framesDir || totalFrames <= 0 || rawScenes.count == 0) {
        fprintf(stderr, "Manifest missing framesDir / totalFrames / scenes\n");
        return 1;
    }

    NSMutableArray<NSNumber *> *transitionTimes = [NSMutableArray array];
    for (NSUInteger i = 0; i + 1 < rawScenes.count; i++) {
        NSDictionary *d = rawScenes[i];
        double endT = [d[@"start"] doubleValue] + [d[@"duration"] doubleValue];
        [transitionTimes addObject:@(endT)];
    }

    [[NSFileManager defaultManager] removeItemAtPath:outputPath error:nil];
    NSURL *outURL = [NSURL fileURLWithPath:outputPath];
    NSError *writerErr = nil;
    AVAssetWriter *writer = [[AVAssetWriter alloc] initWithURL:outURL fileType:AVFileTypeMPEG4 error:&writerErr];
    if (!writer || writerErr) {
        fprintf(stderr, "AVAssetWriter init error: %s\n", writerErr.localizedDescription.UTF8String);
        return 1;
    }

    NSDictionary *videoSettings = @{
        AVVideoCodecKey: AVVideoCodecTypeH264,
        AVVideoWidthKey: @(width),
        AVVideoHeightKey: @(height),
        AVVideoCompressionPropertiesKey: @{
            AVVideoAverageBitRateKey: @10000000,
            AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel,
            AVVideoExpectedSourceFrameRateKey: @(fps),
            AVVideoMaxKeyFrameIntervalKey: @(fps * 2)
        }
    };
    AVAssetWriterInput *videoInput = [AVAssetWriterInput assetWriterInputWithMediaType:AVMediaTypeVideo outputSettings:videoSettings];
    videoInput.expectsMediaDataInRealTime = NO;

    NSDictionary *pixBufAttrs = @{
        (__bridge NSString *)kCVPixelBufferPixelFormatTypeKey: @(kCVPixelFormatType_32BGRA),
        (__bridge NSString *)kCVPixelBufferWidthKey: @(width),
        (__bridge NSString *)kCVPixelBufferHeightKey: @(height)
    };
    AVAssetWriterInputPixelBufferAdaptor *adaptor = [AVAssetWriterInputPixelBufferAdaptor assetWriterInputPixelBufferAdaptorWithAssetWriterInput:videoInput sourcePixelBufferAttributes:pixBufAttrs];

    double sampleRate = 44100.0;
    NSInteger totalAudioFrames = (NSInteger)llround(totalDuration * sampleRate);
    float *voiceBuffer = (float *)calloc((size_t)totalAudioFrames * 2, sizeof(float));
    float *duckEnvBuffer = (float *)malloc((size_t)totalAudioFrames * sizeof(float));

    for (NSDictionary *sc in rawScenes) {
        NSString *wavPath = sc[@"wav"];
        double startSec = [sc[@"start"] doubleValue];
        double delaySec = [sc[@"voiceoverDelay"] doubleValue];
        float *clipSamples = NULL;
        NSInteger clipFrames = 0;
        if (wavPath.length > 0 && LoadFloat32StereoWav(wavPath, &clipSamples, &clipFrames) && clipSamples && clipFrames > 0) {
            float peak = 0.0f;
            for (NSInteger k = 0; k < clipFrames * 2; k++) {
                float a = fabsf(clipSamples[k]);
                if (a > peak) peak = a;
            }
            float gain = (peak > 0.02f && peak < 0.80f) ? fminf(2.0f, 0.80f / peak) : 1.0f;
            NSInteger offsetFrames = (NSInteger)llround((startSec + delaySec) * sampleRate);
            for (NSInteger k = 0; k < clipFrames; k++) {
                NSInteger dstIdx = offsetFrames + k;
                if (dstIdx >= 0 && dstIdx < totalAudioFrames) {
                    voiceBuffer[dstIdx * 2] += clipSamples[k * 2] * gain;
                    voiceBuffer[dstIdx * 2 + 1] += clipSamples[k * 2 + 1] * gain;
                }
            }
            free(clipSamples);
        }
    }

    // Smooth ducking envelope: 0.30x music in pauses, 0.14x during speech
    double env = 0.0;
    double attackCoeff = 1.0 - exp(-1.0 / (0.015 * sampleRate));
    double releaseCoeff = 1.0 - exp(-1.0 / (0.30 * sampleRate));
    for (NSInteger k = 0; k < totalAudioFrames; k++) {
        double level = 0.5 * (fabs((double)voiceBuffer[k * 2]) + fabs((double)voiceBuffer[k * 2 + 1]));
        double target = (level > 0.025) ? 1.0 : 0.0;
        double coeff = (target > env) ? attackCoeff : releaseCoeff;
        env += coeff * (target - env);
        duckEnvBuffer[k] = (float)(0.30 - 0.16 * env);
    }

    AudioChannelLayout acl;
    bzero(&acl, sizeof(acl));
    acl.mChannelLayoutTag = kAudioChannelLayoutTag_Stereo;

    NSDictionary *audioSettings = @{
        AVFormatIDKey: @(kAudioFormatMPEG4AAC),
        AVNumberOfChannelsKey: @2,
        AVSampleRateKey: @(sampleRate),
        AVEncoderBitRateKey: @192000,
        AVChannelLayoutKey: [NSData dataWithBytes:&acl length:sizeof(acl)]
    };
    AVAssetWriterInput *audioInput = [AVAssetWriterInput assetWriterInputWithMediaType:AVMediaTypeAudio outputSettings:audioSettings];
    audioInput.expectsMediaDataInRealTime = NO;

    if (![writer canAddInput:videoInput] || ![writer canAddInput:audioInput]) {
        fprintf(stderr, "Cannot add inputs to AVAssetWriter\n");
        free(voiceBuffer);
        free(duckEnvBuffer);
        return 1;
    }
    [writer addInput:videoInput];
    [writer addInput:audioInput];
    if (![writer startWriting]) {
        fprintf(stderr, "startWriting failed: %s\n", writer.error.localizedDescription.UTF8String);
        free(voiceBuffer);
        free(duckEnvBuffer);
        return 1;
    }
    [writer startSessionAtSourceTime:kCMTimeZero];

    dispatch_group_t group = dispatch_group_create();
    dispatch_queue_t videoQueue = dispatch_queue_create("com.sh.launch.video", DISPATCH_QUEUE_SERIAL);
    dispatch_queue_t audioQueue = dispatch_queue_create("com.sh.launch.audio", DISPATCH_QUEUE_SERIAL);

    __block NSInteger frameIndex = 0;
    __block BOOL videoFinished = NO;

    dispatch_group_enter(group);
    [videoInput requestMediaDataWhenReadyOnQueue:videoQueue usingBlock:^{
        while (videoInput.isReadyForMoreMediaData && !videoFinished) {
            if (frameIndex >= totalFrames) {
                videoFinished = YES;
                [videoInput markAsFinished];
                dispatch_group_leave(group);
                break;
            }
            @autoreleasepool {
                NSString *frameFile = [framesDir stringByAppendingPathComponent:[NSString stringWithFormat:@"frame_%04ld.jpg", (long)frameIndex]];
                CGImageRef frameImg = LoadCGImageFromPath(frameFile);
                if (!frameImg) {
                    fprintf(stderr, "Missing frame image: %s\n", frameFile.UTF8String);
                    videoFinished = YES;
                    [videoInput markAsFinished];
                    dispatch_group_leave(group);
                    break;
                }

                CVPixelBufferRef px = NULL;
                CVReturn cvRet = CVPixelBufferPoolCreatePixelBuffer(kCFAllocatorDefault, adaptor.pixelBufferPool, &px);
                if (cvRet != kCVReturnSuccess || !px) {
                    CGImageRelease(frameImg);
                    videoFinished = YES;
                    [videoInput markAsFinished];
                    dispatch_group_leave(group);
                    break;
                }

                CVPixelBufferLockBaseAddress(px, 0);
                void *baseAddr = CVPixelBufferGetBaseAddress(px);
                size_t bytesPerRow = CVPixelBufferGetBytesPerRow(px);
                CGColorSpaceRef cs = CGColorSpaceCreateDeviceRGB();
                CGContextRef ctx = CGBitmapContextCreate(baseAddr, (size_t)width, (size_t)height, 8, bytesPerRow, cs,
                                                         kCGImageAlphaPremultipliedFirst | kCGBitmapByteOrder32Little);
                if (ctx) {
                    CGContextDrawImage(ctx, CGRectMake(0, 0, (double)width, (double)height), frameImg);
                    CGContextRelease(ctx);
                }
                CGColorSpaceRelease(cs);
                CGImageRelease(frameImg);
                CVPixelBufferUnlockBaseAddress(px, 0);

                CMTime pts = CMTimeMake(frameIndex, (int32_t)fps);
                BOOL ok = [adaptor appendPixelBuffer:px withPresentationTime:pts];
                CVPixelBufferRelease(px);
                if (!ok) {
                    videoFinished = YES;
                    [videoInput markAsFinished];
                    dispatch_group_leave(group);
                    break;
                }
                frameIndex++;
            }
        }
    }];

    __block NSInteger audioCursor = 0;
    __block BOOL audioFinished = NO;
    AudioStreamBasicDescription pcmFmt = {0};
    pcmFmt.mSampleRate = sampleRate;
    pcmFmt.mFormatID = kAudioFormatLinearPCM;
    pcmFmt.mFormatFlags = kAudioFormatFlagIsFloat | kAudioFormatFlagIsPacked;
    pcmFmt.mBitsPerChannel = 32;
    pcmFmt.mChannelsPerFrame = 2;
    pcmFmt.mFramesPerPacket = 1;
    pcmFmt.mBytesPerFrame = 8;
    pcmFmt.mBytesPerPacket = 8;

    CMAudioFormatDescriptionRef audioDesc = NULL;
    CMAudioFormatDescriptionCreate(kCFAllocatorDefault, &pcmFmt, 0, NULL, 0, NULL, NULL, &audioDesc);

    dispatch_group_enter(group);
    [audioInput requestMediaDataWhenReadyOnQueue:audioQueue usingBlock:^{
        while (audioInput.isReadyForMoreMediaData && !audioFinished) {
            if (audioCursor >= totalAudioFrames) {
                audioFinished = YES;
                [audioInput markAsFinished];
                dispatch_group_leave(group);
                break;
            }
            @autoreleasepool {
                NSInteger chunk = MIN((NSInteger)1024, totalAudioFrames - audioCursor);
                size_t byteLen = (size_t)chunk * 2 * sizeof(float);
                CMBlockBufferRef blockBuf = NULL;
                OSStatus bbStatus = CMBlockBufferCreateWithMemoryBlock(kCFAllocatorDefault, NULL, byteLen, kCFAllocatorDefault, NULL, 0, byteLen, kCMBlockBufferAssureMemoryNowFlag, &blockBuf);
                char *pcmPtr = NULL;
                if (bbStatus == kCMBlockBufferNoErr && blockBuf) {
                    bbStatus = CMBlockBufferGetDataPointer(blockBuf, 0, NULL, NULL, &pcmPtr);
                }
                if (bbStatus != kCMBlockBufferNoErr || !pcmPtr) {
                    if (blockBuf) CFRelease(blockBuf);
                    audioFinished = YES;
                    [audioInput markAsFinished];
                    dispatch_group_leave(group);
                    break;
                }

                SynthesizeUpbeatLaunchAudio((float *)pcmPtr, audioCursor, chunk, sampleRate, totalDuration, bpm, transitionTimes, voiceBuffer, duckEnvBuffer, totalAudioFrames);

                CMSampleBufferRef sampleBuf = NULL;
                CMTime pts = CMTimeMake(audioCursor, (int32_t)sampleRate);
                CMAudioSampleBufferCreateReadyWithPacketDescriptions(kCFAllocatorDefault, blockBuf, audioDesc, (CMItemCount)chunk, pts, NULL, &sampleBuf);
                CFRelease(blockBuf);

                if (sampleBuf) {
                    BOOL ok = [audioInput appendSampleBuffer:sampleBuf];
                    CFRelease(sampleBuf);
                    if (!ok) {
                        audioFinished = YES;
                        [audioInput markAsFinished];
                        dispatch_group_leave(group);
                        break;
                    }
                }
                audioCursor += chunk;
            }
        }
    }];

    dispatch_group_wait(group, DISPATCH_TIME_FOREVER);
    if (audioDesc) CFRelease(audioDesc);

    dispatch_semaphore_t finSem = dispatch_semaphore_create(0);
    [writer finishWritingWithCompletionHandler:^{
        dispatch_semaphore_signal(finSem);
    }];
    dispatch_semaphore_wait(finSem, DISPATCH_TIME_FOREVER);

    free(voiceBuffer);
    free(duckEnvBuffer);

    if (writer.status != AVAssetWriterStatusCompleted) {
        fprintf(stderr, "Writer failed: %s\n", writer.error.localizedDescription.UTF8String);
        return 1;
    }

    unsigned long long fsize = [[[NSFileManager defaultManager] attributesOfItemAtPath:outputPath error:nil] fileSize];
    printf("Rendered %s (%.2fs, %ldx%ld @ %ldfps, %llu bytes)\n",
           outputPath.UTF8String, totalDuration, (long)width, (long)height, (long)fps, fsize);
    return 0;
}

static int InspectReel(NSString *videoPath, NSString *outPreviewDir) {
    NSURL *url = [NSURL fileURLWithPath:videoPath];
    AVURLAsset *asset = [AVURLAsset URLAssetWithURL:url options:nil];

    double duration = CMTimeGetSeconds(asset.duration);
    NSArray<AVAssetTrack *> *vTracks = [asset tracksWithMediaType:AVMediaTypeVideo];
    NSArray<AVAssetTrack *> *aTracks = [asset tracksWithMediaType:AVMediaTypeAudio];

    CGSize dim = CGSizeZero;
    float fps = 0.0f;
    if (vTracks.count > 0) {
        dim = vTracks[0].naturalSize;
        fps = vTracks[0].nominalFrameRate;
    }

    unsigned long long fsize = [[[NSFileManager defaultManager] attributesOfItemAtPath:videoPath error:nil] fileSize];
    printf("INSPECT %s | duration=%.2fs | size=%dx%d | fps=%.2f | videoTracks=%lu | audioTracks=%lu | bytes=%llu\n",
           videoPath.lastPathComponent.UTF8String, duration, (int)dim.width, (int)dim.height, fps,
           (unsigned long)vTracks.count, (unsigned long)aTracks.count, fsize);

    if (outPreviewDir && outPreviewDir.length > 0) {
        [[NSFileManager defaultManager] createDirectoryAtPath:outPreviewDir withIntermediateDirectories:YES attributes:nil error:nil];
        AVAssetImageGenerator *gen = [AVAssetImageGenerator assetImageGeneratorWithAsset:asset];
        gen.appliesPreferredTrackTransform = YES;
        gen.requestedTimeToleranceBefore = kCMTimeZero;
        gen.requestedTimeToleranceAfter = kCMTimeZero;

        double times[6] = {1.5, 3.0, 5.8, 7.8, 12.2, duration - 1.5};
        for (int i = 0; i < 6; i++) {
            double ts = fmin(fmax(0.2, times[i]), fmax(0.2, duration - 0.15));
            CMTime cmt = CMTimeMakeWithSeconds(ts, 600);
            NSError *err = nil;
            CGImageRef img = [gen copyCGImageAtTime:cmt actualTime:NULL error:&err];
            if (img) {
                NSString *outPng = [outPreviewDir stringByAppendingPathComponent:[NSString stringWithFormat:@"frame_%02d_%.1fs.png", i + 1, ts]];
                NSURL *pngUrl = [NSURL fileURLWithPath:outPng];
                CGImageDestinationRef dest = CGImageDestinationCreateWithURL((__bridge CFURLRef)pngUrl, (__bridge CFStringRef)UTTypePNG.identifier, 1, NULL);
                if (dest) {
                    CGImageDestinationAddImage(dest, img, NULL);
                    CGImageDestinationFinalize(dest);
                    CFRelease(dest);
                    printf("  Saved preview: %s\n", outPng.UTF8String);
                }
                CGImageRelease(img);
            }
        }
    }
    return 0;
}

int main(int argc, const char *argv[]) {
    @autoreleasepool {
        if (argc < 4) {
            fprintf(stderr, "Usage:\n  %s render <manifest.json> <output.mp4>\n  %s inspect <video.mp4> <out_preview_dir>\n", argv[0], argv[0]);
            return 2;
        }
        NSString *mode = [NSString stringWithUTF8String:argv[1]];
        NSString *arg1 = [NSString stringWithUTF8String:argv[2]];
        NSString *arg2 = [NSString stringWithUTF8String:argv[3]];
        if ([mode isEqualToString:@"render"]) return RenderLaunchReel(arg1, arg2);
        if ([mode isEqualToString:@"inspect"]) return InspectReel(arg1, arg2);
        return 2;
    }
}
