import { bookPackageForm } from '../endpoints/seed/book-package-form'
import config from '@payload-config'
import { getPayload } from 'payload'

const payload = await getPayload({ config })

try {
  const existing = await payload.find({
    collection: 'forms',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    where: { title: { equals: bookPackageForm.title } },
  })

  const doc = existing.docs[0]
  const systemOperation = { overrideAccess: true as const }

  if (doc) {
    await payload.update({
      ...systemOperation,
      id: doc.id,
      collection: 'forms',
      data: bookPackageForm,
      context: { disableRevalidate: true },
    })
    console.log(`Updated form "${bookPackageForm.title}" (id=${doc.id})`)
  } else {
    const created = await payload.create({
      ...systemOperation,
      collection: 'forms',
      data: bookPackageForm,
      context: { disableRevalidate: true },
    })
    console.log(`Created form "${bookPackageForm.title}" (id=${created.id})`)
  }
} finally {
  await payload.destroy()
}
