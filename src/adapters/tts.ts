import type { Lang } from "./stt.js";

export interface TtsResult {
  audio: Buffer;
  mimeType: string; // masalan "audio/mpeg"
}

export interface TtsAdapter {
  synthesize(text: string, opts: { language: Lang; voice?: string }): Promise<TtsResult>;
}