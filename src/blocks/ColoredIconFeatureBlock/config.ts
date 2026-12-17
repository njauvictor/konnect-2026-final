import type { Block } from 'payload'

const iconOptions = [
  { label: 'Wi-Fi / Wireless', value: 'wifi' },
  { label: 'Fiber / Cable', value: 'cable' },
  { label: 'Network / Router', value: 'network' },
  { label: 'Globe / Coverage', value: 'globe' },
  { label: 'Zap / Speed', value: 'zap' },
  { label: 'Gauge / Performance', value: 'gauge' },
  { label: 'Shield / Security', value: 'shield' },
  { label: 'Clock / Uptime', value: 'clock' },
  { label: 'Headphones / Support', value: 'headphones' },
  { label: 'TV / Entertainment', value: 'tv' },
  { label: 'Gamepad / Gaming', value: 'gamepad' },
  { label: 'Cloud / Backup', value: 'cloud' },
  { label: 'Database / Storage', value: 'database' },
  { label: 'Code / API', value: 'code' },
  { label: 'Lightbulb / Smart', value: 'lightbulb' },
  { label: 'Puzzle / Extensible', value: 'puzzle' },
  { label: 'Boxes / Resources', value: 'boxes' },
  { label: 'Circuit Board', value: 'circuitboard' },
  { label: 'Layers / Stack', value: 'layers' },
  { label: 'Git Branch', value: 'gitbranch' },
  { label: 'Flask / Testing', value: 'flaskconical' },
  { label: 'Layout Grid', value: 'layoutgrid' },
  { label: 'File Code', value: 'filecode2' },
]

const colorOptions = [
  { label: 'Cyan', value: 'cyan' },
  { label: 'Navy', value: 'navy' },
  { label: 'Lime', value: 'lime' },
  { label: 'Amber', value: 'amber' },
  { label: 'Violet', value: 'violet' },
  { label: 'Rose', value: 'rose' },
  { label: 'Emerald', value: 'emerald' },
]

export const ColoredIconFeatureBlock: Block = {
  slug: 'coloredIconFeatureBlock',
  interfaceName: 'ColoredIconFeatureBlock',
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      admin: {
        description: 'Small label above the heading, e.g. "Why Konnect".',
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
      name: 'items',
      type: 'array',
      admin: {
        description: 'Feature cards shown in the grid.',
        initCollapsed: true,
      },
      fields: [
        {
          name: 'icon',
          type: 'select',
          defaultValue: 'wifi',
          label: 'Icon',
          options: iconOptions,
          required: true,
        },
        {
          name: 'color',
          type: 'select',
          defaultValue: 'cyan',
          label: 'Icon Color',
          options: colorOptions,
          required: true,
        },
        {
          name: 'title',
          type: 'text',
          label: 'Title',
          maxLength: 80,
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Description',
          maxLength: 240,
          required: true,
        },
      ],
      label: 'Features',
      maxRows: 24,
      minRows: 3,
      required: true,
    },
  ],
}
