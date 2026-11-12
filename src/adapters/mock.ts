import type { SttAdapter } from "./stt.js";
import type { TtsAdapter } from "./tts.js";

export const mockStt: SttAdapter = {
  async transcribe() {
    return { text: "I went to the village with my family", language: "en", confidence: 0.9 };
  },
};

export const mockTts: TtsAdapter = {
  async synthesize(text) {
    return { audio: Buffer.from(text), mimeType: "text/plain" };
  },
};