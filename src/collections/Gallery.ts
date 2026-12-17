import type { CollectionConfig } from 'payload'
import { createFolderField } from 'payload'

import { authenticated } from '../access/authenticated'
import { authenticatedOrPublished } from '../access/authenticatedOrPublished'
import { populatePublishedAt } from '../hooks/populatePublishedAt'
import { createRevalidateHooks } from '../hooks/revalidateDoc'

const { afterChange, afterDelete } = createRevalidateHooks('gallery', '/gallery')

export const Gallery: CollectionConfig = {
  slug: 'gallery',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  defaultPopulate: {
    title: true,
    image: true,
    category: true,
  },
  admin: {
    defaultColumns: ['image', 'title', 'category', 'updatedAt'],
    useAsTitle: 'title',
  },
  fields: [
    createFolderField({ relationTo: 'folders' }),
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Photo or video file.',
      },
      required: true,
    },
    {
      name: 'alt',
      type: 'text',
      admin: {
        description: 'Optional alt text. Falls back to the media alt text or title.',
      },
      maxLength: 200,
    },
    {
      name: 'title',
      type: 'text',
      admin: {
        description: 'Optional title shown on hover and as alt fallback.',
      },
      maxLength: 120,
    },
    {
      name: 'caption',
      type: 'textarea',
      admin: {
        description: 'Optional caption shown under the media.',
      },
      maxLength: 300,
    },
    {
      name: 'category',
      type: 'select',
      admin: {
        description: 'Gallery filter category.',
      },
      options: [
        { label: 'Installation', value: 'installation' },
        { label: 'Network / Fibre', value: 'network' },
        { label: 'Team', value: 'team' },
        { label: 'Events', value: 'events' },
        { label: 'Coverage Map', value: 'coverage' },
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
