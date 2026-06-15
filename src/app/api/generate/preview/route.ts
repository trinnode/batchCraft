import { NextResponse } from "next/server"
import { prisma } from "@/db"
import { generateFlyer } from "@/lib/image-engine"

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { templateId, row } = body

    const template = await prisma.template.findUnique({
      where: { id: templateId },
      include: { fields: true },
    })

    if (!template) return NextResponse.json({ error: "Template not found" }, { status: 404 })

    let baseImageBuffer: Buffer
    try {
      const response = await fetch(template.baseImageUrl)
      baseImageBuffer = Buffer.from(await response.arrayBuffer())
    } catch {
      return NextResponse.json({ error: "Failed to load base image" }, { status: 500 })
    }

    const textFields: {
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
    }[] = []

    const imageFields: {
      imageUrl: string
      x: number
      y: number
      width: number
      height: number
      isRounded: boolean
    }[] = []

    let badgeField: {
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
    } | null = null

    for (const field of template.fields) {
      const value = field.columnKey ? (row[field.columnKey] ?? field.label) : field.label

      if (field.fieldType === "badge") {
        badgeField = {
          text: template.statusBadgeText,
          x: field.x,
          y: field.y,
          width: field.width,
          height: field.height,
          fontFamily: field.fontFamily,
          fontSize: field.fontSize,
          fontColor: field.fontColor,
          fontWeight: field.fontWeight,
          rotation: field.rotation,
        }
      } else if (field.fieldType === "image") {
        imageFields.push({
          imageUrl: value,
          x: field.x,
          y: field.y,
          width: field.width,
          height: field.height,
          isRounded: field.isRounded,
        })
      } else {
        textFields.push({
          text: value,
          x: field.x,
          y: field.y,
          width: field.width,
          height: field.height,
          fontFamily: field.fontFamily,
          fontSize: field.fontSize,
          fontColor: field.fontColor,
          fontWeight: field.fontWeight,
          textAlign: field.textAlign as "left" | "center" | "right",
          autoFontSize: field.autoFontSize,
          minFontSize: field.minFontSize,
          lineHeight: field.lineHeight,
          rotation: field.rotation,
        })
      }
    }

    const previewBuffer = await generateFlyer({
      baseImageBuffer,
      canvasWidth: template.canvasWidth,
      canvasHeight: template.canvasHeight,
      textFields,
      imageFields,
      badgeField: template.statusBadgeEnabled ? badgeField : null,
    })

    const base64 = previewBuffer.toString("base64")

    return NextResponse.json({
      preview: `data:image/png;base64,${base64}`,
    })
  } catch (err) {
    console.error("Preview generation failed:", err)
    return NextResponse.json({ error: "Preview generation failed" }, { status: 500 })
  }
}
