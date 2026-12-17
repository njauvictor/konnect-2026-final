'use client'

import { useEffect, useState } from 'react'

type TocItem = {
  id: string
  text: string
  level: 2 | 3
}

const slugify = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')

export const TableOfContents = ({
  targetId,
  variant = 'sidebar',
}: {
  targetId: string
  variant?: 'sidebar' | 'bar'
}) => {
  const [items, setItems] = useState<TocItem[]>([])
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    const root = document.getElementById(targetId)
    if (!root) return

    const headings = Array.from(root.querySelectorAll<HTMLHeadingElement>('h2, h3'))
    const used = new Set<string>()
    const tocItems: TocItem[] = []

    headings.forEach((heading) => {
      const text = heading.textContent?.trim() ?? ''
      if (!text) return

      const base = slugify(text) || 'section'
      let id = base
      let suffix = 1
      while (used.has(id)) {
        suffix += 1
        id = `${base}-${suffix}`
      }
      used.add(id)
      heading.id = id

      tocItems.push({ id, text, level: heading.tagName === 'H3' ? 3 : 2 })
    })

    setItems(tocItems)

    if (tocItems.length === 0 || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActiveId(visible[0].target.id)
      },
      { rootMargin: '-80px 0px -70% 0px', threshold: 0 },
    )

    headings.forEach((heading) => observer.observe(heading))
    return () => observer.disconnect()
  }, [targetId])

  if (items.length === 0) return null

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.history.replaceState(null, '', `#${id}`)
  }

  if (variant === 'bar') {
    return (
      <nav aria-label="Table of contents">
        <p className="mb-3 text-[0.65rem] font-bold tracking-[0.22em] text-[#0e8fb0] uppercase dark:text-[#4DC1DF]">
          On this page
        </p>
        <ul className="flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((item) => (
            <li className="shrink-0" key={item.id}>
              <a
                className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeId === item.id
                    ? 'border-[#4DC1DF] bg-[#4DC1DF]/15 text-[#0e8fb0] dark:text-[#4DC1DF]'
                    : 'border-[#193354]/15 bg-white text-[#51677f] hover:border-[#4DC1DF]/60 hover:text-[#0e8fb0] dark:border-white/15 dark:bg-white/5 dark:text-[#9fb2c8] dark:hover:text-[#4DC1DF]'
                }`}
                href={`#${item.id}`}
                onClick={(event) => handleClick(event, item.id)}
              >
                {item.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    )
  }

  return (
    <nav aria-label="Table of contents" className="post-toc">
      <p className="text-[0.65rem] font-bold tracking-[0.22em] text-[#0e8fb0] uppercase dark:text-[#4DC1DF]">
        On this page
      </p>
      <ul className="mt-4 max-h-[62vh] space-y-1 overflow-y-auto border-l-2 border-[#4DC1DF]/25 pr-3 pb-1 [-ms-overflow-style:thin] [scrollbar-color:#4DC1DF33_transparent] [scrollbar-width:thin] dark:border-[#4DC1DF]/20">
        {items.map((item) => (
          <li key={item.id}>
            <a
              className={`-ml-[2px] block border-l-2 py-1.5 pr-2 text-sm leading-snug transition-colors ${
                item.level === 3 ? 'pl-6' : 'pl-3'
              } ${
                activeId === item.id
                  ? 'border-[#4DC1DF] font-bold text-[#193354] dark:text-white'
                  : 'border-transparent font-medium text-[#51677f] hover:border-[#4DC1DF]/60 hover:text-[#0e8fb0] dark:text-[#9fb2c8] dark:hover:text-[#4DC1DF]'
              }`}
              href={`#${item.id}`}
              onClick={(event) => handleClick(event, item.id)}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
