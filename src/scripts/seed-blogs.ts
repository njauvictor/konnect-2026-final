import config from '@payload-config'
import { createPayloadRequest, getPayload } from 'payload'

import { seedKonnectBlogs } from '@/endpoints/seed/blogs'

const payload = await getPayload({ config })

try {
  const req = await createPayloadRequest({ payload })

  await seedKonnectBlogs({ payload, req })
} finally {
  await payload.destroy()
}
