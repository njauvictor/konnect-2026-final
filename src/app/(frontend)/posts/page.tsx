import type { Metadata } from 'next/types'

import { CollectionArchive } from '@/components/CollectionArchive'
import { FeaturedPost } from '@/components/FeaturedPost'
import { PageRange } from '@/components/PageRange'
import { Pagination } from '@/components/Pagination'
import { getFeaturedPost } from '@/collections/Posts/getFeaturedPost'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'
import PageClient from './page.client'

export const dynamic = 'force-static'
export const revalidate = 600

export default async function Page() {
  const payload = await getPayload({ config: configPromise })
  const featuredPost = await getFeaturedPost(payload)

  const posts = await payload.find({
    collection: 'posts',
    depth: 1,
    limit: 12,
    overrideAccess: false,
    sort: '-publishedAt',
    select: {
      title: true,
      slug: true,
      categories: true,
      meta: true,
    },
    ...(featuredPost
      ? {
          where: {
            id: {
              not_equals: featuredPost.id,
            },
          },
        }
      : {}),
  })

  return (
    <div className="pt-24 pb-24">
      <PageClient />
      <div className="container mb-16 max-w-3xl">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#0e8fb0] dark:text-[#4DC1DF]">
          Konnect Blog
        </p>
        <h1 className="text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#193354] dark:text-white">
          Latest Stories <span className="text-[#9CCE1B]">&amp;</span> Guides
        </h1>
        <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-[#51677f] dark:text-[#9fb2c8]">
          Practical internet guides, provider comparisons, and connectivity tips for homes and
          businesses across Nakuru.
        </p>
      </div>

      {featuredPost ? <FeaturedPost post={featuredPost} /> : null}

      <div className="container mt-16 mb-8">
        <PageRange
          className="text-xs font-bold uppercase tracking-[0.14em] text-[#51677f] dark:text-[#9fb2c8]"
          collection="posts"
          currentPage={posts.page}
          limit={12}
          totalDocs={posts.totalDocs}
        />
      </div>

      <CollectionArchive posts={posts.docs} />

      <div className="container">
        {posts.totalPages > 1 && posts.page && (
          <Pagination page={posts.page} totalPages={posts.totalPages} />
        )}
      </div>
    </div>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: `Blog — Konnect Data Networks`,
  }
}
