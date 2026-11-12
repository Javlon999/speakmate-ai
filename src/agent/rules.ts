export type RuleVerdict = "struggling" | "ok" | "unsure";
export type RuleResult = { verdict: RuleVerdict; signals: string[] };
// Til bo'yicha aniq qiyinchilik: LLM'siz "qiynalyapti" deymiz
const ADMISSION_LANGUAGE = [
    /how (do you |to |can i |i )say/i,
    /(don'?t|do not|can'?t|cannot) (know|remember) (how to|the word|this word|that word|the name|the english)/i,
    /don'?t understand/i,
    /help me/i,
    /bilmayman/i,
    /bilmayapman/i,
    /tushunmadim/i,
    /qanday aytiladi/i,
    /yordam/i,
];

// Noaniq: til muammosimi yoki shunchaki mazmun? LLM hal qiladi
const ADMISSION_WEAK = [
    /don'?t know/i,
    /do not know/i,
    /don'?t remember/i,
    /do not remember/i,
    /can'?t remember/i,
    /can not remember/i,
];

// Faqat o'zbekchada uchraydigan, inglizchada yo'q so'zlar
const UZ_WORDS = new Set([
    "va", "qanday", "nima", "aytiladi", "qishloq", "katta", "non", "choy",
    "iltimos", "lekin", "uchun", "bilan", "emas", "yoq", "kerak",
    "deyishni", "olasizmi", "bera", "dam", "kuni", "tushunmadim",
]);

const CYRILLIC = /[\u0400-\u04FF]/;
const FILLERS = /\b(u+m+|u+h+m*|e+r+m*|hmm+)\b/gi;


export function detectByRules(text: string): RuleResult {
    const signals: string[] = [];
    const words = text.toLowerCase().match(/[a-z\u0400-\u04FF']+/g) ?? [];

    if (ADMISSION_LANGUAGE.some((re) => re.test(text))) signals.push("explicit_admission");
    else if (ADMISSION_WEAK.some((re) => re.test(text))) signals.push("weak_admission");
    if (CYRILLIC.test(text) || words.some((w) => UZ_WORDS.has(w))) {
        signals.push("code_switching");
    }

    const fillerCount =
        (text.match(FILLERS)?.length ?? 0) + (text.match(/\.{3}|…/g)?.length ?? 0);
    if (fillerCount >= 3 && words.length < 8) signals.push("hesitation");

    if (words.length <= 2) signals.push("very_short");
    // juda qisqa "bilmayman" (masalan "i dont know"): o'quvchi to'xtab qolgan
    if (signals.includes("weak_admission") && words.length <= 4) {
        return { verdict: "struggling", signals: [...signals, "stuck_short"] };
    }
    if (signals.includes("explicit_admission") || signals.includes("code_switching")) {
        return { verdict: "struggling", signals };
    }
    if (signals.length > 0) return { verdict: "unsure", signals };
    return { verdict: "ok", signals };
}