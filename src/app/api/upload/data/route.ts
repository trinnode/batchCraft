import { NextResponse } from "next/server"
import { parseSpreadsheet } from "@/lib/data-parser"

export async function POST(req: Request) {
  try {
    const formData = await req.formData()
    const file = formData.get("file") as File | null
    if (!file) return NextResponse.json({ error: "No file provided" }, { status: 400 })

    const buffer = Buffer.from(await file.arrayBuffer())
    const result = parseSpreadsheet(buffer, file.name)

    return NextResponse.json(result)
  } catch {
    return NextResponse.json({ error: "Failed to parse spreadsheet" }, { status: 500 })
  }
}
