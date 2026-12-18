import Foundation
import Vision
import CoreImage

// Uso: mascara <carpeta con PNG> <carpeta de salida>
// Genera, por cada cuadro, una máscara en gris (blanco = persona) con el recorte de personas de macOS
// y escribe en la salida estándar: {"frames":N,"cobertura":0-1}
let args = CommandLine.arguments
guard args.count == 3 else { exit(2) }
let entrada = args[1], salida = args[2]
try FileManager.default.createDirectory(atPath: salida, withIntermediateDirectories: true)
let archivos = try FileManager.default.contentsOfDirectory(atPath: entrada).filter { $0.hasSuffix(".png") }.sorted()
let ctx = CIContext()
let gris = CGColorSpaceCreateDeviceGray()
var suma = 0.0
var n = 0

for f in archivos {
    let url = URL(fileURLWithPath: entrada + "/" + f)
    guard let fuente = CIImage(contentsOf: url) else { continue }
    var mascara = CIImage(color: .black).cropped(to: fuente.extent)
    let req = VNGeneratePersonSegmentationRequest()
    req.qualityLevel = .accurate
    req.outputPixelFormat = kCVPixelFormatType_OneComponent8
    if (try? VNImageRequestHandler(url: url, options: [:]).perform([req])) != nil, let obs = req.results?.first {
        let ci = CIImage(cvPixelBuffer: obs.pixelBuffer)
        mascara = ci.transformed(by: CGAffineTransform(scaleX: fuente.extent.width / ci.extent.width, y: fuente.extent.height / ci.extent.height))
    }
    try ctx.writePNGRepresentation(of: mascara, to: URL(fileURLWithPath: salida + "/" + f), format: .L8, colorSpace: gris)
    // cobertura = brillo medio de la máscara
    let medio = mascara.applyingFilter("CIAreaAverage", parameters: [kCIInputExtentKey: CIVector(cgRect: mascara.extent)])
    var px = [UInt8](repeating: 0, count: 4)
    ctx.render(medio, toBitmap: &px, rowBytes: 4, bounds: CGRect(x: 0, y: 0, width: 1, height: 1), format: .RGBA8, colorSpace: CGColorSpaceCreateDeviceRGB())
    suma += Double(px[0]) / 255.0
    n += 1
}
print("{\"frames\":\(n),\"cobertura\":\(n > 0 ? suma / Double(n) : 0)}")
