import type { CollectionConfig } from 'payload'
import path from 'path'
import { fileURLToPath } from 'url'

import { authenticated } from '../access/authenticated'
import { authenticatedOrPublished } from '../access/authenticatedOrPublished'
import { populatePublishedAt } from '../hooks/populatePublishedAt'
import { createRevalidateHooks } from '../hooks/revalidateDoc'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const { afterChange, afterDelete } = createRevalidateHooks('documents', '/documents')

export const Documents: CollectionConfig = {
  slug: 'documents',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  admin: {
    defaultColumns: ['title', 'category', 'filename', 'updatedAt'],
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      admin: {
        description: 'Document title, e.g. "Privacy Policy".',
      },
      label: 'Title',
      maxLength: 160,
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'Optional short description shown on the document card.',
      },
      label: 'Description',
      maxLength: 300,
    },
    {
      name: 'category',
      type: 'select',
      admin: {
        description: 'Document grouping used for badges and filtering.',
      },
      label: 'Category',
      options: [
        { label: 'Policy', value: 'policy' },
        { label: 'Terms', value: 'terms' },
        { label: 'Guide', value: 'guide' },
        { label: 'Form', value: 'form' },
        { label: 'Other', value: 'other' },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        },
        position: 'sidebar',
      },
      hooks: {
        beforeChange: [
          ({ siblingData, value }) => {
            if (siblingData._status === 'published' && !value) {
              return new Date()
            }
            return value
          },
        ],
      },
    },
  ],
  hooks: {
    afterChange: [afterChange],
    beforeChange: [populatePublishedAt],
    afterDelete: [afterDelete],
  },
  upload: {
    // Uploads are stored inside the documents collection itself; files land in
    // public/documents and are served directly by Next.js.
    staticDir: path.resolve(dirname, '../../public/documents'),
    mimeTypes: ['application/pdf'],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100,
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
