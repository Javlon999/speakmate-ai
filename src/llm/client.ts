import Anthropic from "@anthropic-ai/sdk";
import { config, requireConfig } from "../config.js";
import { lazy } from "../lib/lazy.js";

export const anthropic = lazy(() => new Anthropic({ apiKey: requireConfig("ANTHROPIC_API_KEY") }));
export const MODEL = config.MODEL_FAST;
