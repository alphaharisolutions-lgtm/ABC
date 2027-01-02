// tween <out dir> <frame height> <in-betweens> <key a> <key b>
// Lets Apple's frame-rate-conversion model draw the motion between two photographs.
import AppKit
import CoreImage
import VideoToolbox

let args = CommandLine.arguments
let out = args[1], H = Int(args[2])!, per = Int(args[3])!, files = [args[4], args[5]]
let W = H * 4 / 5
let ci = CIContext(options: [.workingColorSpace: NSNull()])
let rgb = CGColorSpace(name: CGColorSpace.sRGB)!

let keys = files.map { f -> CIImage in
  let im = CIImage(contentsOf: URL(fileURLWithPath: f), options: [.colorSpace: NSNull()])!
  let t = CGAffineTransform(scaleX: Double(W) / im.extent.width, y: Double(H) / im.extent.height)
  return im.clampedToExtent().transformed(by: t, highQualityDownsample: true)
    .cropped(to: CGRect(x: 0, y: 0, width: W, height: H))
}

let cfg = VTFrameRateConversionConfiguration(frameWidth: W, frameHeight: H, usePrecomputedFlow: false,
  qualityPrioritization: .quality, revision: .revision1)!
func buffer(_ attrs: [String: Any]) -> CVPixelBuffer {
  var a = attrs; a[kCVPixelBufferIOSurfacePropertiesKey as String] = [:] as [String: Any]
  let k = kCVPixelBufferPixelFormatTypeKey as String
  let f = (a[k] as? [NSNumber])?.first?.uint32Value ?? (a[k] as? NSNumber)?.uint32Value ?? kCVPixelFormatType_64RGBAHalf
  a[k] = f
  var pb: CVPixelBuffer?
  CVPixelBufferCreate(nil, W, H, f, a as CFDictionary, &pb)
  return pb!
}
func frame(_ pb: CVPixelBuffer, _ t: Double) -> VTFrameProcessorFrame {
  VTFrameProcessorFrame(buffer: pb, presentationTimeStamp: CMTime(seconds: t, preferredTimescale: 600))!
}
var n = 0
func save(_ im: CIImage) {
  let url = URL(fileURLWithPath: String(format: "%@/%03d.png", out, n)); n += 1
  var b = [UInt8](repeating: 0, count: W * H * 4)
  ci.render(im, toBitmap: &b, rowBytes: W * 4, bounds: CGRect(x: 0, y: 0, width: W, height: H), format: .RGBA8, colorSpace: nil)
  let cg = CGImage(width: W, height: H, bitsPerComponent: 8, bitsPerPixel: 32, bytesPerRow: W * 4, space: rgb,
    bitmapInfo: CGBitmapInfo(rawValue: CGImageAlphaInfo.noneSkipLast.rawValue),
    provider: CGDataProvider(data: Data(b) as CFData)!, decode: nil, shouldInterpolate: false, intent: .defaultIntent)!
  try! NSBitmapImageRep(cgImage: cg).representation(using: .png, properties: [:])!.write(to: url)
}

let proc = VTFrameProcessor()
try proc.startSession(configuration: cfg)
let src = keys.map { k -> CVPixelBuffer in
  let pb = buffer(cfg.sourcePixelBufferAttributes); ci.render(k, to: pb, bounds: k.extent, colorSpace: nil); return pb
}
let ph = (1...per).map { Float($0) / Float(per + 1) }
let dst = ph.map { _ in buffer(cfg.destinationPixelBufferAttributes) }
let p = VTFrameRateConversionParameters(sourceFrame: frame(src[0], 0), nextFrame: frame(src[1], 1),
  opticalFlow: nil, interpolationPhase: ph, submissionMode: .random,
  destinationFrames: zip(dst, ph).map { frame($0, Double($1)) })!
let sem = DispatchSemaphore(value: 0)
var failed = false
proc.process(parameters: p) { _, e in if let e { print("error", e); failed = true }; sem.signal() }
sem.wait()
if failed { exit(1) }
save(keys[0])
for d in dst { save(CIImage(cvPixelBuffer: d, options: [.colorSpace: NSNull()])) }
save(keys[1])
proc.endSession()
