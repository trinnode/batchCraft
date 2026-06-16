"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { useQuery } from "@tanstack/react-query"

interface Template {
  id: string
  name: string
  description: string | null
  baseImageUrl: string
  canvasWidth: number
  canvasHeight: number
  statusBadgeText: string
  statusBadgeEnabled: boolean
  fields: Field[]
}

interface Field {
  id: string
  fieldType: string
  label: string
  columnKey: string | null
  x: number
  y: number
  width: number
  height: number
  fontFamily: string
  fontSize: number
  fontColor: string
  orderIndex: number
}

export default function GeneratePage() {
  const params = useParams()
  const router = useRouter()
  const templateId = params.id as string

  const [step, setStep] = useState<"data" | "mapping" | "preview">("data")
  const [headers, setHeaders] = useState<string[]>([])
  const [rows, setRows] = useState<Record<string, string>[]>([])
  const [columnMapping, setColumnMapping] = useState<Record<string, string>>({})
  const [previewImage, setPreviewImage] = useState<string | null>(null)
  const [previewRowIndex, setPreviewRowIndex] = useState(0)
  const [batchId, setBatchId] = useState<string | null>(null)
  const [batchStatus, setBatchStatus] = useState<string | null>(null)
  const [batchProgress, setBatchProgress] = useState({ completed: 0, failed: 0, total: 0 })
  const [isGenerating, setIsGenerating] = useState(false)

  const { data: template, isLoading } = useQuery<Template>({
    queryKey: ["template", templateId],
    queryFn: async () => {
      const res = await fetch(`/api/templates/${templateId}`)
      if (!res.ok) throw new Error("Failed to fetch template")
      return res.json()
    },
  })

  useEffect(() => {
    if (!batchId) return
    const interval = setInterval(async () => {
      const res = await fetch(`/api/batches/${batchId}`)
      const data = await res.json()
      setBatchStatus(data.status)
      setBatchProgress({ completed: data.completedCount, failed: data.failedCount, total: data.totalCount })
      if (data.status === "completed" || data.status === "failed" || data.status === "cancelled") {
        clearInterval(interval)
        setIsGenerating(false)
      }
    }, 2000)
    return () => clearInterval(interval)
  }, [batchId])

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const formData = new FormData()
    formData.append("file", file)
    const res = await fetch("/api/upload/data", { method: "POST", body: formData })
    const data = await res.json()
    if (data.headers) {
      setHeaders(data.headers)
      setRows(data.rows)
      setStep("mapping")
      if (template) {
        const mapping: Record<string, string> = {}
        for (const field of template.fields) {
          if (field.fieldType === "badge") continue
          const match = data.headers.find(
            (h: string) => h.toLowerCase().includes(field.label.toLowerCase())
          )
          if (match) mapping[field.id] = match
        }
        setColumnMapping(mapping)
      }
    }
  }

  const handleGeneratePreview = async () => {
    if (!template || rows.length === 0) return
    const row = rows[previewRowIndex]
    const mappedRow: Record<string, string> = {}
    for (const [fieldId, column] of Object.entries(columnMapping)) {
      mappedRow[fieldId] = row[column] ?? ""
    }
    const res = await fetch("/api/generate/preview", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ templateId, row: mappedRow }),
    })
    const data = await res.json()
    if (data.preview) {
      setPreviewImage(data.preview)
      setStep("preview")
    }
  }

  const handleGenerateAll = async () => {
    setIsGenerating(true)
    const mappedRows = rows.map(row => {
      const mapped: Record<string, string> = {}
      for (const [fieldId, column] of Object.entries(columnMapping)) {
        mapped[fieldId] = row[column] ?? ""
      }
      return mapped
    })
    const res = await fetch("/api/generate/batch", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ templateId, columnMapping, rows: mappedRows }),
    })
    const data = await res.json()
    if (data.batchId) setBatchId(data.batchId)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-32">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600 dark:border-slate-700 dark:border-t-indigo-400" />
      </div>
    )
  }

  if (!template) {
    return <div className="py-24 text-center text-slate-600 dark:text-slate-400">Template not found</div>
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Generate Flyers</h1>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
        Template: <span className="font-medium text-slate-900 dark:text-white">{template.name}</span>
      </p>

      <div className="mb-8 mt-6 flex items-center gap-4 text-sm">
        {(["data", "mapping", "preview"] as const).map((s, i) => (
          <div key={s} className="flex items-center gap-4">
            <button
              onClick={() => setStep(s)}
              className={`rounded-full px-4 py-2 transition-colors ${
                step === s
                  ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white"
                  : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
              }`}
            >
              {i + 1}. {s === "data" ? "Upload Data" : s === "mapping" ? "Map Columns" : "Preview and Generate"}
            </button>
            {i < 2 && <div className="h-px w-8 bg-slate-300 dark:bg-slate-700" />}
          </div>
        ))}
      </div>

      {step === "data" && (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-white p-16 text-center dark:border-slate-700 dark:bg-slate-800/50">
          <div className="rounded-full bg-gradient-to-br from-indigo-100 to-violet-100 p-4 dark:from-indigo-900/50 dark:to-violet-900/50">
            <svg className="h-8 w-8 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
            </svg>
          </div>
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">Upload your Google Forms spreadsheet (Excel or CSV)</p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-500">The first row should contain column headers matching your form fields.</p>
          <label className="mt-6 cursor-pointer rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:from-indigo-500 hover:to-violet-500">
            Upload Spreadsheet
            <input type="file" accept=".xlsx,.xls,.csv" onChange={handleFileUpload} className="hidden" />
          </label>
        </div>
      )}

      {step === "mapping" && (
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">Spreadsheet Columns</h3>
            <p className="mt-1 text-xs text-slate-500">{rows.length} rows found</p>
            <div className="mt-4 space-y-2">
              {headers.map(header => (
                <div key={header} className="rounded-lg border border-slate-200 bg-white p-3 text-sm dark:border-slate-800 dark:bg-slate-900">
                  <span className="font-medium text-slate-900 dark:text-white">{header}</span>
                  <span className="ml-2 text-xs text-slate-500 dark:text-slate-500">
                    {Object.entries(columnMapping).find(([, v]) => v === header)?.[0]
                      ? template.fields.find(f => f.id === Object.entries(columnMapping).find(([, v]) => v === header)?.[0])?.label ?? "Unmapped"
                      : "Unmapped"}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">Template Fields</h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-500">Select which column maps to each field</p>
            <div className="mt-4 space-y-3">
              {template.fields.filter(f => f.fieldType !== "badge").map(field => (
                <div key={field.id} className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                    {field.label} ({field.fieldType})
                  </label>
                  <select
                    value={columnMapping[field.id] ?? ""}
                    onChange={e => setColumnMapping(prev => ({ ...prev, [field.id]: e.target.value }))}
                    className="mt-1 block w-full rounded border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option value="">Select column</option>
                    {headers.map(h => (
                      <option key={h} value={h}>{h}</option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-3 lg:col-span-2">
            <button
              onClick={() => setStep("data")}
              className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              Back
            </button>
            <button
              onClick={handleGeneratePreview}
              disabled={!Object.values(columnMapping).some(Boolean)}
              className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50"
            >
              Preview Sample
            </button>
          </div>
        </div>
      )}

      {step === "preview" && (
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">Sample Preview</h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-500">
              Showing row {previewRowIndex + 1} of {rows.length}
            </p>
            {previewImage ? (
              <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={previewImage} alt="Preview flyer" className="w-full" />
              </div>
            ) : (
              <div className="mt-4 flex items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-white p-16 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-800/50">
                Click Generate Preview to see a sample
              </div>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                onClick={handleGeneratePreview}
                className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:from-indigo-500 hover:to-violet-500"
              >
                Generate Preview
              </button>
              <button
                disabled={previewRowIndex <= 0}
                onClick={() => setPreviewRowIndex(i => Math.max(0, i - 1))}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                Previous
              </button>
              <button
                disabled={previewRowIndex >= rows.length - 1}
                onClick={() => setPreviewRowIndex(i => i + 1)}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                Next
              </button>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">Batch Generation</h3>
            <div className="mt-4 space-y-4">
              <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Total Students</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{rows.length}</span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Fields Configured</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {Object.values(columnMapping).filter(Boolean).length} of {template.fields.filter(f => f.fieldType !== "badge").length}
                  </span>
                </div>
              </div>

              {batchId && (
                <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                  <h4 className="font-medium text-slate-900 dark:text-white">Progress</h4>
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
                      <span>Generating...</span>
                      <span>{batchProgress.completed + batchProgress.failed} / {batchProgress.total}</span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all"
                        style={{ width: `${batchProgress.total > 0 ? ((batchProgress.completed + batchProgress.failed) / batchProgress.total) * 100 : 0}%` }}
                      />
                    </div>
                    {batchStatus === "completed" && (
                      <div className="mt-3 text-sm font-medium text-emerald-600 dark:text-emerald-400">All flyers generated successfully</div>
                    )}
                    {batchProgress.failed > 0 && (
                      <div className="mt-1 text-sm font-medium text-red-600 dark:text-red-400">{batchProgress.failed} failed</div>
                    )}
                  </div>
                </div>
              )}

              <button
                onClick={handleGenerateAll}
                disabled={isGenerating}
                className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50"
              >
                {isGenerating ? "Generating..." : `Generate All (${rows.length} flyers)`}
              </button>

              {batchId && batchStatus === "completed" && (
                <div className="flex gap-2">
                  <button
                    onClick={() => router.push(`/batches/${batchId}`)}
                    className="flex-1 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                  >
                    View Results
                  </button>
                  <button
                    onClick={() => router.push(`/templates/${templateId}/generate`)}
                    className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                  >
                    Generate Another Batch
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
