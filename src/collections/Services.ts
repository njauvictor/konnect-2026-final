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
import { seoTab } from '../fields/seo'
import { populatePublishedAt } from '../hooks/populatePublishedAt'
import { createRevalidateHooks } from '../hooks/revalidateDoc'
import { generatePreviewPath } from '../utilities/generatePreviewPath'

const { afterChange, afterDelete } = createRevalidateHooks('services', '/services')

export const Services: CollectionConfig = {
  slug: 'services',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  defaultPopulate: {
    title: true,
    slug: true,
    icon: true,
    cardImage: true,
    meta: {
      image: true,
      description: true,
    },
  },
  admin: {
    defaultColumns: ['title', 'icon', 'featured', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'services',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'services',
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
        description: 'Service name, e.g. "Fibre Internet" or "Managed Wi-Fi".',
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
              name: 'icon',
              type: 'select',
              admin: {
                description: 'Icon shown on the service card.',
              },
              options: [
                { label: 'Fibre', value: 'fiber' },
                { label: 'Wireless', value: 'wireless' },
                { label: 'VoIP / Phone', value: 'voip' },
                { label: 'Hosting', value: 'hosting' },
                { label: 'Support', value: 'support' },
                { label: 'Surveillance / CCTV', value: 'surveillance' },
                { label: 'Smart Home', value: 'smart-home' },
                { label: 'Corporate / SME', value: 'corporate' },
                { label: 'Other', value: 'other' },
              ],
            },
            {
              name: 'features',
              type: 'array',
              admin: {
                description: 'Key benefits listed on the service card.',
              },
              fields: [
                {
                  name: 'feature',
                  type: 'text',
                  required: true,
                },
              ],
              label: 'Features',
            },
            {
              name: 'featured',
              type: 'checkbox',
              admin: {
                description: 'Highlights this service on the services page.',
                position: 'sidebar',
              },
              defaultValue: false,
              label: 'Mark as featured',
            },
            contentRichTextField(),
          ],
          label: 'Content',
        },
        seoTab(),
      ],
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
