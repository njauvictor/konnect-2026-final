import config from '@payload-config'
import { createPayloadRequest, getPayload } from 'payload'

import { seedPackages } from '@/endpoints/seed/packages'

const payload = await getPayload({ config })

try {
  const req = await createPayloadRequest({ payload })

  await seedPackages({ payload, req })
} finally {
  await payload.destroy()
}
