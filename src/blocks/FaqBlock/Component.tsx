import { draftMode } from 'next/headers'
import { Plus } from 'lucide-react'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

import type { FaqBlock as FaqBlockProps, Faq } from '@/payload-types'

import RichText from '@/components/RichText'

const categoryLabels: Record<string, string> = {
  general: 'General',
  packages: 'Packages & Billing',
  technical: 'Technical Support',
  installation: 'Installation & Coverage',
  account: 'Account',
  other: 'Other',
}

export const FaqBlock = async ({
  description,
  eyebrow,
  faqs: faqsField,
  heading,
}: FaqBlockProps) => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })

  const selectedIds = (faqsField ?? [])
    .map((entry) => (typeof entry === 'object' && entry !== null ? entry.id : entry))
    .filter((id): id is number => typeof id === 'number')

  let faqs: Faq[] = []

  if (selectedIds.length > 0) {
    const { docs } = await payload.find({
      collection: 'faqs',
      depth: 0,
      draft,
      limit: selectedIds.length,
      overrideAccess: draft,
      pagination: false,
      where: {
        and: [
          { id: { in: selectedIds } },
          ...(draft ? [] : [{ _status: { equals: 'published' } }]),
        ],
      },
    })
    const byId = new Map(docs.map((doc) => [doc.id, doc]))
    faqs = selectedIds.map((id) => byId.get(id)).filter((doc): doc is Faq => Boolean(doc))
  } else {
    const { docs } = await payload.find({
      collection: 'faqs',
      depth: 0,
      draft,
      limit: 12,
      overrideAccess: draft,
      pagination: false,
      sort: 'publishedAt',
      where: {
        ...(draft ? {} : { _status: { equals: 'published' } }),
      },
    })
    faqs = docs
  }

  if (faqs.length === 0) return null

  return (
    <section className="w-full px-4 py-16 md:px-6 md:py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-10 md:grid-cols-5">
          {/* Left: heading column */}
          <div className="md:col-span-2">
            <div className="max-w-sm">
              {eyebrow ? (
                <p className="mb-4 text-xs font-bold tracking-[0.22em] text-[#4DC1DF] uppercase">
                  {eyebrow}
                </p>
              ) : null}
              <h2 className="text-[clamp(1.9rem,4vw,3rem)] leading-[1.1] font-extrabold tracking-[-0.02em] text-[#193354] dark:text-white">
                {heading}
              </h2>
              {description ? (
                <p className="mt-4 hidden text-[0.95rem] leading-relaxed text-[#5b6b80] md:block dark:text-white/65">
                  {description}
                </p>
              ) : null}
            </div>
          </div>

          {/* Right: accordion */}
          <div className="md:col-span-3">
            <div className="border-t border-[#193354]/10 dark:border-white/10">
              {faqs.map((faq) => (
                <details
                  className="faq-item group border-b border-[#193354]/10 dark:border-white/10"
                  key={faq.id}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-lg font-semibold text-[#193354] select-none marker:hidden transition-colors hover:text-[#0e8fb0] dark:text-white dark:hover:text-[#4DC1DF] [&::-webkit-details-marker]:hidden">
                    <span className="flex items-center gap-3">
                      {faq.category ? (
                        <span className="hidden rounded-full bg-[#4DC1DF]/12 px-2.5 py-1 text-[0.6rem] font-bold tracking-wide text-[#0e8fb0] uppercase lg:inline-block dark:bg-[#4DC1DF]/15 dark:text-[#4DC1DF]">
                          {categoryLabels[faq.category] || faq.category}
                        </span>
                      ) : null}
                      {faq.question}
                    </span>
                    <Plus
                      aria-hidden="true"
                      className="faq-icon h-5 w-5 shrink-0 text-[#4DC1DF] transition-transform duration-300"
                    />
                  </summary>
                  <div className="faq-answer max-w-[52rem] pr-8 pb-6">
                    <RichText data={faq.answer} enableGutter={false} />
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
