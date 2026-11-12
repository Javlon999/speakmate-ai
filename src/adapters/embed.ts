import { config } from "../config.js";

export interface EmbedAdapter {
  embed(texts: string[]): Promise<number[][]>;
}

export const openaiEmbed: EmbedAdapter = {
  async embed(texts) {
    if (!config.OPENAI_API_KEY) throw new Error("OPENAI_API_KEY .env da yo'q");
    const res = await fetch("https://api.openai.com/v1/embeddings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "text-embedding-3-small",
        input: texts,
        dimensions: 1024,
      }),
    });
    if (!res.ok) throw new Error(`OpenAI ${res.status}: ${await res.text()}`);
    const json = (await res.json()) as { data: { embedding: number[]; index: number }[] };
    return json.data.sort((a, b) => a.index - b.index).map((d) => d.embedding);
  },
};