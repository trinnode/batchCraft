import { NextResponse } from "next/server"
import { prisma } from "@/db"

export async function GET() {
  const batches = await prisma.batchJob.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      template: { select: { name: true } },
      _count: { select: { flyers: true } },
    },
    take: 50,
  })

  return NextResponse.json(batches)
}
