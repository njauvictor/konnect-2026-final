'use client'

import { useRef } from 'react'

import type { GalleryItem } from './categories'

import type { Media } from '@/payload-types'
import { Media as MediaComponent } from '@/components/Media'

const getMedia = (image: GalleryItem['image']): Media | null =>
  typeof image === 'object' && image !== null ? image : null

const isVideo = (media: Media | null): media is Media & { url: string } =>
  Boolean(media?.url && media?.mimeType?.startsWith('video/'))

const getAlt = (item: GalleryItem): string => {
  const media = getMedia(item.image)
  return item.alt || media?.alt || item.title || 'Gallery media'
}

export const GalleryMedia = ({
  item,
  mode,
  size,
}: {
  item: GalleryItem
  mode: 'tile' | 'stage' | 'thumb'
  size?: string
}) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const media = getMedia(item.image)
  const alt = getAlt(item)

  if (isVideo(media)) {
    const className =
      mode === 'thumb'
        ? 'h-full w-full object-cover'
        : 'absolute inset-0 h-full w-full object-cover'

    if (mode === 'thumb') {
      return (
        <video
          aria-label={alt}
          className={className}
          muted
          playsInline
          preload="metadata"
          src={media.url}
        />
      )
    }

    return (
      <video
        aria-label={alt}
        autoPlay={mode === 'stage'}
        className={className}
        loop
        muted
        onMouseEnter={
          mode === 'tile'
            ? () => {
                void videoRef.current?.play()
              }
            : undefined
        }
        onMouseLeave={
          mode === 'tile'
            ? () => {
                const video = videoRef.current
                if (video) {
                  video.pause()
                  video.currentTime = 0
                }
              }
            : undefined
        }
        playsInline
        preload="metadata"
        ref={videoRef}
        src={media.url}
      />
    )
  }

  if (!media) return null

  return (
    <MediaComponent
      fill
      imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      resource={item.image as Media}
      size={size}
    />
  )
}
