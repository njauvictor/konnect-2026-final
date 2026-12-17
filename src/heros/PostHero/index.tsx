import { CalendarDays, User } from 'lucide-react'
import React from 'react'

import type { Post } from '@/payload-types'

import { Media } from '@/components/Media'
import { formatAuthors } from '@/utilities/formatAuthors'
import { formatDateTime } from '@/utilities/formatDateTime'

export const PostHero: React.FC<{
  post: Post
}> = ({ post }) => {
  const { categories, heroImage, populatedAuthors, publishedAt, title } = post

  const formattedAuthors = populatedAuthors ? formatAuthors(populatedAuthors) : ''
  const hasAuthors = Boolean(formattedAuthors)
  const validCategories = (categories ?? []).filter(
    (category): category is Exclude<typeof category, number | string> =>
      typeof category === 'object' && category !== null,
  )

  return (
    <header className="post-hero relative overflow-hidden pt-6 pb-8 md:pt-10 md:pb-12">
      {/* Subtle ISP brand ambient glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 left-1/2 h-72 w-[64rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#4DC1DF]/15 to-[#9CCE1B]/15 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 md:px-6 2xl:max-w-[1400px]">
        <div className="mx-auto max-w-6xl">
          {/* Top row: Title on left, Categories + Date/Author stacked neatly on far right */}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <h1 className="min-w-0 flex-1 text-balance text-[clamp(1.85rem,3.6vw,3rem)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#193354] dark:text-white">
              {title}
            </h1>

            {(validCategories.length > 0 || publishedAt || hasAuthors) && (
              <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2 lg:max-w-[260px] lg:flex-col lg:items-end lg:text-right">
                {validCategories.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 lg:justify-end">
                    {validCategories.map((category, index) => (
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#4DC1DF]/35 bg-[#4DC1DF]/10 px-3 py-1 text-[0.65rem] font-bold tracking-[0.14em] text-[#0e8fb0] uppercase dark:border-[#4DC1DF]/30 dark:text-[#4DC1DF]"
                        key={category.id ?? index}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#9CCE1B]" />
                        {category.title || 'Untitled category'}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[#51677f] sm:text-sm dark:text-[#9fb2c8] lg:justify-end">
                  {publishedAt && (
                    <div className="flex items-center gap-1.5">
                      <CalendarDays
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-[#0e8fb0] dark:text-[#4DC1DF]"
                      />
                      <time dateTime={publishedAt}>{formatDateTime(publishedAt)}</time>
                    </div>
                  )}

                  {hasAuthors && (
                    <div className="flex items-center gap-1.5">
                      <User
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-[#0e8fb0] dark:text-[#4DC1DF]"
                      />
                      <span className="font-semibold text-[#193354] dark:text-white">
                        {formattedAuthors}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Featured Hero Image — immediately visible above the fold */}
          {heroImage && typeof heroImage !== 'string' && typeof heroImage !== 'number' && (
            <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#193354]/10 bg-[#0d1f38] shadow-2xl shadow-[#193354]/12 ring-1 ring-[#4DC1DF]/20 md:mt-7 md:aspect-[2/1] md:rounded-3xl dark:border-white/10">
              <Media
                fill
                imgClassName="h-full w-full object-cover"
                pictureClassName="h-full w-full"
                priority
                resource={heroImage}
                size="(max-width: 1024px) 100vw, 1024px"
              />
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
