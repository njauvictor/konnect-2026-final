'use client'

import { useMemo, useState } from 'react'

import type { GalleryItem } from './categories'
import { categoryLabels } from './categories'
import { GalleryMedia } from './GalleryMedia'

import { cn } from '@/utilities/ui'

export const GalleryGrid = ({
  enableFiltering,
  items,
}: {
  enableFiltering: boolean
  items: GalleryItem[]
}) => {
  const [activeFilter, setActiveFilter] = useState<string | null>(null)

  const categories = useMemo(() => {
    if (!enableFiltering) return []
    const set = new Set<string>()
    items.forEach((item) => {
      if (item.category) set.add(item.category)
    })
    return Array.from(set).sort()
  }, [items, enableFiltering])

  const filtered = useMemo(
    () => (activeFilter ? items.filter((item) => item.category === activeFilter) : items),
    [items, activeFilter],
  )

  return (
    <div>
      {enableFiltering && categories.length > 0 ? (
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          <button
            className={cn(
              'rounded-full border px-5 py-2 text-sm font-semibold transition-all duration-200',
              activeFilter === null
                ? 'border-[#193354] bg-[#193354] text-white shadow-md'
                : 'border-[#193354]/15 bg-white text-[#193354] hover:border-[#4DC1DF] hover:text-[#0e8fb0] dark:border-white/15 dark:bg-white/5 dark:text-white',
            )}
            onClick={() => setActiveFilter(null)}
            type="button"
          >
            All
          </button>
          {categories.map((category) => (
            <button
              className={cn(
                'rounded-full border px-5 py-2 text-sm font-semibold transition-all duration-200',
                activeFilter === category
                  ? 'border-[#193354] bg-[#193354] text-white shadow-md'
                  : 'border-[#193354]/15 bg-white text-[#193354] hover:border-[#4DC1DF] hover:text-[#0e8fb0] dark:border-white/15 dark:bg-white/5 dark:text-white',
              )}
              key={category}
              onClick={() => setActiveFilter(category)}
              type="button"
            >
              {categoryLabels[category] || category}
            </button>
          ))}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, index) => (
          <figure
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#193354]/10 bg-[#f5f8fb] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-white/5"
            key={item.id ?? index}
          >
            <GalleryMedia
              item={item}
              mode="tile"
              size="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
            {item.category ? (
              <span className="absolute top-3 right-3 rounded-full bg-[#9CCE1B] px-3 py-1 text-[0.65rem] font-bold tracking-wide text-[#193354] uppercase shadow-sm">
                {categoryLabels[item.category] || item.category}
              </span>
            ) : null}
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0d1f38]/85 via-[#0d1f38]/40 to-transparent p-4 pt-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <p className="line-clamp-2 text-sm font-semibold text-white">{item.title}</p>
              {item.caption ? (
                <p className="mt-1 line-clamp-1 text-xs text-white/70">{item.caption}</p>
              ) : null}
            </figcaption>
          </figure>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="py-12 text-center text-sm text-[#5b6b80] dark:text-white/50">
          No photos in this category yet.
        </p>
      ) : null}
    </div>
  )
}
