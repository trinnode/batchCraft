import { NextResponse } from "next/server"
import { prisma } from "@/db"

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const fields = await prisma.field.findMany({
    where: { templateId: id },
    orderBy: { orderIndex: "asc" },
  })
  return NextResponse.json(fields)
}

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await req.json()

  const field = await prisma.field.create({
    data: {
      templateId: id,
      fieldType: body.fieldType ?? "text",
      label: body.label,
      columnKey: body.columnKey ?? null,
      x: body.x,
      y: body.y,
      width: body.width,
      height: body.height,
      fontFamily: body.fontFamily ?? "Inter",
      fontSize: body.fontSize ?? 48,
      fontColor: body.fontColor ?? "#000000",
      fontWeight: body.fontWeight ?? "normal",
      textAlign: body.textAlign ?? "center",
      autoFontSize: body.autoFontSize ?? true,
      minFontSize: body.minFontSize ?? 10,
      lineHeight: body.lineHeight ?? 1.2,
      rotation: body.rotation ?? 0,
      isRounded: body.isRounded ?? false,
      orderIndex: body.orderIndex ?? 0,
    },
  })

  return NextResponse.json(field, { status: 201 })
}
