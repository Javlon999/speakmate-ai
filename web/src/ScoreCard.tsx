import type { Score } from "./useChat";

const ROWS: [keyof Score, string][] = [
  ["fluency", "Ravonlik (Fluency)"],
  ["grammar", "Grammatika (Grammar)"],
  ["vocabulary", "Lug'at (Vocabulary)"],
];

const box = {
  margin: "16px 0",
  padding: "16px",
  borderRadius: 12,
  background: "rgba(127, 127, 127, 0.12)",
} as const;

export function ScoreCard(props: {
  score: Score | null;
  pending: boolean;
  failed: boolean;
  feedback?: string | null; // undefined = hali tayyorlanmoqda, null = yo'q
}) {
  const { score, pending, failed, feedback } = props;

  if (failed) return <div style={box}>Ballni hisoblab bo'lmadi. Keyinroq qayta urinib ko'ring.</div>;
  if (pending || !score) return <div style={box}>Ball hisoblanmoqda...</div>;

  return (
    <div style={box}>
      <h3 style={{ margin: "0 0 12px" }}>Sessiya natijasi</h3>
      {ROWS.map(([key, label]) => {
        const value = score[key];
        return (
          <div key={key} style={{ marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span>{label}</span>
              <strong>{value === null ? "baholanmadi" : `${value} / 100`}</strong>
            </div>
            {value !== null && (
              <div style={{ height: 8, borderRadius: 4, background: "rgba(127, 127, 127, 0.25)" }}>
                <div style={{ width: `${value}%`, height: "100%", borderRadius: 4, background: "#4f46e5" }} />
              </div>
            )}
          </div>
        );
      })}
      {feedback === undefined && <p style={{ margin: "12px 0 0", opacity: 0.7 }}>Tavsiya tayyorlanmoqda...</p>}
      {typeof feedback === "string" && <p style={{ margin: "12px 0 0", lineHeight: 1.5 }}>{feedback}</p>}
    </div>
  );
}