import Foundation
import CoreImage
import ImageIO
import UniformTypeIdentifiers
// resize3 <src> <destBase>  → destBase.jpg (native, max 2400w), destBase-md.jpg (1400w if wider), destBase-sm.jpg (800w if wider). Prints "w h".
let a = CommandLine.arguments
guard let src0 = CIImage(contentsOf: URL(fileURLWithPath: a[1])) else { print("ERR"); exit(1) }
// flatten transparency onto white
let bg = CIImage(color: CIColor(red: 1, green: 1, blue: 1)).cropped(to: src0.extent)
let src = src0.composited(over: bg)
let ctx = CIContext(options: [.workingColorSpace: CGColorSpace(name: CGColorSpace.sRGB)!])
func resize(_ img: CIImage, _ w: Double) -> CIImage {
  let s = w / img.extent.width; if s >= 1 { return img }
  let f = CIFilter(name: "CILanczosScaleTransform")!; f.setValue(img, forKey: kCIInputImageKey); f.setValue(s, forKey: kCIInputScaleKey); f.setValue(1.0, forKey: kCIInputAspectRatioKey)
  let u = CIFilter(name: "CIUnsharpMask")!; u.setValue(f.outputImage!, forKey: kCIInputImageKey); u.setValue(0.6, forKey: kCIInputRadiusKey); u.setValue(0.35, forKey: kCIInputIntensityKey)
  return u.outputImage!.cropped(to: f.outputImage!.extent)
}
func write(_ img: CIImage, _ path: String) {
  let r = img.extent.integral; let cg = ctx.createCGImage(img, from: r)!
  let d = CGImageDestinationCreateWithURL(URL(fileURLWithPath: path) as CFURL, UTType.jpeg.identifier as CFString, 1, nil)!
  CGImageDestinationAddImage(d, cg, [kCGImageDestinationLossyCompressionQuality: 0.86] as CFDictionary); CGImageDestinationFinalize(d)
}
let w = src.extent.width
let full = resize(src, 2400); write(full, a[2] + ".jpg")
if w > 1500 { write(resize(src, 1400), a[2] + "-md.jpg") }
if w > 900 { write(resize(src, 800), a[2] + "-sm.jpg") }
print(Int(full.extent.width), Int(full.extent.height))
