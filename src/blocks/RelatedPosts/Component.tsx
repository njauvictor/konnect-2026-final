import Link from 'next/link'
import React from 'react'

import type { Post } from '@/payload-types'

import { Media } from '@/components/Media'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import RichText from '@/components/RichText'

export type RelatedPostsProps = {
  className?: string
  docs?: Post[]
  introContent?: SerializedEditorState
}

export const RelatedPosts: React.FC<RelatedPostsProps> = (props) => {
  const { className, docs, introContent } = props

  const posts = (docs ?? []).filter(
    (doc): doc is Post => typeof doc === 'object' && doc !== null,
  )

  if (posts.length === 0) return null

  return (
    <section className={className}>
      {introContent ? <RichText data={introContent} enableGutter={false} /> : null}

      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[0.22em] text-[#4DC1DF] uppercase">
            Keep reading
          </p>
          <h2 className="mt-2 text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.1] font-extrabold tracking-[-0.02em] text-[#193354] dark:text-white">
            Related articles
          </h2>
        </div>
        <Link
          className="hidden shrink-0 text-sm font-bold text-[#0e8fb0] transition-colors hover:text-[#193354] dark:text-[#4DC1DF] dark:hover:text-white sm:block"
          href="/posts"
        >
          View all →
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((doc, index) => {
          const image = doc.meta?.image
          const description = doc.meta?.description?.replace(/\s/g, ' ')
          const href = `/posts/${doc.slug}`

          const categoryTitles = (doc.categories ?? [])
            .map((category) =>
              typeof category === 'object' && category !== null ? category.title : null,
            )
            .filter((title): title is string => Boolean(title))

          return (
            <article className="group flex h-full flex-col" key={doc.id ?? index}>
              <Link aria-label={doc.title ?? 'Read post'} className="block" href={href}>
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
                        className="inline-flex items-center rounded-full bg-[#4DC1DF]/12 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-[#0e8fb0] dark:bg-[#4DC1DF]/15 dark:text-[#4DC1DF]"
                        key={i}
                      >
                        {categoryTitle}
                      </span>
                    ))}
                  </div>
                ) : null}

                {doc.title ? (
                  <h3 className="mt-3 text-[1.45rem] font-bold leading-[1.15] tracking-[-0.02em] text-[#193354] dark:text-white">
                    <Link
                      className="transition-colors duration-300 hover:text-[#0e8fb0] dark:hover:text-[#4DC1DF]"
                      href={href}
                    >
                      {doc.title}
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
    </section>
  )
}
