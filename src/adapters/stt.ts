export type Lang = "en" | "uz" | "ru";

export interface SttResult {
  text: string;
  language?: Lang;
  confidence?: number; // 0..1, provayder bermasa bo'lmaydi
}
export interface SttAdapter {
  transcribe(audio: Buffer, opts?: { language?: Lang }): Promise<SttResult>;
}
