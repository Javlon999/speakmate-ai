import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const KEYS = [
  "ANTHROPIC_API_KEY",
  "MODEL_FAST",
  "MODEL_QUALITY",
  "OPENAI_API_KEY",
  "PORT",
  "DATABASE_URL",
  "PGBOSS_DATABASE_URL",
] as const;

beforeEach(() => {
  vi.resetModules();
  for (const k of KEYS) vi.stubEnv(k, undefined);
});
afterEach(() => {
  vi.unstubAllEnvs();
});

describe("config without keys", () => {
  it("imports without ANTHROPIC_API_KEY and DATABASE_URL", async () => {
    const { config } = await import("./config.js");
    expect(config.ANTHROPIC_API_KEY).toBeUndefined();
    expect(config.DATABASE_URL).toBeUndefined();
  });

  it("has exactly the expected keys and the MODEL_QUALITY default", async () => {
    const { config, configKeys } = await import("./config.js");
    expect([...configKeys].sort()).toEqual([...KEYS].sort());
    expect(config.MODEL_QUALITY).toBe("claude-sonnet-5-5");
  });

  it("every config key is read somewhere in src (no unused key)", async () => {
    const { configKeys } = await import("./config.js");
    const root = dirname(fileURLToPath(import.meta.url));
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const e of readdirSync(dir, { withFileTypes: true })) {
        const p = join(dir, e.name);
        if (e.isDirectory()) walk(p);
        else if (p.endsWith(".ts") && !p.endsWith(".test.ts") && e.name !== "config.ts") files.push(p);
      }
    };
    walk(root);
    const text = files.map((f) => readFileSync(f, "utf8")).join("\n");
    const unused = configKeys.filter(
      (k) => !new RegExp(`config\\.${k}\\b|requireConfig\\(\\s*["']${k}["']`).test(text),
    );
    expect(unused).toEqual([]);
  });

  it("requireConfig throws the Uzbek message", async () => {
    const { requireConfig } = await import("./config.js");
    expect(() => requireConfig("DATABASE_URL")).toThrow("DATABASE_URL .env da yo'q");
    expect(() => requireConfig("ANTHROPIC_API_KEY")).toThrow("ANTHROPIC_API_KEY .env da yo'q");
  });

  it("pool imports but fails on first use", async () => {
    const { pool } = await import("./db/pool.js");
    expect(() => pool.query).toThrow("DATABASE_URL .env da yo'q");
  });

  it("anthropic imports but fails on first use", async () => {
    const { anthropic } = await import("./llm/client.js");
    expect(() => anthropic.messages).toThrow("ANTHROPIC_API_KEY .env da yo'q");
  });
});
