import { NextResponse } from "next/server"
import { prisma } from "@/db"
import { auth } from "@/lib/auth"

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const template = await prisma.template.findUnique({
    where: { id },
    include: { fields: { orderBy: { orderIndex: "asc" } } },
  })
  if (!template) return NextResponse.json({ error: "Not found" }, { status: 404 })
  return NextResponse.json(template)
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await req.json()
  const session = await auth()

  const template = await prisma.template.findUnique({ where: { id } })
  if (!template) return NextResponse.json({ error: "Not found" }, { status: 404 })
  if (template.userId && template.userId !== session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const updated = await prisma.template.update({
    where: { id },
    data: {
      name: body.name,
      description: body.description,
      baseImageUrl: body.baseImageUrl,
      canvasWidth: body.canvasWidth,
      canvasHeight: body.canvasHeight,
      statusBadgeText: body.statusBadgeText,
      statusBadgeEnabled: body.statusBadgeEnabled,
    },
  })

  return NextResponse.json(updated)
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const session = await auth()

  const template = await prisma.template.findUnique({ where: { id } })
  if (!template) return NextResponse.json({ error: "Not found" }, { status: 404 })
  if (template.userId && template.userId !== session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  await prisma.template.delete({ where: { id } })
  return NextResponse.json({ success: true })
}
