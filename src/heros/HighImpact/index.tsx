'use client'

import React, { useEffect, useState } from 'react'

import { ChevronLeft, ChevronRight } from 'lucide-react'

import { useHeaderTheme } from '@/providers/HeaderTheme'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'

import type { Page, Media as MediaType } from '@/payload-types'
import type { ThemeHeroImage } from '@/BrandTheme/types'
import type { BrandTheme } from '@/brandThemes'

import { cn } from '@/utilities/ui'

type HighImpactHeroProps = NonNullable<Page['hero']> & {
  brandTheme?: BrandTheme
  themeHero?: ThemeHeroImage
}

const overlayClasses = {
  light: 'bg-black/[0.08]',
  medium: 'bg-black/[0.14]',
  dark: 'bg-black/[0.2]',
  heavy: 'bg-black/[0.24]',
} as const

export const HighImpactHero: React.FC<HighImpactHeroProps> = ({
  brandTheme,
  links,
  media,
  richText,
  themeHero,
  slides: slidesField,
  autoplay,
  interval,
  overlayOpacity,
}) => {
  const { setHeaderTheme } = useHeaderTheme()

  const isKonnect = brandTheme === 'konnect'

  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  const slides = (slidesField ?? []).filter(
    (slide) => slide?.image && typeof slide.image === 'object',
  )

  const hasMultipleSlides = slides.length > 1

  const slideInterval = Math.max(3, Math.min(interval || 6, 20)) * 1000

  const activeOverlay =
    overlayOpacity && overlayOpacity in overlayClasses
      ? overlayClasses[overlayOpacity as keyof typeof overlayClasses]
      : overlayClasses.medium

  useEffect(() => {
    setHeaderTheme(isKonnect ? 'light' : 'dark')
  }, [setHeaderTheme, isKonnect])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches)

    updatePreference()
    mediaQuery.addEventListener('change', updatePreference)

    return () => mediaQuery.removeEventListener('change', updatePreference)
  }, [])

  useEffect(() => {
    setCurrentSlide((current) => (slides.length > 0 ? Math.min(current, slides.length - 1) : 0))
  }, [slides.length])

  useEffect(() => {
    if (!hasMultipleSlides || autoplay === false || isPaused || prefersReducedMotion) {
      return
    }

    const timer = window.setInterval(() => {
      setCurrentSlide((current) => (current + 1) % slides.length)
    }, slideInterval)

    return () => window.clearInterval(timer)
  }, [autoplay, hasMultipleSlides, isPaused, prefersReducedMotion, slideInterval, slides.length])

  const goToNext = () => {
    setCurrentSlide((current) => (current + 1) % slides.length)
  }

  const goToPrevious = () => {
    setCurrentSlide((current) => (current - 1 + slides.length) % slides.length)
  }

  return (
    <section
      data-theme={isKonnect ? 'light' : 'dark'}
      aria-label="Homepage hero"
      className={cn(
        // Full viewport hero, accounting for the existing header overlap.
        'relative isolate -mt-[10rem] flex min-h-[100svh] w-full flex-col justify-center overflow-hidden pt-[8rem]',
        'sm:-mt-[12rem] sm:pt-[10.4rem]',
        isKonnect ? 'konnect-hero bg-background' : 'bg-[#193354] text-white',
      )}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsPaused(false)
        }
      }}
    >
      {/* Background effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 -z-10 size-80 rounded-full bg-[#4DC1DF]/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-32 -z-10 size-80 rounded-full bg-[#9CCE1B]/10 blur-3xl"
      />

      {/* Subtle brand SVG backdrop — network lines in cyan, nodes in lime */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1440 900"
      >
        <g stroke="#4DC1DF" strokeOpacity="0.16" strokeWidth="1.5">
          <path d="M-40 180 C 240 120, 420 260, 700 200 S 1180 140, 1500 220" />
          <path d="M-40 640 C 260 700, 520 560, 820 660 S 1240 760, 1500 680" />
          <path d="M240 120 C 300 300, 260 480, 420 560" />
          <path d="M820 660 C 900 520, 1040 420, 1180 380" />
          <path d="M700 200 C 760 320, 700 460, 620 540" />
        </g>
        <g fill="#4DC1DF" fillOpacity="0.3">
          <circle cx="240" cy="120" r="4" />
          <circle cx="700" cy="200" r="5" />
          <circle cx="1180" cy="140" r="4" />
          <circle cx="420" cy="560" r="4" />
          <circle cx="820" cy="660" r="5" />
          <circle cx="1180" cy="380" r="4" />
          <circle cx="620" cy="540" r="3.5" />
        </g>
        <g fill="#9CCE1B" fillOpacity="0.32">
          <circle cx="520" cy="560" r="4" />
          <circle cx="1040" cy="420" r="3.5" />
          <circle cx="900" cy="520" r="3" />
          <circle cx="300" cy="300" r="3" />
        </g>
      </svg>

      {/* Main container: 50% content + 50% image on desktop */}
      <div
        className={cn(
          'container h-screen mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-6 px-5 mb-12 lg:mb-24 ',
          'sm:gap-8 sm:px-8 ',
          'lg:grid-cols-[5fr_6fr] lg:gap-8 lg:px-10 ',
          'xl:gap-10 xl:px-14',
          '2xl:px-16',
        )}
      >
        {/* LEFT: 50% TEXT CONTENT */}
        <div
          className={cn(
            'flex w-full min-w-0 flex-col items-start justify-center text-left',
            'mx-auto max-w-2xl lg:mx-0 lg:max-w-none',
            'lg:pr-2 xl:pr-6',
          )}
        >
          <p className="text-accent font-semibold uppercase mb-2">
            Connect with the world at the speed of light
          </p>

          {/* Rich text: ALWAYS LEFT ALIGNED */}
          {richText && (
            <div
              className="
    prose prose-lg
    w-full min-w-0 max-w-none
    text-left

    prose-headings:!text-left
    prose-p:!text-left
    prose-ul:!text-left
    prose-ol:!text-left
    prose-li:!text-left
    prose-a:!text-left

    prose-headings:font-semibold
    prose-headings:tracking-tight
    prose-headings:text-foreground
    prose-headings:leading-[1.15]

    prose-h1:text-4xl
    prose-h1:font-extrabold
    prose-h1:leading-[1]
    md:prose-h1:mb-0
    md:prose-h1:text-5xl
    lg:prose-h1:text-6xl
    prose-span:text-secondary

    prose-h2:text-3xl
    prose-h2:leading-tight
    md:prose-h2:text-4xl

    prose-h3:text-2xl
    prose-h3:leading-snug

    prose-h4:text-xl

    prose-p:my-4
    prose-p:text-base
    prose-p:leading-7
    prose-p:text-muted-foreground
    md:prose-p:text-lg
    md:prose-p:leading-8

    prose-strong:font-semibold
    prose-strong:text-foreground

    prose-ul:my-5
    prose-ol:my-5
    prose-li:my-2
    prose-li:pl-1
    prose-li:text-muted-foreground
    prose-li:leading-7
    prose-li:marker:text-primary

    prose-a:font-medium
    prose-a:text-primary
    prose-a:no-underline
    hover:prose-a:underline
    prose-a:underline-offset-4

    prose-blockquote:border-l-4
    prose-blockquote:border-primary
    prose-blockquote:pl-5
    prose-blockquote:font-medium
    prose-blockquote:text-foreground

    [&_*]:!text-left
    [&_h1]:!max-w-none
    [&_h2]:!max-w-none
    [&_h3]:!max-w-none
    [&_p]:!max-w-none
    [&_ul]:!max-w-none
    [&_ol]:!max-w-none
    [&_figure]:!mx-0
    [&_img]:rounded-lg
    [&_img]:max-w-full
  "
            >
              <RichText data={richText} enableGutter={false} enableProse={false} />
            </div>
          )}

          {/* CTA buttons: left aligned with text */}
          {Array.isArray(links) && links.length > 0 && (
            <ul className="flex w-full flex-wrap items-center justify-start gap-3 sm:gap-4 mt-2">
              {links.map(({ link }, index) => {
                const hasAppearance = Boolean(link?.appearance)

                return (
                  <li key={index}>
                    <CMSLink
                      {...link}
                      className={cn(
                        'inline-flex min-h-11 items-center justify-center px-5 py-3 text-center text-sm font-semibold transition-colors duration-200 sm:min-h-12 sm:px-7 sm:text-base',
                        isKonnect ? 'rounded-full' : 'rounded-sm',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DC1DF] focus-visible:ring-offset-2',
                        isKonnect
                          ? 'focus-visible:ring-offset-[#f5f8fb]'
                          : 'focus-visible:ring-offset-[#193354]',
                        isKonnect
                          ? index === 0
                            ? 'bg-[#193354] text-white hover:bg-[#24456e]'
                            : 'bg-[#4DC1DF] text-white hover:bg-[#35b4d6]'
                          : !hasAppearance &&
                              (index === 0
                                ? 'bg-[#9CCE1B] text-[#193354] hover:bg-[#8ab816]'
                                : 'border border-[#4DC1DF]/50 bg-white/5 text-white hover:border-[#4DC1DF] hover:bg-[#4DC1DF]/15'),
                      )}
                    />
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {/* RIGHT: 50% IMAGE */}
        <div className="relative mx-auto w-full min-w-0 max-w-2xl lg:mx-0 lg:max-w-none">
          {/* Media panel: primary navy with subtle accent glow */}
          <div className="relative overflow-hidden rounded-3xl border border-[#4DC1DF]/20 bg-[#0f2038] p-3 shadow-2xl sm:p-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 -top-20 size-64 rounded-full bg-[#4DC1DF]/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-16 size-72 rounded-full bg-[#9CCE1B]/10 blur-3xl"
            />

            {/* Image frame */}
            <div
              className={cn(
                'relative aspect-[16/10] w-full overflow-hidden rounded-2xl border-2 border-secondary bg-[#11243c] outline-1 outline-offset-4 outline-[#4DC1DF]/40 shadow-2xl',
                'sm:aspect-[16/10]',
                'lg:aspect-[4/3]',
                'xl:aspect-[16/11]',
              )}
            >
              {/* Payload carousel */}
              {slides.length > 0 ? (
                slides.map((slide, index) => (
                  <div
                    key={slide.id ?? index}
                    className={cn(
                      'absolute inset-0 transition-opacity duration-700 ease-in-out motion-reduce:transition-none',
                      index === currentSlide ? 'z-10 opacity-100' : 'z-0 opacity-0',
                    )}
                    aria-hidden={index !== currentSlide}
                  >
                    <Media
                      fill
                      priority={index === 0}
                      resource={slide.image as MediaType}
                      imgClassName="h-full w-full object-cover object-center"
                    />

                    <div
                      className={cn(
                        'pointer-events-none absolute inset-0',
                        activeOverlay,
                        isKonnect && 'konnect-hero__overlay',
                      )}
                    />
                  </div>
                ))
              ) : themeHero?.url ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={themeHero.url}
                    alt={themeHero.alt || 'Homepage hero'}
                    className="h-full w-full object-cover object-center"
                  />
                  <div className={cn('absolute inset-0', activeOverlay)} />
                </>
              ) : media && typeof media === 'object' ? (
                <>
                  <Media
                    fill
                    priority
                    resource={media}
                    imgClassName="h-full w-full object-cover object-center"
                  />
                  <div className={cn('absolute inset-0', activeOverlay)} />
                </>
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-[#4DC1DF]/70">
                  No hero image configured
                </div>
              )}

              {/* Carousel controls */}
              {hasMultipleSlides && (
                <>
                  <button
                    type="button"
                    onClick={goToPrevious}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-sm border border-white/30 bg-[#193354]/75 p-2.5 text-white backdrop-blur-md transition-colors hover:bg-[#193354]"
                  >
                    <ChevronLeft className="size-5" />
                  </button>

                  <button
                    type="button"
                    onClick={goToNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-sm border border-white/30 bg-[#193354]/75 p-2.5 text-white backdrop-blur-md transition-colors hover:bg-[#193354]"
                  >
                    <ChevronRight className="size-5" />
                  </button>

                  {/* Indicators */}
                  <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-center bg-gradient-to-t from-[#193354]/80 to-transparent px-4 pb-4 pt-8 sm:justify-between sm:px-6 sm:pb-5">
                    <div
                      className="flex items-center gap-2"
                      role="group"
                      aria-label="Choose carousel image"
                    >
                      {slides.map((slide, index) => (
                        <button
                          key={slide.id ?? index}
                          type="button"
                          onClick={() => setCurrentSlide(index)}
                          aria-label={`Go to slide ${index + 1}`}
                          aria-current={currentSlide === index ? 'true' : undefined}
                          className={cn(
                            'h-2 rounded-sm transition-all duration-300',
                            currentSlide === index
                              ? 'w-8 bg-[#9CCE1B]'
                              : 'w-2 bg-white/60 hover:bg-white',
                          )}
                        />
                      ))}
                    </div>

                    <span className="hidden text-xs font-semibold tracking-widest text-white sm:block">
                      {String(currentSlide + 1).padStart(2, '0')} /{' '}
                      {String(slides.length).padStart(2, '0')}
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
