import type { Metadata } from 'next'

import { RelatedPosts } from '@/blocks/RelatedPosts/Component'
import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'
import Link from 'next/link'
import RichText from '@/components/RichText'
import { TableOfContents } from '@/components/TableOfContents'

import type { Post } from '@/payload-types'

import { PostHero } from '@/heros/PostHero'
import { generateMeta } from '@/utilities/generateMeta'
import PageClient from './page.client'
import { LivePreviewListener } from '@/components/LivePreviewListener'

export const revalidate = 60

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const posts = await payload.find({
    collection: 'posts',
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  })

  const params = posts.docs.map(({ slug }) => {
    return { slug }
  })

  return params
}

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export default async function Post({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = '' } = await paramsPromise
  // Decode to support slugs with special characters
  const decodedSlug = decodeURIComponent(slug)
  const url = '/posts/' + decodedSlug
  const post = await queryPostBySlug({ slug: decodedSlug })

  if (!post) return <PayloadRedirects url={url} />

  const relatedDocs = (post.relatedPosts ?? []).filter(
    (doc): doc is Post => typeof doc === 'object' && doc !== null,
  )

  return (
    <article className="post-page pb-16">
      <PageClient />

      {/* Allows redirects for valid pages too */}
      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      <PostHero post={post} />

      <div className="container mx-auto px-4 pb-16 pt-10 md:px-6 md:pb-24 md:pt-14 2xl:max-w-[1400px]">
        <div className="mx-auto w-full max-w-6xl">
          <div className="flex items-start gap-8">
            <div className="w-[50rem] min-w-0 max-w-full">
              <div className="mb-8 w-full xl:hidden">
                <TableOfContents targetId="post-article-content" variant="bar" />
              </div>

              <article
              id="post-article-content"
              className="relative overflow-hidden rounded-2xl border border-[#193354]/10 bg-white/95 p-6 shadow-xl shadow-[#193354]/[0.06] ring-1 ring-[#4DC1DF]/15 backdrop-blur-sm sm:p-10 md:rounded-3xl md:p-12 lg:p-14 dark:border-white/10 dark:bg-[#0d1f38]/90 dark:shadow-black/30 dark:ring-[#4DC1DF]/20"
            >
              {/* Subtle ISP brand accent bar along top edge */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#4DC1DF] via-[#9CCE1B] to-[#4DC1DF]"
              />

              <RichText
                className="post-article mx-auto w-full max-w-3xl prose-headings:font-extrabold prose-headings:tracking-tight prose-headings:text-[#193354] dark:prose-headings:text-white prose-p:leading-relaxed prose-p:text-[#334861] dark:prose-p:text-[#c7d6e6] prose-a:font-semibold prose-a:text-[#0e8fb0] prose-a:underline-offset-4 hover:prose-a:text-[#4DC1DF] dark:prose-a:text-[#4DC1DF] prose-strong:font-bold prose-strong:text-[#193354] dark:prose-strong:text-white prose-blockquote:border-l-4 prose-blockquote:border-[#4DC1DF] prose-blockquote:bg-[#4DC1DF]/5 prose-blockquote:py-1 prose-blockquote:pr-4 prose-blockquote:text-[#193354] dark:prose-blockquote:bg-[#4DC1DF]/10 dark:prose-blockquote:text-white prose-li:marker:text-[#9CCE1B] prose-img:rounded-2xl prose-img:border prose-img:border-[#193354]/10 dark:prose-img:border-white/10"
                data={post.content}
                enableGutter={false}
              />
            </article>
            </div>

            <aside className="sticky top-28 hidden w-64 shrink-0 space-y-6 self-start xl:block">
                <div className="rounded-2xl border border-[#193354]/10 bg-white/90 p-5 shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0d1f38]/85">
                  <TableOfContents targetId="post-article-content" />
                </div>

                {relatedDocs.length > 0 && (
                  <div className="rounded-2xl border border-[#193354]/10 bg-white/90 p-5 shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#0d1f38]/85">
                    <p className="text-[0.65rem] font-bold tracking-[0.22em] text-[#0e8fb0] uppercase dark:text-[#4DC1DF]">
                      Related posts
                    </p>
                    <ul className="mt-3 divide-y divide-[#193354]/10 dark:divide-white/10">
                      {relatedDocs.slice(0, 6).map((doc) => (
                        <li key={doc.id}>
                          <Link
                            className="group flex items-start gap-2 py-2.5"
                            href={`/posts/${doc.slug}`}
                          >
                            <span
                              aria-hidden="true"
                              className="mt-0.5 text-[#9CCE1B] transition-transform duration-300 group-hover:translate-x-0.5"
                            >
                              →
                            </span>
                            <span className="line-clamp-2 text-sm leading-snug font-semibold text-[#193354] transition-colors group-hover:text-[#0e8fb0] dark:text-white dark:group-hover:text-[#4DC1DF]">
                              {doc.title}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link
                      className="mt-2 inline-block text-xs font-bold text-[#0e8fb0] transition-colors hover:text-[#193354] dark:text-[#4DC1DF] dark:hover:text-white"
                      href="/posts"
                    >
                      View all posts →
                    </Link>
                  </div>
                )}
            </aside>
          </div>
        </div>

        {relatedDocs.length > 0 && (
          <div className="mx-auto mt-20 w-full max-w-5xl">
            <RelatedPosts className="w-full" docs={relatedDocs} />
          </div>
        )}
      </div>
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = '' } = await paramsPromise
  // Decode to support slugs with special characters
  const decodedSlug = decodeURIComponent(slug)
  const post = await queryPostBySlug({ slug: decodedSlug })

  return generateMeta({ doc: post })
}

const queryPostBySlug = cache(async ({ slug }: { slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'posts',
    depth: 3,
    draft,
    limit: 1,
    overrideAccess: draft,
    pagination: false,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
})
