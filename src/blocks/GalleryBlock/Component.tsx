import { draftMode } from 'next/headers'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

import type { GalleryBlock as GalleryBlockProps } from '@/payload-types'

import type { GalleryItem } from './categories'
import { GalleryCarousel } from './GalleryCarousel'
import { GalleryGrid } from './GalleryGrid'

export const GalleryBlock = async ({
  description,
  enableFiltering,
  eyebrow,
  heading,
  itemsToShow,
  layout,
}: GalleryBlockProps) => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })

  const { docs } = await payload.find({
    collection: 'gallery',
    depth: 1,
    draft,
    limit: itemsToShow ?? 8,
    overrideAccess: draft,
    pagination: false,
    sort: '-publishedAt',
    where: {
      ...(draft ? {} : { _status: { equals: 'published' } }),
    },
  })

  const items: GalleryItem[] = docs
    .filter((doc) => doc.image && typeof doc.image === 'object')
    .map((doc) => ({
      alt: doc.alt,
      caption: doc.caption,
      category: doc.category,
      id: doc.id,
      image: doc.image as GalleryItem['image'],
      title: doc.title,
    }))

  if (items.length === 0) return null

  return (
    <section className="w-full px-4 py-16 md:px-6 lg:px-12 md:py-24">
      <div className="mx-auto max-w-[1400px] space-y-10">
        <div className="mx-auto max-w-3xl space-y-4 text-center">
          {eyebrow ? (
            <p className="text-xs font-bold tracking-[0.22em] text-[#4DC1DF] uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="text-[clamp(1.9rem,4vw,3rem)] leading-[1.1] font-extrabold tracking-[-0.02em] text-[#193354] dark:text-white">
            {heading}
          </h2>
          {description ? (
            <p className="mx-auto max-w-[700px] text-base leading-relaxed text-[#5b6b80] md:text-lg dark:text-white/65">
              {description}
            </p>
          ) : null}
        </div>

        {layout === 'carousel' ? (
          <GalleryCarousel items={items} />
        ) : (
          <GalleryGrid enableFiltering={enableFiltering !== false} items={items} />
        )}
      </div>
    </section>
  )
}
