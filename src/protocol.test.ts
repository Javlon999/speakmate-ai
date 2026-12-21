import { describe, expect, it } from "vitest";
import { ClientMessage, ServerMessage } from "./protocol.js";

const id = "8c3a7b28-b437-4545-8c24-454545454545";

describe("ClientMessage", () => {
  it("accepts a valid text message", () => {
    expect(ClientMessage.safeParse({ type: "text", sessionId: id, text: "I went to the village" }).success).toBe(true);
  });
  it("rejects empty text", () => {
    expect(ClientMessage.safeParse({ type: "text", sessionId: id, text: "" }).success).toBe(false);
  });
  it("rejects a non-uuid sessionId", () => {
    expect(ClientMessage.safeParse({ type: "text", sessionId: "123", text: "hello" }).success).toBe(false);
  });
  it("rejects an unknown type", () => {
    expect(ClientMessage.safeParse({ type: "video" }).success).toBe(false);
  });
});

describe("ServerMessage", () => {
  it("accepts a valid score.ready message", () => {
    const r = ServerMessage.safeParse({ type: "score.ready", sessionId: id, fluency: 100, grammar: null, vocabulary: 50 });
    expect(r.success).toBe(true);
  });
});
