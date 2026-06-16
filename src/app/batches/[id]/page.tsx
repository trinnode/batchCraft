"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { useQuery } from "@tanstack/react-query"

interface Flyer {
  id: string
  rowIndex: number
  studentName: string | null
  imageUrl: string | null
  status: string
}

interface BatchData {
  id: string
  status: string
  totalCount: number
  completedCount: number
  failedCount: number
  flyers: Flyer[]
}

export default function BatchDetailPage() {
  const params = useParams()
  const batchId = params.id as string

  const { data: batch, isLoading } = useQuery<BatchData>({
    queryKey: ["batch", batchId],
    queryFn: async () => {
      const res = await fetch(`/api/batches/${batchId}`)
      if (!res.ok) throw new Error("Failed to fetch batch")
      return res.json()
    },
    refetchInterval: 3000,
  })

  const [selectedFlyer, setSelectedFlyer] = useState<string | null>(null)

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 dark:border-slate-800 border-t-blue-600" />
      </div>
    )
  }

  if (!batch) {
    return <div className="py-24 text-center text-slate-600 dark:text-slate-400">Batch not found</div>
  }

  const completedFlyers = batch.flyers.filter(f => f.status === "completed")
  const failedFlyers = batch.flyers.filter(f => f.status === "failed")

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Batch Results</h1>
        <div className="mt-2 flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
          <span>Status: <span className={`font-medium ${
            batch.status === "completed" ? "text-green-600" :
            batch.status === "failed" ? "text-red-600" :
            "text-indigo-600"
          }`}>{batch.status}</span></span>
          <span>{batch.completedCount} completed</span>
          <span>{batch.failedCount} failed</span>
          <span>{batch.totalCount} total</span>
        </div>
        {batch.status === "completed" && completedFlyers.length > 0 && (
          <button
            onClick={async () => {
              const urls = completedFlyers.filter(f => f.imageUrl).map(f => f.imageUrl!)
              // Download all via links
              for (const url of urls) {
                const a = document.createElement("a")
                a.href = url
                a.download = url.split("/").pop() ?? "flyer.png"
                a.click()
              }
            }}
            className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Download All
          </button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {batch.flyers.map(flyer => (
          <div
            key={flyer.id}
            onClick={() => setSelectedFlyer(flyer.id === selectedFlyer ? null : flyer.id)}
            className={`cursor-pointer rounded-lg border bg-white p-2 shadow-sm dark:shadow-slate-900/50 ${
              flyer.status === "completed" ? "border-green-200" :
              flyer.status === "failed" ? "border-red-200" :
              "border-slate-200 dark:border-slate-800"
            }`}
          >
            {flyer.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={flyer.imageUrl} alt={flyer.studentName ?? `Flyer ${flyer.rowIndex}`} className="w-full rounded" />
            ) : (
              <div className="flex aspect-[3/4] items-center justify-center rounded bg-slate-100 dark:bg-slate-800 text-sm text-slate-500 dark:text-slate-500">
                {flyer.status === "pending" ? "Queued" : flyer.status === "failed" ? "Failed" : ""}
              </div>
            )}
            <p className="mt-1 truncate text-xs font-medium text-slate-900 dark:text-white">{flyer.studentName ?? `Row ${flyer.rowIndex + 1}`}</p>
            {flyer.imageUrl && (
              <a
                href={flyer.imageUrl}
                download
                onClick={e => e.stopPropagation()}
                className="mt-1 block text-xs text-indigo-600 hover:text-indigo-500"
              >
                Download
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
