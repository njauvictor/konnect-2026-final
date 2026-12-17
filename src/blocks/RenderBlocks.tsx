import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'

import { AboutBlock } from '@/blocks/AboutBlock/Component'
import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { ColoredIconFeatureBlock } from '@/blocks/ColoredIconFeatureBlock/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { DocumentBlock } from '@/blocks/DocumentBlock/Component'
import { FaqBlock } from '@/blocks/FaqBlock/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { GalleryBlock } from '@/blocks/GalleryBlock/Component'
import { ImageLeftBlock } from '@/blocks/ImageLeftBlock/Component'
import { ImageRightBlock } from '@/blocks/ImageRightBlock/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import { PackagesCardBlock } from '@/blocks/PackagesCardBlock/Component'

const blockComponents = {
  aboutBlock: AboutBlock,
  archive: ArchiveBlock,
  content: ContentBlock,
  cta: CallToActionBlock,
  coloredIconFeatureBlock: ColoredIconFeatureBlock,
  documentBlock: DocumentBlock,
  faqBlock: FaqBlock,
  formBlock: FormBlock,
  galleryBlock: GalleryBlock,
  imageLeftBlock: ImageLeftBlock,
  imageRightBlock: ImageRightBlock,
  mediaBlock: MediaBlock,
  packagesCardBlock: PackagesCardBlock,
}

export const RenderBlocks: React.FC<{
  blocks: Page['layout'][0][]
}> = (props) => {
  const { blocks } = props

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockType } = block

          if (blockType && blockType in blockComponents) {
            const Block = blockComponents[blockType]

            if (Block) {
              return (
                <div className={`site-block site-block--${blockType} my-16`} key={index}>
                  {/* @ts-expect-error there may be some mismatch between the expected types here */}
                  <Block {...block} disableInnerContainer />
                </div>
              )
            }
          }
          return null
        })}
      </Fragment>
    )
  }

  return null
}
