import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import React from 'react'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import { cn } from '@/utilities/ui'

type LinkItem = {
  id?: number | string | null
  link?: Record<string, unknown> | null
  variant?: 'primary' | 'secondary' | 'accent' | null
}

type Props = {
  defaultTheme?: 'light' | 'dark' | 'system' | null
  eyebrow?: string | null
  heading?: string | null
  imagePosition: 'left' | 'right'
  links?: LinkItem[] | null
  media?: React.ComponentProps<typeof Media>['resource']
  richText?: SerializedEditorState | null
}

export const ImageSplitSection: React.FC<Props> = ({
  defaultTheme = 'light',
  eyebrow,
  heading,
  imagePosition,
  links,
  media,
  richText,
}) => {
  const mediaContent = media ? (
    <div className="image-split__media relative">
      <div className="image-split__glow" aria-hidden="true" />
      <Media
        fill
        loading="lazy"
        pictureClassName="image-split__media-picture relative block aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] lg:aspect-[5/4]"
        imgClassName="image-split__img object-cover"
        resource={media}
        size="(max-width: 1024px) 100vw, 50vw"
      />
    </div>
  ) : null

  const ACCENT_WORD_NUMBERS = new Set([8, 9])

  const textContent = (
    <div className="image-split__content flex flex-col items-start gap-5 text-left">
      {eyebrow ? <p className="image-split__eyebrow">{eyebrow}</p> : null}
      {heading ? (
        <h2 className="image-split__heading">
          {(() => {
            const words = heading.split(/(\s+)/)
            let wordIndex = 0
            return words.map((part, i) => {
              if (!part.trim()) return <React.Fragment key={i}>{part}</React.Fragment>
              wordIndex += 1
              return ACCENT_WORD_NUMBERS.has(wordIndex) ? (
                <span key={i} className="image-split__accent-word">
                  {part}
                </span>
              ) : (
                <React.Fragment key={i}>{part}</React.Fragment>
              )
            })
          })()}
        </h2>
      ) : null}
      {richText ? (
        <RichText
          className="image-split__body"
          data={richText}
          enableGutter={false}
          enableProse={false}
        />
      ) : null}
      {Array.isArray(links) && links.length > 0 ? (
        <div className="image-split__actions flex flex-wrap items-center gap-3 pt-1">
          {links.map(({ link, variant }, index) =>
            link ? (
              <CMSLink
                key={index}
                {...(link as React.ComponentProps<typeof CMSLink>)}
                appearance="inline"
                className={cn(
                  'image-split__btn',
                  `image-split__btn--${variant ?? (index === 0 ? 'primary' : 'secondary')}`,
                )}
              />
            ) : null,
          )}
        </div>
      ) : null}
    </div>
  )

  return (
    <section className="image-split" data-i-theme={defaultTheme ?? 'light'}>
      <svg
        aria-hidden="true"
        className="image-split__bg"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1440 620"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g className="image-split__bg-lines" fill="none" strokeLinecap="round">
          <path d="M-40 140 C 240 60, 420 220, 700 150 S 1180 40, 1500 120" />
          <path d="M-40 320 C 260 420, 520 240, 820 330 S 1240 430, 1500 340" />
          <path d="M-40 500 C 300 560, 560 440, 860 520 S 1260 600, 1500 500" />
          <path d="M360 620 C 480 380, 620 300, 760 180" />
          <path d="M1080 620 C 980 460, 900 380, 830 300" />
        </g>
        <g className="image-split__bg-nodes">
          <circle cx="240" cy="120" r="5" />
          <circle cx="520" cy="330" r="4" />
          <circle cx="760" cy="180" r="6" />
          <circle cx="1040" cy="140" r="4" />
          <circle cx="1330" cy="330" r="5" />
          <circle cx="420" cy="480" r="4" />
          <circle cx="900" cy="470" r="5" />
          <circle cx="1220" cy="540" r="4" />
        </g>
        <g className="image-split__bg-nodes-lime">
          <circle cx="700" cy="150" r="5" />
          <circle cx="1180" cy="90" r="4" />
          <circle cx="860" cy="520" r="5" />
          <circle cx="480" cy="250" r="4" />
        </g>
      </svg>
      <div className="image-split__inner container grid items-center gap-10 py-14 sm:gap-14 lg:grid-cols-2 lg:gap-16 lg:py-24">
        {imagePosition === 'left' ? (
          <>
            {mediaContent}
            {textContent}
          </>
        ) : (
          <>
            {textContent}
            {mediaContent}
          </>
        )}
      </div>
    </section>
  )
}
