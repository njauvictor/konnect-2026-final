import type { Block } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { link } from './link'

export const imageSplitBlock = ({
  slug,
  interfaceName,
}: {
  slug: string
  interfaceName: string
}): Block => ({
  slug,
  interfaceName,
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      admin: {
        description: 'Small label displayed above the heading.',
      },
      label: 'Eyebrow',
      maxLength: 60,
    },
    {
      name: 'heading',
      type: 'text',
      admin: {
        description: 'Main heading next to the image.',
      },
      label: 'Heading',
      maxLength: 90,
      required: true,
    },
    {
      name: 'richText',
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
      label: 'Body text',
    },
    {
      name: 'media',
      type: 'upload',
      admin: {
        description: 'Photo shown beside the text.',
      },
      relationTo: 'media',
      required: true,
    },
    {
      name: 'links',
      type: 'array',
      admin: {
        description: 'Buttons shown under the text.',
        initCollapsed: true,
      },
      fields: [
        link({ appearances: false }),
        {
          name: 'variant',
          type: 'select',
          admin: {
            description: 'Button style.',
            width: '50%',
          },
          defaultValue: 'primary',
          label: 'Style',
          options: [
            { label: 'Primary', value: 'primary' },
            { label: 'Secondary', value: 'secondary' },
            { label: 'Accent', value: 'accent' },
          ],
          required: true,
        },
      ],
      label: 'Buttons',
    },
    {
      name: 'defaultTheme',
      type: 'select',
      admin: {
        description: 'Color theme for this block. "System" follows the visitor OS preference.',
        position: 'sidebar',
      },
      defaultValue: 'light',
      label: 'Default theme',
      options: [
        { label: 'Light', value: 'light' },
        { label: 'Dark', value: 'dark' },
        { label: 'System', value: 'system' },
      ],
      required: true,
    },
  ],
})
