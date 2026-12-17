import { draftMode } from 'next/headers'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

import type { PackagesCardBlock as PackagesCardBlockProps } from '@/payload-types'

import { PackagesTabs } from './PackagesTabs'

export const PackagesCardBlock = async ({
  description,
  eyebrow,
  heading,
}: PackagesCardBlockProps) => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })

  const { docs } = await payload.find({
    collection: 'packages',
    depth: 1,
    draft,
    limit: 100,
    overrideAccess: draft,
    pagination: false,
    sort: 'price',
    where: {
      ...(draft ? {} : { _status: { equals: 'published' } }),
    },
  })

  const home = docs.filter((pkg) => pkg.segment === 'home')
  const business = docs.filter((pkg) => pkg.segment === 'business')

  if (home.length === 0 && business.length === 0) return null

  return (
    <PackagesTabs
      business={business}
      description={description}
      eyebrow={eyebrow}
      heading={heading}
      home={home}
    />
  )
}
