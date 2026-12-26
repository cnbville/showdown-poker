// Once: a second screen that is not there, with the fine pixels of a Retina display, as the main screen for as long as this program runs
#import <Cocoa/Cocoa.h>
@interface CGVirtualDisplayMode : NSObject
- (instancetype)initWithWidth:(unsigned int)w height:(unsigned int)h refreshRate:(double)r;
@end
@interface CGVirtualDisplaySettings : NSObject
@property (nonatomic) unsigned int hiDPI;
@property (nonatomic, retain) NSArray *modes;
@end
@interface CGVirtualDisplayDescriptor : NSObject
@property (nonatomic, retain) NSString *name;
@property (nonatomic) unsigned int maxPixelsWide, maxPixelsHigh, serialNum, productID, vendorID;
@property (nonatomic) CGSize sizeInMillimeters;
- (void)setDispatchQueue:(dispatch_queue_t)q;
@end
@interface CGVirtualDisplay : NSObject
- (instancetype)initWithDescriptor:(CGVirtualDisplayDescriptor *)d;
- (BOOL)applySettings:(CGVirtualDisplaySettings *)s;
@property (nonatomic, readonly) unsigned int displayID;
@end
static CGVirtualDisplay *shown;
int main(void) { @autoreleasepool {
  CGDirectDisplayID old = CGMainDisplayID(); const unsigned W = 1512, H = 945;
  CGVirtualDisplayDescriptor *d = [NSClassFromString(@"CGVirtualDisplayDescriptor") new]; if (!d) { puts("no such thing here"); return 1; }
  [d setDispatchQueue:dispatch_get_main_queue()]; d.name = @"Fine"; d.maxPixelsWide = 2 * W; d.maxPixelsHigh = 2 * H; d.sizeInMillimeters = CGSizeMake(302, 189); d.serialNum = 1; d.productID = 0x1234; d.vendorID = 0x3456;
  shown = [[NSClassFromString(@"CGVirtualDisplay") alloc] initWithDescriptor:d]; CGVirtualDisplaySettings *s = [NSClassFromString(@"CGVirtualDisplaySettings") new]; s.hiDPI = 1;
  Class M = NSClassFromString(@"CGVirtualDisplayMode"); s.modes = @[[[M alloc] initWithWidth:2 * W height:2 * H refreshRate:60], [[M alloc] initWithWidth:W height:H refreshRate:60]];
  printf("made %d, settings %d, id %u\n", shown != nil, [shown applySettings:s], shown.displayID); fflush(stdout);
  dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 3 * NSEC_PER_SEC), dispatch_get_main_queue(), ^{
    CGDirectDisplayID me = shown.displayID; CGDisplayModeRef best = NULL; NSArray *all = CFBridgingRelease(CGDisplayCopyAllDisplayModes(me, (__bridge CFDictionaryRef)@{ (__bridge id)kCGDisplayShowDuplicateLowResolutionModes: @YES }));
    for (id m in all) { CGDisplayModeRef r = (__bridge CGDisplayModeRef)m; printf("mode %zu x %zu, %zu pixels wide\n", CGDisplayModeGetWidth(r), CGDisplayModeGetHeight(r), CGDisplayModeGetPixelWidth(r)); if (CGDisplayModeGetPixelWidth(r) == 2 * CGDisplayModeGetWidth(r) && (!best || CGDisplayModeGetWidth(r) > CGDisplayModeGetWidth(best))) best = r; }
    CGDisplayConfigRef c; CGBeginDisplayConfiguration(&c); if (best) CGConfigureDisplayWithDisplayMode(c, me, best, NULL); CGConfigureDisplayOrigin(c, me, 0, 0); CGConfigureDisplayOrigin(c, old, W, 0); CGError e = CGCompleteDisplayConfiguration(c, kCGConfigureForSession);
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 2 * NSEC_PER_SEC), dispatch_get_main_queue(), ^{ CGDisplayModeRef n = CGDisplayCopyDisplayMode(CGMainDisplayID()); printf("ready: error %d, main screen %u, %zu points, %zu pixels\n", e, CGMainDisplayID(), CGDisplayModeGetWidth(n), CGDisplayModeGetPixelWidth(n)); fflush(stdout); });
  });
  [NSRunLoop.mainRunLoop run];
} return 0; }
