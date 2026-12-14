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

typedef NS_ENUM(NSInteger, SHMotionType) {
    SHMotionZoomIn = 0,
    SHMotionZoomOut,
    SHMotionPanLeft,
    SHMotionPanRight
};

@interface SHScene : NSObject
@property (nonatomic, assign) double duration;
@property (nonatomic, assign) double startTime;
@property (nonatomic, assign) SHMotionType motion;
@property (nonatomic, assign) double photoDim;
@property (nonatomic, assign) BOOL isCta;
@property (nonatomic, copy) NSString *voiceoverWav;
@property (nonatomic, assign) double voiceoverDelay;
@property (nonatomic, assign) CGImageRef photoImage;
@property (nonatomic, assign) CGImageRef primaryOverlay;
@property (nonatomic, assign) CGImageRef secondaryOverlay;
@end

@implementation SHScene
- (void)dealloc {
    if (_photoImage) CGImageRelease(_photoImage);
    if (_primaryOverlay) CGImageRelease(_primaryOverlay);
    if (_secondaryOverlay) CGImageRelease(_secondaryOverlay);
}
@end

static CGImageRef LoadCGImageFromPath(NSString *path) {
    if (!path || path.length == 0) return NULL;
    NSURL *url = [NSURL fileURLWithPath:path];
    CGImageSourceRef src = CGImageSourceCreateWithURL((__bridge CFURLRef)url, NULL);
    if (!src) return NULL;
    NSDictionary *opts = @{
        (__bridge NSString *)kCGImageSourceCreateThumbnailFromImageAlways: @YES,
        (__bridge NSString *)kCGImageSourceCreateThumbnailWithTransform: @YES,
        (__bridge NSString *)kCGImageSourceThumbnailMaxPixelSize: @2400
    };
    CGImageRef img = CGImageSourceCreateThumbnailAtIndex(src, 0, (__bridge CFDictionaryRef)opts);
    if (!img) {
        img = CGImageSourceCreateImageAtIndex(src, 0, NULL);
    }
    CFRelease(src);
    return img;
}

static BOOL LoadFloat32StereoWav(NSString *path, float **outSamples, NSInteger *outFrameCount) {
    *outSamples = NULL;
    *outFrameCount = 0;
    if (!path || path.length == 0) return NO;
    NSData *data = [NSData dataWithContentsOfFile:path];
    if (!data || data.length < 44) return NO;

    const uint8_t *bytes = (const uint8_t *)data.bytes;
    NSUInteger len = data.length;
    if (memcmp(bytes, "RIFF", 4) != 0 || memcmp(bytes + 8, "WAVE", 4) != 0) {
        fprintf(stderr, "Invalid WAV header: %s\n", path.UTF8String);
        return NO;
    }

    uint16_t audioFormat = 0;
    uint16_t numChannels = 0;
    uint32_t sampleRate = 0;
    uint16_t bitsPerSample = 0;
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
            memcpy(&sampleRate, bytes + payloadPos + 4, 4);
            memcpy(&bitsPerSample, bytes + payloadPos + 14, 2);
        } else if (memcmp(chunkId, "data", 4) == 0) {
            dataOffset = payloadPos;
            dataSize = chunkSize;
            break;
        }
        pos = payloadPos + chunkSize + (chunkSize & 1u);
    }

    if (dataOffset == 0 || dataSize == 0 || numChannels == 0) {
        fprintf(stderr, "Missing WAV data/fmt chunk: %s\n", path.UTF8String);
        return NO;
    }

    if (audioFormat == 3 && bitsPerSample == 32 && numChannels == 2) {
        NSInteger frames = (NSInteger)(dataSize / (sizeof(float) * 2));
        float *buf = (float *)malloc((size_t)frames * 2 * sizeof(float));
        if (!buf) return NO;
        memcpy(buf, bytes + dataOffset, (size_t)frames * 2 * sizeof(float));
        *outSamples = buf;
        *outFrameCount = frames;
        return YES;
    } else if (audioFormat == 1 && bitsPerSample == 16) {
        NSInteger frames = (NSInteger)(dataSize / (sizeof(int16_t) * numChannels));
        float *buf = (float *)malloc((size_t)frames * 2 * sizeof(float));
        if (!buf) return NO;
        const int16_t *src = (const int16_t *)(bytes + dataOffset);
        for (NSInteger i = 0; i < frames; i++) {
            float l = (float)src[i * numChannels] / 32768.0f;
            float r = (numChannels >= 2) ? ((float)src[i * numChannels + 1] / 32768.0f) : l;
            buf[i * 2] = l;
            buf[i * 2 + 1] = r;
        }
        *outSamples = buf;
        *outFrameCount = frames;
        return YES;
    }

    fprintf(stderr, "Unsupported WAV format (fmt=%u, ch=%u, bits=%u, sr=%u): %s\n",
            audioFormat, numChannels, bitsPerSample, sampleRate, path.UTF8String);
    return NO;
}

static SHMotionType ParseMotion(NSString *str) {
    if ([str isEqualToString:@"zoom_out"]) return SHMotionZoomOut;
    if ([str isEqualToString:@"pan_left"]) return SHMotionPanLeft;
    if ([str isEqualToString:@"pan_right"]) return SHMotionPanRight;
    return SHMotionZoomIn;
}

static inline double Clamp01(double v) {
    if (v < 0.0) return 0.0;
    if (v > 1.0) return 1.0;
    return v;
}

static inline double EaseInOutSine(double t) {
    t = Clamp01(t);
    return -0.5 * (cos(M_PI * t) - 1.0);
}

static inline double EaseOutCubic(double t) {
    t = Clamp01(t);
    double inv = 1.0 - t;
    return 1.0 - inv * inv * inv;
}

static inline double EaseInOutCubic(double t) {
    t = Clamp01(t);
    if (t < 0.5) return 4.0 * t * t * t;
    double p = -2.0 * t + 2.0;
    return 1.0 - (p * p * p) / 2.0;
}

static void DrawSceneIntoContext(CGContextRef ctx,
                                 SHScene *scene,
                                 double localTime,
                                 double width,
                                 double height,
                                 CGImageRef headerOverlay,
                                 double layerAlpha) {
    if (!scene || layerAlpha <= 0.001) return;

    CGContextSaveGState(ctx);
    CGContextSetAlpha(ctx, layerAlpha);

    // Base Deep Navy #0F233C
    CGContextSetRGBFillColor(ctx, 15.0/255.0, 35.0/255.0, 60.0/255.0, 1.0);
    CGContextFillRect(ctx, CGRectMake(0, 0, width, height));

    double progress = scene.duration > 0.0 ? Clamp01(localTime / scene.duration) : 0.0;
    double eased = EaseInOutSine(progress);

    // 1. Real photo with Ken Burns motion (aspect-fill)
    if (scene.photoImage) {
        double iw = (double)CGImageGetWidth(scene.photoImage);
        double ih = (double)CGImageGetHeight(scene.photoImage);
        if (iw > 0.0 && ih > 0.0) {
            double baseScale = fmax(width / iw, height / ih);
            double scaleFactor = 1.04;
            double offsetX = 0.0;
            double offsetY = 0.0;

            switch (scene.motion) {
                case SHMotionZoomIn:
                    scaleFactor = 1.02 + 0.12 * eased;
                    break;
                case SHMotionZoomOut:
                    scaleFactor = 1.14 - 0.12 * eased;
                    break;
                case SHMotionPanLeft:
                    scaleFactor = 1.12;
                    offsetX = (0.5 - eased) * (width * 0.08);
                    break;
                case SHMotionPanRight:
                    scaleFactor = 1.12;
                    offsetX = (eased - 0.5) * (width * 0.08);
                    break;
            }

            double drawW = iw * baseScale * scaleFactor;
            double drawH = ih * baseScale * scaleFactor;
            double drawX = (width - drawW) * 0.5 + offsetX;
            double drawY = (height - drawH) * 0.5 + offsetY;

            // Keep image within frame bounds
            if (drawX > 0.0) drawX = 0.0;
            if (drawX + drawW < width) drawX = width - drawW;
            if (drawY > 0.0) drawY = 0.0;
            if (drawY + drawH < height) drawY = height - drawH;

            CGContextDrawImage(ctx, CGRectMake(drawX, drawY, drawW, drawH), scene.photoImage);
        }
    }

    // 2. Photo dim overlay + vertical navy gradient for crisp text contrast
    double dim = Clamp01(scene.photoDim);
    CGContextSetRGBFillColor(ctx, 15.0/255.0, 35.0/255.0, 60.0/255.0, dim * 0.55);
    CGContextFillRect(ctx, CGRectMake(0, 0, width, height));

    CGColorSpaceRef cs = CGColorSpaceCreateDeviceRGB();
    CGFloat locations[4] = {0.0, 0.36, 0.68, 1.0};
    // CG gradient 0.0 is bottom, 1.0 is top
    double bottomAlpha = fmin(0.95, 0.72 + dim * 0.25);
    double midAlpha = fmax(0.22, dim * 0.52);
    double topAlpha = fmin(0.90, 0.60 + dim * 0.28);
    CGFloat colors[16] = {
        15.0/255.0, 35.0/255.0, 60.0/255.0, bottomAlpha,
        15.0/255.0, 35.0/255.0, 60.0/255.0, midAlpha,
        15.0/255.0, 35.0/255.0, 60.0/255.0, midAlpha * 0.90,
        15.0/255.0, 35.0/255.0, 60.0/255.0, topAlpha
    };
    CGGradientRef grad = CGGradientCreateWithColorComponents(cs, colors, locations, 4);
    CGContextDrawLinearGradient(ctx, grad, CGPointMake(0, 0), CGPointMake(0, height), 0);
    CGGradientRelease(grad);
    CGColorSpaceRelease(cs);

    // 3. Subtle architectural engineering border & orange corner ticks
    BOOL isLandscape = (width > height);
    CGContextSetRGBStrokeColor(ctx, 1.0, 1.0, 1.0, 0.14);
    CGContextSetLineWidth(ctx, 1.5);
    CGRect frameRect = isLandscape
        ? CGRectMake(40, 48, width - 80, height - 96)
        : CGRectMake(34, 240, width - 68, height - 350);
    CGContextStrokeRect(ctx, frameRect);

    CGContextSetRGBStrokeColor(ctx, 242.0/255.0, 101.0/255.0, 34.0/255.0, 0.85);
    CGContextSetLineWidth(ctx, 4.0);
    double tick = 26.0;
    double fx0 = CGRectGetMinX(frameRect);
    double fy0 = CGRectGetMinY(frameRect);
    double fx1 = CGRectGetMaxX(frameRect);
    double fy1 = CGRectGetMaxY(frameRect);
    // Bottom-left
    CGContextMoveToPoint(ctx, fx0, fy0 + tick);
    CGContextAddLineToPoint(ctx, fx0, fy0);
    CGContextAddLineToPoint(ctx, fx0 + tick, fy0);
    // Top-right
    CGContextMoveToPoint(ctx, fx1 - tick, fy1);
    CGContextAddLineToPoint(ctx, fx1, fy1);
    CGContextAddLineToPoint(ctx, fx1, fy1 - tick);
    CGContextStrokePath(ctx);

    // 4. Primary overlay with smooth easeOutCubic entrance (0.05s .. 0.52s)
    if (scene.primaryOverlay) {
        double p1 = EaseOutCubic((localTime - 0.05) / 0.47);
        double dy1 = -44.0 * (1.0 - p1); // CG +y is up: starts lower, slides up
        CGContextSaveGState(ctx);
        CGContextSetAlpha(ctx, layerAlpha * p1);
        CGContextDrawImage(ctx, CGRectMake(0, dy1, width, height), scene.primaryOverlay);
        CGContextRestoreGState(ctx);
    }

    // 5. Secondary overlay with staggered entrance (0.45s .. 0.95s)
    if (scene.secondaryOverlay) {
        double p2 = EaseOutCubic((localTime - 0.45) / 0.50);
        double dy2 = -36.0 * (1.0 - p2);
        CGContextSaveGState(ctx);
        CGContextSetAlpha(ctx, layerAlpha * p2);
        CGContextDrawImage(ctx, CGRectMake(0, dy2, width, height), scene.secondaryOverlay);
        CGContextRestoreGState(ctx);
    }

    // 6. Persistent top header (hidden on CTA end card)
    if (!scene.isCta && headerOverlay) {
        CGContextSaveGState(ctx);
        CGContextSetAlpha(ctx, layerAlpha);
        CGContextDrawImage(ctx, CGRectMake(0, 0, width, height), headerOverlay);
        CGContextRestoreGState(ctx);
    }

    CGContextRestoreGState(ctx);
}

static void SynthesizeAudioSamples(float *outInterleavedStereo,
                                   NSInteger startFrame,
                                   NSInteger frameCount,
                                   double sampleRate,
                                   double totalDuration,
                                   NSInteger musicSeed,
                                   NSArray<NSNumber *> *transitionTimes,
                                   const float *voiceBuffer,
                                   const float *duckEnvBuffer,
                                   NSInteger totalAudioFrames) {
    // Minor industrial-tech progression (Hz)
    static const double kRoots[4][4] = {
        {73.42, 65.41, 58.27, 65.41}, // D2, C2, Bb1, C2
        {65.41, 58.27, 51.91, 58.27}, // C2, Bb1, Ab1, Bb1
        {82.41, 73.42, 65.41, 73.42}, // E2, D2, C2, D2
        {69.30, 61.74, 55.00, 61.74}  // C#2, B1, A1, B1
    };
    NSInteger sIdx = (musicSeed % 4 + 4) % 4;
    double bpm = 114.0 + (double)(sIdx * 2);
    double beatDur = 60.0 / bpm;
    double stepDur = beatDur * 0.5; // 8th notes

    static const double kArpRatios[8] = {2.0, 3.0, 2.378, 4.0, 3.0, 2.378, 3.564, 3.0};
    BOOL hasVoice = (voiceBuffer != NULL && duckEnvBuffer != NULL);

    for (NSInteger i = 0; i < frameCount; i++) {
        NSInteger sampleIdx = startFrame + i;
        double t = (double)sampleIdx / sampleRate;

        // Global envelope
        double envIn = Clamp01(t / 0.35);
        double envOut = Clamp01((totalDuration - t) / 1.10);
        double masterEnv = envIn * envOut;

        // Beat & bar position
        double beatPos = t / beatDur;
        double barBeat = fmod(beatPos, 16.0);
        NSInteger chordIdx = ((NSInteger)(barBeat / 4.0)) % 4;
        double root = kRoots[sIdx][chordIdx];

        // 1. Warm sub-bass + octave pulse
        double beatFrac = fmod(beatPos, 1.0);
        double kickEnv = exp(-beatFrac * 7.5);
        double sub = sin(2.0 * M_PI * root * t) * (0.28 + 0.22 * kickEnv);
        double bass2 = sin(2.0 * M_PI * (root * 2.0) * t) * (0.09 * kickEnv);

        // 2. Soft industrial minor pad (root*2, minor 3rd, fifth)
        double padF1 = root * 2.0;
        double padF2 = padF1 * 1.1892; // minor 3rd
        double padF3 = padF1 * 1.4983; // fifth
        double chordLocal = fmod(barBeat, 4.0);
        double padEnv = Clamp01(chordLocal / 0.35) * (0.75 + 0.25 * sin(2.0 * M_PI * 0.25 * t));
        double padL = (sin(2.0 * M_PI * padF1 * t) +
                       0.65 * sin(2.0 * M_PI * (padF2 * 0.998) * t) +
                       0.55 * sin(2.0 * M_PI * (padF3 * 1.002) * t)) * 0.075 * padEnv;
        double padR = (sin(2.0 * M_PI * padF1 * t) +
                       0.65 * sin(2.0 * M_PI * (padF2 * 1.002) * t) +
                       0.55 * sin(2.0 * M_PI * (padF3 * 0.998) * t)) * 0.075 * padEnv;

        // 3. Rhythmic engineering pluck arpeggio (8th notes)
        NSInteger stepIdx = (NSInteger)(t / stepDur);
        double stepFrac = fmod(t, stepDur) / stepDur;
        double arpFreq = root * 2.0 * kArpRatios[(stepIdx + sIdx * 2) % 8];
        double arpEnv = exp(-stepFrac * 6.0);
        double arpTone = (sin(2.0 * M_PI * arpFreq * t) + 0.3 * sin(2.0 * M_PI * arpFreq * 2.0 * t)) * 0.085 * arpEnv;
        double pan = ((stepIdx % 2) == 0) ? 0.65 : 0.35;

        // 4. Subtle crisp mechanical tick on off-beats
        double offBeatFrac = fmod(t + stepDur * 0.5, stepDur) / stepDur;
        double tickEnv = exp(-offBeatFrac * 24.0);
        uint32_t hash = (uint32_t)(sampleIdx * 1103515245u + 12345u);
        double noise = ((double)(hash & 0xFFFF) / 32768.0) - 1.0;
        double hiTick = noise * 0.032 * tickEnv;

        // 5. Soft transition whoosh around each scene boundary
        double whoosh = 0.0;
        for (NSNumber *tr in transitionTimes) {
            double dt = t - tr.doubleValue;
            if (dt > -0.25 && dt < 0.25) {
                double wEnv = exp(-(dt * dt) / 0.014);
                double sweep = sin(2.0 * M_PI * (140.0 + (dt + 0.25) * 420.0) * t);
                whoosh += (sweep * 0.6 + noise * 0.4) * 0.075 * wEnv;
            }
        }

        double musicL = (sub + bass2 + padL + arpTone * (1.0 - pan * 0.5) + hiTick + whoosh) * masterEnv;
        double musicR = (sub + bass2 + padR + arpTone * (0.5 + pan * 0.5) + hiTick + whoosh) * masterEnv;

        if (hasVoice && sampleIdx < totalAudioFrames) {
            double duck = (double)duckEnvBuffer[sampleIdx]; // 0.16 during speech .. 0.42 during pauses
            double vL = (double)voiceBuffer[sampleIdx * 2];
            double vR = (double)voiceBuffer[sampleIdx * 2 + 1];
            double mixedL = vL * 0.92 + musicL * duck;
            double mixedR = vR * 0.92 + musicR * duck;
            outInterleavedStereo[i * 2] = (float)(tanh(mixedL * 1.05) * 0.92);
            outInterleavedStereo[i * 2 + 1] = (float)(tanh(mixedR * 1.05) * 0.92);
        } else {
            // Soft limiter at +-0.45 for music-only Reels
            outInterleavedStereo[i * 2] = (float)(tanh(musicL) * 0.45);
            outInterleavedStereo[i * 2 + 1] = (float)(tanh(musicR) * 0.45);
        }
    }
}

static int RenderReel(NSString *manifestPath, NSString *outputPath) {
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
    NSInteger musicSeed = [manifest[@"musicSeed"] integerValue];
    NSString *headerPath = manifest[@"headerOverlay"];
    CGImageRef headerOverlay = LoadCGImageFromPath(headerPath);

    NSArray *rawScenes = manifest[@"scenes"];
    if (![rawScenes isKindOfClass:[NSArray class]] || rawScenes.count == 0) {
        fprintf(stderr, "Manifest has no scenes\n");
        if (headerOverlay) CGImageRelease(headerOverlay);
        return 1;
    }

    NSMutableArray<SHScene *> *scenes = [NSMutableArray arrayWithCapacity:rawScenes.count];
    NSMutableArray<NSNumber *> *transitionTimes = [NSMutableArray array];
    double cursor = 0.0;
    for (NSUInteger i = 0; i < rawScenes.count; i++) {
        NSDictionary *d = rawScenes[i];
        SHScene *sc = [[SHScene alloc] init];
        sc.duration = [d[@"duration"] doubleValue] ?: 3.5;
        sc.startTime = cursor;
        sc.motion = ParseMotion(d[@"motion"]);
        sc.photoDim = d[@"photoDim"] ? [d[@"photoDim"] doubleValue] : 0.48;
        sc.isCta = [d[@"isCta"] boolValue];
        sc.voiceoverWav = [d[@"voiceoverWav"] isKindOfClass:[NSString class]] ? d[@"voiceoverWav"] : nil;
        sc.voiceoverDelay = d[@"voiceoverDelay"] ? [d[@"voiceoverDelay"] doubleValue] : 0.25;
        sc.photoImage = LoadCGImageFromPath(d[@"photo"]);
        sc.primaryOverlay = LoadCGImageFromPath(d[@"primaryOverlay"]);
        sc.secondaryOverlay = LoadCGImageFromPath(d[@"secondaryOverlay"]);
        [scenes addObject:sc];
        cursor += sc.duration;
        if (i + 1 < rawScenes.count) {
            [transitionTimes addObject:@(cursor)];
        }
    }

    double totalDuration = cursor;
    NSInteger totalVideoFrames = (NSInteger)llround(totalDuration * (double)fps);
    double transitionDuration = 0.40;

    // Remove output file if exists
    [[NSFileManager defaultManager] removeItemAtPath:outputPath error:nil];
    NSURL *outURL = [NSURL fileURLWithPath:outputPath];

    NSError *writerErr = nil;
    AVAssetWriter *writer = [[AVAssetWriter alloc] initWithURL:outURL fileType:AVFileTypeMPEG4 error:&writerErr];
    if (!writer || writerErr) {
        fprintf(stderr, "AVAssetWriter init error: %s\n", writerErr.localizedDescription.UTF8String);
        if (headerOverlay) CGImageRelease(headerOverlay);
        return 1;
    }

    NSDictionary *videoSettings = @{
        AVVideoCodecKey: AVVideoCodecTypeH264,
        AVVideoWidthKey: @(width),
        AVVideoHeightKey: @(height),
        AVVideoCompressionPropertiesKey: @{
            AVVideoAverageBitRateKey: @8000000,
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
    double totalAudioDuration = totalDuration;
    NSInteger totalAudioFrames = (NSInteger)llround(totalAudioDuration * sampleRate);

    // Pre-assemble per-scene voiceover WAVs (if any) & compute ducking envelope
    BOOL hasAnyVoiceover = NO;
    for (SHScene *sc in scenes) {
        if (sc.voiceoverWav.length > 0) {
            hasAnyVoiceover = YES;
            break;
        }
    }
    float *voiceBuffer = NULL;
    float *duckEnvBuffer = NULL;
    if (hasAnyVoiceover && totalAudioFrames > 0) {
        voiceBuffer = (float *)calloc((size_t)totalAudioFrames * 2, sizeof(float));
        duckEnvBuffer = (float *)malloc((size_t)totalAudioFrames * sizeof(float));
        for (SHScene *sc in scenes) {
            if (sc.voiceoverWav.length == 0) continue;
            float *clipSamples = NULL;
            NSInteger clipFrames = 0;
            if (LoadFloat32StereoWav(sc.voiceoverWav, &clipSamples, &clipFrames) && clipSamples && clipFrames > 0) {
                float peak = 0.0f;
                for (NSInteger k = 0; k < clipFrames * 2; k++) {
                    float a = fabsf(clipSamples[k]);
                    if (a > peak) peak = a;
                }
                float gain = (peak > 0.02f && peak < 0.78f) ? fminf(2.0f, 0.78f / peak) : 1.0f;
                NSInteger offsetFrames = (NSInteger)llround((sc.startTime + sc.voiceoverDelay) * sampleRate);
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
        // Smooth envelope follower for automatic music ducking
        double env = 0.0;
        double attackCoeff = 1.0 - exp(-1.0 / (0.015 * sampleRate));
        double releaseCoeff = 1.0 - exp(-1.0 / (0.35 * sampleRate));
        for (NSInteger k = 0; k < totalAudioFrames; k++) {
            double level = 0.5 * (fabs((double)voiceBuffer[k * 2]) + fabs((double)voiceBuffer[k * 2 + 1]));
            double target = (level > 0.025) ? 1.0 : 0.0;
            double coeff = (target > env) ? attackCoeff : releaseCoeff;
            env += coeff * (target - env);
            // 0.40x music when silent, 0.16x music during speech
            duckEnvBuffer[k] = (float)(0.40 - 0.24 * env);
        }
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
        fprintf(stderr, "Cannot add video/audio inputs to AVAssetWriter\n");
        if (headerOverlay) CGImageRelease(headerOverlay);
    if (voiceBuffer) free(voiceBuffer);
    if (duckEnvBuffer) free(duckEnvBuffer);
        return 1;
    }
    [writer addInput:videoInput];
    [writer addInput:audioInput];

    if (![writer startWriting]) {
        fprintf(stderr, "startWriting failed: %s\n", writer.error.localizedDescription.UTF8String);
        if (headerOverlay) CGImageRelease(headerOverlay);
    if (voiceBuffer) free(voiceBuffer);
    if (duckEnvBuffer) free(duckEnvBuffer);
        return 1;
    }
    [writer startSessionAtSourceTime:kCMTimeZero];

    dispatch_group_t group = dispatch_group_create();
    dispatch_queue_t videoQueue = dispatch_queue_create("com.sh.reel.video", DISPATCH_QUEUE_SERIAL);
    dispatch_queue_t audioQueue = dispatch_queue_create("com.sh.reel.audio", DISPATCH_QUEUE_SERIAL);

    __block NSInteger frameIndex = 0;
    __block BOOL videoFinished = NO;

    dispatch_group_enter(group);
    [videoInput requestMediaDataWhenReadyOnQueue:videoQueue usingBlock:^{
        while (videoInput.isReadyForMoreMediaData && !videoFinished) {
            if (frameIndex >= totalVideoFrames) {
                videoFinished = YES;
                [videoInput markAsFinished];
                dispatch_group_leave(group);
                break;
            }
            @autoreleasepool {
                double t = (double)frameIndex / (double)fps;
                CVPixelBufferRef px = NULL;
                CVReturn cvRet = CVPixelBufferPoolCreatePixelBuffer(kCFAllocatorDefault, adaptor.pixelBufferPool, &px);
                if (cvRet != kCVReturnSuccess || !px) {
                    fprintf(stderr, "PixelBufferPoolCreatePixelBuffer failed: %d\n", cvRet);
                    videoFinished = YES;
                    [videoInput markAsFinished];
                    dispatch_group_leave(group);
                    break;
                }

                CVPixelBufferLockBaseAddress(px, 0);
                void *baseAddr = CVPixelBufferGetBaseAddress(px);
                size_t bytesPerRow = CVPixelBufferGetBytesPerRow(px);
                CGColorSpaceRef cs = CGColorSpaceCreateDeviceRGB();
                CGContextRef ctx = CGBitmapContextCreate(baseAddr,
                                                         (size_t)width,
                                                         (size_t)height,
                                                         8,
                                                         bytesPerRow,
                                                         cs,
                                                         kCGImageAlphaPremultipliedFirst | kCGBitmapByteOrder32Little);
                if (!ctx) {
                    fprintf(stderr, "CGBitmapContextCreate failed\n");
                    CGColorSpaceRelease(cs);
                    CVPixelBufferUnlockBaseAddress(px, 0);
                    CVPixelBufferRelease(px);
                    videoFinished = YES;
                    [videoInput markAsFinished];
                    dispatch_group_leave(group);
                    break;
                }

                // Find active scene
                NSUInteger activeIdx = scenes.count - 1;
                for (NSUInteger i = 0; i < scenes.count; i++) {
                    SHScene *s = scenes[i];
                    if (t >= s.startTime && t < s.startTime + s.duration) {
                        activeIdx = i;
                        break;
                    }
                }
                SHScene *cur = scenes[activeIdx];
                double curLocal = t - cur.startTime;

                BOOL inTransition = NO;
                double transT = 0.0;
                if (activeIdx + 1 < scenes.count) {
                    double rem = (cur.startTime + cur.duration) - t;
                    if (rem <= transitionDuration && rem >= 0.0) {
                        inTransition = YES;
                        transT = 1.0 - (rem / transitionDuration);
                    }
                }

                if (!inTransition) {
                    DrawSceneIntoContext(ctx, cur, curLocal, (double)width, (double)height, headerOverlay, 1.0);
                } else {
                    double easedT = EaseInOutCubic(transT);
                    SHScene *nxt = scenes[activeIdx + 1];
                    DrawSceneIntoContext(ctx, cur, curLocal, (double)width, (double)height, headerOverlay, 1.0 - easedT);
                    DrawSceneIntoContext(ctx, nxt, transT * transitionDuration, (double)width, (double)height, headerOverlay, easedT);

                    // Precision orange wipe accent line
                    double wipeX = easedT * (double)width;
                    CGContextSetRGBFillColor(ctx, 242.0/255.0, 101.0/255.0, 34.0/255.0, 0.90 * sin(M_PI * transT));
                    CGContextFillRect(ctx, CGRectMake(wipeX - 5.0, 0.0, 10.0, (double)height));
                }

                // Live animated progress bar along top edge (CG y = height - 10)
                double totalProg = Clamp01(t / totalDuration);
                CGContextSetRGBFillColor(ctx, 1.0, 1.0, 1.0, 0.18);
                CGContextFillRect(ctx, CGRectMake(0.0, (double)height - 10.0, (double)width, 10.0));
                CGContextSetRGBFillColor(ctx, 242.0/255.0, 101.0/255.0, 34.0/255.0, 1.0);
                CGContextFillRect(ctx, CGRectMake(0.0, (double)height - 10.0, (double)width * totalProg, 10.0));

                // Live animated voiceover waveform indicator (only when voiceover is active)
                if (hasAnyVoiceover && voiceBuffer) {
                    NSInteger winStart = (NSInteger)llround(t * sampleRate);
                    NSInteger winEnd = MIN(totalAudioFrames, winStart + (NSInteger)(sampleRate / (double)fps));
                    double sumAbs = 0.0;
                    NSInteger count = 0;
                    for (NSInteger s = MAX(0, winStart); s < winEnd; s += 8) {
                        sumAbs += 0.5 * (fabs((double)voiceBuffer[s * 2]) + fabs((double)voiceBuffer[s * 2 + 1]));
                        count++;
                    }
                    double rms = count > 0 ? Clamp01((sumAbs / (double)count) * 4.5) : 0.0;
                    BOOL isLand = (width > height);
                    double baseX = isLand ? 68.0 : 54.0;
                    double baseY = isLand ? 68.0 : 254.0;
                    CGContextSetRGBFillColor(ctx, 15.0/255.0, 35.0/255.0, 60.0/255.0, 0.78);
                    CGContextFillRect(ctx, CGRectMake(baseX - 10.0, baseY - 8.0, 114.0, 40.0));
                    CGContextSetRGBStrokeColor(ctx, 242.0/255.0, 101.0/255.0, 34.0/255.0, 0.65);
                    CGContextSetLineWidth(ctx, 1.5);
                    CGContextStrokeRect(ctx, CGRectMake(baseX - 10.0, baseY - 8.0, 114.0, 40.0));
                    for (int b = 0; b < 11; b++) {
                        double waveShape = 0.35 + 0.65 * fabs(sin(t * 11.0 + (double)b * 0.75));
                        double barH = 5.0 + 20.0 * rms * waveShape;
                        CGContextSetRGBFillColor(ctx, 242.0/255.0, 101.0/255.0, 34.0/255.0, 0.45 + 0.55 * rms);
                        CGContextFillRect(ctx, CGRectMake(baseX + (double)b * 9.0, baseY + (24.0 - barH) * 0.5, 5.0, barH));
                    }
                }

                CGContextRelease(ctx);
                CGColorSpaceRelease(cs);
                CVPixelBufferUnlockBaseAddress(px, 0);

                CMTime pts = CMTimeMake(frameIndex, (int32_t)fps);
                BOOL ok = [adaptor appendPixelBuffer:px withPresentationTime:pts];
                CVPixelBufferRelease(px);
                if (!ok) {
                    fprintf(stderr, "appendPixelBuffer failed at frame %ld: %s\n",
                            (long)frameIndex, writer.error.localizedDescription.UTF8String);
                    videoFinished = YES;
                    [videoInput markAsFinished];
                    dispatch_group_leave(group);
                    break;
                }
                frameIndex++;
            }
        }
    }];

    // Audio synthesis + voiceover mixing stream (Float32 stereo PCM -> AAC)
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
                    fprintf(stderr, "CMBlockBuffer allocation failed: %d\n", (int)bbStatus);
                    if (blockBuf) CFRelease(blockBuf);
                    audioFinished = YES;
                    [audioInput markAsFinished];
                    dispatch_group_leave(group);
                    break;
                }
                SynthesizeAudioSamples((float *)pcmPtr, audioCursor, chunk, sampleRate, totalDuration, musicSeed, transitionTimes, voiceBuffer, duckEnvBuffer, totalAudioFrames);

                CMSampleBufferRef sampleBuf = NULL;
                CMTime pts = CMTimeMake(audioCursor, (int32_t)sampleRate);
                CMAudioSampleBufferCreateReadyWithPacketDescriptions(kCFAllocatorDefault,
                                                                    blockBuf,
                                                                    audioDesc,
                                                                    (CMItemCount)chunk,
                                                                    pts,
                                                                    NULL,
                                                                    &sampleBuf);
                CFRelease(blockBuf);

                if (sampleBuf) {
                    BOOL ok = [audioInput appendSampleBuffer:sampleBuf];
                    CFRelease(sampleBuf);
                    if (!ok) {
                        fprintf(stderr, "appendSampleBuffer failed: %s\n", writer.error.localizedDescription.UTF8String);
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

    if (headerOverlay) CGImageRelease(headerOverlay);
    if (voiceBuffer) free(voiceBuffer);
    if (duckEnvBuffer) free(duckEnvBuffer);

    if (writer.status != AVAssetWriterStatusCompleted) {
        fprintf(stderr, "Writer finished with status %ld: %s\n",
                (long)writer.status, writer.error.localizedDescription.UTF8String);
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
        AVAssetTrack *vt = vTracks[0];
        dim = vt.naturalSize;
        fps = vt.nominalFrameRate;
    }

    unsigned long long fsize = [[[NSFileManager defaultManager] attributesOfItemAtPath:videoPath error:nil] fileSize];
    printf("INSPECT %s | duration=%.2fs | size=%dx%d | fps=%.2f | videoTracks=%lu | audioTracks=%lu | bytes=%llu\n",
           videoPath.lastPathComponent.UTF8String,
           duration,
           (int)dim.width,
           (int)dim.height,
           fps,
           (unsigned long)vTracks.count,
           (unsigned long)aTracks.count,
           fsize);

    if (outPreviewDir && outPreviewDir.length > 0) {
        [[NSFileManager defaultManager] createDirectoryAtPath:outPreviewDir withIntermediateDirectories:YES attributes:nil error:nil];
        AVAssetImageGenerator *gen = [AVAssetImageGenerator assetImageGeneratorWithAsset:asset];
        gen.appliesPreferredTrackTransform = YES;
        gen.requestedTimeToleranceBefore = kCMTimeZero;
        gen.requestedTimeToleranceAfter = kCMTimeZero;

        double times[4] = {
            fmax(0.5, duration * 0.07),
            duration * 0.34,
            duration * 0.68,
            fmax(0.5, duration * 0.93)
        };
        for (int i = 0; i < 4; i++) {
            double ts = fmin(times[i], fmax(0.1, duration - 0.2));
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
            } else {
                fprintf(stderr, "  Failed preview at %.1fs: %s\n", ts, err.localizedDescription.UTF8String);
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

        if ([mode isEqualToString:@"render"]) {
            return RenderReel(arg1, arg2);
        } else if ([mode isEqualToString:@"inspect"]) {
            return InspectReel(arg1, arg2);
        } else {
            fprintf(stderr, "Unknown mode: %s\n", mode.UTF8String);
            return 2;
        }
    }
}
