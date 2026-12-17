import React from 'react'

import type { ImageLeftBlock as ImageLeftBlockProps } from '@/payload-types'

import { ImageSplitSection } from '@/components/ImageSplitSection'

export const ImageLeftBlock: React.FC<ImageLeftBlockProps> = (props) => {
  return <ImageSplitSection imagePosition="left" {...props} />
}
