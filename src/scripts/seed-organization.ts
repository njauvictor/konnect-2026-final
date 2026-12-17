import config from '@payload-config'
import { createPayloadRequest, getPayload } from 'payload'

import { seedOrganization } from '@/endpoints/seed/organization'

const payload = await getPayload({ config })

try {
  const req = await createPayloadRequest({ payload })

  await seedOrganization({ payload, req })
} finally {
  await payload.destroy()
}
