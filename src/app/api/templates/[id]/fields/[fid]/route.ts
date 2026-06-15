import { NextResponse } from "next/server"
import { prisma } from "@/db"

export async function PUT(req: Request, { params }: { params: Promise<{ id: string; fid: string }> }) {
  const { id, fid } = await params
  const body = await req.json()

  const field = await prisma.field.update({
    where: { id: fid, templateId: id },
    data: {
      label: body.label,
      columnKey: body.columnKey,
      x: body.x,
      y: body.y,
      width: body.width,
      height: body.height,
      fontFamily: body.fontFamily,
      fontSize: body.fontSize,
      fontColor: body.fontColor,
      fontWeight: body.fontWeight,
      textAlign: body.textAlign,
      autoFontSize: body.autoFontSize,
      minFontSize: body.minFontSize,
      lineHeight: body.lineHeight,
      rotation: body.rotation,
      isRounded: body.isRounded,
      orderIndex: body.orderIndex,
    },
  })

  return NextResponse.json(field)
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string; fid: string }> }) {
  const { id, fid } = await params
  await prisma.field.delete({ where: { id: fid, templateId: id } })
  return NextResponse.json({ success: true })
}
