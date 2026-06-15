import type { ConnectionOptions } from "bullmq"
import { Queue, Worker, Job } from "bullmq"
import IORedis from "ioredis"

const connection = new IORedis(process.env.REDIS_URL ?? "redis://localhost:6379", {
  maxRetriesPerRequest: null,
}) as unknown as ConnectionOptions

export const generationQueue = new Queue("flyer-generation", {
  connection,
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: "exponential",
      delay: 2000,
    },
    removeOnComplete: 100,
    removeOnFail: 50,
  },
})

export interface GenerationJobData {
  batchId: string
  templateId: string
  studentData: Record<string, string>[]
  fieldConfigs: unknown[]
  badgeConfig: unknown | null
}

export async function addGenerationJob(data: GenerationJobData): Promise<string> {
  const job = await generationQueue.add("generate-batch", data, {
    jobId: `batch-${data.batchId}`,
  })
  return job.id ?? ""
}

export async function getJobStatus(jobId: string) {
  const job = await generationQueue.getJob(jobId)
  if (!job) return null
  return {
    id: job.id,
    status: await job.getState(),
    progress: job.progress,
    data: job.data,
  }
}
