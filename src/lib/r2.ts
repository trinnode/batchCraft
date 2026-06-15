import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3"

function getR2Client() {
  return new S3Client({
    region: "auto",
    endpoint: process.env.R2_ENDPOINT,
    credentials: {
      accessKeyId: process.env.R2_ACCESS_KEY_ID!,
      secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
    },
  })
}

const BUCKET = process.env.R2_BUCKET_NAME ?? "autofill-flyers"

export async function uploadToR2(key: string, body: Buffer, contentType: string) {
  const client = getR2Client()
  await client.send(
    new PutObjectCommand({
      Bucket: BUCKET,
      Key: key,
      Body: body,
      ContentType: contentType,
    })
  )
  return `${process.env.R2_PUBLIC_URL}/${key}`
}

export async function getFromR2(key: string) {
  const client = getR2Client()
  const result = await client.send(
    new GetObjectCommand({ Bucket: BUCKET, Key: key })
  )
  return result.Body
}

export async function deleteFromR2(key: string) {
  const client = getR2Client()
  await client.send(
    new DeleteObjectCommand({ Bucket: BUCKET, Key: key })
  )
}
