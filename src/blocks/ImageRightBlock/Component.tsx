import React from 'react'

import type { ImageRightBlock as ImageRightBlockProps } from '@/payload-types'

import { ImageSplitSection } from '@/components/ImageSplitSection'

export const ImageRightBlock: React.FC<ImageRightBlockProps> = (props) => {
  return <ImageSplitSection imagePosition="right" {...props} />
}
