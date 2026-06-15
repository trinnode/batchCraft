import { NextResponse } from "next/server"
import { prisma } from "@/db"

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const batch = await prisma.batchJob.findUnique({
    where: { id },
    include: { flyers: { orderBy: { rowIndex: "asc" } } },
  })

  if (!batch) return NextResponse.json({ error: "Not found" }, { status: 404 })

  return NextResponse.json(batch)
}
