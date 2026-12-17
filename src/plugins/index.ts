import { formBuilderPlugin } from '@payloadcms/plugin-form-builder'
import { nestedDocsPlugin } from '@payloadcms/plugin-nested-docs'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { searchPlugin } from '@payloadcms/plugin-search'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { FixedToolbarFeature, HeadingFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import type { Plugin, StorageAdapter } from 'payload'
import type { GenerateTitle, GenerateURL } from '@payloadcms/plugin-seo/types'
import { s3Storage } from '@payloadcms/storage-s3'
import { revalidateRedirects } from '@/hooks/revalidateRedirects'
import type { Page, Post } from '@/payload-types'
import { beforeSyncWithSearch } from '@/search/beforeSync'
import { searchFields } from '@/search/fieldOverrides'
import { getServerSideURL } from '@/utilities/getURL'

const generateTitle: GenerateTitle<Post | Page> = ({ doc }) => {
  return doc?.title ? `${doc.title} | Payload Website Template` : 'Payload Website Template'
}

const generateURL: GenerateURL<Post | Page> = ({ doc }) => {
  const url = getServerSideURL()

  return doc?.slug ? `${url}/${doc.slug}` : url
}

// Cloudflare R2 (S3-compatible) configuration.
// S3_ENDPOINT may include the bucket name as a trailing path segment
// (e.g. https://<account>.r2.cloudflarestorage.com/konnect) — the S3 API
// endpoint must not, so strip it when present.
const r2Endpoint = (process.env.S3_ENDPOINT ?? '').replace(/\/+$/, '')
const r2ApiEndpoint = r2Endpoint.endsWith(`/${process.env.S3_BUCKET}`)
  ? r2Endpoint.slice(0, -`/${process.env.S3_BUCKET}`.length)
  : r2Endpoint

// Public URL prefix for served files (R2 public bucket URL / custom domain).
const r2PublicUrl = (process.env.S3_PUBLIC_URL ?? process.env.publicurl ?? '').replace(/\/+$/, '')

// File URLs are served from the R2 public URL. The doc `prefix` passed by the
// storage plugin already includes the collection prefix, so only prepend it
// when missing (avoids `media/media/…` double prefixes).
const r2FileURL =
  (collectionPrefix: string) =>
  ({ filename, prefix }: { filename: string; prefix?: string }) => {
    const folder =
      prefix && prefix !== collectionPrefix
        ? prefix.startsWith(`${collectionPrefix}/`)
          ? prefix
          : `${collectionPrefix}/${prefix}`
        : collectionPrefix
    return `${r2PublicUrl}/${folder}/${filename}`
  }

export const plugins: Plugin[] = [
  redirectsPlugin({
    collections: ['pages', 'posts'],
    overrides: {
      // @ts-expect-error - This is a valid override, mapped fields don't resolve to the same type
      fields: ({ defaultFields }) => {
        return defaultFields.map((field) => {
          if ('name' in field && field.name === 'from') {
            return {
              ...field,
              admin: {
                description: 'You will need to rebuild the website when changing this field.',
              },
            }
          }
          return field
        })
      },
      hooks: {
        afterChange: [revalidateRedirects],
      },
    },
  }),
  nestedDocsPlugin({
    collections: ['categories'],
    generateURL: (docs) => docs.reduce((url, doc) => `${url}/${doc.slug}`, ''),
  }),
  seoPlugin({
    generateTitle,
    generateURL,
  }),
  formBuilderPlugin({
    fields: {
      payment: false,
    },
    formOverrides: {
      fields: ({ defaultFields }) => {
        return defaultFields.map((field) => {
          if ('name' in field && field.name === 'confirmationMessage') {
            return {
              ...field,
              editor: lexicalEditor({
                features: ({ rootFeatures }) => {
                  return [
                    ...rootFeatures,
                    FixedToolbarFeature(),
                    HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
                  ]
                },
              }),
            }
          }
          return field
        })
      },
    },
  }),
  searchPlugin({
    collections: ['posts'],
    beforeSync: beforeSyncWithSearch,
    searchOverrides: {
      fields: ({ defaultFields }) => {
        return [...defaultFields, ...searchFields]
      },
    },
  }),

]

// Payload 4 storage adapters go on `config.storage`, not `plugins`.
export const storageAdapters: StorageAdapter[] = [
  s3Storage({
    bucket: process.env.S3_BUCKET ?? '',
    collections: {
      media: {
        prefix: 'media',
        generateFileURL: r2FileURL('media'),
      },
      documents: {
        prefix: 'documents',
        generateFileURL: r2FileURL('documents'),
      },
    },
    config: {
      credentials: {
        accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
        secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
      },
      endpoint: r2ApiEndpoint,
      forcePathStyle: true,
      region: process.env.S3_REGION ?? 'auto',
    },
  }),
]
