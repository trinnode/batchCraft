import { NextResponse } from "next/server"
import { uploadToR2 } from "@/lib/r2"

export async function POST(req: Request) {
  try {
    const formData = await req.formData()
    const file = formData.get("file") as File | null
    if (!file) return NextResponse.json({ error: "No file provided" }, { status: 400 })

    const buffer = Buffer.from(await file.arrayBuffer())
    const key = `uploads/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`
    const url = await uploadToR2(key, buffer, file.type)

    return NextResponse.json({ url, key })
  } catch {
    return NextResponse.json({ error: "Upload failed" }, { status: 500 })
  }
}
