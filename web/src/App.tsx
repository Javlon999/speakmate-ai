import { useEffect, useRef, useState } from "react";
import { useChat } from "./useChat";
import { ScoreCard } from "./ScoreCard";
import "./App.css";

const TOPIC = "weekend";

export default function App() {

const { messages, status, error, isStreaming, send, end, score, scoreFailed, scorePending, feedback } = useChat(TOPIC);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  // yangi xabar, bo'lak yoki ball kelganda pastga aylantirish
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  },  [messages, score, scorePending, scoreFailed, feedback]);
  const canType = status === "active" && !isStreaming;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || !canType) return;
    send(text);
    setInput("");
  };

  return (
    <div className="chat">
      <header className="chat-header">
        <div>
          <strong>SpeakMate</strong>
          <span className="topic">Topic: {TOPIC}</span>
        </div>
        <div className="header-right">
          <span className={`status status-${status}`}>{status}</span>
          <button onClick={end} disabled={status !== "active"}>
            Tugatish
          </button>
        </div>
      </header>

      <main className="messages">
        {messages.map((m, i) => (
          <div key={i} className={`bubble bubble-${m.role}`}>
            {m.text}
            {m.streaming && <span className="cursor">|</span>}
          </div>
        ))}
        {status === "ended" && <div className="notice">Sessiya tugadi.</div>}
        {status === "ended" && <ScoreCard score={score} pending={scorePending} failed={scoreFailed} feedback={feedback} />}
        {status === "closed" && <div className="notice">Server bilan aloqa uzildi.</div>}
        {error && <div className="notice notice-error">{error}</div>}
        <div ref={bottomRef} />
      </main>

      <form className="composer" onSubmit={submit}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={canType ? "Type in English..." : "Kuting..."}
          disabled={!canType}
          autoFocus
        />
        <button type="submit" disabled={!canType || !input.trim()}>
          Yuborish
        </button>
      </form>
    </div>
  );
}
