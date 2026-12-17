import type { Block } from 'payload'

export const FaqBlock: Block = {
  slug: 'faqBlock',
  interfaceName: 'FaqBlock',
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      admin: {
        description: 'Small label above the heading, e.g. "FAQ".',
      },
      label: 'Eyebrow',
      maxLength: 60,
    },
    {
      name: 'heading',
      type: 'text',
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
    {
      name: 'faqs',
      type: 'relationship',
      admin: {
        description:
          'Pick specific FAQs and their order. Leave empty to show the latest published FAQs.',
      },
      hasMany: true,
      label: 'FAQs',
      relationTo: 'faqs',
    },
  ],
  labels: {
    plural: 'FAQ Sections',
    singular: 'FAQ Section',
  },
}
