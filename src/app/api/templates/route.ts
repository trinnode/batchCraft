import { NextResponse } from "next/server"
import { prisma } from "@/db"
import { auth } from "@/lib/auth"

export async function GET() {
  const session = await auth()
  const userId = session?.user?.id ?? null

  const templates = await prisma.template.findMany({
    where: userId ? { userId } : { userId: null },
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { fields: true, batchJobs: true } } },
  })

  return NextResponse.json(templates)
}

export async function POST(req: Request) {
  const session = await auth()
  const userId = session?.user?.id ?? null
  const body = await req.json()

  const template = await prisma.template.create({
    data: {
      userId,
      name: body.name,
      description: body.description ?? null,
      baseImageUrl: body.baseImageUrl,
      canvasWidth: body.canvasWidth,
      canvasHeight: body.canvasHeight,
      statusBadgeText: body.statusBadgeText ?? "Personality of the Day",
      statusBadgeEnabled: body.statusBadgeEnabled ?? true,
    },
  })

  return NextResponse.json(template, { status: 201 })
}
