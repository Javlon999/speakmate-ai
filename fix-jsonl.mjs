import { readFileSync, writeFileSync, existsSync, copyFileSync } from "node:fs";

const files = ["src/eval/scoring-sessions.jsonl", "src/eval/scoring.jsonl"];

for (const f of files) {
  if (!existsSync(f)) {
    console.log(`${f}: fayl yo'q, o'tkazildi`);
    continue;
  }
  const text = readFileSync(f, "utf8");
  // Yopishib qolgan obyektlarni ajratamiz: ...}{"id": -> ...}\n{"id":
  const fixed = text.replace(/\}\s*\{"id"/g, '}\n{"id"');
  const lines = fixed.split("\n").filter((l) => l.trim());

  let bad = 0;
  lines.forEach((l, i) => {
    try {
      JSON.parse(l);
    } catch (e) {
      bad++;
      console.log(`${f}: ${i + 1}-qator hamon buzilgan: ${l.slice(0, 80)}`);
    }
  });
  if (bad > 0) {
    console.log(`${f}: o'zgartirilmadi (${bad} ta buzilgan qator)`);
    continue;
  }

  const result = lines.join("\n") + "\n";
  if (result === text) {
    console.log(`${f}: to'g'ri, ${lines.length} ta qator, o'zgartirish kerak emas`);
  } else {
    copyFileSync(f, f + ".bak");
    writeFileSync(f, result);
    console.log(`${f}: tuzatildi, ${lines.length} ta qator (eski nusxa: ${f}.bak)`);
  }
}
