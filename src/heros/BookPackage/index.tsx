import { Check } from 'lucide-react'
import React, { Suspense } from 'react'

import type { Page } from '@/payload-types'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

import { CMSLink } from '@/components/Link'
import RichText from '@/components/RichText'
import type { BookablePackage } from './types'
import { BookingForm } from './BookingForm'

const defaultPoints = [
  'Unlimited data on all fibre plans',
  'Connect in as little as 48 hours',
  'Local support team on call 7 days a week',
]

export const BookPackageHero = async ({ links, richText }: Partial<Page['hero']> = {}) => {
  const payload = await getPayload({ config: configPromise })

  const [{ docs: packages }, { docs: forms }] = await Promise.all([
    payload.find({
      collection: 'packages',
      depth: 0,
      draft: false,
      limit: 50,
      overrideAccess: false,
      pagination: false,
      sort: 'price',
      where: { _status: { equals: 'published' } },
    }),
    payload.find({
      collection: 'forms',
      depth: 0,
      limit: 1,
      overrideAccess: false,
      where: { title: { equals: 'Book a Package' } },
    }),
  ])

  const bookablePackages: BookablePackage[] = packages
    .filter((pkg) => pkg.price != null)
    .map((pkg) => ({
      billingCycle: pkg.billingCycle,
      currency: pkg.currency,
      price: pkg.price,
      segment: pkg.segment,
      slug: pkg.slug,
      speedDownload: pkg.speedDownload,
      title: pkg.title,
    }))

  const formId = forms[0]?.id ?? null

  return (
    <section className="py-8 relative overflow-hidden bg-[#f5f8fb] dark:bg-[#0a1626]">
      {/* Brand backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          background:
            'radial-gradient(45rem 30rem at 85% -10%, rgb(77 193 223 / 16%), transparent 60%), radial-gradient(40rem 28rem at -10% 110%, rgb(156 206 27 / 12%), transparent 60%)',
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 md:px-6 lg:px-12 lg:grid-cols-2 lg:gap-8">
        {/* Left — content */}
        <div className="lg:h-screen">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#4DC1DF]/30 bg-[#4DC1DF]/10 px-4 py-1.5 text-xs font-bold tracking-[0.18em] text-[#0e8fb0] uppercase dark:text-[#4DC1DF]">
            <span className=" h-1.5 w-1.5 rounded-full bg-[#9CCE1B]" />
            Book a Package
          </span>

          {richText ? (
            <div
              className="
              mt-6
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
              lg:prose-h1:text-primary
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
          ) : (
            <>
              <h1 className="text-[clamp(2.4rem,5vw,4rem)] leading-[1.05] font-extrabold tracking-[-0.02em] text-[#193354] dark:text-white">
                Fast fibre internet,
                <span className="text-[#9CCE1B]"> booked in minutes.</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#5b6b80] dark:text-white/65">
                Pick a package, tell us where to connect, and our team handles the rest — from site
                survey to a working connection.
              </p>
            </>
          )}

          <ul className="mt-8 space-y-3">
            {defaultPoints.map((point) => (
              <li
                className="flex items-start gap-3 text-sm text-[#2c3e55] dark:text-white/75"
                key={point}
              >
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#9CCE1B]/25">
                  <Check aria-hidden="true" className="h-3 w-3 text-[#5c8f0e]" />
                </span>
                {point}
              </li>
            ))}
          </ul>

          {Array.isArray(links) && links.length > 0 ? (
            <ul className="mt-8 flex flex-wrap gap-3">
              {links.map(({ link }, index) => (
                <li key={index}>
                  <CMSLink {...link} />
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {/* Right — booking form */}
        <div className="relative">
          <div
            className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#4DC1DF]/20 via-transparent to-[#9CCE1B]/20 blur-xl"
            aria-hidden="true"
          />
          <div className="relative rounded-3xl border border-white/60 bg-white/90 p-6 shadow-2xl backdrop-blur-md dark:border-white/10 dark:bg-[#0d1f38]/90 md:p-8">
            <div className="mb-6">
              <h2 className="text-3xl font-extrabold text-primary dark:text-white">
                Request <span className="text-accent bg-primary px-1 rounded-md">Installation</span>
              </h2>
              <p className="mt-2 text-sm text-[#5b6b80] dark:text-white/60">
                Fill this in — it takes less than a minute.
              </p>
            </div>
            <Suspense fallback={null}>
              <BookingForm formId={formId} packages={bookablePackages} />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  )
}
