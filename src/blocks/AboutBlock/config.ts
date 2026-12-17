import type { Block } from 'payload'

import { link } from '@/fields/link'

export const AboutBlock: Block = {
  slug: 'aboutBlock',
  interfaceName: 'AboutBlock',
  fields: [
    {
      name: 'missionLabel',
      type: 'text',
      admin: {
        description: 'Badge label above the mission statement.',
      },
      defaultValue: 'Our Mission',
      label: 'Mission Label',
      maxLength: 40,
    },
    {
      name: 'mission',
      type: 'textarea',
      admin: {
        description:
          'Mission statement. Leave empty to pull from Organization Settings.',
      },
      label: 'Mission Statement',
    },
    {
      name: 'supportingText',
      type: 'textarea',
      admin: {
        description:
          'Supporting paragraph under the mission. Leave empty to use the company description from Organization Settings.',
      },
      label: 'Supporting Text',
    },
    {
      name: 'values',
      type: 'array',
      admin: {
        description:
          'Value cards shown on the right. Leave empty to pull from Organization Settings.',
        initCollapsed: true,
      },
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'Title',
          maxLength: 60,
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Description',
          maxLength: 300,
        },
      ],
      label: 'Values',
      maxRows: 8,
    },
    {
      name: 'cta',
      type: 'group',
      admin: {
        description: 'Optional button under the mission statement.',
      },
      fields: [
        link({
          appearances: false,
        }),
      ],
      label: 'Mission CTA',
    },
    {
      name: 'visionLabel',
      type: 'text',
      admin: {
        description: 'Badge label inside the vision band.',
      },
      defaultValue: 'Our Vision',
      label: 'Vision Label',
      maxLength: 40,
    },
    {
      name: 'vision',
      type: 'textarea',
      admin: {
        description:
          'Vision statement shown in the bottom band. Leave empty to pull from Organization Settings.',
      },
      label: 'Vision Statement',
    },
    {
      name: 'visionCta',
      type: 'group',
      admin: {
        description: 'Optional button inside the vision band.',
      },
      fields: [
        link({
          appearances: false,
        }),
      ],
      label: 'Vision CTA',
    },
  ],
  labels: {
    plural: 'About Sections',
    singular: 'About Section',
  },
}
