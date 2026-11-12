import { mockStt, mockTts } from "../adapters/mock.js";

const audioIn = Buffer.from("fake audio bytes");

const stt = await mockStt.transcribe(audioIn, { language: "en" });

console.log("STT:", stt);

const tts = await mockTts.synthesize("That sounds nice! Who did you go with?", { language: "en" });
console.log("TTS:", tts.mimeType, tts.audio.length, "bayt");