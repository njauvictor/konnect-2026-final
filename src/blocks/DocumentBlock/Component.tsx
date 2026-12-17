import { draftMode } from 'next/headers'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

import type { DocumentBlock as DocumentBlockProps, Document } from '@/payload-types'

import { DocumentViewer } from './DocumentViewer'

export const DocumentBlock = async ({
  description,
  documents: documentsField,
  eyebrow,
  heading,
}: DocumentBlockProps) => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })

  const selectedIds = (documentsField ?? [])
    .map((entry) => (typeof entry === 'object' && entry !== null ? entry.id : entry))
    .filter((id): id is number => typeof id === 'number')

  let documents: Document[] = []

  if (selectedIds.length > 0) {
    const { docs } = await payload.find({
      collection: 'documents',
      depth: 0,
      draft,
      limit: selectedIds.length,
      overrideAccess: draft,
      pagination: false,
      where: {
        and: [
          { id: { in: selectedIds } },
          ...(draft ? [] : [{ _status: { equals: 'published' } }]),
        ],
      },
    })
    const byId = new Map(docs.map((doc) => [doc.id, doc]))
    documents = selectedIds.map((id) => byId.get(id)).filter((doc): doc is Document => Boolean(doc))
  } else {
    const { docs } = await payload.find({
      collection: 'documents',
      depth: 0,
      draft,
      limit: 12,
      overrideAccess: draft,
      pagination: false,
      sort: '-publishedAt',
      where: {
        ...(draft ? {} : { _status: { equals: 'published' } }),
      },
    })
    documents = docs
  }

  const available = documents.filter((doc): doc is Document & { url: string } => Boolean(doc.url))
  if (available.length === 0) return null

  return (
    <section className="w-full px-4 md:px-6 lg:px-12 -mt-12">
      <div className="mx-auto max-w-[1400px]">
        <DocumentViewer
          documents={available.map((doc) => ({
            id: doc.id,
            title: doc.title,
            description: doc.description,
            category: doc.category,
            url: doc.url,
            filename: doc.filename,
            filesize: doc.filesize,
          }))}
        />
      </div>
    </section>
  )
}
