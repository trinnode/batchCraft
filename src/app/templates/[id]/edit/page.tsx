"use client"

import { useParams, useRouter } from "next/navigation"
import { useQuery } from "@tanstack/react-query"
import Link from "next/link"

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
  x: number
  y: number
  width: number
  height: number
  fontFamily: string
  fontSize: number
  fontColor: string
  textAlign: string
  autoFontSize: boolean
  minFontSize: number
  isRounded: boolean
  orderIndex: number
}

export default function EditTemplatePage() {
  const params = useParams()
  const router = useRouter()
  const templateId = params.id as string

  const { data: template, isLoading } = useQuery<Template>({
    queryKey: ["template", templateId],
    queryFn: async () => {
      const res = await fetch(`/api/templates/${templateId}`)
      if (!res.ok) throw new Error("Failed to fetch template")
      return res.json()
    },
  })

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
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Edit Template</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{template.name}</p>
      </div>

      {/* Template info + fields display */}
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm dark:shadow-slate-900/50">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={template.baseImageUrl} alt={template.name} className="w-full" />
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <h3 className="font-semibold text-slate-900 dark:text-white">Fields ({template.fields.length})</h3>
            <div className="mt-3 space-y-2">
              {template.fields.map(field => (
                <div key={field.id} className="rounded border border-slate-100 bg-slate-50 dark:bg-slate-800/50 p-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-slate-900 dark:text-white">{field.label}</span>
                    <span className={`rounded px-2 py-0.5 text-xs ${
                      field.fieldType === "text" ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300" :
                      field.fieldType === "image" ? "bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300" :
                      "bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300"
                    }`}>{field.fieldType}</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-500">
                    Position: ({field.x}, {field.y}) | Size: {field.width}×{field.height} | Font: {field.fontFamily} {field.fontSize}px
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <Link
              href={`/templates/${templateId}/generate`}
              className="flex-1 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-center text-sm font-semibold text-white shadow-sm transition-all hover:from-indigo-500 hover:to-violet-500"
            >
              Generate Flyers
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
