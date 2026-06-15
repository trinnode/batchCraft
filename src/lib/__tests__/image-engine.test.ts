import sharp from "sharp"
import { generateFlyer, calculateFontSize } from "../image-engine"

async function main() {
  console.log("🧪 Testing Image Generation Engine\n")

  // Test 1: Font size calculation
  console.log("📐 Test 1: Auto font sizing")
  const shortText = "John Doe"
  const longText = "Dr. Johnathan Montgomery-Doe III, PhD"
  const fieldW = 400
  const fieldH = 60

  const shortSize = calculateFontSize(shortText, fieldW, fieldH, 100, 8)
  const longSize = calculateFontSize(longText, fieldW, fieldH, 100, 8)
  console.log(`  Short text "${shortText}" -> ${shortSize}px`)
  console.log(`  Long text "${longText}" -> ${longSize}px`)
  console.assert(shortSize >= longSize, "Short text should have larger font")
  console.assert(shortSize <= 100, "Font should not exceed max")
  console.assert(longSize >= 8, "Font should not go below min")
  console.log("  ✅ Passed\n")

  // Test 2: Font size respects field bounds
  console.log("📐 Test 2: Font size respects small fields")
  const tinyFieldSize = calculateFontSize("Hello World", 50, 20, 100, 8)
  console.log(`  Tiny field (50x20) -> ${tinyFieldSize}px`)
  console.assert(tinyFieldSize <= 20, "Font should fit in tiny field")
  console.log("  ✅ Passed\n")

  // Test 3: Generate a sample flyer
  console.log("🖼️ Test 3: Generate sample flyer image")
  const width = 800
  const height = 1000

  const svgBase = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#1a365d"/>
        <stop offset="100%" style="stop-color:#2b6cb0"/>
      </linearGradient>
    </defs>
    <rect width="${width}" height="${height}" fill="url(#bg)"/>
    <rect x="0" y="${height - 200}" width="${width}" height="200" fill="#ffffff" opacity="0.1"/>
    <circle cx="${width / 2}" cy="250" r="120" fill="#ffffff" opacity="0.15"/>
    <rect x="100" y="${height - 350}" width="${width - 200}" height="3" fill="#ecc94b" opacity="0.5"/>
  </svg>`

  const baseImageBuffer = await sharp(Buffer.from(svgBase)).png().toBuffer()
  console.log(`  Created base image: ${baseImageBuffer.length} bytes`)

  const result = await generateFlyer({
    baseImageBuffer,
    canvasWidth: width,
    canvasHeight: height,
    textFields: [
      {
        text: "PERSONALITY OF THE DAY",
        x: 200,
        y: 60,
        width: 400,
        height: 50,
        fontFamily: "Arial",
        fontSize: 36,
        fontColor: "#ecc94b",
        fontWeight: "bold",
        textAlign: "center",
        autoFontSize: true,
        minFontSize: 14,
        lineHeight: 1.2,
        rotation: 0,
      },
      {
        text: "John Doe",
        x: 250,
        y: 400,
        width: 300,
        height: 60,
        fontFamily: "Georgia",
        fontSize: 48,
        fontColor: "#ffffff",
        fontWeight: "bold",
        textAlign: "center",
        autoFontSize: true,
        minFontSize: 12,
        lineHeight: 1.2,
        rotation: 0,
      },
      {
        text: "Computer Science • 400 Level",
        x: 200,
        y: 470,
        width: 400,
        height: 40,
        fontFamily: "Arial",
        fontSize: 24,
        fontColor: "#a0aec0",
        fontWeight: "normal",
        textAlign: "center",
        autoFontSize: true,
        minFontSize: 10,
        lineHeight: 1.2,
        rotation: 0,
      },
      {
        text: "@johndoe | johndoe@gmail.com",
        x: 200,
        y: 520,
        width: 400,
        height: 35,
        fontFamily: "Arial",
        fontSize: 18,
        fontColor: "#e2e8f0",
        fontWeight: "normal",
        textAlign: "center",
        autoFontSize: true,
        minFontSize: 10,
        lineHeight: 1.2,
        rotation: 0,
      },
    ],
    imageFields: [],
    badgeField: {
      text: "Personality of the Day",
      x: 150,
      y: 600,
      width: 500,
      height: 50,
      fontFamily: "Arial",
      fontSize: 28,
      fontColor: "#ecc94b",
      fontWeight: "bold",
      rotation: 0,
    },
  })

  console.log(`  Generated flyer: ${result.length} bytes (base was ${baseImageBuffer.length} bytes)`)
  console.assert(result.length !== baseImageBuffer.length, "Generated image should differ from base (text overlay should add content)")
  console.log("  ✅ Passed\n")

  const { writeFileSync } = await import("fs")
  writeFileSync("/tmp/test-flyer.png", result)
  console.log("  💾 Saved to /tmp/test-flyer.png\n")

  console.log("📏 Test 4: Verify image dimensions")
  const metadata = await sharp(result).metadata()
  console.log(`  Dimensions: ${metadata.width}x${metadata.height}`)
  console.assert(metadata.width === width, "Width should match")
  console.assert(metadata.height === height, "Height should match")
  console.log("  ✅ Passed\n")

  console.log("🎉 All tests passed!")
}

main().catch(err => {
  console.error("❌ Test failed:", err)
  process.exit(1)
})
