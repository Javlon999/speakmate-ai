import { describe, expect, it } from "vitest";
import { fluencyScore, grammarScore, vocabularyScore } from "./rubric.js";

type E = { type: any; meaningBroken: boolean };
const u = (errors: E[] = []) => ({
  messageIndex: 0,
  errors,
  fillerCount: 0,
  switchedToUzbek: false,
  fullyUzbek: false,
});
const uz = () => ({ ...u(), switchedToUzbek: true, fullyUzbek: true });
const f = (fillerCount: number, switchedToUzbek = false) => ({ ...u(), fillerCount, switchedToUzbek });

const clean = () => u();
const minor = () => u([{ type: "agreement", meaningBroken: false }]);
const broken = () => u([{ type: "tense", meaningBroken: true }]);

describe("grammarScore", () => {
  it("agreed example: 6 clean, 3 minor, 1 broken -> 75", () => {
    const s = [...Array(6).fill(0).map(clean), ...Array(3).fill(0).map(minor), broken()];
    expect(grammarScore(s)).toBe(75);
  });
  it("vocabulary-only error does not lower grammar, even if meaning broken", () => {
    expect(grammarScore([u([{ type: "vocabulary", meaningBroken: true }])])).toBe(100);
  });
  it("minor plus broken error in one utterance -> 0", () => {
    expect(
      grammarScore([u([{ type: "article", meaningBroken: false }, { type: "tense", meaningBroken: true }])]),
    ).toBe(0);
  });
  it("same evidence gives the same score", () => {
    const s = [clean(), minor(), broken()];
    expect(grammarScore(s)).toBe(grammarScore(s));
  });
  it("'other' errors are ignored", () => {
    expect(grammarScore([u([{ type: "other", meaningBroken: true }])])).toBe(100);
  });
  it("auxiliary counts as grammar", () => {
    expect(grammarScore([u([{ type: "auxiliary", meaningBroken: false }])])).toBe(50);
  });
});

describe("vocabularyScore", () => {
  it("only vocabulary errors count", () => {
    expect(vocabularyScore([u([{ type: "vocabulary", meaningBroken: false }])])).toBe(50);
    expect(vocabularyScore([u([{ type: "vocabulary", meaningBroken: true }])])).toBe(0);
    expect(vocabularyScore([u([{ type: "tense", meaningBroken: true }])])).toBe(100);
  });
  it("'other' errors are ignored", () => {
    expect(vocabularyScore([u([{ type: "other", meaningBroken: true }])])).toBe(100);
  });
});

describe("empty session", () => {
  it("returns null for all criteria", () => {
    expect(grammarScore([])).toBeNull();
    expect(vocabularyScore([])).toBeNull();
    expect(fluencyScore([])).toBeNull();
  });
});

describe("fluencyScore", () => {
  it("thresholds", () => {
    expect(fluencyScore([f(0)])).toBe(100);
    expect(fluencyScore([f(2)])).toBe(100);
    expect(fluencyScore([f(3)])).toBe(50);
    expect(fluencyScore([f(0, true)])).toBe(50);
    expect(fluencyScore([f(5, true)])).toBe(50);
    expect(fluencyScore([f(0), f(0, true)])).toBe(75);
  });
});

describe("fully Uzbek utterance", () => {
  it("is excluded from grammar and vocabulary, scores 50 in fluency", () => {
    expect(grammarScore([clean(), uz()])).toBe(100);
    expect(grammarScore([broken(), uz()])).toBe(0);
    expect(grammarScore([uz()])).toBeNull();
    expect(vocabularyScore([uz()])).toBeNull();
    expect(fluencyScore([uz()])).toBe(50);
  });
});
