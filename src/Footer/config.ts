import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { revalidateFooter } from './hooks/revalidateFooter'

const socialIconOptions = [
  { label: 'Facebook', value: 'facebook' },
  { label: 'Instagram', value: 'instagram' },
  { label: 'WhatsApp', value: 'whatsapp' },
  { label: 'Email', value: 'email' },
  { label: 'LinkedIn', value: 'linkedin' },
  { label: 'X (Twitter)', value: 'x' },
  { label: 'YouTube', value: 'youtube' },
  { label: 'GitHub', value: 'github' },
]

export const Footer: GlobalConfig = {
  slug: 'footer',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'Short brand description shown in the footer.',
      },
      label: 'Description',
      maxLength: 300,
    },
    {
      name: 'contactEmail',
      type: 'text',
      admin: {
        description: 'Leave empty to use the default support email.',
      },
      label: 'Contact Email',
    },
    {
      name: 'contactPhone',
      type: 'text',
      admin: {
        description: 'Leave empty to use the default phone number.',
      },
      label: 'Contact Phone',
    },
    {
      name: 'address',
      type: 'text',
      admin: {
        description: 'Leave empty to use the default address.',
      },
      label: 'Address',
    },
    {
      name: 'socialLinks',
      type: 'array',
      admin: {
        description: 'Social profile links shown in the footer.',
        initCollapsed: true,
      },
      fields: [
        {
          name: 'label',
          type: 'text',
          label: 'Label',
          maxLength: 40,
          required: true,
        },
        {
          name: 'url',
          type: 'text',
          label: 'URL',
          required: true,
        },
        {
          name: 'icon',
          type: 'select',
          defaultValue: 'facebook',
          label: 'Icon',
          options: socialIconOptions,
          required: true,
        },
      ],
      label: 'Social Links',
      maxRows: 8,
    },
    {
      name: 'navGroups',
      type: 'array',
      admin: {
        description: 'Footer link columns, e.g. Packages, Company, Legal.',
        initCollapsed: true,
      },
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'Column Title',
          maxLength: 40,
          required: true,
        },
        {
          name: 'links',
          type: 'array',
          fields: [
            link({
              appearances: false,
            }),
          ],
          label: 'Links',
          maxRows: 8,
        },
      ],
      label: 'Link Columns',
      maxRows: 6,
    },
    {
      name: 'legalItems',
      type: 'array',
      admin: {
        description: 'Bottom-bar links, e.g. Privacy Policy, Terms of Service.',
        initCollapsed: true,
      },
      fields: [
        link({
          appearances: false,
        }),
      ],
      label: 'Legal / Bottom Links',
      maxRows: 6,
    },
    {
      name: 'navItems',
      type: 'array',
      fields: [
        link({
          appearances: false,
        }),
      ],
      maxRows: 6,
      admin: {
        condition: (_, siblingData) => !siblingData?.navGroups?.length,
        description: 'Legacy flat links — only used when no Link Columns are set.',
        initCollapsed: true,
        components: {
          RowLabel: '@/Footer/RowLabel#RowLabel',
        },
      },
    },
  ],
  hooks: {
    afterChange: [revalidateFooter],
  },
  versions: false,
}
