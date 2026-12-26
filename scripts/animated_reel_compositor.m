#import <Foundation/Foundation.h>
#import <AVFoundation/AVFoundation.h>
#import <CoreMedia/CoreMedia.h>
#import <CoreVideo/CoreVideo.h>
#import <CoreGraphics/CoreGraphics.h>
#import <CoreText/CoreText.h>
#import <ImageIO/ImageIO.h>
#import <AudioToolbox/AudioToolbox.h>
#import <UniformTypeIdentifiers/UniformTypeIdentifiers.h>
#include <math.h>
#include <string.h>

typedef NS_ENUM(NSInteger, SHAnimType) {
    SHAnimSlideUp = 0,
    SHAnimSlideRight,
    SHAnimSlideLeft,
    SHAnimPopScale,
    SHAnimPulseCta
};

typedef NS_ENUM(NSInteger, SHPhotoMode) {
    SHPhotoNone = 0,
    SHPhotoCardCenter,
    SHPhotoFullBleed
};

typedef NS_ENUM(NSInteger, SHWidgetType) {
    SHWidgetNone = 0,
    SHWidgetAtsSwitch,
    SHWidgetPfcGauge,
    SHWidgetVfdWave,
    SHWidgetQualityScan,
    SHWidgetTierSplit
};

@interface SHAnimLayer : NSObject
@property (nonatomic, assign) CGImageRef image;
@property (nonatomic, assign) double delay;
@property (nonatomic, assign) double enterDur;
@property (nonatomic, assign) SHAnimType anim;
@end

@implementation SHAnimLayer
- (void)dealloc {
    if (_image) CGImageRelease(_image);
}
@end

@interface SHAnimScene : NSObject
@property (nonatomic, assign) double duration;
@property (nonatomic, assign) double startTime;
@property (nonatomic, assign) BOOL isCta;
@property (nonatomic, assign) CGImageRef photoImage;
@property (nonatomic, assign) SHPhotoMode photoMode;
@property (nonatomic, assign) BOOL scanLaser;
@property (nonatomic, assign) SHWidgetType widget;
@property (nonatomic, strong) NSArray<SHAnimLayer *> *layers;
@end

@implementation SHAnimScene
- (void)dealloc {
    if (_photoImage) CGImageRelease(_photoImage);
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

static SHAnimType ParseAnim(NSString *s) {
    if ([s isEqualToString:@"slide_right"]) return SHAnimSlideRight;
    if ([s isEqualToString:@"slide_left"]) return SHAnimSlideLeft;
    if ([s isEqualToString:@"pop_scale"]) return SHAnimPopScale;
    if ([s isEqualToString:@"pulse_cta"]) return SHAnimPulseCta;
    return SHAnimSlideUp;
}

static SHPhotoMode ParsePhotoMode(NSString *s) {
    if ([s isEqualToString:@"card_center"]) return SHPhotoCardCenter;
    if ([s isEqualToString:@"full_bleed"]) return SHPhotoFullBleed;
    return SHPhotoNone;
}

static SHWidgetType ParseWidget(NSString *s) {
    if ([s isEqualToString:@"ats_switch"]) return SHWidgetAtsSwitch;
    if ([s isEqualToString:@"pfc_gauge"]) return SHWidgetPfcGauge;
    if ([s isEqualToString:@"vfd_wave"]) return SHWidgetVfdWave;
    if ([s isEqualToString:@"quality_scan"]) return SHWidgetQualityScan;
    if ([s isEqualToString:@"tier_split"]) return SHWidgetTierSplit;
    return SHWidgetNone;
}

static inline double Clamp01(double v) {
    if (v < 0.0) return 0.0;
    if (v > 1.0) return 1.0;
    return v;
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

static inline double EaseOutBack(double t) {
    t = Clamp01(t);
    double c1 = 1.70158;
    double c3 = c1 + 1.0;
    double u = t - 1.0;
    return 1.0 + c3 * u * u * u + c1 * u * u;
}

static void DrawCenteredLabel(CGContextRef ctx,
                              NSString *text,
                              CGPoint center,
                              CGFloat fontSize,
                              CGFloat r, CGFloat g, CGFloat b, CGFloat a) {
    CTFontRef font = CTFontCreateWithName(CFSTR("Helvetica-Bold"), fontSize, NULL);
    if (!font) return;
    CGColorSpaceRef cs = CGColorSpaceCreateDeviceRGB();
    CGFloat comps[4] = {r, g, b, a};
    CGColorRef col = CGColorCreate(cs, comps);
    NSDictionary *attrs = @{
        (__bridge NSString *)kCTFontAttributeName: (__bridge id)font,
        (__bridge NSString *)kCTForegroundColorAttributeName: (__bridge id)col
    };
    NSAttributedString *astr = [[NSAttributedString alloc] initWithString:text attributes:attrs];
    CTLineRef line = CTLineCreateWithAttributedString((__bridge CFAttributedStringRef)astr);
    CGRect bounds = CTLineGetBoundsWithOptions(line, kCTLineBoundsUseOpticalBounds);

    CGContextSaveGState(ctx);
    CGContextSetTextMatrix(ctx, CGAffineTransformIdentity);
    CGContextSetTextPosition(ctx, center.x - bounds.size.width * 0.5, center.y - bounds.size.height * 0.32);
    CTLineDraw(line, ctx);
    CGContextRestoreGState(ctx);

    CFRelease(line);
    CGColorRelease(col);
    CGColorSpaceRelease(cs);
    CFRelease(font);
}

static void DrawRoundedRectPath(CGContextRef ctx, CGRect rect, CGFloat radius) {
    CGFloat r = fmin(radius, fmin(rect.size.width * 0.5, rect.size.height * 0.5));
    CGFloat x0 = CGRectGetMinX(rect), x1 = CGRectGetMaxX(rect);
    CGFloat y0 = CGRectGetMinY(rect), y1 = CGRectGetMaxY(rect);
    CGContextBeginPath(ctx);
    CGContextMoveToPoint(ctx, x0 + r, y0);
    CGContextAddLineToPoint(ctx, x1 - r, y0);
    CGContextAddArcToPoint(ctx, x1, y0, x1, y0 + r, r);
    CGContextAddLineToPoint(ctx, x1, y1 - r);
    CGContextAddArcToPoint(ctx, x1, y1, x1 - r, y1, r);
    CGContextAddLineToPoint(ctx, x0 + r, y1);
    CGContextAddArcToPoint(ctx, x0, y1, x0, y1 - r, r);
    CGContextAddLineToPoint(ctx, x0, y0 + r);
    CGContextAddArcToPoint(ctx, x0, y0, x0 + r, y0, r);
    CGContextClosePath(ctx);
}

static void DrawAnimatedBackground(CGContextRef ctx, double t, double bpm, double width, double height) {
    // Base Deep Navy #0F233C
    CGContextSetRGBFillColor(ctx, 15.0/255.0, 35.0/255.0, 60.0/255.0, 1.0);
    CGContextFillRect(ctx, CGRectMake(0, 0, width, height));

    // Beat pulse
    double beatFrac = fmod(t * (bpm / 60.0), 1.0);
    double beatGlow = exp(-beatFrac * 5.0);

    // Subtle radial orange pulse in center
    CGColorSpaceRef cs = CGColorSpaceCreateDeviceRGB();
    CGFloat locs[2] = {0.0, 1.0};
    CGFloat cols[8] = {
        242.0/255.0, 101.0/255.0, 34.0/255.0, 0.05 + 0.07 * beatGlow,
        15.0/255.0, 35.0/255.0, 60.0/255.0, 0.0
    };
    CGGradientRef rad = CGGradientCreateWithColorComponents(cs, cols, locs, 2);
    CGContextDrawRadialGradient(ctx, rad, CGPointMake(width * 0.5, height * 0.5), 40.0,
                                CGPointMake(width * 0.5, height * 0.5), 760.0, 0);
    CGGradientRelease(rad);
    CGColorSpaceRelease(cs);

    // Scrolling engineering blueprint grid (64px)
    double step = 64.0;
    double shiftX = fmod(t * 18.0, step);
    double shiftY = fmod(t * 14.0, step);
    CGContextSetRGBStrokeColor(ctx, 1.0, 1.0, 1.0, 0.055);
    CGContextSetLineWidth(ctx, 1.0);
    for (double x = -step + shiftX; x < width + step; x += step) {
        CGContextMoveToPoint(ctx, x, 0);
        CGContextAddLineToPoint(ctx, x, height);
    }
    for (double y = -step + shiftY; y < height + step; y += step) {
        CGContextMoveToPoint(ctx, 0, y);
        CGContextAddLineToPoint(ctx, width, y);
    }
    CGContextStrokePath(ctx);

    // Animated Manhattan busbar traces along left & right edges
    CGContextSetRGBStrokeColor(ctx, 242.0/255.0, 101.0/255.0, 34.0/255.0, 0.24);
    CGContextSetLineWidth(ctx, 2.5);
    // Left trace
    CGPoint leftPts[4] = {{26, 220}, {26, 820}, {50, 860}, {50, 1740}};
    CGContextAddLines(ctx, leftPts, 4);
    // Right trace
    CGPoint rightPts[4] = {{width - 26, 1720}, {width - 26, 1080}, {width - 50, 1040}, {width - 50, 240}};
    CGContextAddLines(ctx, rightPts, 4);
    CGContextStrokePath(ctx);

    // Glowing pulse heads zipping along left & right traces
    double pL = fmod(t * 0.65, 1.0);
    double pyL = 220.0 + pL * 1520.0;
    double pxL = (pyL < 820.0) ? 26.0 : ((pyL < 860.0) ? (26.0 + (pyL - 820.0) * 0.6) : 50.0);
    CGContextSetRGBFillColor(ctx, 242.0/255.0, 101.0/255.0, 34.0/255.0, 0.95);
    CGContextFillEllipseInRect(ctx, CGRectMake(pxL - 6.0, pyL - 6.0, 12.0, 12.0));

    double pR = fmod(t * 0.65 + 0.45, 1.0);
    double pyR = 1720.0 - pR * 1480.0;
    double pxR = (pyR > 1080.0) ? (width - 26.0) : ((pyR > 1040.0) ? (width - 26.0 - (1080.0 - pyR) * 0.6) : (width - 50.0));
    CGContextFillEllipseInRect(ctx, CGRectMake(pxR - 6.0, pyR - 6.0, 12.0, 12.0));
}

static void DrawProceduralWidget(CGContextRef ctx,
                                 SHWidgetType widget,
                                 double localTime,
                                 double sceneDur,
                                 double bpm,
                                 double alpha) {
    if (widget == SHWidgetNone || alpha <= 0.001) return;

    CGRect box = CGRectMake(68, 620, 944, 620);
    double enter = EaseOutBack(localTime / 0.45);
    CGContextSaveGState(ctx);
    CGContextSetAlpha(ctx, alpha * Clamp01(localTime / 0.25));

    // Scale softly around center of widget box
    CGFloat cx = CGRectGetMidX(box);
    CGFloat cy = CGRectGetMidY(box);
    double sc = 0.88 + 0.12 * enter;
    CGContextTranslateCTM(ctx, cx, cy);
    CGContextScaleCTM(ctx, sc, sc);
    CGContextTranslateCTM(ctx, -cx, -cy);

    // Widget dark panel background
    DrawRoundedRectPath(ctx, box, 18.0);
    CGContextSetRGBFillColor(ctx, 11.0/255.0, 25.0/255.0, 44.0/255.0, 0.90);
    CGContextFillPath(ctx);

    DrawRoundedRectPath(ctx, box, 18.0);
    CGContextSetRGBStrokeColor(ctx, 242.0/255.0, 101.0/255.0, 34.0/255.0, 0.65);
    CGContextSetLineWidth(ctx, 3.0);
    CGContextStrokePath(ctx);

    if (widget == SHWidgetAtsSwitch) {
        // GRID (top-left) -> Switch -> LOAD (bottom) <- GEN (top-right)
        BOOL switched = (localTime >= 1.15);
        double armT = EaseInOutCubic((localTime - 0.90) / 0.45);
        CGRect gridBox = CGRectMake(140, 1060, 260, 110);
        CGRect genBox  = CGRectMake(680, 1060, 260, 110);
        CGRect loadBox = CGRectMake(380, 675, 320, 110);

        // Grid box (dims when transferred to generator)
        DrawRoundedRectPath(ctx, gridBox, 12.0);
        CGContextSetRGBFillColor(ctx, switched ? 0.15 : 0.95, switched ? 0.20 : 0.40, switched ? 0.28 : 0.13, switched ? 0.45 : 0.92);
        CGContextFillPath(ctx);
        DrawCenteredLabel(ctx, switched ? @"GRID OFF" : @"GRID ON", CGPointMake(CGRectGetMidX(gridBox), CGRectGetMidY(gridBox)), 30, 1, 1, 1, switched ? 0.5 : 1.0);

        // Gen box (lights up on transfer)
        DrawRoundedRectPath(ctx, genBox, 12.0);
        CGContextSetRGBFillColor(ctx, switched ? 0.95 : 0.15, switched ? 0.40 : 0.20, switched ? 0.13 : 0.28, switched ? 0.95 : 0.45);
        CGContextFillPath(ctx);
        DrawCenteredLabel(ctx, switched ? @"GEN ACTIVE" : @"GEN STANDBY", CGPointMake(CGRectGetMidX(genBox), CGRectGetMidY(genBox)), 28, 1, 1, 1, switched ? 1.0 : 0.55);

        // Load box (always powered except brief transfer moment)
        BOOL loadPowered = (localTime < 0.92 || localTime > 1.25);
        DrawRoundedRectPath(ctx, loadBox, 12.0);
        CGContextSetRGBFillColor(ctx, 19.0/255.0, 43.0/255.0, 74.0/255.0, 1.0);
        CGContextFillPath(ctx);
        DrawRoundedRectPath(ctx, loadBox, 12.0);
        CGContextSetRGBStrokeColor(ctx, 242.0/255.0, 101.0/255.0, 34.0/255.0, loadPowered ? 1.0 : 0.3);
        CGContextSetLineWidth(ctx, 4.0);
        CGContextStrokePath(ctx);
        DrawCenteredLabel(ctx, @"CRITICAL LOAD", CGPointMake(CGRectGetMidX(loadBox), CGRectGetMidY(loadBox)), 30, 1, 1, 1, 1);

        // Busbar lines
        CGPoint pivot = CGPointMake(540, 895);
        CGPoint leftTerm = CGPointMake(270, 1015);
        CGPoint rightTerm = CGPointMake(810, 1015);

        CGContextSetLineWidth(ctx, 7.0);
        // Left feeder
        CGContextSetRGBStrokeColor(ctx, switched ? 0.4 : 0.95, switched ? 0.45 : 0.40, switched ? 0.55 : 0.13, switched ? 0.35 : 0.95);
        CGContextMoveToPoint(ctx, 270, 1060);
        CGContextAddLineToPoint(ctx, leftTerm.x, leftTerm.y);
        CGContextStrokePath(ctx);
        // Right feeder
        CGContextSetRGBStrokeColor(ctx, switched ? 0.95 : 0.4, switched ? 0.40 : 0.45, switched ? 0.13 : 0.55, switched ? 0.95 : 0.35);
        CGContextMoveToPoint(ctx, 810, 1060);
        CGContextAddLineToPoint(ctx, rightTerm.x, rightTerm.y);
        CGContextStrokePath(ctx);
        // Bottom output
        CGContextSetRGBStrokeColor(ctx, 242.0/255.0, 101.0/255.0, 34.0/255.0, loadPowered ? 0.95 : 0.30);
        CGContextMoveToPoint(ctx, pivot.x, pivot.y);
        CGContextAddLineToPoint(ctx, 540, 785);
        CGContextStrokePath(ctx);

        // Rotating mechanical interlock arm
        double tipX = leftTerm.x + (rightTerm.x - leftTerm.x) * armT;
        double tipY = leftTerm.y - 36.0 * sin(M_PI * armT);
        CGContextSetRGBStrokeColor(ctx, 1.0, 1.0, 1.0, 1.0);
        CGContextSetLineWidth(ctx, 10.0);
        CGContextSetLineCap(ctx, kCGLineCapRound);
        CGContextMoveToPoint(ctx, pivot.x, pivot.y);
        CGContextAddLineToPoint(ctx, tipX, tipY);
        CGContextStrokePath(ctx);

        // Contact nodes
        CGContextSetRGBFillColor(ctx, 242.0/255.0, 101.0/255.0, 34.0/255.0, 1.0);
        CGContextFillEllipseInRect(ctx, CGRectMake(pivot.x - 13, pivot.y - 13, 26, 26));
        CGContextFillEllipseInRect(ctx, CGRectMake(leftTerm.x - 10, leftTerm.y - 10, 20, 20));
        CGContextFillEllipseInRect(ctx, CGRectMake(rightTerm.x - 10, rightTerm.y - 10, 20, 20));

        // Spark flash during transfer
        if (localTime > 0.92 && localTime < 1.32) {
            double flash = sin(M_PI * (localTime - 0.92) / 0.40);
            CGContextSetRGBFillColor(ctx, 242.0/255.0, 160.0/255.0, 50.0/255.0, 0.7 * flash);
            CGContextFillEllipseInRect(ctx, CGRectMake(pivot.x - 36 * flash, pivot.y - 36 * flash, 72 * flash, 72 * flash));
        }

        // Moving energy pulse dot along active line
        double pulse = fmod(localTime * 2.2, 1.0);
        if (!switched) {
            double px = leftTerm.x + (pivot.x - leftTerm.x) * pulse;
            double py = leftTerm.y + (pivot.y - leftTerm.y) * pulse;
            CGContextSetRGBFillColor(ctx, 1.0, 1.0, 1.0, 0.95);
            CGContextFillEllipseInRect(ctx, CGRectMake(px - 8, py - 8, 16, 16));
        } else {
            double px = rightTerm.x + (pivot.x - rightTerm.x) * pulse;
            double py = rightTerm.y + (pivot.y - rightTerm.y) * pulse;
            CGContextSetRGBFillColor(ctx, 1.0, 1.0, 1.0, 0.95);
            CGContextFillEllipseInRect(ctx, CGRectMake(px - 8, py - 8, 16, 16));
        }
        DrawCenteredLabel(ctx, @"MECHANICAL & ELECTRICAL INTERLOCK", CGPointMake(540, 646), 19, 0.80, 0.85, 0.92, 0.90);

    } else if (widget == SHWidgetPfcGauge) {
        // Large animated Power Factor (cos φ) gauge arc + 6 capacitor bank step indicators (C1..C6)
        CGPoint dialC = CGPointMake(540, 900);
        double rad = 195.0;
        double startAng = M_PI * 1.12; // ~202 deg (left-lower)
        double sweep = -M_PI * 1.24;   // clockwise ~223 deg to right-lower
        double fillFrac = EaseOutCubic(Clamp01((localTime - 0.15) / 1.45));
        double normFill = Clamp01(fillFrac);
        double pfVal = 0.72 + 0.27 * normFill;

        // Background track arc
        CGContextSetRGBStrokeColor(ctx, 1.0, 1.0, 1.0, 0.14);
        CGContextSetLineWidth(ctx, 22.0);
        CGContextSetLineCap(ctx, kCGLineCapRound);
        CGContextAddArc(ctx, dialC.x, dialC.y, rad, startAng, startAng + sweep, 1);
        CGContextStrokePath(ctx);

        // Active arc transitioning from safety orange (#F26522) toward healthy green at high PF
        double curAng = startAng + sweep * (0.10 + 0.88 * normFill);
        double gBlend = Clamp01((normFill - 0.55) / 0.45);
        CGFloat arcR = (CGFloat)(242.0/255.0 + (0.18 - 242.0/255.0) * gBlend);
        CGFloat arcG = (CGFloat)(101.0/255.0 + (0.78 - 101.0/255.0) * gBlend);
        CGFloat arcB = (CGFloat)(34.0/255.0  + (0.44 - 34.0/255.0)  * gBlend);
        CGContextSetRGBStrokeColor(ctx, arcR, arcG, arcB, 0.96);
        CGContextSetLineWidth(ctx, 22.0);
        CGContextAddArc(ctx, dialC.x, dialC.y, rad, startAng, curAng, 1);
        CGContextStrokePath(ctx);

        // Tick marks
        CGContextSetRGBStrokeColor(ctx, 1.0, 1.0, 1.0, 0.45);
        CGContextSetLineWidth(ctx, 3.0);
        for (int i = 0; i <= 12; i++) {
            double a = startAng + sweep * ((double)i / 12.0);
            CGContextMoveToPoint(ctx, dialC.x + cos(a) * (rad - 34), dialC.y + sin(a) * (rad - 34));
            CGContextAddLineToPoint(ctx, dialC.x + cos(a) * (rad - 18), dialC.y + sin(a) * (rad - 18));
        }
        CGContextStrokePath(ctx);

        // Rotating needle
        CGContextSetRGBStrokeColor(ctx, 1.0, 1.0, 1.0, 0.95);
        CGContextSetLineWidth(ctx, 7.0);
        CGContextMoveToPoint(ctx, dialC.x, dialC.y);
        CGContextAddLineToPoint(ctx, dialC.x + cos(curAng) * (rad - 52), dialC.y + sin(curAng) * (rad - 52));
        CGContextStrokePath(ctx);
        CGContextSetRGBFillColor(ctx, 242.0/255.0, 101.0/255.0, 34.0/255.0, 1.0);
        CGContextFillEllipseInRect(ctx, CGRectMake(dialC.x - 16, dialC.y - 16, 32, 32));

        // 6 capacitor bank step indicator tiles (C1..C6) arranged horizontally around y = 1125
        const CGFloat tileW = 92.0;
        const CGFloat tileH = 46.0;
        const CGFloat tileGap = 16.0;
        const CGFloat totalW = 6.0 * tileW + 5.0 * tileGap;
        const CGFloat startX = 540.0 - totalW * 0.5;
        const CGFloat tileY = 1125.0;
        for (int i = 0; i < 6; i++) {
            CGFloat tx = startX + (CGFloat)i * (tileW + tileGap);
            CGRect tileRect = CGRectMake(tx, tileY, tileW, tileH);
            BOOL active = (normFill >= ((double)(i + 1) / 6.5));

            DrawRoundedRectPath(ctx, tileRect, 8.0);
            if (active) {
                CGContextSetRGBFillColor(ctx, 242.0/255.0, 101.0/255.0, 34.0/255.0, 0.95);
                CGContextFillPath(ctx);
            } else {
                CGContextSetRGBFillColor(ctx, 1.0, 1.0, 1.0, 0.10);
                CGContextFillPath(ctx);
                DrawRoundedRectPath(ctx, tileRect, 8.0);
                CGContextSetRGBStrokeColor(ctx, 1.0, 1.0, 1.0, 0.25);
                CGContextSetLineWidth(ctx, 2.0);
                CGContextStrokePath(ctx);
            }
            NSString *stepLbl = [NSString stringWithFormat:@"C%d", i + 1];
            DrawCenteredLabel(ctx, stepLbl, CGPointMake(CGRectGetMidX(tileRect), CGRectGetMidY(tileRect)), 22, 1, 1, 1, active ? 1.0 : 0.45);
        }

        DrawCenteredLabel(ctx, [NSString stringWithFormat:@"cos φ %.2f", pfVal], CGPointMake(dialC.x, dialC.y - 82.0), 46, 1, 1, 1, 1);
        DrawCenteredLabel(ctx, @"POWER FACTOR CORRECTION", CGPointMake(dialC.x, dialC.y - 135.0), 22, 0.95, 0.40, 0.13, 1);

    } else if (widget == SHWidgetVfdWave) {
        // Live animated 3-phase VFD oscilloscope + L1/L2/L3 frequency ramp bars
        CGRect scope = CGRectMake(110, 790, 860, 330);
        DrawRoundedRectPath(ctx, scope, 12.0);
        CGContextSetRGBFillColor(ctx, 7.0/255.0, 17.0/255.0, 31.0/255.0, 0.95);
        CGContextFillPath(ctx);
        DrawRoundedRectPath(ctx, scope, 12.0);
        CGContextSetRGBStrokeColor(ctx, 1.0, 1.0, 1.0, 0.18);
        CGContextSetLineWidth(ctx, 2.0);
        CGContextStrokePath(ctx);

        // Center zero line
        CGContextSetRGBStrokeColor(ctx, 1.0, 1.0, 1.0, 0.16);
        CGContextMoveToPoint(ctx, CGRectGetMinX(scope), CGRectGetMidY(scope));
        CGContextAddLineToPoint(ctx, CGRectGetMaxX(scope), CGRectGetMidY(scope));
        CGContextStrokePath(ctx);

        double ramp = Clamp01((localTime - 0.10) / 1.40);
        double freqMult = 0.012 + 0.022 * ramp;
        double phaseShift = localTime * 8.5;
        double amp = 95.0 * (0.35 + 0.65 * EaseOutCubic(ramp));

        // 3 phases
        double phaseOffsets[3] = {0.0, 2.094, 4.188};
        CGFloat pCols[3][4] = {
            {0.95f, 0.40f, 0.13f, 1.0f},
            {1.00f, 1.00f, 1.00f, 0.72f},
            {0.38f, 0.72f, 0.98f, 0.75f}
        };
        for (int p = 0; p < 3; p++) {
            CGContextSetRGBStrokeColor(ctx, pCols[p][0], pCols[p][1], pCols[p][2], pCols[p][3]);
            CGContextSetLineWidth(ctx, p == 0 ? 5.5 : 3.2);
            CGContextBeginPath(ctx);
            for (int x = 0; x <= 840; x += 8) {
                double xx = CGRectGetMinX(scope) + 10.0 + (double)x;
                double yy = CGRectGetMidY(scope) + sin((double)x * freqMult - phaseShift + phaseOffsets[p]) * amp;
                if (x == 0) CGContextMoveToPoint(ctx, xx, yy);
                else CGContextAddLineToPoint(ctx, xx, yy);
            }
            CGContextStrokePath(ctx);
        }

        // Top-right live Hz readout
        int hz = (int)llround(10.0 + 40.0 * ramp);
        DrawCenteredLabel(ctx, [NSString stringWithFormat:@"VFD OUTPUT: %d.0 Hz", hz], CGPointMake(540, 1165), 32, 0.95, 0.40, 0.13, 1);

        // 3 animated phase bars L1 L2 L3 at bottom
        NSArray *lbls = @[@"L1", @"L2", @"L3"];
        for (int i = 0; i < 3; i++) {
            double bx = 220.0 + (double)i * 250.0;
            double barPct = 0.55 + 0.40 * (0.5 + 0.5 * sin(localTime * 7.0 + i * 2.094));
            CGRect bg = CGRectMake(bx, 665, 140, 24);
            DrawRoundedRectPath(ctx, bg, 6.0);
            CGContextSetRGBFillColor(ctx, 1.0, 1.0, 1.0, 0.15);
            CGContextFillPath(ctx);
            CGRect fg = CGRectMake(bx, 665, 140.0 * barPct, 24);
            DrawRoundedRectPath(ctx, fg, 6.0);
            CGContextSetRGBFillColor(ctx, 242.0/255.0, 101.0/255.0, 34.0/255.0, 0.95);
            CGContextFillPath(ctx);
            DrawCenteredLabel(ctx, lbls[i], CGPointMake(bx + 70, 712), 24, 1, 1, 1, 0.9);
        }

    } else if (widget == SHWidgetQualityScan) {
        // Animated blueprint inspection reticle + 0->100% QA progress bar + 3 status LEDs
        double qaPct = EaseOutCubic(Clamp01((localTime - 0.15) / 1.50));
        // Concentric target rings
        CGPoint tc = CGPointMake(540, 985);
        double pulseR = 120.0 + 18.0 * sin(localTime * 6.0);
        CGContextSetRGBStrokeColor(ctx, 242.0/255.0, 101.0/255.0, 34.0/255.0, 0.85);
        CGContextSetLineWidth(ctx, 3.5);
        CGContextStrokeEllipseInRect(ctx, CGRectMake(tc.x - pulseR, tc.y - pulseR, pulseR * 2, pulseR * 2));
        CGContextSetRGBStrokeColor(ctx, 1.0, 1.0, 1.0, 0.35);
        CGContextSetLineWidth(ctx, 2.0);
        CGContextStrokeEllipseInRect(ctx, CGRectMake(tc.x - 165, tc.y - 165, 330, 330));

        // Locking corner brackets
        double br = 205.0 - 40.0 * EaseOutBack(Clamp01(localTime / 0.65));
        double bl = 34.0;
        CGContextSetRGBStrokeColor(ctx, 1.0, 1.0, 1.0, 0.95);
        CGContextSetLineWidth(ctx, 5.0);
        // Top-left
        CGContextMoveToPoint(ctx, tc.x - br, tc.y + br - bl); CGContextAddLineToPoint(ctx, tc.x - br, tc.y + br); CGContextAddLineToPoint(ctx, tc.x - br + bl, tc.y + br);
        // Top-right
        CGContextMoveToPoint(ctx, tc.x + br - bl, tc.y + br); CGContextAddLineToPoint(ctx, tc.x + br, tc.y + br); CGContextAddLineToPoint(ctx, tc.x + br, tc.y + br - bl);
        // Bottom-left
        CGContextMoveToPoint(ctx, tc.x - br, tc.y - br + bl); CGContextAddLineToPoint(ctx, tc.x - br, tc.y - br); CGContextAddLineToPoint(ctx, tc.x - br + bl, tc.y - br);
        // Bottom-right
        CGContextMoveToPoint(ctx, tc.x + br - bl, tc.y - br); CGContextAddLineToPoint(ctx, tc.x + br, tc.y - br); CGContextAddLineToPoint(ctx, tc.x + br, tc.y - br + bl);
        CGContextStrokePath(ctx);

        int pctInt = (int)llround(qaPct * 100.0);
        DrawCenteredLabel(ctx, [NSString stringWithFormat:@"%d%%", pctInt], CGPointMake(tc.x, tc.y + 8), 64, 1, 1, 1, 1);
        DrawCenteredLabel(ctx, @"QA PASSED", CGPointMake(tc.x, tc.y - 46), 24, 0.95, 0.40, 0.13, 1);

        // QA Progress bar
        CGRect pBg = CGRectMake(140, 745, 800, 26);
        DrawRoundedRectPath(ctx, pBg, 8.0);
        CGContextSetRGBFillColor(ctx, 1.0, 1.0, 1.0, 0.16);
        CGContextFillPath(ctx);
        CGRect pFg = CGRectMake(140, 745, 800.0 * qaPct, 26);
        DrawRoundedRectPath(ctx, pFg, 8.0);
        CGContextSetRGBFillColor(ctx, 242.0/255.0, 101.0/255.0, 34.0/255.0, 1.0);
        CGContextFillPath(ctx);

        // 3 status LEDs
        NSArray *checks = @[@"INSULATION", @"CONTINUITY", @"AS-BUILT"];
        for (int c = 0; c < 3; c++) {
            double cxPos = 250.0 + (double)c * 290.0;
            BOOL lit = (qaPct >= ((double)(c + 1) * 0.30));
            CGContextSetRGBFillColor(ctx, lit ? 0.95 : 0.3, lit ? 0.40 : 0.35, lit ? 0.13 : 0.42, lit ? 1.0 : 0.4);
            CGContextFillEllipseInRect(ctx, CGRectMake(cxPos - 105, 672, 22, 22));
            DrawCenteredLabel(ctx, checks[c], CGPointMake(cxPos + 14, 683), 22, 1, 1, 1, lit ? 1.0 : 0.45);
        }

    } else if (widget == SHWidgetTierSplit) {
        // Dual-tier rising animated comparison bars (Tier 1 Orange vs Tier 2 White)
        double bar1 = EaseOutBack(Clamp01((localTime - 0.15) / 0.85));
        double bar2 = EaseOutBack(Clamp01((localTime - 0.45) / 0.85));

        // Vertical divider with pulsing diamond
        CGContextSetRGBStrokeColor(ctx, 1.0, 1.0, 1.0, 0.25);
        CGContextSetLineWidth(ctx, 2.0);
        CGContextMoveToPoint(ctx, 540, 670);
        CGContextAddLineToPoint(ctx, 540, 1185);
        CGContextStrokePath(ctx);

        // Tier 1 block (right side for RTL visual weight, or left/right clean balance)
        double h1 = 300.0 * Clamp01(bar1);
        CGRect r1 = CGRectMake(140, 740, 320, fmax(16.0, h1));
        DrawRoundedRectPath(ctx, r1, 14.0);
        CGContextSetRGBFillColor(ctx, 242.0/255.0, 101.0/255.0, 34.0/255.0, 0.92);
        CGContextFillPath(ctx);
        DrawCenteredLabel(ctx, @"TIER 1", CGPointMake(300, 740 + h1 * 0.5 + 24), 40, 1, 1, 1, Clamp01(bar1));
        DrawCenteredLabel(ctx, @"HEAVY DUTY", CGPointMake(300, 740 + h1 * 0.5 - 24), 24, 1, 1, 1, Clamp01(bar1));
        DrawCenteredLabel(ctx, @"100% GENUINE", CGPointMake(300, 686), 22, 0.95, 0.40, 0.13, 1);

        // Tier 2 block
        double h2 = 300.0 * Clamp01(bar2);
        CGRect r2 = CGRectMake(620, 740, 320, fmax(16.0, h2));
        DrawRoundedRectPath(ctx, r2, 14.0);
        CGContextSetRGBFillColor(ctx, 1.0, 1.0, 1.0, 0.92);
        CGContextFillPath(ctx);
        DrawCenteredLabel(ctx, @"TIER 2", CGPointMake(780, 740 + h2 * 0.5 + 24), 40, 0.06, 0.14, 0.24, Clamp01(bar2));
        DrawCenteredLabel(ctx, @"ECONOMIC", CGPointMake(780, 740 + h2 * 0.5 - 24), 24, 0.06, 0.14, 0.24, Clamp01(bar2));
        DrawCenteredLabel(ctx, @"100% GENUINE", CGPointMake(780, 686), 22, 1, 1, 1, 0.9);
    }

    CGContextRestoreGState(ctx);
}

static void DrawSceneIntoContext(CGContextRef ctx,
                                 SHAnimScene *scene,
                                 double globalTime,
                                 double localTime,
                                 double bpm,
                                 double width,
                                 double height,
                                 CGImageRef headerOverlay,
                                 double layerAlpha) {
    if (!scene || layerAlpha <= 0.001) return;

    CGContextSaveGState(ctx);
    CGContextSetAlpha(ctx, layerAlpha);

    // 1. Animated blueprint grid + busbar traces
    DrawAnimatedBackground(ctx, globalTime, bpm, width, height);

    double prog = scene.duration > 0.0 ? Clamp01(localTime / scene.duration) : 0.0;

    // 2. Photo rendering (either full_bleed dimmed backdrop or framed center viewport)
    if (scene.photoImage && scene.photoMode == SHPhotoFullBleed) {
        double iw = (double)CGImageGetWidth(scene.photoImage);
        double ih = (double)CGImageGetHeight(scene.photoImage);
        if (iw > 0.0 && ih > 0.0) {
            double baseScale = fmax(width / iw, height / ih);
            double scaleF = 1.04 + 0.10 * prog;
            double drawW = iw * baseScale * scaleF;
            double drawH = ih * baseScale * scaleF;
            CGContextSaveGState(ctx);
            CGContextSetAlpha(ctx, layerAlpha * (scene.isCta ? 0.24 : 0.42));
            CGContextDrawImage(ctx, CGRectMake((width - drawW) * 0.5, (height - drawH) * 0.5, drawW, drawH), scene.photoImage);
            CGContextRestoreGState(ctx);
        }
    } else if (scene.photoImage && scene.photoMode == SHPhotoCardCenter) {
        double enter = EaseOutBack(Clamp01(localTime / 0.42));
        CGRect vp = CGRectMake(68, 620, 944, 620);
        CGContextSaveGState(ctx);
        CGContextSetAlpha(ctx, layerAlpha * Clamp01(localTime / 0.20));
        double cx = CGRectGetMidX(vp), cy = CGRectGetMidY(vp);
        double sc = 0.88 + 0.12 * enter;
        CGContextTranslateCTM(ctx, cx, cy);
        CGContextScaleCTM(ctx, sc, sc);
        CGContextTranslateCTM(ctx, -cx, -cy);

        // Clip to rounded photo viewport
        CGContextSaveGState(ctx);
        DrawRoundedRectPath(ctx, vp, 18.0);
        CGContextClip(ctx);

        double iw = (double)CGImageGetWidth(scene.photoImage);
        double ih = (double)CGImageGetHeight(scene.photoImage);
        double baseScale = fmax(vp.size.width / iw, vp.size.height / ih);
        double zoom = 1.04 + 0.11 * prog;
        double dw = iw * baseScale * zoom;
        double dh = ih * baseScale * zoom;
        CGContextDrawImage(ctx, CGRectMake(cx - dw * 0.5, cy - dh * 0.5, dw, dh), scene.photoImage);

        // Subtle dark vignette inside viewport
        CGContextSetRGBFillColor(ctx, 15.0/255.0, 35.0/255.0, 60.0/255.0, 0.18);
        CGContextFillRect(ctx, vp);

        // Glowing orange laser scan beam sweeping vertically across photo
        if (scene.scanLaser) {
            double scanFrac = fmod(localTime * 0.72, 1.0);
            double sy = CGRectGetMaxY(vp) - scanFrac * vp.size.height;
            CGContextSetRGBFillColor(ctx, 242.0/255.0, 101.0/255.0, 34.0/255.0, 0.16);
            CGContextFillRect(ctx, CGRectMake(vp.origin.x, sy, vp.size.width, 44.0));
            CGContextSetRGBFillColor(ctx, 242.0/255.0, 101.0/255.0, 34.0/255.0, 0.95);
            CGContextFillRect(ctx, CGRectMake(vp.origin.x, sy - 2.0, vp.size.width, 4.0));
        }
        CGContextRestoreGState(ctx);

        // Crisp orange border around photo viewport
        DrawRoundedRectPath(ctx, vp, 18.0);
        CGContextSetRGBStrokeColor(ctx, 242.0/255.0, 101.0/255.0, 34.0/255.0, 0.90);
        CGContextSetLineWidth(ctx, 4.0);
        CGContextStrokePath(ctx);

        CGContextRestoreGState(ctx);
    }

    // 3. Procedural animated vector widget (if any)
    if (scene.widget != SHWidgetNone) {
        DrawProceduralWidget(ctx, scene.widget, localTime, scene.duration, bpm, layerAlpha);
    }

    // 4. Independent kinetic HTML sprite layers
    double beatFrac = fmod(globalTime * (bpm / 60.0), 1.0);
    double beatPulse = exp(-beatFrac * 6.0);

    for (SHAnimLayer *layer in scene.layers) {
        if (!layer.image) continue;
        double tL = localTime - layer.delay;
        if (tL < 0.0) continue;
        double eDur = layer.enterDur > 0.0 ? layer.enterDur : 0.34;
        double u = Clamp01(tL / eDur);
        double a = layerAlpha * EaseOutCubic(u);

        CGContextSaveGState(ctx);
        CGContextSetAlpha(ctx, a);

        if (layer.anim == SHAnimSlideUp) {
            double dy = -56.0 * (1.0 - EaseOutBack(u));
            CGContextDrawImage(ctx, CGRectMake(0, dy, width, height), layer.image);
        } else if (layer.anim == SHAnimSlideRight) {
            double dx = 140.0 * (1.0 - EaseOutCubic(u));
            CGContextDrawImage(ctx, CGRectMake(dx, 0, width, height), layer.image);
        } else if (layer.anim == SHAnimSlideLeft) {
            double dx = -140.0 * (1.0 - EaseOutCubic(u));
            CGContextDrawImage(ctx, CGRectMake(dx, 0, width, height), layer.image);
        } else if (layer.anim == SHAnimPopScale || layer.anim == SHAnimPulseCta) {
            double sc = 0.78 + 0.22 * EaseOutBack(u);
            if (layer.anim == SHAnimPulseCta && u >= 1.0) {
                sc = 1.0 + 0.022 * beatPulse;
            }
            double px = width * 0.5;
            double py = (layer.anim == SHAnimPulseCta) ? 490.0 : height * 0.5;
            CGContextTranslateCTM(ctx, px, py);
            CGContextScaleCTM(ctx, sc, sc);
            CGContextTranslateCTM(ctx, -px, -py);
            CGContextDrawImage(ctx, CGRectMake(0, 0, width, height), layer.image);
        }

        CGContextRestoreGState(ctx);
    }

    // 5. Persistent header bar (hidden on CTA end card)
    if (!scene.isCta && headerOverlay) {
        CGContextSaveGState(ctx);
        CGContextSetAlpha(ctx, layerAlpha);
        CGContextDrawImage(ctx, CGRectMake(0, 0, width, height), headerOverlay);
        CGContextRestoreGState(ctx);
    }

    CGContextRestoreGState(ctx);
}

static void SynthesizeBeatAudio(float *outStereo,
                                NSInteger startFrame,
                                NSInteger frameCount,
                                double sampleRate,
                                double totalDuration,
                                double bpm,
                                NSInteger musicSeed,
                                NSArray<NSNumber *> *transitionTimes,
                                NSArray<NSNumber *> *popTimes) {
    static const double kRoots[5][4] = {
        {73.42, 65.41, 58.27, 65.41}, // D2
        {65.41, 58.27, 51.91, 58.27}, // C2
        {82.41, 73.42, 65.41, 73.42}, // E2
        {69.30, 61.74, 55.00, 61.74}, // C#2
        {77.78, 69.30, 61.74, 69.30}  // Eb2
    };
    NSInteger sIdx = (musicSeed % 5 + 5) % 5;
    double beatDur = 60.0 / bpm;
    double sixteenth = beatDur * 0.25;
    static const double kArp[8] = {2.0, 3.0, 2.378, 4.0, 3.0, 2.378, 3.564, 4.0};

    for (NSInteger i = 0; i < frameCount; i++) {
        NSInteger s = startFrame + i;
        double t = (double)s / sampleRate;

        double envIn = Clamp01(t / 0.15);
        double envOut = Clamp01((totalDuration - t) / 0.65);
        double masterEnv = envIn * envOut;

        double beatPos = t / beatDur;
        NSInteger beatInt = (NSInteger)floor(beatPos);
        double beatFrac = beatPos - (double)beatInt;
        NSInteger chordIdx = (beatInt / 4) % 4;
        double root = kRoots[sIdx][chordIdx];

        // 1. Punchy 124 BPM kick (135 Hz -> 44 Hz sweep)
        double kickFreq = 44.0 + 91.0 * exp(-beatFrac * 18.0);
        double kick = sin(2.0 * M_PI * kickFreq * (beatFrac * beatDur)) * exp(-beatFrac * 7.0) * 0.42;

        // 2. Snappy snare/clap on beats 2 & 4
        uint32_t hash = (uint32_t)(s * 1103515245u + 12345u);
        double noise = ((double)(hash & 0xFFFF) / 32768.0) - 1.0;
        double snare = ((beatInt % 2) == 1) ? (noise * 0.22 + sin(2.0 * M_PI * 195.0 * t) * 0.10) * exp(-beatFrac * 14.0) : 0.0;

        // 3. Crisp 16th-note hi-hat
        double sixFrac = fmod(t, sixteenth) / sixteenth;
        double hat = noise * 0.055 * exp(-sixFrac * 24.0);

        // 4. Driving off-beat synth bass + energetic arpeggio
        double sidechain = 0.35 + 0.65 * Clamp01(beatFrac * 2.5);
        double bass = (sin(2.0 * M_PI * root * t) + 0.35 * sin(2.0 * M_PI * root * 2.0 * t)) * 0.22 * sidechain;

        NSInteger eighthIdx = (NSInteger)(t / (beatDur * 0.5));
        double eighthFrac = fmod(t, beatDur * 0.5) / (beatDur * 0.5);
        double arpF = root * 2.0 * kArp[(eighthIdx + sIdx) % 8];
        double arp = (sin(2.0 * M_PI * arpF * t) + 0.28 * sin(2.0 * M_PI * arpF * 2.0 * t)) * 0.11 * exp(-eighthFrac * 5.5);

        // 5. Transition whoosh + sub-impact
        double transFx = 0.0;
        for (NSNumber *tr in transitionTimes) {
            double dt = t - tr.doubleValue;
            if (dt > -0.22 && dt < 0.25) {
                double wEnv = exp(-(dt * dt) / 0.010);
                double sweep = sin(2.0 * M_PI * (160.0 + (dt + 0.22) * 520.0) * t);
                transFx += (sweep * 0.55 + noise * 0.45) * 0.14 * wEnv;
            }
        }

        // 6. Subtle kinetic pop tick on layer entrances
        double popFx = 0.0;
        for (NSNumber *pt in popTimes) {
            double dt = t - pt.doubleValue;
            if (dt >= 0.0 && dt < 0.045) {
                popFx += sin(2.0 * M_PI * (920.0 - dt * 6000.0) * dt) * exp(-dt * 75.0) * 0.09;
            }
        }

        double pan = ((eighthIdx % 2) == 0) ? 0.62 : 0.38;
        double left = (kick + snare + hat + bass + arp * (1.0 - pan * 0.45) + transFx + popFx) * masterEnv;
        double right = (kick + snare + hat + bass + arp * (0.55 + pan * 0.45) + transFx + popFx) * masterEnv;

        outStereo[i * 2] = (float)(tanh(left * 1.1) * 0.52);
        outStereo[i * 2 + 1] = (float)(tanh(right * 1.1) * 0.52);
    }
}

static int RenderAnimatedReel(NSString *manifestPath, NSString *outputPath) {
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
    NSInteger musicSeed = [manifest[@"musicSeed"] integerValue];
    CGImageRef headerOverlay = LoadCGImageFromPath(manifest[@"headerOverlay"]);

    NSArray *rawScenes = manifest[@"scenes"];
    if (![rawScenes isKindOfClass:[NSArray class]] || rawScenes.count == 0) {
        fprintf(stderr, "Manifest has no scenes\n");
        if (headerOverlay) CGImageRelease(headerOverlay);
        return 1;
    }

    NSMutableArray<SHAnimScene *> *scenes = [NSMutableArray arrayWithCapacity:rawScenes.count];
    NSMutableArray<NSNumber *> *transitionTimes = [NSMutableArray array];
    NSMutableArray<NSNumber *> *popTimes = [NSMutableArray array];
    double cursor = 0.0;

    for (NSUInteger i = 0; i < rawScenes.count; i++) {
        NSDictionary *d = rawScenes[i];
        SHAnimScene *sc = [[SHAnimScene alloc] init];
        sc.duration = [d[@"duration"] doubleValue] ?: 2.8;
        sc.startTime = cursor;
        sc.isCta = [d[@"isCta"] boolValue];
        sc.photoImage = LoadCGImageFromPath(d[@"photo"]);
        sc.photoMode = ParsePhotoMode(d[@"photoMode"]);
        sc.scanLaser = [d[@"scanLaser"] boolValue];
        sc.widget = ParseWidget(d[@"widget"]);

        NSMutableArray<SHAnimLayer *> *layerArr = [NSMutableArray array];
        for (NSDictionary *ld in (d[@"layers"] ?: @[])) {
            SHAnimLayer *al = [[SHAnimLayer alloc] init];
            al.image = LoadCGImageFromPath(ld[@"image"]);
            al.delay = [ld[@"delay"] doubleValue];
            al.enterDur = [ld[@"enterDur"] doubleValue] ?: 0.34;
            al.anim = ParseAnim(ld[@"anim"]);
            [layerArr addObject:al];
            if (al.delay > 0.05) {
                [popTimes addObject:@(cursor + al.delay)];
            }
        }
        sc.layers = layerArr;
        [scenes addObject:sc];
        cursor += sc.duration;
        if (i + 1 < rawScenes.count) {
            [transitionTimes addObject:@(cursor)];
        }
    }

    double totalDuration = cursor;
    NSInteger totalVideoFrames = (NSInteger)llround(totalDuration * (double)fps);
    double transitionDuration = 0.28;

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
            AVVideoAverageBitRateKey: @8500000,
            AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel,
            AVVideoExpectedSourceFrameRateKey: @(fps),
            AVVideoMaxKeyFrameIntervalKey: @(fps)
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
        if (headerOverlay) CGImageRelease(headerOverlay);
        return 1;
    }
    [writer addInput:videoInput];
    [writer addInput:audioInput];

    if (![writer startWriting]) {
        fprintf(stderr, "startWriting failed: %s\n", writer.error.localizedDescription.UTF8String);
        if (headerOverlay) CGImageRelease(headerOverlay);
        return 1;
    }
    [writer startSessionAtSourceTime:kCMTimeZero];

    dispatch_group_t group = dispatch_group_create();
    dispatch_queue_t videoQueue = dispatch_queue_create("com.sh.anim.video", DISPATCH_QUEUE_SERIAL);
    dispatch_queue_t audioQueue = dispatch_queue_create("com.sh.anim.audio", DISPATCH_QUEUE_SERIAL);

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
                    CGColorSpaceRelease(cs);
                    CVPixelBufferUnlockBaseAddress(px, 0);
                    CVPixelBufferRelease(px);
                    videoFinished = YES;
                    [videoInput markAsFinished];
                    dispatch_group_leave(group);
                    break;
                }

                NSUInteger activeIdx = scenes.count - 1;
                for (NSUInteger i = 0; i < scenes.count; i++) {
                    SHAnimScene *s = scenes[i];
                    if (t >= s.startTime && t < s.startTime + s.duration) {
                        activeIdx = i;
                        break;
                    }
                }
                SHAnimScene *cur = scenes[activeIdx];
                double curLocal = t - cur.startTime;

                BOOL inTrans = NO;
                double transT = 0.0;
                if (activeIdx + 1 < scenes.count) {
                    double rem = (cur.startTime + cur.duration) - t;
                    if (rem <= transitionDuration && rem >= 0.0) {
                        inTrans = YES;
                        transT = 1.0 - (rem / transitionDuration);
                    }
                }

                if (!inTrans) {
                    DrawSceneIntoContext(ctx, cur, t, curLocal, bpm, (double)width, (double)height, headerOverlay, 1.0);
                } else {
                    double easedT = EaseInOutCubic(transT);
                    SHAnimScene *nxt = scenes[activeIdx + 1];
                    DrawSceneIntoContext(ctx, cur, t, curLocal, bpm, (double)width, (double)height, headerOverlay, 1.0 - easedT);
                    DrawSceneIntoContext(ctx, nxt, t, transT * transitionDuration, bpm, (double)width, (double)height, headerOverlay, easedT);

                    // Diagonal orange shutter wipe bar
                    double wipeX = -240.0 + easedT * ((double)width + 480.0);
                    CGContextSaveGState(ctx);
                    CGContextBeginPath(ctx);
                    CGContextMoveToPoint(ctx, wipeX, 0);
                    CGContextAddLineToPoint(ctx, wipeX + 54.0, 0);
                    CGContextAddLineToPoint(ctx, wipeX + 234.0, (double)height);
                    CGContextAddLineToPoint(ctx, wipeX + 180.0, (double)height);
                    CGContextClosePath(ctx);
                    CGContextSetRGBFillColor(ctx, 242.0/255.0, 101.0/255.0, 34.0/255.0, 0.92 * sin(M_PI * transT));
                    CGContextFillPath(ctx);
                    CGContextRestoreGState(ctx);
                }

                // Animated top progress bar
                double totalProg = Clamp01(t / totalDuration);
                CGContextSetRGBFillColor(ctx, 1.0, 1.0, 1.0, 0.18);
                CGContextFillRect(ctx, CGRectMake(0.0, (double)height - 10.0, (double)width, 10.0));
                CGContextSetRGBFillColor(ctx, 242.0/255.0, 101.0/255.0, 34.0/255.0, 1.0);
                CGContextFillRect(ctx, CGRectMake(0.0, (double)height - 10.0, (double)width * totalProg, 10.0));

                CGContextRelease(ctx);
                CGColorSpaceRelease(cs);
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

    NSInteger totalAudioFrames = (NSInteger)llround(totalDuration * sampleRate);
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
                SynthesizeBeatAudio((float *)pcmPtr, audioCursor, chunk, sampleRate, totalDuration, bpm, musicSeed, transitionTimes, popTimes);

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

    if (writer.status != AVAssetWriterStatusCompleted) {
        fprintf(stderr, "Writer finished with status %ld: %s\n", (long)writer.status, writer.error.localizedDescription.UTF8String);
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

        double times[4] = {1.4, 3.9, 6.8, 9.8};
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
            return RenderAnimatedReel(arg1, arg2);
        } else if ([mode isEqualToString:@"inspect"]) {
            return InspectReel(arg1, arg2);
        } else {
            fprintf(stderr, "Unknown mode: %s\n", mode.UTF8String);
            return 2;
        }
    }
}
