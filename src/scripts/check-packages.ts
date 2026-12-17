import config from '@payload-config'
import { getPayload } from 'payload'

const payload = await getPayload({ config })

try {
  const { docs } = await payload.find({
    collection: 'packages',
    depth: 0,
    limit: 100,
    overrideAccess: true,
    pagination: false,
    sort: 'title',
  })
  console.log(`Packages: ${docs.length}`)
  for (const doc of docs) {
    console.log(
      `- id=${doc.id} slug=${doc.slug} title="${doc.title}" segment=${doc.segment} price=${doc.price}`,
    )
  }
} finally {
  await payload.destroy()
}
