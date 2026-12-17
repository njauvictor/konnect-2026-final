import type { Field } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { linkGroup } from '@/fields/linkGroup'

export const hero: Field = {
  name: 'hero',
  type: 'group',
  label: false,

  fields: [
    {
      name: 'type',
      type: 'select',
      label: 'Hero Layout',
      defaultValue: 'lowImpact',
      required: true,
      options: [
        { label: 'None', value: 'none' },
        { label: 'High Impact — Carousel', value: 'highImpact' },
        { label: 'Medium Impact', value: 'mediumImpact' },
        { label: 'Low Impact', value: 'lowImpact' },
        { label: 'Book a Package', value: 'bookPackage' },
        { label: 'Split Showcase', value: 'splitShowcase' },
      ],
    },

    {
      name: 'richText',
      type: 'richText',
      label: 'Hero Content',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => [
          ...rootFeatures,
          HeadingFeature({
            enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'],
          }),
          FixedToolbarFeature(),
          InlineToolbarFeature(),
        ],
      }),
      admin: {
        description: 'Add your hero heading, description and supporting content.',
      },
    },

    linkGroup({
      overrides: {
        maxRows: 2,
        admin: {
          description: 'Add up to two hero call-to-action buttons.',
        },
      },
    }),

    // Carousel images
    {
      name: 'slides',
      type: 'array',
      label: 'Hero Carousel Images',
      minRows: 1,
      maxRows: 10,
      labels: {
        singular: 'Slide',
        plural: 'Carousel Slides',
      },
      admin: {
        condition: (_, { type } = {}) => type === 'highImpact',
        initCollapsed: false,
        description: 'Upload multiple images. Drag and drop to change their display order.',
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
          label: 'Slide Image',
        },
        {
          name: 'alt',
          type: 'text',
          label: 'Image Alt Text',
          admin: {
            description: 'Describe the image for accessibility and SEO.',
          },
        },
      ],
    },

    // Carousel settings
    {
      name: 'autoplay',
      type: 'checkbox',
      label: 'Enable Autoplay',
      defaultValue: true,
      admin: {
        condition: (_, { type } = {}) => type === 'highImpact',
        description: 'Automatically advance through carousel images.',
      },
    },

    {
      name: 'interval',
      type: 'number',
      label: 'Slide Duration (Seconds)',
      defaultValue: 6,
      min: 3,
      max: 20,
      admin: {
        condition: (_, { type } = {}) => type === 'highImpact',
        description: 'How long each image stays visible.',
      },
    },

    {
      name: 'overlayOpacity',
      type: 'select',
      label: 'Image Overlay',
      defaultValue: 'medium',
      options: [
        { label: 'Light — 8%', value: 'light' },
        { label: 'Medium — 14%', value: 'medium' },
        { label: 'Dark — 20%', value: 'dark' },
        { label: 'Extra Dark — 24%', value: 'heavy' },
      ],
      admin: {
        condition: (_, { type } = {}) => ['highImpact', 'mediumImpact'].includes(type),
        description: 'Controls the darkness behind the hero content.',
      },
    },

    // Split Showcase hero fields
    {
      name: 'badge',
      type: 'text',
      label: 'Badge Label',
      maxLength: 60,
      admin: {
        condition: (_, { type } = {}) => type === 'splitShowcase',
        description: 'Small pill label above the heading, e.g. "Now in Nakuru".',
      },
    },
    {
      name: 'stats',
      type: 'array',
      label: 'Stats Row',
      minRows: 0,
      maxRows: 4,
      admin: {
        condition: (_, { type } = {}) => type === 'splitShowcase',
        description: 'Up to four stats shown under the CTA buttons.',
        initCollapsed: true,
      },
      fields: [
        {
          name: 'value',
          type: 'text',
          label: 'Value',
          maxLength: 20,
          required: true,
        },
        {
          name: 'label',
          type: 'text',
          label: 'Label',
          maxLength: 60,
          required: true,
        },
      ],
    },
    {
      name: 'mockupImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Showcase Image',
      admin: {
        condition: (_, { type } = {}) => type === 'splitShowcase',
        description: 'Image shown inside the 3D device frame on the right.',
      },
    },

    // Legacy single-image field.
    // Retained for existing pages and older hero content.
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
      label: 'Legacy Hero Image (Fallback)',
      admin: {
        condition: (_, { type } = {}) => ['highImpact', 'mediumImpact'].includes(type),
        description:
          'Used only when no carousel images are available. New pages should use Carousel Images.',
      },
    },
  ],
}
