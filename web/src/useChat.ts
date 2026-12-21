import { useCallback, useEffect, useRef, useState } from "react";

const WS_URL = "ws://localhost:3000/ws";

export type ChatMessage = {
  role: "user" | "assistant";
  text: string;
  streaming?: boolean;
};

export type ChatStatus = "connecting" | "active" | "ended" | "closed";

export type Score = {
  fluency: number | null;
  grammar: number | null;
  vocabulary: number | null;
};

// Server -> brauzer xabarlari (src/protocol.ts dagi ServerMessage bilan bir xil)
type ServerMessage =
  | { type: "session.started"; sessionId: string }
  | { type: "text.delta"; text: string }
  | { type: "text.done"; text: string }
  | { type: "session.ended"; sessionId: string }
  | { type: "score.ready"; sessionId: string; fluency: number | null; grammar: number | null; vocabulary: number | null }
  | { type: "score.failed"; sessionId: string }
  | { type: "feedback.ready"; sessionId: string; feedback: string | null }
  | { type: "error"; message: string };

export function useChat(topic: string) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<ChatStatus>("connecting");
  const [error, setError] = useState<string | null>(null);
  const [score, setScore] = useState<Score | null>(null);
  const [scoreFailed, setScoreFailed] = useState(false);
  // undefined = hali kelmagan, null = yaratib bo'lmadi, string = tayyor
  const [feedback, setFeedback] = useState<string | null | undefined>(undefined);
  const wsRef = useRef<WebSocket | null>(null);
  const sessionIdRef = useRef<string>("");

  useEffect(() => {
    // StrictMode effektni ikki marta ishga tushiradi; eskisini bekor qilamiz
    let cancelled = false;
    const ws = new WebSocket(WS_URL);
    wsRef.current = ws;

    ws.onopen = () => {
      if (cancelled) return;
      ws.send(JSON.stringify({ type: "session.start", topic }));
    };

    ws.onmessage = (e) => {
      if (cancelled) return;
      const msg = JSON.parse(String(e.data)) as ServerMessage;

      if (msg.type === "session.started") {
        sessionIdRef.current = msg.sessionId;
        setStatus("active");
      } else if (msg.type === "text.delta") {
        // bo'lakni oxirgi (oqayotgan) agent xabariga qo'shamiz
        setMessages((prev) => {
          const last = prev[prev.length - 1];
          if (last && last.role === "assistant" && last.streaming) {
            return [...prev.slice(0, -1), { ...last, text: last.text + msg.text }];
          }
          return [...prev, { role: "assistant", text: msg.text, streaming: true }];
        });
      } else if (msg.type === "text.done") {
        // oqish tugadi: to'liq matn bilan almashtiramiz
        setMessages((prev) => {
          const last = prev[prev.length - 1];
          if (last && last.role === "assistant" && last.streaming) {
            return [...prev.slice(0, -1), { role: "assistant", text: msg.text }];
          }
          return prev;
        });
      } else if (msg.type === "session.ended") {
        setStatus("ended");
      } else if (msg.type === "score.ready") {
        setScore({ fluency: msg.fluency, grammar: msg.grammar, vocabulary: msg.vocabulary });
      } else if (msg.type === "score.failed") {
        setScoreFailed(true);
      } else if (msg.type === "feedback.ready") {
        setFeedback(msg.feedback);
      } else if (msg.type === "error") {
        setError(msg.message);
      }
    };

    ws.onclose = () => {
      if (cancelled) return;
      setStatus((s) => (s === "ended" ? s : "closed"));
    };

    return () => {
      cancelled = true;
      ws.close();
    };
  }, [topic]);

  const send = useCallback((text: string) => {
    const ws = wsRef.current;
    if (!ws || ws.readyState !== WebSocket.OPEN || !sessionIdRef.current) return;
    setError(null);
    setMessages((prev) => [...prev, { role: "user", text }]);
    ws.send(JSON.stringify({ type: "text", sessionId: sessionIdRef.current, text }));
  }, []);

  const end = useCallback(() => {
    const ws = wsRef.current;
    if (!ws || ws.readyState !== WebSocket.OPEN || !sessionIdRef.current) return;
    ws.send(JSON.stringify({ type: "session.end", sessionId: sessionIdRef.current }));
  }, []);

  const isStreaming = messages.some((m) => m.streaming);
  // sessiya tugagan, lekin ball hali kelmagan va xato ham bo'lmagan
  const scorePending = status === "ended" && score === null && !scoreFailed;

  return { messages, status, error, isStreaming, send, end, score, scoreFailed, scorePending, feedback };
}
