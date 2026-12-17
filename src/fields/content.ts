import type { Field, TextareaField, UploadField } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

export const heroImageField: UploadField = {
  name: 'heroImage',
  type: 'upload',
  relationTo: 'media',
  admin: {
    description: 'Large banner image used on the detail page hero.',
  },
}

export const cardImageField: UploadField = {
  name: 'cardImage',
  type: 'upload',
  relationTo: 'media',
  admin: {
    description: 'Image shown on listing cards and archives. Falls back to the hero image when empty.',
  },
}

export const excerptField: TextareaField = {
  name: 'excerpt',
  type: 'textarea',
  admin: {
    description: 'Short summary shown on cards. Also used as the fallback meta description.',
  },
  maxLength: 300,
}

export const contentRichTextField = (): Field => ({
  name: 'content',
  type: 'richText',
  editor: lexicalEditor({
    features: ({ rootFeatures }) => {
      return [
        ...rootFeatures,
        HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
        FixedToolbarFeature(),
        InlineToolbarFeature(),
        HorizontalRuleFeature(),
      ]
    },
  }),
  label: false,
  required: true,
})
