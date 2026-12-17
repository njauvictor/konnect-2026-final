import type { Payload, PayloadRequest } from 'payload'

type PlanSeed = {
  slug: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: Record<string, any>
}

const paragraph = (text: string) => ({
  root: {
    type: 'root',
    children: [
      {
        type: 'paragraph',
        children: [{ type: 'text', text, version: 1 }],
        direction: 'ltr',
        format: '',
        indent: 0,
        version: 1,
      },
    ],
    direction: 'ltr',
    format: '',
    indent: 0,
    version: 1,
  },
})

const linksFor = (slug: string) => [
  {
    link: {
      type: 'custom',
      url: `/book-a-package?package=${slug}`,
      label: 'Get this package',
      newTab: false,
      appearance: 'default',
    },
  },
]

const homeFeaturesEntry = [
  'Unlimited internet access',
  'SD Movie & Music Streaming',
  'Fast web browsing',
  'SD TV programming',
].map((feature) => ({ feature }))

const homeFeaturesBasic = [
  'High speed internet',
  'Fast web browsing',
  'SD Movie and Music streaming',
  'HD TV Programming',
].map((feature) => ({ feature }))

const homePlans: PlanSeed[] = [
  {
    slug: 'starter-18-mbps',
    data: {
      title: 'Starter 18 Mbps',
      segment: 'home',
      price: 1999,
      currency: 'KES',
      billingCycle: 'monthly',
      speedDownload: 18,
      speedUpload: 18,
      dataCap: 'Unlimited',
      technology: 'fiber',
      features: homeFeaturesEntry,
      excerpt: 'Starter fibre internet — unlimited access with SD streaming and fast browsing.',
      content: paragraph(
        'Starter 18 Mbps keeps you connected with unlimited internet, SD movie and music streaming, fast web browsing and SD TV programming — all on a reliable fibre connection.',
      ),
      links: linksFor('starter-18-mbps'),
    },
  },
  {
    slug: 'starter-40-mbps',
    data: {
      title: 'Starter 40 Mbps',
      segment: 'home',
      price: 2799,
      currency: 'KES',
      billingCycle: 'monthly',
      speedDownload: 40,
      speedUpload: 40,
      dataCap: 'Unlimited',
      technology: 'fiber',
      features: homeFeaturesEntry,
      excerpt: 'Double the starter speed — same unlimited access and SD streaming.',
      content: paragraph(
        'Starter 40 Mbps doubles your speed while keeping unlimited internet, SD streaming, fast browsing and SD TV programming — ideal for small households.',
      ),
      links: linksFor('starter-40-mbps'),
    },
  },
  {
    slug: 'basic-60-mbps',
    data: {
      title: 'Basic 60 Mbps',
      segment: 'home',
      price: 3799,
      currency: 'KES',
      billingCycle: 'monthly',
      speedDownload: 60,
      speedUpload: 60,
      dataCap: 'Unlimited',
      technology: 'fiber',
      features: homeFeaturesBasic,
      excerpt: 'High-speed fibre with HD TV programming for busy households.',
      content: paragraph(
        'Basic 60 Mbps unlocks high-speed internet, fast browsing, SD movie and music streaming and HD TV programming — smooth enough for a whole family.',
      ),
      links: linksFor('basic-60-mbps'),
    },
  },
  {
    slug: 'basic-100-mbps',
    data: {
      title: 'Basic 100 Mbps',
      segment: 'home',
      price: 4999,
      currency: 'KES',
      billingCycle: 'monthly',
      speedDownload: 100,
      speedUpload: 100,
      dataCap: 'Unlimited',
      technology: 'fiber',
      popular: true,
      features: homeFeaturesBasic,
      excerpt: 'Our most popular home plan — high speed with HD streaming for every device.',
      content: paragraph(
        'Basic 100 Mbps is the plan most homes choose — high-speed internet, fast browsing, SD streaming and HD TV programming with room for multiple devices.',
      ),
      links: linksFor('basic-100-mbps'),
    },
  },
  {
    slug: 'standard-200-mbps',
    data: {
      title: 'Standard 200 Mbps',
      segment: 'home',
      price: 7999,
      currency: 'KES',
      billingCycle: 'monthly',
      speedDownload: 200,
      speedUpload: 200,
      dataCap: 'Unlimited',
      technology: 'fiber',
      features: [
        'SD Movie & Music streaming',
        'HD TV Programming',
        'Multiple Device Streaming',
        'Superfast Video Downloads',
      ].map((feature) => ({ feature })),
      excerpt: 'Superfast fibre for heavy streaming, downloads and multi-device homes.',
      content: paragraph(
        'Standard 200 Mbps handles heavy use — HD streaming, superfast video downloads and multiple devices streaming at once without slowing down.',
      ),
      links: linksFor('standard-200-mbps'),
    },
  },
]

const businessPlans: PlanSeed[] = [
  {
    slug: 'business-fiber-50-mbps',
    data: {
      title: 'Business Fiber 50 Mbps',
      segment: 'business',
      price: 4999,
      currency: 'KES',
      billingCycle: 'monthly',
      speedDownload: 50,
      speedUpload: 50,
      dataCap: 'Unlimited',
      technology: 'fiber',
      features: [
        'Unlimited business data',
        'Static IP address included',
        'SLA uptime guarantee',
        'Business hours support',
      ].map((feature) => ({ feature })),
      excerpt: 'Business fibre with static IP and SLA-backed uptime for small companies.',
      content: paragraph(
        'Business Fiber 50 Mbps gives small businesses a professional connection — unlimited business data, a static IP address, SLA uptime guarantee and business-hours support.',
      ),
      links: linksFor('business-fiber-50-mbps'),
    },
  },
  {
    slug: 'business-fiber-80-mbps',
    data: {
      title: 'Business Fiber 80 Mbps',
      segment: 'business',
      price: 6999,
      currency: 'KES',
      billingCycle: 'monthly',
      speedDownload: 80,
      speedUpload: 80,
      dataCap: 'Unlimited',
      technology: 'fiber',
      features: [
        'Dedicated 80 Mbps bandwidth',
        'Unlimited business data',
        'Static IP address included',
        'SLA uptime guarantee',
      ].map((feature) => ({ feature })),
      excerpt: 'Dedicated bandwidth for growing offices and customer-facing teams.',
      content: paragraph(
        'Business Fiber 80 Mbps provides dedicated bandwidth your team can rely on — unlimited business data, static IP and an SLA uptime guarantee.',
      ),
      links: linksFor('business-fiber-80-mbps'),
    },
  },
  {
    slug: 'business-fiber-150-mbps',
    data: {
      title: 'Business Fiber 150 Mbps',
      segment: 'business',
      price: 12999,
      currency: 'KES',
      billingCycle: 'monthly',
      speedDownload: 150,
      speedUpload: 150,
      dataCap: 'Unlimited',
      technology: 'fiber',
      features: [
        'Unlimited business data',
        'Multiple static IPs',
        'SLA 99.9% uptime guarantee',
        '24/7 priority support',
      ].map((feature) => ({ feature })),
      excerpt: 'Heavy business bandwidth with multiple static IPs and 24/7 support.',
      content: paragraph(
        'Business Fiber 150 Mbps is built for companies that depend on connectivity — unlimited data, multiple static IPs, a 99.9% SLA uptime guarantee and 24/7 priority support.',
      ),
      links: linksFor('business-fiber-150-mbps'),
    },
  },
  {
    slug: 'business-fiber-250-mbps',
    data: {
      title: 'Business Fiber 250 Mbps',
      segment: 'business',
      price: 20999,
      currency: 'KES',
      billingCycle: 'monthly',
      speedDownload: 250,
      speedUpload: 250,
      dataCap: 'Unlimited',
      technology: 'fiber',
      features: [
        'Unlimited business data',
        'IP block included',
        'SLA 99.9% uptime guarantee',
        '24/7 VIP support',
      ].map((feature) => ({ feature })),
      excerpt: 'Top-tier business fibre with an IP block and VIP 24/7 support.',
      content: paragraph(
        'Business Fiber 250 Mbps is our flagship business plan — unlimited data, a dedicated IP block, 99.9% SLA uptime and 24/7 VIP support for mission-critical operations.',
      ),
      links: linksFor('business-fiber-250-mbps'),
    },
  },
]

const retiredSlugs = [
  'home-starter-8-mbps',
  'home-starter-18-mbps',
  'home-basic-30-mbps',
  'home-basic-60-mbps',
  'home-standard-100-mbps',
  'business-fibre-40-mbps',
  'business-fibre-80-mbps',
  'business-fibre-120-mbps',
  'business-fibre-200-mbps',
  'business-fibre-300-mbps',
]

export const seedPackages = async ({
  payload,
  req,
}: {
  payload: Payload
  req: PayloadRequest
}): Promise<void> => {
  const systemOperation = { overrideAccess: true as const, req }

  payload.logger.info('Seeding packages (Vilcom fibre plans)...')

  let created = 0
  let updated = 0

  for (const plan of [...homePlans, ...businessPlans]) {
    const existing = await payload.find({
      collection: 'packages',
      depth: 0,
      limit: 1,
      overrideAccess: true,
      req,
      where: {
        title: {
          equals: plan.data.title,
        },
      },
    })

    const doc = existing.docs[0]

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data: any = {
      slug: plan.slug,
      ...plan.data,
      _status: 'published',
      publishedAt: new Date().toISOString(),
    }

    if (doc) {
      await payload.update({
        ...systemOperation,
        id: doc.id,
        collection: 'packages',
        data,
        draft: false,
        context: { disableRevalidate: true },
      })
      updated++
    } else {
      await payload.create({
        ...systemOperation,
        collection: 'packages',
        data,
        draft: false,
        context: { disableRevalidate: true },
      })
      created++
    }
  }

  let retired = 0
  for (const slug of retiredSlugs) {
    const stale = await payload.find({
      collection: 'packages',
      depth: 0,
      limit: 1,
      overrideAccess: true,
      req,
      where: { slug: { equals: slug } },
    })
    const staleDoc = stale.docs[0]
    if (staleDoc) {
      await payload.delete({
        ...systemOperation,
        id: staleDoc.id,
        collection: 'packages',
        context: { disableRevalidate: true },
      })
      retired++
    }
  }

  payload.logger.info(
    `Packages seed complete: ${created} created, ${updated} updated, ${retired} retired.`,
  )
}
