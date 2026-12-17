import type { CollectionConfig } from 'payload'
import { createFolderField } from 'payload'

import { authenticated } from '../access/authenticated'
import { authenticatedOrPublished } from '../access/authenticatedOrPublished'
import {
  cardImageField,
  contentRichTextField,
  excerptField,
  heroImageField,
} from '../fields/content'
import { linkGroup } from '../fields/linkGroup'
import { seoTab } from '../fields/seo'
import { populatePublishedAt } from '../hooks/populatePublishedAt'
import { createRevalidateHooks } from '../hooks/revalidateDoc'
import { generatePreviewPath } from '../utilities/generatePreviewPath'

const { afterChange, afterDelete } = createRevalidateHooks('packages', '/packages')

export const Packages: CollectionConfig = {
  slug: 'packages',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  defaultPopulate: {
    title: true,
    slug: true,
    price: true,
    currency: true,
    segment: true,
    speedDownload: true,
    cardImage: true,
    meta: {
      image: true,
      description: true,
    },
  },
  admin: {
    defaultColumns: ['title', 'price', 'speedDownload', 'popular', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'packages',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'packages',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    createFolderField({ relationTo: 'folders' }),
    {
      name: 'title',
      type: 'text',
      admin: {
        components: {
          Field: '@/components/HeadlineWorkbench',
        },
        description: 'Plan name, e.g. "Home 50" or "Business Pro".',
      },
      maxLength: 90,
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [
            heroImageField,
            cardImageField,
            excerptField,
            {
              type: 'row',
              fields: [
                {
                  name: 'price',
                  type: 'number',
                  admin: {
                    description: 'Plan price.',
                    width: '25%',
                  },
                  label: 'Price',
                  min: 0,
                  required: true,
                },
                {
                  name: 'currency',
                  type: 'select',
                  admin: {
                    width: '25%',
                  },
                  defaultValue: 'NGN',
                  options: [
                    { label: 'NGN — Nigerian Naira', value: 'NGN' },
                    { label: 'USD — US Dollar', value: 'USD' },
                    { label: 'GHS — Ghanaian Cedi', value: 'GHS' },
                    { label: 'KES — Kenyan Shilling', value: 'KES' },
                    { label: 'ZAR — South African Rand', value: 'ZAR' },
                    { label: 'EUR — Euro', value: 'EUR' },
                    { label: 'GBP — British Pound', value: 'GBP' },
                  ],
                  required: true,
                },
                {
                  name: 'billingCycle',
                  type: 'select',
                  admin: {
                    width: '25%',
                  },
                  defaultValue: 'monthly',
                  options: [
                    { label: 'Monthly', value: 'monthly' },
                    { label: 'Quarterly', value: 'quarterly' },
                    { label: 'Yearly', value: 'yearly' },
                  ],
                  required: true,
                },
                {
                  name: 'installationFee',
                  type: 'number',
                  admin: {
                    description: 'One-time setup fee. Leave empty if free.',
                    width: '25%',
                  },
                  label: 'Installation fee',
                  min: 0,
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'speedDownload',
                  type: 'number',
                  admin: {
                    description: 'Download speed in Mbps.',
                    width: '25%',
                  },
                  label: 'Download (Mbps)',
                  min: 0,
                  required: true,
                },
                {
                  name: 'speedUpload',
                  type: 'number',
                  admin: {
                    description: 'Upload speed in Mbps.',
                    width: '25%',
                  },
                  label: 'Upload (Mbps)',
                  min: 0,
                  required: true,
                },
                {
                  name: 'dataCap',
                  type: 'text',
                  admin: {
                    description: 'e.g. "Unlimited" or "500 GB".',
                    width: '25%',
                  },
                  defaultValue: 'Unlimited',
                  label: 'Data cap',
                },
                {
                  name: 'technology',
                  type: 'select',
                  admin: {
                    width: '25%',
                  },
                  defaultValue: 'fiber',
                  options: [
                    { label: 'Fiber', value: 'fiber' },
                    { label: 'Wireless / LTE', value: 'wireless' },
                    { label: 'DSL', value: 'dsl' },
                    { label: 'Satellite', value: 'satellite' },
                    { label: 'Ethernet', value: 'ethernet' },
                  ],
                },
              ],
            },
            {
              name: 'features',
              type: 'array',
              admin: {
                description: 'Bullet points shown on the pricing card, e.g. "Free router", "24/7 support".',
                initCollapsed: false,
              },
              fields: [
                {
                  name: 'feature',
                  type: 'text',
                  required: true,
                },
              ],
              label: 'Plan features',
            },
            {
              name: 'popular',
              type: 'checkbox',
              admin: {
                description: 'Highlights this plan as the most popular option.',
                position: 'sidebar',
              },
              defaultValue: false,
              label: 'Mark as popular',
            },
            linkGroup({
              overrides: {
                admin: {
                  description: 'Call-to-action buttons, e.g. "Get this plan".',
                },
                label: 'CTA buttons',
              },
            }),
            contentRichTextField(),
          ],
          label: 'Content',
        },
        seoTab(),
      ],
    },
    {
      name: 'segment',
      type: 'select',
      admin: {
        description: 'Which tab this plan appears under on pricing blocks.',
        position: 'sidebar',
      },
      defaultValue: 'home',
      label: 'Segment',
      options: [
        { label: 'Home Fiber', value: 'home' },
        { label: 'Business Fiber', value: 'business' },
      ],
      required: true,
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        },
        position: 'sidebar',
      },
      hooks: {
        beforeChange: [
          ({ siblingData, value }) => {
            if (siblingData._status === 'published' && !value) {
              return new Date()
            }
            return value
          },
        ],
      },
    },
    {
      name: 'slug',
      type: 'slug',
      useAsSlug: 'title',
    },
  ],
  hooks: {
    afterChange: [afterChange],
    beforeChange: [populatePublishedAt],
    afterDelete: [afterDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100,
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
