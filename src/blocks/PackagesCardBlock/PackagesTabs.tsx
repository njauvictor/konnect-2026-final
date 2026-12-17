'use client'

import { ArrowRight, Check, Wifi } from 'lucide-react'
import React from 'react'

import { CMSLink } from '@/components/Link'
import { cn } from '@/utilities/ui'
import type { Package } from '@/payload-types'

type TabKey = 'home' | 'business'

type Props = {
  business: Package[]
  description?: string | null
  eyebrow?: string | null
  heading?: string | null
  home: Package[]
}

const formatPrice = (pkg: Package) => {
  const amount = typeof pkg.price === 'number' ? pkg.price.toLocaleString('en-KE') : pkg.price
  if (pkg.currency === 'KES' || !pkg.currency) return `KSh ${amount}`
  return `${pkg.currency ?? ''} ${amount}`.trim()
}

const cycleLabel: Record<string, string> = {
  monthly: '/month',
  quarterly: '/quarter',
  yearly: '/year',
}

const PackageCard: React.FC<{ pkg: Package }> = ({ pkg }) => {
  const features = (pkg.features ?? [])
    .map((feature) => feature?.feature)
    .filter((feature): feature is string => Boolean(feature))

  const links = (pkg.links ?? []).filter((item) => item?.link)

  return (
    <article
      aria-label={pkg.title ?? undefined}
      className={cn(
        'packages-card group relative flex flex-col overflow-hidden rounded-[1.5rem] border p-6 sm:p-7',
        'border-white/10 bg-gradient-to-br from-[#1d3d68] via-[#193354] to-[#0d1f38]',
        'shadow-[0_20px_50px_-20px_rgba(13,31,56,0.6)] transition-all duration-300',
        'hover:-translate-y-1.5 hover:border-[#4DC1DF]/50 hover:shadow-[0_28px_60px_-20px_rgba(13,31,56,0.7)]',
        pkg.popular && 'packages-card--popular',
      )}
    >
      {pkg.popular ? (
        <span className="absolute right-5 top-5 rounded-full bg-[#9CCE1B] px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-[#193354]">
          Most popular
        </span>
      ) : null}

      <div className="mb-5 flex items-center gap-2 text-[#7fd6ec]">
        <Wifi size={15} strokeWidth={2.2} />
        <span className="text-xs font-semibold uppercase tracking-[0.12em]">
          {pkg.technology ? pkg.technology.replace(/-/g, ' ') : 'Fiber'}
        </span>
      </div>

      <h3 className="text-[2.6rem] font-extrabold leading-none tracking-[-0.02em] text-[#9CCE1B] sm:text-5xl">
        {pkg.speedDownload}
        <span className="ml-1.5 text-xl font-bold text-[#7fd6ec] sm:text-2xl">Mbps</span>
      </h3>
      {pkg.speedUpload && pkg.speedUpload !== pkg.speedDownload ? (
        <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-[#9fd9e8]">
          {pkg.speedUpload} Mbps upload
        </p>
      ) : null}

      <div className="mt-4 flex items-end gap-2">
        <span className="text-4xl font-extrabold tracking-tight text-white">
          {formatPrice(pkg)}
        </span>
        <span className="pb-1.5 text-sm font-medium text-[#9fd9e8]">
          {cycleLabel[pkg.billingCycle ?? 'monthly'] ?? '/month'}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-4 border-y border-white/10 py-3 text-sm">
        <span className="text-[#c3d2e4]">{pkg.dataCap ?? 'Unlimited data'}</span>
        <span className="ml-auto text-xs font-semibold uppercase tracking-wider text-[#7fd6ec]">
          {pkg.segment === 'business' ? 'Business' : 'Home'} fiber
        </span>
      </div>

      {features.length > 0 ? (
        <ul className="mt-5 flex-1 space-y-2.5">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2.5 text-sm text-[#c3d2e4]">
              <Check size={16} className="mt-0.5 shrink-0 text-[#9CCE1B]" strokeWidth={2.5} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex-1" />
      )}

      {pkg.installationFee ? (
        <p className="mt-4 text-xs text-[#9fd9e8]">
          One-time installation: KSh {pkg.installationFee.toLocaleString('en-KE')}
        </p>
      ) : null}

      {links.length > 0 ? (
        <div className="mt-6 flex flex-wrap gap-2.5">
          {links.map(({ link }, index) =>
            link ? (
              <CMSLink
                key={index}
                {...(link as React.ComponentProps<typeof CMSLink>)}
                appearance="inline"
                className={cn(
                  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200',
                  index === 0
                    ? 'bg-[#4DC1DF] text-white hover:bg-[#7fd6ec] hover:text-[#0d1f38] hover:shadow-[0_8px_20px_-8px_rgba(77,193,223,0.7)]'
                    : 'border border-white/25 text-white hover:border-[#9CCE1B] hover:text-[#9CCE1B]',
                )}
              >
                {index === 0 ? <ArrowRight size={15} /> : null}
              </CMSLink>
            ) : null,
          )}
        </div>
      ) : null}
    </article>
  )
}

const TabButton: React.FC<{
  active: boolean
  count: number
  label: string
  onClick: () => void
}> = ({ active, count, label, onClick }) => (
  <button
    aria-pressed={active}
    className={cn(
      'packages-tab relative rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 sm:px-7',
      active
        ? 'bg-[#193354] text-white shadow-[0_8px_20px_-8px_rgba(25,51,84,0.6)]'
        : 'text-[#193354]/70 hover:bg-white hover:text-[#193354]',
    )}
    onClick={onClick}
    type="button"
  >
    {label}
    <span
      className={cn(
        'ml-2 rounded-full px-1.5 py-0.5 text-[0.65rem] font-bold',
        active ? 'bg-[#4DC1DF] text-[#0d1f38]' : 'bg-[#193354]/10 text-[#193354]/70',
      )}
    >
      {count}
    </span>
  </button>
)

export const PackagesTabs: React.FC<Props> = ({
  business,
  description,
  eyebrow,
  heading,
  home,
}) => {
  const [activeTab, setActiveTab] = React.useState<TabKey>(home.length > 0 ? 'home' : 'business')
  const packages = activeTab === 'home' ? home : business

  return (
    <section className="packages-card-block bg-[#f5f8fb] py-16 lg:py-24">
      <div className="container">
        <div className="mx-auto mb-6 max-w-2xl text-center">
          {eyebrow ? (
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#0e8fb0]">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1] tracking-[-0.02em] text-[#193354]">
            {heading}
          </h2>
          {description ? (
            <p className="mt-4 text-base leading-relaxed text-[#475569]">{description}</p>
          ) : null}
        </div>

        {home.length > 0 && business.length > 0 ? (
          <div className="mb-10 flex justify-center">
            <div className="inline-flex items-center gap-1 rounded-full border border-[#193354]/10 bg-white p-1.5 shadow-sm">
              <TabButton
                active={activeTab === 'home'}
                count={home.length}
                label="Home Fiber"
                onClick={() => setActiveTab('home')}
              />
              <TabButton
                active={activeTab === 'business'}
                count={business.length}
                label="Business Fiber"
                onClick={() => setActiveTab('business')}
              />
            </div>
          </div>
        ) : null}

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3" key={activeTab}>
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </div>
    </section>
  )
}
