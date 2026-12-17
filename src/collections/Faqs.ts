import type { CollectionConfig } from 'payload'
import { createFolderField } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { authenticated } from '../access/authenticated'
import { authenticatedOrPublished } from '../access/authenticatedOrPublished'
import { populatePublishedAt } from '../hooks/populatePublishedAt'
import { createRevalidateHooks } from '../hooks/revalidateDoc'

const { afterChange, afterDelete } = createRevalidateHooks('faqs', '/faqs')

export const Faqs: CollectionConfig = {
  slug: 'faqs',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  admin: {
    defaultColumns: ['question', 'category', 'updatedAt'],
    useAsTitle: 'question',
  },
  fields: [
    createFolderField({ relationTo: 'folders' }),
    {
      name: 'question',
      type: 'text',
      admin: {
        description: 'The FAQ question shown in the accordion.',
      },
      label: 'Question',
      maxLength: 200,
      required: true,
    },
    {
      name: 'answer',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
          ]
        },
      }),
      label: 'Answer',
      required: true,
    },
    {
      name: 'category',
      type: 'select',
      admin: {
        description: 'Optional grouping label for the FAQ.',
      },
      label: 'Category',
      options: [
        { label: 'General', value: 'general' },
        { label: 'Packages & Billing', value: 'packages' },
        { label: 'Technical Support', value: 'technical' },
        { label: 'Installation & Coverage', value: 'installation' },
        { label: 'Account', value: 'account' },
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
