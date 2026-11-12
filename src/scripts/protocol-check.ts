import { ClientMessage } from "../protocol.js";

// 1) To'g'ri xabar
const ok = ClientMessage.safeParse({
  type: "text",
  sessionId: "8c3a7b28-b437-4545-8c24-454545454545",
  text: "I went to the village",
});
console.log("ok:", ok.success);

// 2) Bo'sh matn
const empty = ClientMessage.safeParse({
  type: "text",
  sessionId: "8c3a7b28-b437-4545-8c24-454545454545",
  text: "",
});
console.log("bo'sh matn:", empty.success);

// 3) Noto'g'ri sessionId
const badId = ClientMessage.safeParse({
  type: "text",
  sessionId: "123",
  text: "hello",
});
console.log("noto'g'ri id:", badId.success);

// 4) Noma'lum type
const unknown = ClientMessage.safeParse({ type: "video" });
console.log("noma'lum type:", unknown.success);
if (!unknown.success) console.log(unknown.error.issues);