'use client'

import { useState } from 'react'
import { ArrowUpRight, Download } from 'lucide-react'

export type DocumentCardData = {
  id: number
  title: string
  description?: string | null
  category?: string | null
  url: string
  filename?: string | null
  filesize?: number | null
}

const formatSize = (bytes?: number | null): string | null => {
  if (!bytes) return null
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export const DocumentViewer = ({ documents }: { documents: DocumentCardData[] }) => {
  const [activeId, setActiveId] = useState<number>(documents[0]?.id)
  const active = documents.find((doc) => doc.id === activeId) ?? documents[0]

  if (!active) return null

  const size = formatSize(active.filesize)

  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {documents.map((doc) => {
            const isActive = doc.id === active.id
            return (
              <button
                className={`text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-[#193354] underline decoration-[#4DC1DF] decoration-2 underline-offset-8 dark:text-white'
                    : 'text-[#5b6b80] hover:text-[#0e8fb0] dark:text-white/60 dark:hover:text-[#4DC1DF]'
                }`}
                key={doc.id}
                onClick={() => setActiveId(doc.id)}
                type="button"
              >
                {doc.title}
              </button>
            )
          })}
        </div>
        <div className="flex items-center gap-2">
          <a
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#193354] transition-colors hover:text-[#0e8fb0] dark:text-white dark:hover:text-[#4DC1DF]"
            href={active.url}
            rel="noopener noreferrer"
            target="_blank"
          >
            Open
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
          <a
            className="inline-flex items-center gap-1.5 rounded-full bg-[#193354] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#24456e] dark:bg-[#4DC1DF] dark:text-[#0d1f38] dark:hover:bg-[#6fcbeb]"
            download={active.filename ?? true}
            href={active.url}
          >
            <Download aria-hidden="true" className="h-3.5 w-3.5" />
            Download
          </a>
        </div>
      </div>

      <p className="mb-3 text-xs font-semibold tracking-wide text-[#8a97a8] uppercase">
        PDF{size ? ` · ${size}` : ''}
        {active.filename ? ` · ${active.filename}` : ''}
        {active.description ? ` — ${active.description}` : ''}
      </p>

      <iframe
        className="h-[80vh] min-h-[480px] w-full bg-[#f4f7fb] dark:bg-[#0d1f38]"
        key={active.id}
        src={active.url}
        title={`${active.title} viewer`}
      />
    </div>
  )
}
