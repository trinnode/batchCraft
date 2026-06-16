"use client"

import { useState, useRef, useCallback, type DragEvent, type ChangeEvent } from "react"
import { useRouter } from "next/navigation"

interface FieldOverlay {
  id: string
  label: string
  fieldType: "text" | "image" | "badge"
  x: number
  y: number
  width: number
  height: number
  fontFamily: string
  fontSize: number
  fontColor: string
  fontWeight: string
  textAlign: "left" | "center" | "right"
  autoFontSize: boolean
  minFontSize: number
  isRounded: boolean
  orderIndex: number
}

let fieldCounter = 0

export default function NewTemplatePage() {
  const router = useRouter()
  const canvasRef = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState<"design" | "fields">("design")
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [baseImageUrl, setBaseImageUrl] = useState("")
  const [canvasWidth, setCanvasWidth] = useState(800)
  const [canvasHeight, setCanvasHeight] = useState(1200)
  const [statusBadgeText, setStatusBadgeText] = useState("Personality of the Day")
  const [statusBadgeEnabled, setStatusBadgeEnabled] = useState(true)
  const [fields, setFields] = useState<FieldOverlay[]>([])
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [isUploading, setIsUploading] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const selectedField = fields.find(f => f.id === selectedFieldId)

  const handleImageUpload = useCallback(async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setIsUploading(true)
    const formData = new FormData()
    formData.append("file", file)
    const res = await fetch("/api/upload", { method: "POST", body: formData })
    const data = await res.json()
    if (data.url) setBaseImageUrl(data.url)
    setIsUploading(false)
  }, [])

  const handleDrop = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith("image/")) {
      const input = document.createElement("input")
      input.type = "file"
      input.accept = "image/*"
      input.onchange = (ev) => {
        const target = ev.target as HTMLInputElement
        if (target.files?.[0]) {
          const fd = new FormData()
          fd.append("file", target.files[0])
          fetch("/api/upload", { method: "POST", body: fd })
            .then(r => r.json())
            .then(d => { if (d.url) setBaseImageUrl(d.url) })
        }
      }
      input.click()
    }
  }, [])

  const addField = useCallback((type: FieldOverlay["fieldType"]) => {
    fieldCounter++
    const base: FieldOverlay = {
      id: `field-${fieldCounter}`,
      label: type === "image" ? "Photo" : type === "badge" ? "Badge" : `Field ${fieldCounter}`,
      fieldType: type,
      x: 50,
      y: 100 + fields.length * 60,
      width: type === "image" ? 180 : type === "badge" ? 400 : 300,
      height: type === "image" ? 180 : 50,
      fontFamily: "Inter",
      fontSize: type === "badge" ? 36 : 48,
      fontColor: type === "badge" ? "#4f46e5" : "#000000",
      fontWeight: "bold",
      textAlign: "center",
      autoFontSize: true,
      minFontSize: 10,
      isRounded: type === "image",
      orderIndex: fields.length,
    }
    setFields(prev => [...prev, base])
    setSelectedFieldId(base.id)
  }, [fields.length])

  const handleFieldMouseDown = useCallback((e: React.MouseEvent, fieldId: string) => {
    e.stopPropagation()
    setSelectedFieldId(fieldId)
    const field = fields.find(f => f.id === fieldId)
    if (!field) return
    setIsDragging(true)
    setDragStart({ x: e.clientX - field.x, y: e.clientY - field.y })
  }, [fields])

  const handleCanvasMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging || !selectedFieldId) return
    const rect = canvasRef.current?.getBoundingClientRect()
    if (!rect) return
    const newX = Math.max(0, Math.min(canvasWidth - 30, e.clientX - dragStart.x - rect.left))
    const newY = Math.max(0, Math.min(canvasHeight - 30, e.clientY - dragStart.y - rect.top))
    setFields(prev => prev.map(f =>
      f.id === selectedFieldId ? { ...f, x: newX, y: newY } : f
    ))
  }, [isDragging, selectedFieldId, dragStart, canvasWidth, canvasHeight])

  const handleCanvasMouseUp = useCallback(() => setIsDragging(false), [])

  const updateField = useCallback((id: string, updates: Partial<FieldOverlay>) => {
    setFields(prev => prev.map(f => f.id === id ? { ...f, ...updates } : f))
  }, [])

  const deleteField = useCallback((id: string) => {
    setFields(prev => prev.filter(f => f.id !== id))
    if (selectedFieldId === id) setSelectedFieldId(null)
  }, [selectedFieldId])

  const saveTemplate = useCallback(async () => {
    if (!name.trim() || !baseImageUrl) return
    setIsSaving(true)
    try {
      const res = await fetch("/api/templates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, description, baseImageUrl, canvasWidth, canvasHeight, statusBadgeText, statusBadgeEnabled }),
      })
      const template = await res.json()
      for (const field of fields) {
        await fetch(`/api/templates/${template.id}/fields`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(field),
        })
      }
      router.push(`/templates/${template.id}/generate`)
    } catch (err) {
      console.error("Failed to save template:", err)
    } finally {
      setIsSaving(false)
    }
  }, [name, description, baseImageUrl, canvasWidth, canvasHeight, statusBadgeText, statusBadgeEnabled, fields, router])

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Create New Template</h1>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Upload your design and configure the dynamic fields.</p>

      <div className="mb-8 mt-6 flex items-center gap-4 text-sm">
        <button
          onClick={() => setStep("design")}
          className={`rounded-full px-4 py-2 transition-colors ${
            step === "design"
              ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white"
              : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
          }`}
        >
          1. Upload Design
        </button>
        <div className="h-px w-8 bg-slate-300 dark:bg-slate-700" />
        <button
          onClick={() => setStep("fields")}
          className={`rounded-full px-4 py-2 transition-colors ${
            step === "fields"
              ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white"
              : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
          }`}
        >
          2. Configure Fields
        </button>
      </div>

      {step === "design" && (
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Template Name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. CS Department Personality of the Day"
                className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder-slate-500"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Description (optional)</label>
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Describe what this template is for"
                rows={3}
                className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder-slate-500"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Status Badge Text</label>
              <div className="mt-1 flex items-center gap-3">
                <input
                  type="text"
                  value={statusBadgeText}
                  onChange={e => setStatusBadgeText(e.target.value)}
                  className="block flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder-slate-500"
                />
                <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <input
                    type="checkbox"
                    checked={statusBadgeEnabled}
                    onChange={e => setStatusBadgeEnabled(e.target.checked)}
                    className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800"
                  />
                  Enabled
                </label>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Canvas Width (px)</label>
                <input
                  type="number"
                  value={canvasWidth}
                  onChange={e => setCanvasWidth(Number(e.target.value))}
                  className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Canvas Height (px)</label>
                <input
                  type="number"
                  value={canvasHeight}
                  onChange={e => setCanvasHeight(Number(e.target.value))}
                  className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
            </div>
          </div>

          <div>
            <div
              onDragOver={e => e.preventDefault()}
              onDrop={handleDrop}
              className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-800/50"
            >
              {baseImageUrl ? (
                <div className="relative w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={baseImageUrl} alt="Design preview" className="mx-auto max-h-96 rounded-lg object-contain" />
                  <button
                    onClick={() => setBaseImageUrl("")}
                    className="mt-4 text-sm font-medium text-red-600 transition-colors hover:text-red-500 dark:text-red-400"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <>
                  <div className="rounded-full bg-gradient-to-br from-indigo-100 to-violet-100 p-4 dark:from-indigo-900/50 dark:to-violet-900/50">
                    <svg className="h-8 w-8 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.41a2.25 2.25 0 013.182 0l2.909 2.91m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                    </svg>
                  </div>
                  <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">Drag and drop your design image here, or click to browse</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-500">PNG or JPG recommended</p>
                  <label className="mt-6 cursor-pointer rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:from-indigo-500 hover:to-violet-500">
                    {isUploading ? "Uploading..." : "Upload Design"}
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                </>
              )}
            </div>
          </div>

          <div className="flex justify-end lg:col-span-2">
            <button
              onClick={() => setStep("fields")}
              disabled={!baseImageUrl || !name.trim()}
              className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50 disabled:hover:from-indigo-600 disabled:hover:to-violet-600"
            >
              Next: Configure Fields
            </button>
          </div>
        </div>
      )}

      {step === "fields" && (
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-1">
            <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-semibold text-slate-900 dark:text-white">Fields</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                <button onClick={() => addField("text")} className="rounded-lg bg-indigo-100 px-3 py-1.5 text-sm font-medium text-indigo-700 transition-colors hover:bg-indigo-200 dark:bg-indigo-900/50 dark:text-indigo-300 dark:hover:bg-indigo-800/50">
                  + Text Field
                </button>
                <button onClick={() => addField("image")} className="rounded-lg bg-emerald-100 px-3 py-1.5 text-sm font-medium text-emerald-700 transition-colors hover:bg-emerald-200 dark:bg-emerald-900/50 dark:text-emerald-300 dark:hover:bg-emerald-800/50">
                  + Image Field
                </button>
                <button onClick={() => addField("badge")} className="rounded-lg bg-violet-100 px-3 py-1.5 text-sm font-medium text-violet-700 transition-colors hover:bg-violet-200 dark:bg-violet-900/50 dark:text-violet-300 dark:hover:bg-violet-800/50">
                  + Badge
                </button>
              </div>
              <div className="mt-4 space-y-2">
                {fields.map(field => (
                  <div
                    key={field.id}
                    onClick={() => setSelectedFieldId(field.id)}
                    className={`cursor-pointer rounded-lg border p-3 text-sm transition-colors ${
                      selectedFieldId === field.id
                        ? "border-indigo-500 bg-indigo-50 dark:border-indigo-600 dark:bg-indigo-900/20"
                        : "border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-slate-900 dark:text-white">{field.label}</span>
                      <span className={`rounded px-2 py-0.5 text-xs font-medium ${
                        field.fieldType === "text" ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300" :
                        field.fieldType === "image" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300" :
                        "bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-300"
                      }`}>
                        {field.fieldType}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-500">
                      ({field.x}, {field.y}) &mdash; {field.width}&times;{field.height}
                    </p>
                  </div>
                ))}
                {fields.length === 0 && (
                  <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-500">No fields yet. Click a button above to add one.</p>
                )}
              </div>
            </div>

            {selectedField && (
              <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-slate-900 dark:text-white">Configure Field</h3>
                  <button onClick={() => deleteField(selectedField.id)} className="text-sm font-medium text-red-600 transition-colors hover:text-red-500 dark:text-red-400">
                    Delete
                  </button>
                </div>
                <div className="mt-3 space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">Label</label>
                    <input
                      type="text"
                      value={selectedField.label}
                      onChange={e => updateField(selectedField.id, { label: e.target.value })}
                      className="mt-1 block w-full rounded border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {(["x", "y", "width", "height"] as const).map(prop => (
                      <div key={prop}>
                        <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">{prop.toUpperCase()}</label>
                        <input
                          type="number"
                          value={selectedField[prop]}
                          onChange={e => updateField(selectedField.id, { [prop]: Number(e.target.value) })}
                          className="mt-1 block w-full rounded border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                        />
                      </div>
                    ))}
                  </div>

                  {selectedField.fieldType === "text" && (
                    <>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">Font Family</label>
                          <input
                            type="text"
                            value={selectedField.fontFamily}
                            onChange={e => updateField(selectedField.id, { fontFamily: e.target.value })}
                            className="mt-1 block w-full rounded border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">Font Size</label>
                          <input
                            type="number"
                            value={selectedField.fontSize}
                            onChange={e => updateField(selectedField.id, { fontSize: Number(e.target.value) })}
                            className="mt-1 block w-full rounded border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">Font Color</label>
                          <input
                            type="color"
                            value={selectedField.fontColor}
                            onChange={e => updateField(selectedField.id, { fontColor: e.target.value })}
                            className="mt-1 block w-full rounded border border-slate-300 bg-white px-1 py-1 dark:border-slate-700 dark:bg-slate-800"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">Font Weight</label>
                          <select
                            value={selectedField.fontWeight}
                            onChange={e => updateField(selectedField.id, { fontWeight: e.target.value })}
                            className="mt-1 block w-full rounded border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                          >
                            {["normal", "bold", "100", "300", "500", "700", "900"].map(w => (
                              <option key={w} value={w}>{w}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">Text Align</label>
                          <select
                            value={selectedField.textAlign}
                            onChange={e => updateField(selectedField.id, { textAlign: e.target.value as "left" | "center" | "right" })}
                            className="mt-1 block w-full rounded border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                          >
                            {["left", "center", "right"].map(a => (
                              <option key={a} value={a}>{a.charAt(0).toUpperCase() + a.slice(1)}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">Min Font Size</label>
                          <input
                            type="number"
                            value={selectedField.minFontSize}
                            onChange={e => updateField(selectedField.id, { minFontSize: Number(e.target.value) })}
                            className="mt-1 block w-full rounded border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                          />
                        </div>
                      </div>
                      <label className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                        <input
                          type="checkbox"
                          checked={selectedField.autoFontSize}
                          onChange={e => updateField(selectedField.id, { autoFontSize: e.target.checked })}
                          className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800"
                        />
                        Auto font sizing
                      </label>
                    </>
                  )}

                  {selectedField.fieldType === "image" && (
                    <label className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                      <input
                        type="checkbox"
                        checked={selectedField.isRounded}
                        onChange={e => updateField(selectedField.id, { isRounded: e.target.checked })}
                        className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800"
                      />
                      Circle crop (round photo)
                    </label>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-xs text-slate-500 dark:text-slate-500">Drag fields to position them on the design</p>
            </div>
            <div
              ref={canvasRef}
              onMouseMove={handleCanvasMouseMove}
              onMouseUp={handleCanvasMouseUp}
              onMouseLeave={handleCanvasMouseUp}
              className="relative mx-auto overflow-hidden rounded-lg border-2 border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900"
              style={{ width: "100%", maxWidth: canvasWidth, aspectRatio: `${canvasWidth}/${canvasHeight}` }}
            >
              {baseImageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={baseImageUrl} alt="Design" className="h-full w-full object-contain" draggable={false} />
              )}
              {fields.map(field => (
                <div
                  key={field.id}
                  onMouseDown={e => handleFieldMouseDown(e, field.id)}
                  className={`absolute cursor-move rounded border-2 transition-colors ${
                    selectedFieldId === field.id
                      ? "border-indigo-500 bg-indigo-500/10"
                      : "border-dashed border-slate-400 bg-white/30 hover:border-indigo-400 dark:border-slate-600 dark:bg-slate-900/30"
                  }`}
                  style={{
                    left: field.x,
                    top: field.y,
                    width: field.width,
                    height: field.height,
                    ...(field.isRounded ? { borderRadius: "50%" } : {}),
                  }}
                >
                  <span className="pointer-events-none flex h-full items-center justify-center text-[10px] text-slate-600 dark:text-slate-400">
                    {field.label}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setStep("design")}
                className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                Back
              </button>
              <button
                onClick={saveTemplate}
                disabled={isSaving || fields.length === 0}
                className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50"
              >
                {isSaving ? "Saving..." : "Save and Continue"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
