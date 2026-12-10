// Files a visitor can take away. None of them contain an API key.
import { MODELS, systemPrompt } from "./bot.js";

export const botJson = (bot) => {
  const { id, ...rest } = bot;
  return JSON.stringify(rest, null, 2);
};

export function serverCode(bot) {
  const fallback = MODELS[bot.model].fallback
    ? `\n      betas: ["server-side-fallback-2026-07-01"],\n      fallbacks: "default",`
    : "";
  return `// ${"Chat server for your bot. The API key stays on the server."}
// Setup:  npm install @anthropic-ai/sdk
// Auth:   ant auth login   (or set ANTHROPIC_API_KEY)
// Run:    node server.mjs   then open http://localhost:3000
// Before putting this online, add sign-in, rate limits and persistent storage.
import http from "node:http";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const SYSTEM = ${JSON.stringify(systemPrompt(bot))};
const GREETING = ${JSON.stringify(bot.greeting)};
const sessions = new Map();

const PAGE = \`<!doctype html><meta charset="utf-8"><title>Chat</title>
<div id="log" style="white-space:pre-wrap;font-family:sans-serif"></div>
<form id="f"><input id="q" maxlength="4000" autocomplete="off"><button>Send</button></form>
<script>
const log = document.getElementById("log"), q = document.getElementById("q");
const id = crypto.randomUUID();
const add = (t) => { const d = document.createElement("p"); d.textContent = t; log.append(d); return d; };
fetch("/greeting").then(r => r.text()).then(add);
document.getElementById("f").onsubmit = async (e) => {
  e.preventDefault();
  const text = q.value.trim(); if (!text) return; q.value = ""; add("You: " + text);
  const out = add("");
  const res = await fetch("/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id, text }) });
  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  for (;;) { const { value, done } = await reader.read(); if (done) break; out.textContent += value; }
};
</script>\`;

http.createServer(async (req, res) => {
  if (req.method === "GET" && req.url === "/") return res.writeHead(200, { "content-type": "text/html" }).end(PAGE);
  if (req.method === "GET" && req.url === "/greeting") return res.end(GREETING);
  if (req.method !== "POST" || req.url !== "/chat") return res.writeHead(404).end();
  if (!req.headers["content-type"]?.startsWith("application/json")) return res.writeHead(415).end();
  try {
    let body = "";
    for await (const chunk of req) {
      body += chunk;
      if (body.length > 20000) return res.writeHead(413).end();
    }
    const { id, text } = JSON.parse(body);
    if (typeof id !== "string" || typeof text !== "string" || !text.trim()) return res.writeHead(400).end();
    const history = sessions.get(id) ?? [];
    const messages = [...history, { role: "user", content: text }];

    res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
    const stream = client.beta.messages.stream({
      model: ${JSON.stringify(bot.model)},
      max_tokens: 64000,
      system: SYSTEM,
      messages,
      output_config: { effort: ${JSON.stringify(bot.effort)} },
      cache_control: { type: "ephemeral" },${fallback}
    });
    stream.on("text", (delta) => res.write(delta));
    const message = await stream.finalMessage();
    if (message.stop_reason === "refusal") return res.end("\\n[The model declined to answer that.]");
    sessions.set(id, [...messages, { role: "assistant", content: message.content }]);
    res.end();
  } catch (error) {
    console.error(error);
    if (!res.headersSent) res.writeHead(500);
    res.end("\\n[Something went wrong. Try again.]");
  }
}).listen(3000, "127.0.0.1", () => console.log("http://localhost:3000"));
`;
}

export function download(filename, content, type = "text/plain") {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = Object.assign(document.createElement("a"), { href: url, download: filename });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
