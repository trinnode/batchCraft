import { NextResponse } from "next/server"
import { prisma } from "@/db"
import { addGenerationJob } from "@/lib/queue"

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { templateId, columnMapping, rows } = body

    const template = await prisma.template.findUnique({
      where: { id: templateId },
      include: { fields: true },
    })

    if (!template) return NextResponse.json({ error: "Template not found" }, { status: 404 })

    const batchJob = await prisma.batchJob.create({
      data: {
        templateId,
        status: "pending",
        totalCount: rows.length,
        columnMapping,
        rawData: rows,
      },
    })

    await addGenerationJob({
      batchId: batchJob.id,
      templateId,
      studentData: rows,
      fieldConfigs: template.fields,
      badgeConfig: template.statusBadgeEnabled
        ? { text: template.statusBadgeText }
        : null,
    })

    return NextResponse.json({ batchId: batchJob.id }, { status: 201 })
  } catch (err) {
    console.error("Failed to start batch:", err)
    return NextResponse.json({ error: "Failed to start batch" }, { status: 500 })
  }
}
