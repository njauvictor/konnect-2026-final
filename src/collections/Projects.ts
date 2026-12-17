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

const { afterChange, afterDelete } = createRevalidateHooks('projects', '/projects')

export const Projects: CollectionConfig = {
  slug: 'projects',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  defaultPopulate: {
    title: true,
    slug: true,
    client: true,
    location: true,
    cardImage: true,
    meta: {
      image: true,
      description: true,
    },
  },
  admin: {
    defaultColumns: ['title', 'client', 'location', 'completedDate', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'projects',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'projects',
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
        description: 'Project name, e.g. "Lekki Phase 1 Fibre Rollout".',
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
                  name: 'client',
                  type: 'text',
                  admin: {
                    width: '33%',
                  },
                  label: 'Client',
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
                  name: 'completedDate',
                  type: 'date',
                  admin: {
                    date: {
                      pickerAppearance: 'dayOnly',
                    },
                    width: '34%',
                  },
                  label: 'Completed',
                },
              ],
            },
            {
              name: 'featured',
              type: 'checkbox',
              admin: {
                description: 'Highlights this project on the projects page.',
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
