import config from '@payload-config'
import { createPayloadRequest, getPayload } from 'payload'

import { seedFooter } from '@/endpoints/seed/footer'

const payload = await getPayload({ config })

try {
  const req = await createPayloadRequest({ payload })

  await seedFooter({ payload, req })
} finally {
  await payload.destroy()
}
