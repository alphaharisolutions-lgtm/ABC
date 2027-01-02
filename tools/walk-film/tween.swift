// tween <out dir> <frames per gap> <frame height> <key1.png> <key2.png> ...
// Lines the woman's head up across the keys, then lets Apple's frame-rate-conversion model draw the motion between them.
import AppKit
import CoreImage
import VideoToolbox

let W = 1920, H = 1080 // measuring space: every photo is analysed at this size
let args = CommandLine.arguments
let out = args[1], per = Int(args[2])!, files = Array(args[4...])
let OH = Int(args[3])!, OW = OH * 5 / 6 // film frame: a portrait window of that space
let LEFT = 890.0, S = Double(OH) / Double(H)
let ci = CIContext(options: [.workingColorSpace: NSNull()])
let rgb = CGColorSpace(name: CGColorSpace.sRGB)!

func bytes(_ im: CIImage) -> [UInt8] {
  var b = [UInt8](repeating: 0, count: W * H * 4)
  ci.render(im, toBitmap: &b, rowBytes: W * 4, bounds: CGRect(x: 0, y: 0, width: W, height: H), format: .RGBA8, colorSpace: nil)
  return b
}
// Hair is the only near-black thing in the top third
func hair(_ b: [UInt8]) -> (x: Double, top: Int) {
  var sx = 0.0, n = 0.0, top = H
  for y in 0..<280 { for x in 0..<W {
    let i = (y * W + x) * 4
    if Int(b[i]) + Int(b[i+1]) + Int(b[i+2]) < 150 { sx += Double(x); n += 1; top = min(top, y) }
  } }
  return (sx / n, top)
}
// Lowest sandal pixel, to keep the floor level
func floorY(_ b: [UInt8]) -> Int {
  for y in stride(from: H - 1, to: 800, by: -1) {
    var n = 0
    for x in 0..<W { let i = (y * W + x) * 4; if Int(b[i]) - Int(b[i+2]) > 45 { n += 1 } }
    if n > 12 { return y }
  }
  return 1000
}

let TX = 1340.0, TTOP = 50.0, TFLOOR = 1000.0
var keys: [CIImage] = []
for f in files {
  let full = CIImage(contentsOf: URL(fileURLWithPath: f), options: [.colorSpace: NSNull()])!
  let k = Double(W) / Double(full.extent.width)
  let im = full.clampedToExtent().transformed(by: CGAffineTransform(scaleX: k, y: k), highQualityDownsample: true)
  let b = bytes(im), h = hair(b), fl = floorY(b)
  let s = (TFLOOR - TTOP) / Double(fl - h.top)
  print(f, "hair x", Int(h.x), "top", h.top, "floor", fl, "scale", s)
  // Match every studio backdrop to the page pink (#F9E9EF), measured beside her shoulders
  var c = [0.0, 0.0, 0.0], m = 0.0
  for y in stride(from: 100, to: 500, by: 4) { for dx in [-330, -300, -270, 270, 300, 330] {
    let x = Int(h.x) + dx; if x < 0 || x >= W { continue }
    let i = (y * W + x) * 4; for k in 0..<3 { c[k] += Double(b[i + k]) }; m += 1
  } }
  let g = [249.0, 233.0, 239.0].enumerated().map { $1 / (c[$0] / m) }
  print("  backdrop", c.map { Int($0 / m) })
  let graded = full.clampedToExtent().applyingFilter("CIColorMatrix", parameters: [
    "inputRVector": CIVector(x: g[0], y: 0, z: 0, w: 0), "inputGVector": CIVector(x: 0, y: g[1], z: 0, w: 0),
    "inputBVector": CIVector(x: 0, y: 0, z: g[2], w: 0)])
  // CIImage is y-up
  let t = CGAffineTransform(scaleX: S, y: S)
    .translatedBy(x: TX - LEFT, y: Double(H) - TFLOOR).scaledBy(x: s, y: s)
    .translatedBy(x: -h.x, y: -(Double(H) - Double(fl))).scaledBy(x: k, y: k)
  keys.append(graded.transformed(by: t, highQualityDownsample: true).cropped(to: CGRect(x: 0, y: 0, width: OW, height: OH)))
}

let cfg = VTFrameRateConversionConfiguration(frameWidth: OW, frameHeight: OH, usePrecomputedFlow: false,
  qualityPrioritization: .quality, revision: .revision1)!
func buffer(_ attrs: [String: Any]) -> CVPixelBuffer {
  var a = attrs; a[kCVPixelBufferIOSurfacePropertiesKey as String] = [:] as [String: Any]
  var pb: CVPixelBuffer?
  let f = (a[kCVPixelBufferPixelFormatTypeKey as String] as? [NSNumber])?.first?.uint32Value
    ?? (a[kCVPixelBufferPixelFormatTypeKey as String] as? NSNumber)?.uint32Value ?? kCVPixelFormatType_64RGBAHalf
  a[kCVPixelBufferPixelFormatTypeKey as String] = f
  CVPixelBufferCreate(nil, OW, OH, f, a as CFDictionary, &pb)
  return pb!
}
func frame(_ pb: CVPixelBuffer, _ t: Double) -> VTFrameProcessorFrame {
  VTFrameProcessorFrame(buffer: pb, presentationTimeStamp: CMTime(seconds: t, preferredTimescale: 600))!
}
var n = 0
func save(_ im: CIImage) {
  let url = URL(fileURLWithPath: String(format: "%@/f%03d.png", out, n)); n += 1
  var b = [UInt8](repeating: 0, count: OW * OH * 4)
  ci.render(im, toBitmap: &b, rowBytes: OW * 4, bounds: CGRect(x: 0, y: 0, width: OW, height: OH), format: .RGBA8, colorSpace: nil)
  let cg = CGImage(width: OW, height: OH, bitsPerComponent: 8, bitsPerPixel: 32, bytesPerRow: OW * 4, space: rgb,
    bitmapInfo: CGBitmapInfo(rawValue: CGImageAlphaInfo.noneSkipLast.rawValue),
    provider: CGDataProvider(data: Data(b) as CFData)!, decode: nil, shouldInterpolate: false, intent: .defaultIntent)!
  try! NSBitmapImageRep(cgImage: cg).representation(using: .png, properties: [:])!.write(to: url)
}

let proc = VTFrameProcessor()
try proc.startSession(configuration: cfg)
if per == 1 { keys.forEach(save); exit(0) } // stills only
let src = keys.map { k -> CVPixelBuffer in
  let pb = buffer(cfg.sourcePixelBufferAttributes); ci.render(k, to: pb, bounds: k.extent, colorSpace: nil); return pb
}
for i in 0..<(keys.count - 1) {
  save(keys[i])
  let ph = (1..<per).map { Float($0) / Float(per) }
  let dst = ph.map { _ in buffer(cfg.destinationPixelBufferAttributes) }
  let p = VTFrameRateConversionParameters(sourceFrame: frame(src[i], Double(i)), nextFrame: frame(src[i+1], Double(i + 1)),
    opticalFlow: nil, interpolationPhase: ph, submissionMode: .random,
    destinationFrames: zip(dst, ph).map { frame($0, Double(i) + Double($1)) })!
  let sem = DispatchSemaphore(value: 0)
  proc.process(parameters: p) { _, e in if let e { print("error", e) }; sem.signal() }
  sem.wait()
  for d in dst { save(CIImage(cvPixelBuffer: d, options: [.colorSpace: NSNull()])) }
}
save(keys.last!)
proc.endSession()
print("frames", n)
