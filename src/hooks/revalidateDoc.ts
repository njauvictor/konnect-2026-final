import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

export const createRevalidateHooks = (collection: string, basePath: string) => {
  const afterChange: CollectionAfterChangeHook = ({
    doc,
    previousDoc,
    req: { payload, context },
  }) => {
    if (!context.disableRevalidate) {
      if (doc?._status === 'published') {
        const path = `${basePath}/${doc.slug}`

        payload.logger.info(`Revalidating at path: ${path}`)

        revalidatePath(path)
        revalidatePath(basePath)
        // Collections render inside page blocks on arbitrary pages, so the
        // whole site must be invalidated for changes to appear.
        revalidatePath('/', 'layout')
        revalidateTag(`${collection}-sitemap`, 'max')
      }

      if (previousDoc?._status === 'published' && doc?._status !== 'published') {
        const oldPath = `${basePath}/${previousDoc.slug}`

        payload.logger.info(`Revalidating old path: ${oldPath}`)

        revalidatePath(oldPath)
        revalidatePath(basePath)
        revalidatePath('/', 'layout')
        revalidateTag(`${collection}-sitemap`, 'max')
      }
    }
    return doc
  }

  const afterDelete: CollectionAfterDeleteHook = ({ doc, req: { payload, context } }) => {
    if (!context.disableRevalidate) {
      const path = `${basePath}/${doc?.slug}`

      payload.logger.info(`Revalidating deleted doc at path: ${path}`)

      revalidatePath(path)
      revalidatePath(basePath)
      revalidatePath('/', 'layout')
      revalidateTag(`${collection}-sitemap`, 'max')
    }

    return doc
  }

  return { afterChange, afterDelete }
}
