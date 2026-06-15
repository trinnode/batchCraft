import sharp from "sharp"

interface TextField {
  text: string
  x: number
  y: number
  width: number
  height: number
  fontFamily: string
  fontSize: number
  fontColor: string
  fontWeight: string
  textAlign: "left" | "center" | "right"
  autoFontSize: boolean
  minFontSize: number
  lineHeight: number
  rotation: number
}

interface ImageField {
  imageUrl: string
  x: number
  y: number
  width: number
  height: number
  isRounded: boolean
}

interface BadgeField {
  text: string
  x: number
  y: number
  width: number
  height: number
  fontFamily: string
  fontSize: number
  fontColor: string
  fontWeight: string
  rotation: number
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

export function calculateFontSize(
  text: string,
  fieldWidth: number,
  fieldHeight: number,
  maxFontSize: number,
  minFontSize: number,
  avgCharWidthRatio: number = 0.6
): number {
  let low = minFontSize
  let high = maxFontSize
  let bestSize = minFontSize

  while (low <= high) {
    const mid = Math.floor((low + high) / 2)
    const charWidth = mid * avgCharWidthRatio
    const maxCharsPerLine = Math.max(1, Math.floor(fieldWidth / charWidth))
    const lines = Math.max(1, Math.ceil(text.length / maxCharsPerLine))
    const totalHeight = lines * mid * 1.2

    if (charWidth * Math.min(text.length, maxCharsPerLine) <= fieldWidth && totalHeight <= fieldHeight) {
      bestSize = mid
      low = mid + 1
    } else {
      high = mid - 1
    }
  }

  return bestSize
}

function wrapText(text: string, fontSize: number, fieldWidth: number, avgCharWidthRatio: number = 0.6): string {
  const charWidth = fontSize * avgCharWidthRatio
  const maxCharsPerLine = Math.max(1, Math.floor(fieldWidth / charWidth))

  if (text.length <= maxCharsPerLine) return escapeXml(text)

  const lines: string[] = []
  for (let i = 0; i < text.length; i += maxCharsPerLine) {
    lines.push(escapeXml(text.substring(i, i + maxCharsPerLine)))
  }
  return lines.join("\n")
}

function buildTextSvg(field: TextField, canvasWidth: number, canvasHeight: number): string {
  let fontSize = field.fontSize
  let wrappedText: string

  if (field.autoFontSize) {
    fontSize = calculateFontSize(field.text, field.width, field.height, field.fontSize, field.minFontSize)
  }

  wrappedText = wrapText(field.text, fontSize, field.width)

  const lines = wrappedText.split("\n")
  const lineHeight = fontSize * 1.2
  const totalTextHeight = lines.length * lineHeight
  let startY = field.y + (field.height - totalTextHeight) / 2 + fontSize * 0.8

  let textAnchor = "middle"
  let xPos = field.x + field.width / 2

  if (field.textAlign === "left") {
    textAnchor = "start"
    xPos = field.x + 4
  } else if (field.textAlign === "right") {
    textAnchor = "end"
    xPos = field.x + field.width - 4
  }

  const linesSvg = lines
    .map((line, i) => {
      const yPos = startY + i * lineHeight
      return `<text x="${xPos}" y="${yPos}" font-family="${field.fontFamily}" font-size="${fontSize}px" fill="${field.fontColor}" font-weight="${field.fontWeight}" text-anchor="${textAnchor}" dominant-baseline="auto">${line}</text>`
    })
    .join("\n    ")

  return `<svg width="${canvasWidth}" height="${canvasHeight}" xmlns="http://www.w3.org/2000/svg">
  <style>
    text { white-space: pre; }
  </style>
  ${linesSvg}
</svg>`
}

function buildImageSvg(field: ImageField, canvasWidth: number, canvasHeight: number): string {
  const cx = field.x + field.width / 2
  const cy = field.y + field.height / 2
  const r = Math.min(field.width, field.height) / 2

  if (field.isRounded) {
    return `<svg width="${canvasWidth}" height="${canvasHeight}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="circle-clip">
      <circle cx="${cx}" cy="${cy}" r="${r}" />
    </clipPath>
  </defs>
  <image href="${escapeXml(field.imageUrl)}" x="${field.x}" y="${field.y}" width="${field.width}" height="${field.height}" clip-path="url(#circle-clip)" preserveAspectRatio="xMidYMid slice" />
</svg>`
  }

  return `<svg width="${canvasWidth}" height="${canvasHeight}" xmlns="http://www.w3.org/2000/svg">
  <image href="${escapeXml(field.imageUrl)}" x="${field.x}" y="${field.y}" width="${field.width}" height="${field.height}" preserveAspectRatio="xMidYMid slice" />
</svg>`
}

function buildBadgeSvg(field: BadgeField, canvasWidth: number, canvasHeight: number): string {
  return `<svg width="${canvasWidth}" height="${canvasHeight}" xmlns="http://www.w3.org/2000/svg">
  <text x="${field.x + field.width / 2}" y="${field.y + field.height / 2 + field.fontSize * 0.35}" font-family="${field.fontFamily}" font-size="${field.fontSize}px" fill="${field.fontColor}" font-weight="${field.fontWeight}" text-anchor="middle" dominant-baseline="central">${escapeXml(field.text)}</text>
</svg>`
}

export interface GenerateFlyerParams {
  baseImageBuffer: Buffer
  canvasWidth: number
  canvasHeight: number
  textFields: TextField[]
  imageFields: ImageField[]
  badgeField?: BadgeField | null
}

export async function generateFlyer(params: GenerateFlyerParams): Promise<Buffer> {
  const { baseImageBuffer, canvasWidth, canvasHeight, textFields, imageFields, badgeField } = params

  const layers: { input: Buffer; top: number; left: number }[] = []

  for (const field of textFields) {
    const svg = buildTextSvg(field, canvasWidth, canvasHeight)
    layers.push({
      input: Buffer.from(svg),
      top: 0,
      left: 0,
    })
  }

  for (const field of imageFields) {
    const svg = buildImageSvg(field, canvasWidth, canvasHeight)
    layers.push({
      input: Buffer.from(svg),
      top: 0,
      left: 0,
    })
  }

  if (badgeField) {
    const svg = buildBadgeSvg(badgeField, canvasWidth, canvasHeight)
    layers.push({
      input: Buffer.from(svg),
      top: 0,
      left: 0,
    })
  }

  return await sharp(baseImageBuffer).composite(layers).png().toBuffer()
}

export async function generatePreviewFlyer(params: GenerateFlyerParams): Promise<string> {
  const buffer = await generateFlyer(params)
  return `data:image/png;base64,${buffer.toString("base64")}`
}
