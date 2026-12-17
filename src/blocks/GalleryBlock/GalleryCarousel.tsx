'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'

import type { GalleryItem } from './categories'
import { categoryLabels } from './categories'
import { GalleryMedia } from './GalleryMedia'

import { cn } from '@/utilities/ui'

const AUTOPLAY_MS = 5000

export const GalleryCarousel = ({ items }: { items: GalleryItem[] }) => {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStart = useRef<number | null>(null)

  const count = items.length
  const prev = useCallback(() => setCurrent((i) => (i === 0 ? count - 1 : i - 1)), [count])
  const next = useCallback(() => setCurrent((i) => (i === count - 1 ? 0 : i + 1)), [count])

  useEffect(() => {
    if (paused || count < 2) return
    const timer = setInterval(next, AUTOPLAY_MS)
    return () => clearInterval(timer)
  }, [paused, count, next])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') next()
      if (event.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [next, prev])

  if (count === 0) return null

  const active = items[current]

  return (
    <div
      className="w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="relative aspect-video w-full touch-pan-y overflow-hidden rounded-2xl border border-[#193354]/10 bg-[#0d1f38] shadow-xl dark:border-white/10"
        onTouchEnd={(event) => {
          if (touchStart.current === null) return
          const delta = event.changedTouches[0].clientX - touchStart.current
          if (Math.abs(delta) > 40) {
            if (delta < 0) next()
            else prev()
          }
          touchStart.current = null
        }}
        onTouchStart={(event) => {
          touchStart.current = event.touches[0].clientX
        }}
      >
        {items.map((item, index) => (
          <div
            aria-hidden={index !== current}
            className={cn(
              'absolute inset-0 transition-all duration-700 ease-in-out',
              index === current
                ? 'translate-x-0 opacity-100'
                : index < current
                  ? '-translate-x-full opacity-0'
                  : 'translate-x-full opacity-0',
            )}
            key={item.id ?? index}
          >
            <GalleryMedia item={item} mode="stage" size="100vw" />
          </div>
        ))}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0d1f38]/80 via-[#0d1f38]/30 to-transparent p-5 pt-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-lg font-bold text-white">{active?.title}</p>
              {active?.caption ? (
                <p className="mt-0.5 line-clamp-1 text-sm text-white/70">{active.caption}</p>
              ) : null}
            </div>
            {active?.category ? (
              <span className="shrink-0 rounded-full bg-[#9CCE1B] px-3 py-1 text-[0.65rem] font-bold tracking-wide text-[#193354] uppercase">
                {categoryLabels[active.category] || active.category}
              </span>
            ) : null}
          </div>
        </div>

        {count > 1 ? (
          <>
            <button
              aria-label="Previous photo"
              className="absolute top-1/2 left-4 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-[#193354]/70 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-[#4DC1DF]"
              onClick={prev}
              type="button"
            >
              <ChevronLeft aria-hidden="true" className="h-5 w-5" />
            </button>
            <button
              aria-label="Next photo"
              className="absolute top-1/2 right-4 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-[#193354]/70 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-[#4DC1DF]"
              onClick={next}
              type="button"
            >
              <ChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>
          </>
        ) : null}
      </div>

      {count > 1 ? (
        <div className="mt-5 flex gap-3 overflow-x-auto px-1 pb-2">
          {items.map((item, index) => (
            <button
              aria-label={`Go to photo ${index + 1}`}
              className={cn(
                'relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl transition-all duration-200',
                index === current
                  ? 'ring-2 ring-[#4DC1DF] ring-offset-2 ring-offset-transparent opacity-100'
                  : 'opacity-60 hover:opacity-100',
              )}
              key={item.id ?? index}
              onClick={() => setCurrent(index)}
              type="button"
            >
              <GalleryMedia item={item} mode="thumb" size="80px" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
