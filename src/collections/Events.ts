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

const { afterChange, afterDelete } = createRevalidateHooks('events', '/events')

export const Events: CollectionConfig = {
  slug: 'events',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  defaultPopulate: {
    title: true,
    slug: true,
    eventDate: true,
    location: true,
    cardImage: true,
    meta: {
      image: true,
      description: true,
    },
  },
  admin: {
    defaultColumns: ['title', 'eventDate', 'location', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'events',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'events',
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
        description: 'Event name, e.g. "Free Wi-Fi Weekend in Ikeja".',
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
                  name: 'eventDate',
                  type: 'date',
                  admin: {
                    date: {
                      pickerAppearance: 'dayAndTime',
                    },
                    width: '34%',
                  },
                  label: 'Date & time',
                  required: true,
                },
                {
                  name: 'location',
                  type: 'text',
                  admin: {
                    width: '33%',
                  },
                  label: 'Location',
                },
                {
                  name: 'url',
                  type: 'text',
                  admin: {
                    description: 'Registration or event link.',
                    width: '33%',
                  },
                  label: 'Event URL',
                },
              ],
            },
            {
              name: 'isOnline',
              type: 'checkbox',
              admin: {
                description: 'Check if this is a virtual / online event.',
              },
              defaultValue: false,
              label: 'Online event',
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
