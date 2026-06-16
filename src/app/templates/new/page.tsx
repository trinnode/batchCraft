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
    if (data.url) {
      setBaseImageUrl(data.url)
    }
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
          const formData = new FormData()
          formData.append("file", target.files[0])
          fetch("/api/upload", { method: "POST", body: formData })
            .then(r => r.json())
            .then(d => { if (d.url) setBaseImageUrl(d.url) })
        }
      }
      input.click()
    }
  }, [])

  const addTextField = useCallback(() => {
    fieldCounter++
    const newField: FieldOverlay = {
      id: `field-${fieldCounter}`,
      label: `Field ${fieldCounter}`,
      fieldType: "text",
      x: 50,
      y: 100 + fields.length * 60,
      width: 300,
      height: 50,
      fontFamily: "Inter",
      fontSize: 48,
      fontColor: "#000000",
      fontWeight: "normal",
      textAlign: "center",
      autoFontSize: true,
      minFontSize: 10,
      isRounded: false,
      orderIndex: fields.length,
    }
    setFields(prev => [...prev, newField])
    setSelectedFieldId(newField.id)
  }, [fields.length])

  const addImageField = useCallback(() => {
    fieldCounter++
    const newField: FieldOverlay = {
      id: `field-${fieldCounter}`,
      label: "Photo",
      fieldType: "image",
      x: 300,
      y: 200,
      width: 200,
      height: 200,
      fontFamily: "Inter",
      fontSize: 48,
      fontColor: "#000000",
      fontWeight: "normal",
      textAlign: "center",
      autoFontSize: true,
      minFontSize: 10,
      isRounded: true,
      orderIndex: fields.length,
    }
    setFields(prev => [...prev, newField])
    setSelectedFieldId(newField.id)
  }, [fields.length])

  const addBadgeField = useCallback(() => {
    fieldCounter++
    const newField: FieldOverlay = {
      id: `field-${fieldCounter}`,
      label: "Badge",
      fieldType: "badge",
      x: 200,
      y: 50,
      width: 400,
      height: 60,
      fontFamily: "Inter",
      fontSize: 36,
      fontColor: "#1a56db",
      fontWeight: "bold",
      textAlign: "center",
      autoFontSize: true,
      minFontSize: 10,
      isRounded: false,
      orderIndex: fields.length,
    }
    setFields(prev => [...prev, newField])
    setSelectedFieldId(newField.id)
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
    const newX = Math.max(0, e.clientX - dragStart.x)
    const newY = Math.max(0, e.clientY - dragStart.y)
    setFields(prev => prev.map(f =>
      f.id === selectedFieldId ? { ...f, x: newX, y: newY } : f
    ))
  }, [isDragging, selectedFieldId, dragStart])

  const handleCanvasMouseUp = useCallback(() => {
    setIsDragging(false)
  }, [])

  const updateField = useCallback((id: string, updates: Partial<FieldOverlay>) => {
    setFields(prev => prev.map(f => f.id === id ? { ...f, ...updates } : f))
  }, [])

  const deleteField = useCallback((id: string) => {
    setFields(prev => prev.filter(f => f.id !== id))
    setSelectedFieldId(null)
  }, [])

  const saveTemplate = useCallback(async () => {
    if (!name.trim() || !baseImageUrl) return
    setIsSaving(true)
    try {
      const res = await fetch("/api/templates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          description,
          baseImageUrl,
          canvasWidth,
          canvasHeight,
          statusBadgeText,
          statusBadgeEnabled,
        }),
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
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Create New Template</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Upload your design and configure the dynamic fields.</p>
      </div>

      {/* Step indicator */}
      <div className="mb-8 flex items-center gap-4 text-sm">
        <button onClick={() => setStep("design")} className={`rounded-full px-4 py-2 ${step === "design" ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"}`}>
          1. Upload Design
        </button>
        <div className="h-px w-8 bg-slate-300" />
        <button onClick={() => setStep("fields")} className={`rounded-full px-4 py-2 ${step === "fields" ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"}`}>
          2. Configure Fields
        </button>
      </div>

      {step === "design" && (
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700">Template Name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. CS Department Personality of the Day"
                className="mt-1 block w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm shadow-sm dark:shadow-slate-900/50 focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700">Description (optional)</label>
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Describe what this template is for"
                rows={3}
                className="mt-1 block w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm shadow-sm dark:shadow-slate-900/50 focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700">Status Badge Text</label>
              <div className="mt-1 flex items-center gap-3">
                <input
                  type="text"
                  value={statusBadgeText}
                  onChange={e => setStatusBadgeText(e.target.value)}
                  className="block flex-1 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm shadow-sm dark:shadow-slate-900/50 focus:border-indigo-500 focus:outline-none"
                />
                <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <input
                    type="checkbox"
                    checked={statusBadgeEnabled}
                    onChange={e => setStatusBadgeEnabled(e.target.checked)}
                    className="rounded border-slate-300 dark:border-slate-700"
                  />
                  Enabled
                </label>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">Canvas Width (px)</label>
                <input
                  type="number"
                  value={canvasWidth}
                  onChange={e => setCanvasWidth(Number(e.target.value))}
                  className="mt-1 block w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm shadow-sm dark:shadow-slate-900/50 focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Canvas Height (px)</label>
                <input
                  type="number"
                  value={canvasHeight}
                  onChange={e => setCanvasHeight(Number(e.target.value))}
                  className="mt-1 block w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm shadow-sm dark:shadow-slate-900/50 focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <div
              onDragOver={e => e.preventDefault()}
              onDrop={handleDrop}
              className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-700 dark:border-slate-700 bg-white dark:bg-slate-900 p-12 text-center"
            >
              {baseImageUrl ? (
                <div className="relative w-full">
                  <img
                    src={baseImageUrl}
                    alt="Design preview"
                    className="mx-auto max-h-96 rounded-lg object-contain"
                  />
                  <button
                    onClick={() => setBaseImageUrl("")}
                    className="mt-4 text-sm text-red-600 hover:text-red-500"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <>
                  <svg className="mx-auto h-12 w-12 text-slate-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">Drag and drop your design image here, or click to browse</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-500">PNG or JPG recommended</p>
                  <label className="mt-4 cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500">
                    {isUploading ? "Uploading..." : "Upload Design"}
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                </>
              )}
            </div>
          </div>

          <div className="lg:col-span-2 flex justify-end">
            <button
              onClick={() => setStep("fields")}
              disabled={!baseImageUrl || !name.trim()}
              className="rounded-lg bg-indigo-600 px-6 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50"
            >
              Next: Configure Fields
            </button>
          </div>
        </div>
      )}

      {step === "fields" && (
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Field list + add buttons */}
          <div className="space-y-4 lg:col-span-1">
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <h3 className="font-semibold text-slate-900 dark:text-white">Fields</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                <button onClick={addTextField} className="rounded bg-indigo-100 px-3 py-1.5 text-sm text-indigo-700 hover:bg-indigo-200">
                  + Text Field
                </button>
                <button onClick={addImageField} className="rounded bg-emerald-100 px-3 py-1.5 text-sm text-emerald-700 hover:bg-emerald-200">
                  + Image Field
                </button>
                <button onClick={addBadgeField} className="rounded bg-violet-100 px-3 py-1.5 text-sm text-violet-700 hover:bg-violet-200">
                  + Badge
                </button>
              </div>
              <div className="mt-4 space-y-2">
                {fields.map(field => (
                  <div
                    key={field.id}
                    onClick={() => setSelectedFieldId(field.id)}
                    className={`cursor-pointer rounded-lg border p-3 text-sm ${
                      selectedFieldId === field.id
                        ? "border-indigo-500 bg-indigo-50"
                        : "border-slate-200 dark:border-slate-800 bg-white hover:bg-slate-50 dark:hover:bg-slate-800 dark:bg-slate-800/50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-slate-900 dark:text-white">{field.label}</span>
                      <span className={`rounded px-2 py-0.5 text-xs ${
                        field.fieldType === "text" ? "bg-indigo-100 text-indigo-700" :
                        field.fieldType === "image" ? "bg-emerald-100 text-emerald-700" :
                        "bg-violet-100 text-violet-700"
                      }`}>
                        {field.fieldType}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-500">
                      {field.x}, {field.y} — {field.width}×{field.height}
                    </p>
                  </div>
                ))}
                {fields.length === 0 && (
                  <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-500">No fields yet. Click a button above to add one.</p>
                )}
              </div>
            </div>

            {/* Selected field config */}
            {selectedField && (
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-slate-900 dark:text-white">Configure Field</h3>
                  <button onClick={() => deleteField(selectedField.id)} className="text-sm text-red-600 hover:text-red-500">
                    Delete
                  </button>
                </div>
                <div className="mt-3 space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700">Label</label>
                    <input
                      type="text"
                      value={selectedField.label}
                      onChange={e => updateField(selectedField.id, { label: e.target.value })}
                      className="mt-1 block w-full rounded border border-slate-300 dark:border-slate-700 px-2 py-1.5 text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-medium text-slate-700">X</label>
                      <input type="number" value={selectedField.x} onChange={e => updateField(selectedField.id, { x: Number(e.target.value) })} className="mt-1 block w-full rounded border border-slate-300 dark:border-slate-700 px-2 py-1.5 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700">Y</label>
                      <input type="number" value={selectedField.y} onChange={e => updateField(selectedField.id, { y: Number(e.target.value) })} className="mt-1 block w-full rounded border border-slate-300 dark:border-slate-700 px-2 py-1.5 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700">Width</label>
                      <input type="number" value={selectedField.width} onChange={e => updateField(selectedField.id, { width: Number(e.target.value) })} className="mt-1 block w-full rounded border border-slate-300 dark:border-slate-700 px-2 py-1.5 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700">Height</label>
                      <input type="number" value={selectedField.height} onChange={e => updateField(selectedField.id, { height: Number(e.target.value) })} className="mt-1 block w-full rounded border border-slate-300 dark:border-slate-700 px-2 py-1.5 text-sm" />
                    </div>
                  </div>

                  {selectedField.fieldType === "text" && (
                    <>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-xs font-medium text-slate-700">Font Family</label>
                          <input
                            type="text"
                            value={selectedField.fontFamily}
                            onChange={e => updateField(selectedField.id, { fontFamily: e.target.value })}
                            className="mt-1 block w-full rounded border border-slate-300 dark:border-slate-700 px-2 py-1.5 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-700">Font Size (max)</label>
                          <input
                            type="number"
                            value={selectedField.fontSize}
                            onChange={e => updateField(selectedField.id, { fontSize: Number(e.target.value) })}
                            className="mt-1 block w-full rounded border border-slate-300 dark:border-slate-700 px-2 py-1.5 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-700">Font Color</label>
                          <input
                            type="color"
                            value={selectedField.fontColor}
                            onChange={e => updateField(selectedField.id, { fontColor: e.target.value })}
                            className="mt-1 block w-full rounded border border-slate-300 dark:border-slate-700 px-2 py-1.5 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-700">Font Weight</label>
                          <select
                            value={selectedField.fontWeight}
                            onChange={e => updateField(selectedField.id, { fontWeight: e.target.value })}
                            className="mt-1 block w-full rounded border border-slate-300 dark:border-slate-700 px-2 py-1.5 text-sm"
                          >
                            <option value="normal">Normal</option>
                            <option value="bold">Bold</option>
                            <option value="100">Thin (100)</option>
                            <option value="300">Light (300)</option>
                            <option value="500">Medium (500)</option>
                            <option value="700">Bold (700)</option>
                            <option value="900">Black (900)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-700">Text Align</label>
                          <select
                            value={selectedField.textAlign}
                            onChange={e => updateField(selectedField.id, { textAlign: e.target.value as "left" | "center" | "right" })}
                            className="mt-1 block w-full rounded border border-slate-300 dark:border-slate-700 px-2 py-1.5 text-sm"
                          >
                            <option value="left">Left</option>
                            <option value="center">Center</option>
                            <option value="right">Right</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-700">Min Font Size</label>
                          <input
                            type="number"
                            value={selectedField.minFontSize}
                            onChange={e => updateField(selectedField.id, { minFontSize: Number(e.target.value) })}
                            className="mt-1 block w-full rounded border border-slate-300 dark:border-slate-700 px-2 py-1.5 text-sm"
                          />
                        </div>
                      </div>
                      <label className="flex items-center gap-2 text-xs text-slate-700">
                        <input
                          type="checkbox"
                          checked={selectedField.autoFontSize}
                          onChange={e => updateField(selectedField.id, { autoFontSize: e.target.checked })}
                          className="rounded border-slate-300 dark:border-slate-700"
                        />
                        Auto font sizing
                      </label>
                    </>
                  )}

                  {selectedField.fieldType === "image" && (
                    <label className="flex items-center gap-2 text-xs text-slate-700">
                      <input
                        type="checkbox"
                        checked={selectedField.isRounded}
                        onChange={e => updateField(selectedField.id, { isRounded: e.target.checked })}
                        className="rounded border-slate-300 dark:border-slate-700"
                      />
                      Circle crop (round photo)
                    </label>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Canvas */}
          <div className="lg:col-span-2">
            <div
              ref={canvasRef}
              onMouseMove={handleCanvasMouseMove}
              onMouseUp={handleCanvasMouseUp}
              onMouseLeave={handleCanvasMouseUp}
              className="relative mx-auto overflow-hidden rounded-lg border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm dark:shadow-slate-900/50"
              style={{ width: "100%", maxWidth: canvasWidth, aspectRatio: `${canvasWidth}/${canvasHeight}` }}
            >
              {baseImageUrl && (
                <img
                  src={baseImageUrl}
                  alt="Design"
                  className="h-full w-full object-contain"
                  draggable={false}
                />
              )}
              {fields.map(field => (
                <div
                  key={field.id}
                  onMouseDown={e => handleFieldMouseDown(e, field.id)}
                  className={`absolute cursor-move rounded border-2 ${
                    selectedFieldId === field.id
                      ? "border-indigo-500 bg-indigo-500/10"
                      : "border-dashed border-slate-400 bg-white/30 hover:border-indigo-400"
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
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 dark:bg-slate-800/50"
              >
                Back
              </button>
              <button
                onClick={saveTemplate}
                disabled={isSaving || fields.length === 0}
                className="rounded-lg bg-indigo-600 px-6 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50"
              >
                {isSaving ? "Saving..." : "Save & Continue to Generate"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
