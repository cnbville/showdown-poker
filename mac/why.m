// A window with the web engine of this Mac and nothing else: is a page painted at all? why <page> <file with one step of JavaScript a line> [glass] [feature to switch off] ...
#import <Cocoa/Cocoa.h>
#import <WebKit/WebKit.h>
#import <Metal/Metal.h>
@interface _WKFeature : NSObject
@property (nonatomic, readonly, copy) NSString *key, *name;
@property (nonatomic, readonly) BOOL defaultValue;
@end
@interface WKPreferences (Why)
+ (NSArray<_WKFeature *> *)_features;
- (BOOL)_isEnabledForFeature:(_WKFeature *)f;
- (void)_setEnabled:(BOOL)on forFeature:(_WKFeature *)f;
@end
static void say(NSString *s) { printf("%s\n", s.UTF8String); fflush(stdout); }
@interface Why : NSObject <NSApplicationDelegate, WKNavigationDelegate> { @public NSWindow *_window; WKWebView *_web; NSArray<NSString *> *_steps; NSUInteger _at; BOOL _glass; NSString *_address; NSMutableSet<NSString *> *_off, *_on; NSString *_snaps; } @end
@implementation Why
- (void)applicationDidFinishLaunching:(NSNotification *)n {
  id<MTLDevice> d = MTLCreateSystemDefaultDevice(); say([NSString stringWithFormat:@"graphics %@", d ? d.name : @"none"]);
  _window = [[NSWindow alloc] initWithContentRect:NSMakeRect(0, 0, 900, 560) styleMask:NSWindowStyleMaskTitled | NSWindowStyleMaskClosable backing:NSBackingStoreBuffered defer:NO]; _window.title = @"why";
  WKWebViewConfiguration *c = [WKWebViewConfiguration new];
  for (_WKFeature *f in [WKPreferences _features]) if ([f.key.lowercaseString containsString:@"gpuprocess"] || [_off containsObject:f.key] || [_on containsObject:f.key]) { BOOL no = [_off containsObject:f.key]; say([NSString stringWithFormat:@"feature %@ is %d%@", f.key, [c.preferences _isEnabledForFeature:f], no ? @", now off" : @""]); if (no) [c.preferences _setEnabled:NO forFeature:f]; if ([_on containsObject:f.key]) { [c.preferences _setEnabled:YES forFeature:f]; say(@"now on"); } }
  _web = [[WKWebView alloc] initWithFrame:NSMakeRect(0, 0, 900, 560) configuration:c]; _web.navigationDelegate = self;
  if (_glass) { @try { [_web setValue:@NO forKey:@"drawsBackground"]; } @catch (NSException *e) { say(@"no drawsBackground"); } }
  _window.contentView = _web; [_window center]; [_window makeKeyAndOrderFront:nil]; [NSApp activateIgnoringOtherApps:YES];
  NSURL *u = [NSURL fileURLWithPath:_address]; [_web loadFileURL:u allowingReadAccessToURL:u.URLByDeletingLastPathComponent];
}
- (void)webView:(WKWebView *)v didFinishNavigation:(WKNavigation *)n { say(@"loaded"); [self performSelector:@selector(next) withObject:nil afterDelay:2.5]; }
- (void)webView:(WKWebView *)v didFailProvisionalNavigation:(WKNavigation *)n withError:(NSError *)e { say([@"failed " stringByAppendingString:e.localizedDescription]); }
- (void)webViewWebContentProcessDidTerminate:(WKWebView *)v { say(@"the page crashed"); }
- (void)next {
  if (_at >= _steps.count) { say(@"done"); [NSApp terminate:nil]; return; }
  NSString *s = _steps[_at++]; NSUInteger k = _at;
  [_web evaluateJavaScript:[NSString stringWithFormat:@"(() => { %@ })(); document.body.getClientRects().length + ' ' + document.body.innerText.length + ' ' + devicePixelRatio + ' ' + document.visibilityState", s] completionHandler:^(id r, NSError *e) {
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 1100 * NSEC_PER_MSEC), dispatch_get_main_queue(), ^{ if (_snaps) [_web takeSnapshotWithConfiguration:nil completionHandler:^(NSImage *im, NSError *x) { if (!im) { say(x.description); return; } NSBitmapImageRep *b = [NSBitmapImageRep imageRepWithData:im.TIFFRepresentation]; [[b representationUsingType:NSBitmapImageFileTypeJPEG properties:@{ NSImageCompressionFactor: @.86 }] writeToFile:[NSString stringWithFormat:@"%@-%lu.jpg", _snaps, (unsigned long)k] atomically:YES]; }];
      say([NSString stringWithFormat:@"step %lu %@", (unsigned long)k, e ? e.description : r]); [self performSelector:@selector(next) withObject:nil afterDelay:1.6]; }); }];
}
@end
int main(int argc, char **argv) { @autoreleasepool {
  NSApplication *app = NSApplication.sharedApplication; Why *w = [Why new]; w->_address = @(argv[1]); w->_off = [NSMutableSet new]; w->_on = [NSMutableSet new]; for (int i = 3; i < argc; i++) { if ([@(argv[i]) isEqual:@"glass"]) w->_glass = YES; else if ([@(argv[i]) hasPrefix:@"on:"]) [w->_on addObject:[@(argv[i]) substringFromIndex:3]]; else if ([@(argv[i]) hasPrefix:@"snap:"]) w->_snaps = [@(argv[i]) substringFromIndex:5]; else [w->_off addObject:@(argv[i])]; }
  NSString *all = [NSString stringWithContentsOfFile:@(argv[2]) encoding:NSUTF8StringEncoding error:nil]; NSMutableArray *m = [NSMutableArray new]; for (NSString *l in [all componentsSeparatedByString:@"\n"]) if (l.length) [m addObject:l]; w->_steps = m;
  app.delegate = (id)w; [app setActivationPolicy:NSApplicationActivationPolicyRegular]; [app run]; } return 0; }
