const ws = new WebSocket("ws://localhost:3000/ws");
let sessionId = "";
let turn = 0;
let endReplies = 0;

const say = (text: string) =>
  ws.send(JSON.stringify({ type: "text", sessionId, text }));

const endSession = () =>
  ws.send(JSON.stringify({ type: "session.end", sessionId }));

ws.onopen = () =>
  ws.send(JSON.stringify({ type: "session.start", topic: "weekend" }));

ws.onmessage = (e) => {
  const msg = JSON.parse(String(e.data));
  if (msg.type === "session.started") {
    sessionId = msg.sessionId;
  } else if (msg.type === "text.delta") {
    process.stdout.write(msg.text);
  } else if (msg.type === "text.done") {
    console.log("\n[done]\n");
    turn++;
    if (turn === 1) {
      say("I went to the village with my family.");
    } else {
      endSession();
      endSession(); // ikkinchi marta: xato qaytishi kerak
    }
  } else {
    console.log(msg);
    if (msg.type === "session.ended" || msg.type === "error") {
      endReplies++;
      if (endReplies === 2) ws.close();
    }
  }
};

setTimeout(() => ws.close(), 20000);