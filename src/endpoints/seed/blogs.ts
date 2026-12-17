import type { Payload, PayloadRequest } from 'payload'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

/* ------------------------------------------------------------------ */
/* Markdown -> Lexical converter                                       */
/* Supports: ##/###/#### headings, paragraphs, "- " bullet lists,      */
/* **bold**, *italic*, ***both***, and [text](url) links.              */
/* ------------------------------------------------------------------ */

type LexicalTextNode = {
  type: 'text'
  detail: 0
  format: number
  mode: 'normal'
  style: ''
  text: string
  version: 1
}

type LexicalLinkNode = {
  type: 'link'
  children: LexicalTextNode[]
  direction: 'ltr'
  fields: { linkType: 'custom'; newTab: boolean; url: string }
  format: ''
  indent: 0
  version: 3
}

type InlineNode = LexicalTextNode | LexicalLinkNode

const textNode = (text: string, format = 0): LexicalTextNode => ({
  type: 'text',
  detail: 0,
  format,
  mode: 'normal',
  style: '',
  text,
  version: 1,
})

const INLINE_RE = /(\[([^\]]+)\]\(([^)\s]+)\))|(\*\*\*(.+?)\*\*\*)|(\*\*(.+?)\*\*)|(\*(.+?)\*)/g

const parseInline = (input: string): InlineNode[] => {
  const nodes: InlineNode[] = []
  let lastIndex = 0
  let match: RegExpExecArray | null

  INLINE_RE.lastIndex = 0
  while ((match = INLINE_RE.exec(input))) {
    if (match.index > lastIndex) {
      nodes.push(textNode(input.slice(lastIndex, match.index)))
    }

    if (match[2] !== undefined) {
      // [text](url)
      nodes.push({
        type: 'link',
        children: [textNode(match[2])],
        direction: 'ltr',
        fields: { linkType: 'custom', newTab: false, url: match[3] },
        format: '',
        indent: 0,
        version: 3,
      })
    } else {
      const isBoldItalic = match[5] !== undefined
      const isBold = match[7] !== undefined
      const isItalic = match[9] !== undefined
      const format = (isBoldItalic || isBold ? 1 : 0) | (isBoldItalic || isItalic ? 2 : 0)
      const content = match[5] ?? match[7] ?? match[9] ?? ''
      nodes.push(textNode(content, format))
    }

    lastIndex = match.index + match[0].length
  }

  if (lastIndex < input.length) {
    nodes.push(textNode(input.slice(lastIndex)))
  }

  return nodes.length > 0 ? nodes : [textNode('')]
}

const heading = (tag: 'h2' | 'h3' | 'h4', text: string) => ({
  type: 'heading' as const,
  children: parseInline(text),
  direction: 'ltr' as const,
  format: '',
  indent: 0,
  tag,
  version: 1 as const,
})

const paragraph = (text: string) => ({
  type: 'paragraph' as const,
  children: parseInline(text),
  direction: 'ltr' as const,
  format: '',
  indent: 0,
  textFormat: 0,
  textStyle: '',
  version: 1 as const,
})

const bulletList = (items: string[]) => ({
  type: 'list' as const,
  listType: 'bullet' as const,
  tag: 'ul' as const,
  start: 1,
  children: items.map((item, i) => ({
    type: 'listitem' as const,
    children: parseInline(item),
    direction: 'ltr' as const,
    format: '',
    indent: 0,
    value: i + 1,
    version: 1 as const,
  })),
  direction: 'ltr' as const,
  format: '',
  indent: 0,
  version: 1 as const,
})

export const markdownToLexical = (markdown: string): SerializedEditorState => {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n')
  const children: unknown[] = []
  let paragraphLines: string[] = []
  let listItems: string[] = []

  const flushParagraph = () => {
    if (paragraphLines.length > 0) {
      children.push(paragraph(paragraphLines.join(' ').trim()))
      paragraphLines = []
    }
  }

  const flushList = () => {
    if (listItems.length > 0) {
      children.push(bulletList(listItems))
      listItems = []
    }
  }

  for (const rawLine of lines) {
    const line = rawLine.trim()

    if (line === '') {
      flushParagraph()
      flushList()
      continue
    }

    const h4 = line.match(/^####\s+(.*)$/)
    const h3 = line.match(/^###\s+(.*)$/)
    const h2 = line.match(/^##\s+(.*)$/)
    const li = line.match(/^[-*]\s+(.*)$/)

    if (h2 || h3 || h4) {
      flushParagraph()
      flushList()
      const tag = h2 ? 'h2' : h3 ? 'h3' : 'h4'
      const text = (h2 ?? h3 ?? h4)![1].trim()
      children.push(heading(tag as 'h2' | 'h3' | 'h4', text))
    } else if (li) {
      flushParagraph()
      listItems.push(li[1].trim())
    } else {
      flushList()
      paragraphLines.push(line)
    }
  }

  flushParagraph()
  flushList()

  return {
    root: {
      type: 'root',
      children,
      direction: 'ltr',
      format: '',
      indent: 0,
      version: 1,
    },
  } as unknown as SerializedEditorState
}

/* ------------------------------------------------------------------ */
/* Article content (mirrors konnected.co.ke posts)                     */
/* ------------------------------------------------------------------ */

const parentalControlsMd = `In today’s digital age, children have access to smartphones, tablets, smart TVs, and laptops—often all connected to the same home Wi-Fi. While the internet offers amazing educational tools and entertainment, it also opens doors to inappropriate content, online predators, and distractions from schoolwork.

That’s where parental controls on Wi-Fi come in. Setting them up can help you block harmful content, limit screen time, and monitor kids’ online activity across all devices in your home. In this guide, we’ll walk you through everything you need to know to protect your family online.

## What Can Parental Controls Do?

Setting up home Wi-Fi parental control settings allows you to create a safer online space for your kids—without needing to install software on every device. Here’s what they typically offer:

- Block websites by category (e.g., adult content, gambling, violence) or by URL
- Limit online hours, such as cutting off Wi-Fi during bedtime or homework time
- Monitor browsing activity to see which sites are visited
- Pause internet access on specific devices when needed

By managing internet filters directly from your router, you control the entire network—so any phone, laptop, or gaming console connected to your Wi-Fi follows the rules.

## Step-by-Step: How to Set Up Parental Controls on Your Router

You don’t need to be a tech expert to set up parental controls on Wi-Fi. Here’s how to do it:

### Step 1: Access Your Router Settings

- Open your browser and type in your router’s IP address (usually 192.168.0.1 or 192.168.1.1)
- Enter your admin username and password (check the back of your router if you don’t know it)

### Step 2: Find the Parental Control or Access Restriction Tab

Look for tabs labeled “Parental Controls,” “Access Restrictions,” or “Firewall”. This varies by brand (TP-Link, Huawei, D-Link, Netgear), but most modern routers include these features.

### Step 3: Set Rules and Filters

- Block websites manually or by category (e.g., “social media,” “adult”)
- Set time limits—like disabling internet for kids’ devices after 9:00 PM
- Apply rules to specific devices using their MAC address (you’ll find this in device settings)

### Step 4: Save and Test

Always save your changes, then try accessing a blocked website from a device to ensure the rules work.

**Pro Tip:** Many routers also offer mobile apps (like TP-Link’s Tether or Netgear’s Nighthawk) for easier management.

## Using Third-Party Apps and Tools

If your router has limited settings—or you want more control—there are third-party parental control tools you can add:

### Google Family Link

Free app for Android and Chromebook users that allows screen time limits, app blocking, and location tracking.

### OpenDNS FamilyShield

A free tool that works by changing your router's DNS settings to automatically block adult content.

### Parental Control Apps

Apps like Qustodio, Net Nanny, or Bark allow more advanced filtering, time limits, and activity reports on a per-device basis.

These tools can work alongside your router settings or be used independently for added flexibility.

## Tips for Creating a Safe Digital Home

Parental controls are powerful—but they work best when paired with good habits and open communication.

- Talk to your kids about online safety and why some sites are blocked
- Keep devices in shared spaces like the living room or kitchen
- Update Wi-Fi passwords regularly to prevent unauthorized access
- Review controls regularly, especially as your child gets older or uses new devices

Remember, the goal is not just restriction—it’s about building trust and teaching responsible internet use.

## Final Thoughts

If you've ever wondered “How can I control what my kids do online?” or “Is there a way to block websites on my Wi-Fi?”—now you know the answer lies in setting up parental controls on your home Wi-Fi. With a few simple steps, you can create a safer, healthier digital environment for your family.`

const chooseProviderMd = `Choosing the best internet provider in Nakuru is more important than ever. From remote work and Zoom meetings to online learning and gaming, a fast, reliable internet connection is no longer optional—it’s essential. If you're based in Nakuru or surrounding areas, this guide will help you navigate the process of picking the right provider for your needs.

## Assess Your Internet Needs

Before comparing providers, first understand what level of internet service fits your lifestyle or business operations.

### For Homes

- **Light Use** – Email, social media, casual browsing → *5–10 Mbps*
- **Moderate Use** – YouTube, Netflix, Zoom, multiple users → *25–50 Mbps*
- **Heavy Use** – Gaming, 4K streaming, smart homes → *50+ Mbps*

### For Businesses

- **Small Business** – Transactions, cloud storage, email → *25 Mbps*
- **Mid to Large Business** – File sharing, video conferencing → *50 Mbps and above*

**Pro Tip:** Count how many devices will connect (phones, TVs, laptops) and what they'll be used for. More users = more speed needed.

## Understand the Different Types of Internet in Nakuru

Nakuru has seen growth in internet infrastructure. Here's what’s available:

### Fibre Internet in Nakuru

- **Pros:** Fastest, most stable, great for streaming, business, and gaming
- **Cons:** Still rolling out in some rural areas
- **Best for:** Anyone needing high-speed and consistent internet

### Wireless Internet in Nakuru

- **Pros:** Flexible installation, widely available, affordable
- **Cons:** May vary in speed with weather or interference
- **Best for:** Homes and small businesses in both urban and peri-urban areas

### Mobile Broadband (4G/5G Routers)

- **Pros:** Portable and useful in areas without fibre
- **Cons:** Limited data, shared bandwidth
- **Best for:** Backup internet or areas without cabling

## Compare Internet Service Providers in Nakuru

Not all internet service providers in Nakuru are the same. Compare using these factors:

### Speed

Choose based on real-world performance, not just advertised Mbps. For gamers and streamers, *low latency* matters as much as speed.

### Reliability

Look for providers with consistent uptime of 98% or higher. Read reviews or ask neighbors about downtime.

### Coverage

Ensure the provider covers your specific location—some only service towns, while others extend to rural homes.

### Customer Support

Pick an ISP with responsive support. Problems will arise—how fast they fix them matters.

### Installation Time

Some ISPs take days or weeks—ask upfront how long setup will take.

## Why Nakuru Trusts Konnect Data Networks

If you're asking “What is the best internet provider in Nakuru?”, many will point to Konnect Data Networks. Here's why:

### 1. Over 14 Years of Trusted Experience

Konnect was founded and bred in Nakuru. For over a decade, they've helped thousands of homes and businesses stay connected—earning trust through consistency.

### 2. Wide Coverage Across Nakuru and Beyond

From Lanet to Milimani, Shabab to Free Area, Konnect’s growing network offers reliable wireless and fibre internet in Nakuru and nearby towns.

### 3. Flexible Internet Packages for Every User

- **Gamers:** Low-latency plans for competitive play
- **Homes:** Unlimited streaming without buffering
- **Businesses:** Secure, high-speed packages with support
- **Schools/Institutions:** Bulk connectivity with stability

### 4. Fast Installation and Easy Setup

Many new clients are installed and running **within 48 hours**. Their technicians are professional, timely, and based locally.

### 5. Reliable Support and Cutting-edge Technology

Konnect uses the latest wireless and fibre tech. Their support team is in Nakuru, meaning faster problem resolution and better service understanding.

## Final Thoughts: Make the Right Internet Choice

The best internet provider in Nakuru is the one that fits your location, usage, and expectations. Compare based on speed, coverage, price, and support. And if you want affordable internet for gaming in Nakuru, or reliable internet for online learning in Nakuru, Konnect Data Networks is a top choice.

**Ready to get connected?** Explore Konnect’s [home and business plans](/packages) today or [talk to us](/contact) for personalized recommendations.`

const bestInternetMd = `Looking for fast internet in Nakuru that’s dependable, affordable, and locally supported? For over 14 years, Konnect Data Networks has been the trusted name in internet service providers in Nakuru, offering both fibre and wireless internet for homes, businesses, gamers, and schools.

Whether you’re running a company, studying online, streaming your favorite shows, or gaming competitively, Konnect delivers fast, reliable internet tailored to your needs — right here in Nakuru County.

So, *what is the best internet provider in Nakuru?* The answer is simple: here are the top 5 reasons why thousands choose Konnect Data Networks every day.

## 1. Over 14 Years of Trusted Experience in Nakuru

Konnect Data Networks was founded in the heart of Nakuru — not Nairobi or abroad. We’ve grown from a small operation into one of the most reliable internet service providers in Nakuru, by staying committed to the local community.

For over 14 years, we’ve connected thousands of homes, businesses, and institutions with internet they can trust. Our reputation is built on consistency, real results, and long-term relationships. When you choose Konnect, you’re choosing a Nakuru-grown ISP that understands the needs of locals — because we live and work here too.

**Local experience means better service, faster response times, and a network built for Nakuru users.**

## 2. Wide Coverage Across Nakuru and Its Environs

Looking for affordable fibre internet in Nakuru County that reaches your location? Konnect’s coverage spans urban centers, peri-urban estates, and rural areas. From Milimani to Pipeline, from Lanet to Bahati, we’ve got you covered.

Our growing infrastructure includes both fiber-optic and wireless internet, ensuring stable connectivity even in places where other providers fall short.

- Ideal for residential homes, institutions, farms, and remote businesses
- Wide coverage with minimal signal loss or dead zones
- No downtime — rain or shine

No matter where you are in Nakuru, Konnect is nearby — keeping you online and worry-free.

## 3. Flexible Internet Packages for Every Need

Where can I get fast internet for gaming or business in Nakuru? At Konnect, we understand that one size doesn’t fit all. That’s why we offer **a variety of internet plans** to match different needs and budgets.

### Our packages include:

- **Unlimited internet for homes** – Perfect for families streaming Netflix, using Zoom, or browsing
- **High-bandwidth Wi-Fi for offices** – The best Wi-Fi for business in Nakuru, with support for cloud apps, CCTV, and VOIP
- **Affordable internet for gaming in Nakuru** – Low latency, stable pings, and enough speed for serious gamers
- **Reliable internet for online learning** – Keep students and teachers connected without interruptions

All packages come with no data caps, no hidden fees, and transparent billing.

## 4. Speedy Installation and Instant Setup

Time is valuable, especially when it comes to internet. That’s why we offer quick, professional installation — often completed within 24 to 48 hours of signup.

Our technicians are local, experienced, and friendly. They’ll explain everything clearly and ensure your connection is live and fast before they leave.

- Simple onboarding
- Plug-and-play wireless setups available
- Hassle-free transitions from other providers

From signup to surfing in record time — that’s the Konnect promise.

## 5. Fast Support, No Downtime & Cutting-edge Tech

At Konnect, service doesn’t stop after installation. We pride ourselves on responsive support and modern infrastructure that keeps you online — even when others go down.

### What you get:

- **Real human support** — no call center loops, no runarounds
- Quick issue resolution via WhatsApp, calls, or email
- Advanced technology with upgraded fiber nodes, stable wireless antennas, and power backups

We use the latest networking gear and software to manage traffic, eliminate bottlenecks, and ensure smooth performance — especially during peak hours.

Expect lightning-fast browsing, buffer-free video calls, and stable downloads — every time.

## Why Nakuru Trusts Konnect Data Networks

Konnect is more than just an internet provider — it’s a **community-driven, customer-first ISP**. Our values of **trust, innovation, customer care, and ethical responsibility** guide every connection we install.

Still wondering, *“Is there reliable internet for online learning in Nakuru?”* or *“Which provider offers the best Wi-Fi in Nakuru?”* — The answer is right here.

## Ready to Experience the Best?

Switch to Konnect Data Networks today and enjoy:

- Reliable internet from a Nakuru-based team
- Unlimited plans for homes, businesses, gamers, and schools
- Local support that cares
- Fast installation and future-ready tech

**Ready to get started?** Explore our [packages](/packages) or [contact us](/contact) today. Experience the best internet in Nakuru — powered by Konnect.`

/* ------------------------------------------------------------------ */
/* Seed routine                                                        */
/* ------------------------------------------------------------------ */

const BLOG_POSTS = [
  {
    slug: 'how-to-set-up-parental-controls-on-home-wi-fi',
    title: 'How to Set Up Parental Controls on Home Wi-Fi',
    description:
      'A step-by-step guide to setting up parental controls on your home Wi-Fi router — block harmful content, limit screen time, and keep your family safer online.',
    markdown: parentalControlsMd,
    categories: ['Guides', 'Internet'],
    featured: false,
  },
  {
    slug: 'how-to-choose-the-best-internet-provider',
    title: 'How to Choose the Best Internet Provider',
    description:
      'A practical guide for homes and businesses in Nakuru on assessing your needs, comparing ISPs, and picking the right internet provider.',
    markdown: chooseProviderMd,
    categories: ['Guides', 'Internet'],
    featured: false,
  },
  {
    slug: 'what-makes-konnect-the-best-internet-in-nakuru',
    title: 'What Makes Konnect the Best Internet in Nakuru?',
    description:
      'Top 5 reasons thousands of Nakuru homes, businesses, gamers, and schools choose Konnect Data Networks for fast, reliable internet.',
    markdown: bestInternetMd,
    categories: ['Internet', 'Nakuru'],
    featured: true,
  },
] as const

const PUBLISHED_AT = '2025-06-21T09:00:00.000Z'

export const seedKonnectBlogs = async ({
  payload,
  req,
}: {
  payload: Payload
  req: PayloadRequest
}): Promise<void> => {
  const systemOperation = { overrideAccess: true as const, req }

  payload.logger.info('— Seeding Konnect blog posts...')

  // Author: reuse the first existing user, or create a Konnect team author.
  const existingUsers = await payload.find({
    ...systemOperation,
    collection: 'users',
    depth: 0,
    limit: 1,
    sort: 'createdAt',
  })

  const author =
    existingUsers.docs[0] ??
    (await payload.create({
      ...systemOperation,
      collection: 'users',
      data: {
        name: 'Konnect Team',
        email: 'team@konnected.co.ke',
        password: 'konnect2025',
        role: 'content-editor',
      },
    }))

  // Ensure categories exist (matched by slug, created when missing).
  const categoryDocs = await Promise.all(
    Array.from(new Set(BLOG_POSTS.flatMap((p) => p.categories))).map(async (title) => {
      const slug = title.toLowerCase().replace(/\s+/g, '-')
      const found = await payload.find({
        ...systemOperation,
        collection: 'categories',
        depth: 0,
        limit: 1,
        where: { slug: { equals: slug } },
      })
      if (found.docs[0]) return found.docs[0]
      return payload.create({
        ...systemOperation,
        collection: 'categories',
        data: { title, slug },
      })
    }),
  )

  const categoryIdBySlug = new Map(categoryDocs.map((c) => [c.slug, c.id]))

  // Reuse existing media for hero/card images; posts still seed without them.
  const media = await payload.find({
    ...systemOperation,
    collection: 'media',
    depth: 0,
    limit: 6,
    sort: 'createdAt',
  })
  const images = media.docs

  const created: { id: number; slug: string }[] = []

  for (const [index, post] of BLOG_POSTS.entries()) {
    const image = images[index % Math.max(images.length, 1)]
    const categories = post.categories
      .map((title) => categoryIdBySlug.get(title.toLowerCase().replace(/\s+/g, '-')))
      .filter(Boolean)

    const data = {
      slug: post.slug,
      _status: 'published' as const,
      title: post.title,
      content: markdownToLexical(post.markdown),
      authors: [author.id],
      categories,
      featured: post.featured,
      publishedAt: PUBLISHED_AT,
      heroImage: image?.id,
      cardImage: image?.id,
      meta: {
        title: post.title,
        description: post.description,
        image: image?.id,
      },
    }

    const existing = await payload.find({
      ...systemOperation,
      collection: 'posts',
      depth: 0,
      limit: 1,
      where: { slug: { equals: post.slug } },
    })

    const doc = (existing.docs[0]
      ? await payload.update({
          ...systemOperation,
          id: existing.docs[0].id,
          collection: 'posts',
          data: data as never,
          context: { disableRevalidate: true },
        })
      : await payload.create({
          ...systemOperation,
          collection: 'posts',
          data: data as never,
          depth: 0,
          context: { disableRevalidate: true },
        })) as { id: number }

    created.push({ id: doc.id, slug: post.slug })
    payload.logger.info(`  • ${post.slug} ${existing.docs[0] ? 'updated' : 'created'}`)
  }

  // Cross-link related posts.
  for (const post of created) {
    await payload.update({
      ...systemOperation,
      id: post.id,
      collection: 'posts',
      data: {
        relatedPosts: created.filter((p) => p.id !== post.id).map((p) => p.id),
      },
      context: { disableRevalidate: true },
    })
  }

  payload.logger.info(`Seeded ${created.length} blog posts.`)
}
