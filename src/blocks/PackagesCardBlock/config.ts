import type { Block } from 'payload'

export const PackagesCardBlock: Block = {
  slug: 'packagesCardBlock',
  interfaceName: 'PackagesCardBlock',
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      admin: {
        description: 'Small label above the heading, e.g. "Pricing".',
      },
      label: 'Eyebrow',
      maxLength: 60,
    },
    {
      name: 'heading',
      type: 'text',
      admin: {
        description: 'Section heading, e.g. "Internet packages for every need".',
      },
      label: 'Heading',
      maxLength: 90,
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'Short intro shown under the heading.',
      },
      label: 'Description',
      maxLength: 300,
    },
  ],
}
