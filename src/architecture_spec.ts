/**
 * Public architectural contracts for AfiliBot (Hybrid SaaS + Local Desktop RPA Agent).
 * Production implementation is maintained in a private repository.
 */

export type DispatchJobStatus = 'queued' | 'running' | 'published' | 'failed';

export interface ChannelBroadcastPayload {
  readonly jobId: string;
  readonly targetChannelName: string;
  readonly messageBody: string;
  readonly mediaAttachmentUrl?: string;
}

export interface DispatchJobResult {
  readonly jobId: string;
  readonly status: DispatchJobStatus;
  readonly processedAtIso: string;
  readonly errorReason?: string;
}

export interface SequentialRpaQueuePort {
  enqueueBroadcast(payload: ChannelBroadcastPayload): Promise<DispatchJobResult>;
  getQueueHealth(): Promise<{
    browserConnected: boolean;
    pendingJobs: number;
  }>;
}
