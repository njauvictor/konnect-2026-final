import type { AboutBlock as AboutBlockProps } from '@/payload-types'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

import { CMSLink } from '@/components/Link'

const filled = (value?: string | null) => (value && value.trim().length > 0 ? value : null)

export const AboutBlock = async ({
  cta,
  mission,
  missionLabel,
  supportingText,
  values: valuesField,
  vision,
  visionCta,
  visionLabel,
}: AboutBlockProps) => {
  const payload = await getPayload({ config: configPromise })
  const org = await payload.findGlobal({ slug: 'organization', depth: 0 })

  const missionText = filled(mission) ?? filled(org.mission)
  const supporting = filled(supportingText) ?? filled(org.description)
  const visionText = filled(vision) ?? filled(org.vision)

  const values =
    valuesField && valuesField.length > 0
      ? valuesField.map((v) => ({
          id: v.id,
          title: v.title,
          description: v.description,
        }))
      : (org.values ?? [])

  if (!missionText && !visionText && values.length === 0) return null

  return (
    <section className="relative overflow-hidden bg-background">
      {/* Subtle brand background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-[450px] w-[450px] rounded-full bg-[#4DC1DF]/10 blur-[120px]" />
        <div className="absolute bottom-0 -left-40 h-[400px] w-[400px] rounded-full bg-[#9CCE1B]/10 blur-[120px]" />
      </div>

      <div className="container relative mx-auto px-4 py-20 md:px-6 lg:px-12 lg:py-28 2xl:max-w-[1400px]">
        {/* Mission and values */}
        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Mission */}
          <div className="max-w-3xl space-y-7">
            {missionLabel && (
              <span className="inline-flex items-center gap-2 rounded-full border border-[#4DC1DF]/30 bg-[#4DC1DF]/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#168eac] dark:text-[#4DC1DF]">
                <span className="h-2 w-2 rounded-full bg-[#9CCE1B]" />
                {missionLabel}
              </span>
            )}

            {missionText && (
              <div className="rounded-2xl bg-primary p-7 text-white shadow-lg shadow-primary/15 sm:p-10 lg:p-12">
                <h2 className="text-lg font-bold leading-relaxed tracking-tight text-white sm:text-3xl lg:text-4xl">
                  {missionText}
                </h2>
              </div>
            )}
            {supporting && (
              <p className="max-w-xl text-lg leading-relaxed text-[#51677f] dark:text-[#9fb2c8]">
                {supporting}
              </p>
            )}

            {cta?.link && (
              <div className="pt-2">
                <CMSLink
                  appearance="default"
                  className="bg-[#193354] text-white transition-colors hover:bg-[#4DC1DF] hover:text-[#193354] dark:bg-[#4DC1DF] dark:text-[#193354] dark:hover:bg-white"
                  size="lg"
                  {...cta.link}
                />
              </div>
            )}
          </div>

          {/* Core values */}
          {values.length > 0 && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {values.map((value, index) => (
                <div
                  key={value.id ?? index}
                  className="group rounded-2xl border border-[#193354]/10 bg-white p-6 transition-all duration-300 hover:border-[#4DC1DF]/50 hover:shadow-lg hover:shadow-[#193354]/5 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-[#4DC1DF]/40"
                >
                  <span className="mb-6 block text-sm font-bold tracking-widest text-[#4DC1DF]">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <h3 className="mb-3 text-xl font-bold text-[#193354] dark:text-white">
                    {value.title}
                  </h3>

                  {value.description && (
                    <p className="text-base leading-relaxed text-[#51677f] dark:text-[#9fb2c8]">
                      {value.description}
                    </p>
                  )}

                  <div className="mt-6 h-1 w-10 rounded-full bg-gradient-to-r from-[#4DC1DF] to-[#9CCE1B] transition-all duration-300 group-hover:w-16" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Vision */}
        {visionText && (
          <div className="relative mt-20 overflow-hidden rounded-3xl bg-[#193354] px-7 py-10 sm:px-10 lg:mt-28 lg:px-16 lg:py-14">
            {/* Subtle brand accents */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#4DC1DF]/15 blur-[90px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#9CCE1B]/10 blur-[90px]"
            />

            <div className="relative grid items-center gap-8 lg:grid-cols-3">
              <div className="space-y-5 lg:col-span-2">
                {visionLabel && (
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#9CCE1B]/30 bg-[#9CCE1B]/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#b5df49]">
                    {visionLabel}
                  </span>
                )}

                <p className="max-w-3xl text-xl font-medium leading-relaxed text-white sm:text-2xl">
                  {visionText}
                </p>
              </div>

              {visionCta?.link && (
                <div className="flex lg:justify-end">
                  <CMSLink
                    appearance="outline"
                    className="border-white/30 bg-transparent text-white transition-colors hover:border-[#4DC1DF] hover:bg-[#4DC1DF] hover:text-[#193354]"
                    size="lg"
                    {...visionCta.link}
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
