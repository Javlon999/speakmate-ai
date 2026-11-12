const ws = new WebSocket("ws://localhost:3000/ws");
let received = 0;
const expected = 3;
const timer = setTimeout(() => {
  console.log("timeout: javoblar to'liq kelmadi");
  ws.close();
}, 10000);

ws.onopen = () => {
  ws.send(JSON.stringify({ type: "session.start", topic: "weekend" }));
  ws.send(JSON.stringify({ type: "text", sessionId: "123", text: "hello" }));
  ws.send("bu JSON emas");
}

ws.onmessage = (e) => {
  console.log("server:", e.data);
  received++;
   if (received === expected) {
    clearTimeout(timer);
    ws.close();
  }
};
