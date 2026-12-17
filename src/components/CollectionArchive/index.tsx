import Link from 'next/link'
import React from 'react'

import type { CardPostData } from '@/components/Card'

import { Media } from '@/components/Media'

export type Props = {
  posts: CardPostData[]
}

export const CollectionArchive: React.FC<Props> = (props) => {
  const { posts } = props

  return (
    <div className="collection-archive container">
      <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {posts?.map((result, index) => {
          if (typeof result !== 'object' || result === null) return null

          const { slug, categories, meta, title } = result
          const image = meta?.image
          const description = meta?.description?.replace(/\s/g, ' ')
          const href = `/posts/${slug}`

          const categoryTitles = (categories ?? [])
            .map((category) =>
              typeof category === 'object' && category !== null ? category.title : null,
            )
            .filter((title): title is string => Boolean(title))

          return (
            <article key={index} className="group flex h-full flex-col">
              <Link href={href} className="block" aria-label={title ?? 'Read post'}>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-[#d9eaf2] ring-1 ring-[#4DC1DF]/20 transition-all duration-500 ease-out group-hover:-translate-y-1.5 group-hover:shadow-[0_28px_55px_-22px_rgba(13,31,56,0.4)] group-hover:ring-[#4DC1DF]/50 dark:bg-[#1b3550]">
                  {image && typeof image !== 'string' ? (
                    <Media
                      fill
                      imgClassName="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      pictureClassName="h-full w-full"
                      resource={image}
                      size="(max-width: 768px) 100vw, 33vw"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm font-semibold text-[#4DC1DF]/70">
                      Konnect
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d1f38]/35 via-transparent to-transparent"
                  />
                </div>
              </Link>

              <div className="flex flex-1 flex-col pt-5">
                {categoryTitles.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {categoryTitles.map((categoryTitle, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center rounded-full bg-[#4DC1DF]/12 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-[#0e8fb0] dark:bg-[#4DC1DF]/15 dark:text-[#4DC1DF]"
                      >
                        {categoryTitle}
                      </span>
                    ))}
                  </div>
                ) : null}

                {title ? (
                  <h3 className="mt-3 text-[1.45rem] font-bold leading-[1.15] tracking-[-0.02em] text-[#193354] dark:text-white">
                    <Link
                      href={href}
                      className="transition-colors duration-300 hover:text-[#0e8fb0] dark:hover:text-[#4DC1DF]"
                    >
                      {title}
                      <span
                        aria-hidden="true"
                        className="ml-1.5 inline-block text-[#9CCE1B] opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                      >
                        →
                      </span>
                    </Link>
                  </h3>
                ) : null}

                {description ? (
                  <p className="mt-2.5 line-clamp-3 text-[0.95rem] leading-relaxed text-[#51677f] dark:text-[#9fb2c8]">
                    {description}
                  </p>
                ) : null}
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
