import type { Block } from 'payload'

export const DocumentBlock: Block = {
  slug: 'documentBlock',
  interfaceName: 'DocumentBlock',
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      admin: {
        description: 'Small label above the heading, e.g. "Documents".',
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
      name: 'documents',
      type: 'relationship',
      admin: {
        description:
          'Pick specific documents and their order. Leave empty to show the latest published documents.',
      },
      hasMany: true,
      label: 'Documents',
      relationTo: 'documents',
    },
  ],
  labels: {
    plural: 'Document Sections',
    singular: 'Document Section',
  },
}
