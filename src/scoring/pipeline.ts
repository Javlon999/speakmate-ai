import { extractEvidence, type Evidence, type SessionTurn } from "./extract.js";
import { detectLanguage } from "./language.js";

export async function buildEvidence(turns: SessionTurn[]): Promise<Evidence> {
  const [evidence, languages] = await Promise.all([extractEvidence(turns), detectLanguage(turns)]);
  return evidence.map((e, i) => {
    const lang = languages[i];
    if (lang === "uzbek") {
      // butunlay o'zbekcha gap: ingliz xatosi yo'q
      return { ...e, fullyUzbek: true, switchedToUzbek: true, errors: [] };
    }
    return { ...e, fullyUzbek: false, switchedToUzbek: lang === "mixed" };
  });
}