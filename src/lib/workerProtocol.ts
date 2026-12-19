import type {
  CompressFormat,
  DegradationSettings,
  EnabledEffects,
  ExportFormat,
  GifDecodeMeta,
  WorkerErrorCode,
} from '../types';

export interface InitStaticRequest {
  type: 'init-static';
  jobId: string;
  width: number;
  height: number;
  buffer: ArrayBuffer;
}

export interface DecodeGifRequest {
  type: 'decode-gif';
  jobId: string;
  buffer: ArrayBuffer;
  scale: number;
}

export interface SetOverlayRequest {
  type: 'overlay';
  overlayId: string;
  width: number;
  height: number;
  buffer: ArrayBuffer | null;
}

export interface CancelRequest {
  type: 'cancel';
  jobId: string;
}

export interface ResetRequest {
  type: 'reset';
  jobId: string;
}

interface ProcessingBase {
  jobId: string;
  overlayId: string;
  settings: DegradationSettings;
  enabled: EnabledEffects;
}

export interface ProcessStaticPreviewRequest extends ProcessingBase {
  type: 'process-static-preview';
  maxDimension: number;
}

export interface ExportStaticRequest extends ProcessingBase {
  type: 'export-static';
  format: Exclude<ExportFormat, 'gif'>;
}

export interface CompressStaticRequest {
  type: 'compress-static';
  jobId: string;
  format: CompressFormat;
  targetBytes: number;
  /** Longest output side in pixels. Zero keeps the source dimensions. */
  maxDimension: number;
  /** Lowest encoder quality the search may use, from 0.3 to 0.95. */
  qualityFloor: number;
}

export interface ProcessGifPreviewRequest extends ProcessingBase {
  type: 'process-gif-preview';
  maxDimension: number;
  pixelBudget: number;
}

export interface ExportGifRequest extends ProcessingBase {
  type: 'export-gif';
  outputScale: number;
}

export interface ExportGifStillRequest extends ProcessingBase {
  frameIndex: number;
  type: 'export-gif-still';
  format: Exclude<ExportFormat, 'gif'>;
  outputScale: number;
}

export type WorkerRequest =
  | InitStaticRequest
  | DecodeGifRequest
  | SetOverlayRequest
  | CancelRequest
  | ResetRequest
  | ProcessStaticPreviewRequest
  | ExportStaticRequest
  | CompressStaticRequest
  | ProcessGifPreviewRequest
  | ExportGifRequest
  | ExportGifStillRequest;

export interface ReadyStaticResponse {
  type: 'ready-static';
  jobId: string;
}

export interface ReadyGifResponse {
  type: 'ready-gif';
  jobId: string;
  meta: GifDecodeMeta;
}

export interface PreviewStaticResponse {
  type: 'preview-static';
  jobId: string;
  width: number;
  height: number;
  bitmap: ImageBitmap;
}

export interface PreviewGifResponse {
  type: 'preview-gif';
  jobId: string;
  width: number;
  height: number;
  frames: Array<{ bitmap: ImageBitmap; delay: number }>;
}

export interface ExportBlobResponse {
  type: 'export-blob';
  jobId: string;
  blob: Blob;
  mime: string;
}

export interface CompressedBlobResponse {
  type: 'compressed-blob';
  jobId: string;
  blob: Blob;
  mime: string;
  width: number;
  height: number;
  quality: number;
  attempts: number;
  hitTarget: boolean;
}

export interface ProgressResponse {
  type: 'progress';
  jobId: string;
  progress: number;
  stage: string;
}

export interface ErrorResponse {
  type: 'error';
  jobId: string;
  code: WorkerErrorCode;
  message: string;
}

export interface CancelledResponse {
  type: 'cancelled';
  jobId: string;
}

export interface ResetDoneResponse {
  type: 'reset-done';
  jobId: string;
}

export type WorkerResponse =
  | ReadyStaticResponse
  | ReadyGifResponse
  | PreviewStaticResponse
  | PreviewGifResponse
  | ExportBlobResponse
  | CompressedBlobResponse
  | ProgressResponse
  | ErrorResponse
  | CancelledResponse
  | ResetDoneResponse;
