import * as XLSX from "xlsx"
import Papa from "papaparse"

export interface ParseResult {
  headers: string[]
  rows: Record<string, string>[]
}

export function parseExcel(buffer: Buffer): ParseResult {
  const workbook = XLSX.read(buffer, { type: "buffer" })
  const sheetName = workbook.SheetNames[0]
  const sheet = workbook.Sheets[sheetName]
  const json = XLSX.utils.sheet_to_json<Record<string, string>>(sheet, { defval: "" })
  const headers = json.length > 0 ? Object.keys(json[0]) : []
  return { headers, rows: json }
}

export function parseCSV(buffer: Buffer): ParseResult {
  const content = buffer.toString("utf-8")
  const result = Papa.parse<Record<string, string>>(content, {
    header: true,
    skipEmptyLines: true,
    dynamicTyping: false,
  })
  return {
    headers: result.meta.fields ?? [],
    rows: result.data,
  }
}

export function parseSpreadsheet(buffer: Buffer, filename: string): ParseResult {
  const ext = filename.split(".").pop()?.toLowerCase()
  if (ext === "csv") return parseCSV(buffer)
  return parseExcel(buffer)
}
