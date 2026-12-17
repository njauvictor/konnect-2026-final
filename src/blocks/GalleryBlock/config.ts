import type { Block } from 'payload'

export const GalleryBlock: Block = {
  slug: 'galleryBlock',
  interfaceName: 'GalleryBlock',
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      admin: {
        description: 'Small label above the heading, e.g. "Our Work".',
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
      name: 'layout',
      type: 'select',
      defaultValue: 'grid',
      label: 'Display As',
      options: [
        { label: 'Grid (with optional filters)', value: 'grid' },
        { label: 'Carousel', value: 'carousel' },
      ],
      required: true,
    },
    {
      name: 'itemsToShow',
      type: 'number',
      admin: {
        description: 'How many gallery items to display (latest first).',
      },
      defaultValue: 8,
      label: 'Items to Show',
      max: 24,
      min: 1,
      required: true,
    },
    {
      name: 'enableFiltering',
      type: 'checkbox',
      admin: {
        condition: (_, siblingData) => siblingData?.layout === 'grid',
        description: 'Show category filter pills above the grid.',
      },
      defaultValue: true,
      label: 'Enable Category Filtering',
    },
  ],
}
