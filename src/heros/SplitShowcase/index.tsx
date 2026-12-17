import React from 'react'
import type { Page } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'

type SplitShowcaseHeroProps = Page['hero']

export const SplitShowcaseHero: React.FC<SplitShowcaseHeroProps> = ({
  badge,
  links,
  mockupImage,
  richText,
  stats,
}) => {
  const statItems = (stats ?? []).filter((stat) => stat?.value && stat?.label).slice(0, 4)

  const statsGridCols =
    statItems.length === 1
      ? 'grid-cols-1'
      : statItems.length === 2
        ? 'grid-cols-2'
        : statItems.length === 3
          ? 'grid-cols-2 sm:grid-cols-3'
          : 'grid-cols-2 sm:grid-cols-4'

  return (
    <section className="split-showcase relative -mt-32 overflow-hidden ">
      {/* Subtle ISP brand backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 ml-[-38rem] h-[25rem] w-[81.25rem] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#4DC1DF] to-[#9CCE1B] opacity-20 [mask-image:radial-gradient(farthest-side_at_top,white,transparent)]" />
        </div>
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#4DC1DF]/15 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#9CCE1B]/15 blur-3xl" />
      </div>

      <div className="container mx-auto grid items-center gap-12 px-4 py-16 md:px-6 lg:px-12 lg:grid-cols-12 lg:py-24 2xl:max-w-[1400px]">
        {/* Left: ISP headline, actions, and network metrics */}
        <div className="lg:col-span-6">
          {badge ? (
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#4DC1DF]/40 bg-[#4DC1DF]/10 px-4 py-1.5 text-xs font-bold tracking-[0.14em] text-[#0e8fb0] uppercase dark:border-[#4DC1DF]/30 dark:text-[#4DC1DF]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#9CCE1B] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#9CCE1B]" />
              </span>
              {badge}
            </span>
          ) : null}

          {richText ? (
            <RichText
              className="split-showcase__content mb-8"
              data={richText}
              enableGutter={false}
              enableProse={false}
            />
          ) : null}

          {Array.isArray(links) && links.length > 0 ? (
            <ul className="mb-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {links.map(({ link }, index) =>
                link ? (
                  <li key={index}>
                    <CMSLink
                      {...(link as React.ComponentProps<typeof CMSLink>)}
                      appearance="inline"
                      className={
                        index === 0
                          ? 'inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#193354] px-7 py-3 text-sm font-bold text-white shadow-lg shadow-[#193354]/20 transition-all hover:-translate-y-0.5 hover:bg-[#24456e] sm:w-auto dark:bg-[#4DC1DF] dark:text-[#0d1f38] dark:hover:bg-[#6fcbeb]'
                          : 'inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border-2 border-[#4DC1DF]/50 bg-transparent px-7 py-3 text-sm font-bold text-[#193354] transition-all hover:-translate-y-0.5 hover:border-[#4DC1DF] hover:bg-[#4DC1DF]/10 sm:w-auto dark:border-[#4DC1DF]/50 dark:text-white dark:hover:bg-[#4DC1DF]/15'
                      }
                    />
                  </li>
                ) : null,
              )}
            </ul>
          ) : null}

          {statItems.length > 0 ? (
            <div
              className={`
      grid w-full gap-3
      ${statsGridCols}
    `}
            >
              {statItems.map((stat, index) => (
                <div
                  key={index}
                  className="
          group relative flex min-w-0 flex-col justify-center
          overflow-hidden rounded-xl
          border border-primary/10
          bg-card
          px-5 py-5
          transition-all duration-300
          hover:-translate-y-1
          hover:border-accent/40
          hover:shadow-lg hover:shadow-primary/5
          sm:px-6 sm:py-6
        "
                >
                  {/* Accent detail */}
                  <div
                    className="
            absolute left-0 top-0 h-1 w-12
            rounded-br-full bg-accent
            transition-all duration-300
            group-hover:w-20
          "
                  />

                  {/* Stat value */}
                  <p
                    className="
            text-3xl font-extrabold
            leading-none tracking-tight
            tabular-nums text-secondary
            sm:text-4xl lg:text-5xl
          "
                  >
                    {stat.value}
                  </p>

                  {/* Stat label */}
                  <p
                    className="
            mt-3 text-xs font-semibold
            leading-relaxed tracking-wide
            text-primary/65
            sm:text-sm
          "
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        {/* Right: Clean, unobstructed media frame */}
        <div className="lg:col-span-6">
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 -z-10 rounded-[1.75rem] bg-gradient-to-tr from-[#4DC1DF]/25 via-transparent to-[#9CCE1B]/25 blur-xl"
            />
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#193354]/10 bg-[#0d1f38] shadow-2xl shadow-[#193354]/15 ring-1 ring-[#4DC1DF]/25 dark:border-white/10">
              {mockupImage && typeof mockupImage === 'object' ? (
                <Media
                  fill
                  priority
                  resource={mockupImage}
                  size="(max-width: 1024px) 100vw, 50vw"
                  imgClassName="h-full w-full object-cover"
                />
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
