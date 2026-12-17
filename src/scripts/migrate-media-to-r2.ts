import 'dotenv/config'

import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3'
import { readdir, readFile, stat } from 'node:fs/promises'
import path from 'node:path'

/**
 * Uploads all locally stored uploads (public/media, public/documents) to the
 * Cloudflare R2 bucket, preserving paths under their collection prefixes
 * (media/…, documents/…) so Payload-generated URLs resolve correctly.
 *
 * Run: pnpm migrate:r2
 */

const MIME_TYPES: Record<string, string> = {
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.mp4': 'video/mp4',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webm': 'video/webm',
  '.webp': 'image/webp',
}

const mimeFor = (filename: string) =>
  MIME_TYPES[path.extname(filename).toLowerCase()] ?? 'application/octet-stream'

const endpoint = (process.env.S3_ENDPOINT ?? '').replace(/\/+$/, '')
const apiEndpoint = endpoint.endsWith(`/${process.env.S3_BUCKET}`)
  ? endpoint.slice(0, -`/${process.env.S3_BUCKET}`.length)
  : endpoint

const client = new S3Client({
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID ?? '',
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY ?? '',
  },
  endpoint: apiEndpoint,
  forcePathStyle: true,
  region: process.env.S3_REGION ?? 'auto',
})

const SOURCES = [
  { dir: path.resolve(process.cwd(), 'public/media'), prefix: 'media' },
  { dir: path.resolve(process.cwd(), 'public/documents'), prefix: 'documents' },
]

async function* walk(dir: string): AsyncGenerator<string> {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) yield* walk(full)
    else if (entry.isFile()) yield full
  }
}

async function main() {
  const bucket = process.env.S3_BUCKET
  if (!bucket || !apiEndpoint) {
    throw new Error('S3_BUCKET and S3_ENDPOINT must be set in .env')
  }

  let uploaded = 0
  let failed = 0

  for (const { dir, prefix } of SOURCES) {
    try {
      await stat(dir)
    } catch {
      console.log(`Skipping ${dir} (not found)`)
      continue
    }

    for await (const filePath of walk(dir)) {
      const relative = path.relative(dir, filePath).split(path.sep).join('/')
      const key = `${prefix}/${relative}`

      try {
        await client.send(
          new PutObjectCommand({
            Body: await readFile(filePath),
            Bucket: bucket,
            ContentType: mimeFor(filePath),
            Key: key,
          }),
        )
        uploaded += 1
        console.log(`✓ ${key}`)
      } catch (err) {
        failed += 1
        console.error(`✗ ${key}:`, err instanceof Error ? err.message : err)
      }
    }
  }

  console.log(`\nDone — ${uploaded} uploaded, ${failed} failed.`)
  if (failed > 0) process.exit(1)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
