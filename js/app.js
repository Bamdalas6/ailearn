import { MODELS, EFFORTS, TEMPLATES, store, systemPrompt, estimateTokens, estimateMonthlyCost, searchKnowledge } from "./bot.js";
import { sendLive } from "./claude.js";
import { botJson, serverCode, download } from "./export.js";
import { h, toast } from "./dom.js";
import { lessonView, progressView, renderStatus } from "./play.js";
import { questsView, shopView, speedView } from "./arcade.js";
import { startMotion } from "./motion.js";
import { settleStreak, isMuted, toggleMuted } from "./game.js";
import { libraryView, courseView, projectView, certificateView, certificatesView } from "./learn.js";

const view = document.getElementById("view");
const TEXT_FILE = /\.(txt|md|markdown|csv|json|html?|log)$/i;
const MAX_FILE = 500_000;

const go = (route) => {
  if (location.hash === `#/${route}`) render();
  else location.hash = `#/${route}`;
};

const save = () => {
  if (!store.save()) toast("Couldn't save: browser storage is full or blocked.");
};

const slug = (bot) => bot.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "bot";

// Chat sessions live in memory only and reset when the bot's setup changes.
const chats = new Map();
let apiKey = "";

function chatFor(bot) {
  const signature = JSON.stringify([bot.model, bot.effort, bot.greeting, systemPrompt(bot)]);
  let chat = chats.get(bot.id);
  if (!chat || chat.signature !== signature) {
    chat = { signature, history: [], log: [{ kind: "bot", text: bot.greeting }], busy: null };
    chats.set(bot.id, chat);
  }
  return chat;
}

async function readFiles(files) {
  const docs = [];
  for (const file of files) {
    if (!TEXT_FILE.test(file.name)) toast(`${file.name}: only text files work for now.`);
    else if (file.size > MAX_FILE) toast(`${file.name} is over 500 KB.`);
    else docs.push({ name: file.name, text: await file.text() });
  }
  return docs;
}

async function handleDrop(files) {
  const docs = [];
  for (const doc of await readFiles(files)) {
    if (/\.json$/i.test(doc.name)) {
      try {
        const data = JSON.parse(doc.text);
        if (typeof data?.name === "string" && "instructions" in data) {
          store.add(data);
          toast(`Imported ${data.name}`);
          return go("build");
        }
      } catch { /* not a bot file; treat it as knowledge */ }
    }
    docs.push(doc);
  }
  if (!docs.length) return;
  const bot = store.active ?? store.add({});
  bot.docs.push(...docs);
  save();
  toast(`Added ${docs.length} file(s) to ${bot.name}`);
  go("build");
}

function dropZone(title, hint) {
  const input = h("input", { type: "file", multiple: true, hidden: true, onchange: (e) => handleDrop(e.target.files) });
  return h("div", {
    className: "drop",
    ondragover: (e) => { e.preventDefault(); e.currentTarget.classList.add("over"); },
    ondragleave: (e) => e.currentTarget.classList.remove("over"),
    ondrop: (e) => { e.preventDefault(); e.currentTarget.classList.remove("over"); handleDrop(e.dataTransfer.files); },
  },
    h("h3", {}, title),
    h("p", { className: "muted small" }, hint),
    h("button", { className: "btn", type: "button", onclick: () => input.click() }, "Choose files"),
    input,
  );
}

function studioView() {
  return h("div", { className: "stack" },
    h("section", {},
      h("p", { className: "eyebrow" }, "Studio · chatbot builder"),
      h("h2", {}, "Build your chatbot"),
      h("p", { className: "muted" }, "Give it a personality, rules and knowledge. Test it, then export it."),
    ),
    h("section", {},
      h("h2", {}, "Start from a template"),
      h("div", { className: "grid" }, TEMPLATES.map((t) =>
        h("button", { className: "card", type: "button", onclick: () => { store.add(t.bot); go("build"); } },
          h("h3", {}, t.title), h("p", { className: "muted small" }, t.blurb)))),
    ),
    dropZone("Drop knowledge or a saved bot", "Text, Markdown, CSV or JSON, up to 500 KB each."),
  );
}

function needBot() {
  return h("div", { className: "card" },
    h("h2", {}, "No bot yet"),
    h("p", { className: "muted" }, "Pick a template in the studio to start."),
    h("a", { className: "btn primary", href: "#/studio" }, "Go to templates"));
}

function buildView() {
  const bot = store.active;
  if (!bot) return needBot();

  const preview = h("pre");
  const tokens = h("strong");
  const cost = h("strong");
  const usage = { conversations: 1000, turns: 5, replyTokens: 250 };

  const refresh = () => {
    const prompt = systemPrompt(bot);
    preview.textContent = prompt;
    tokens.textContent = `~${estimateTokens(prompt).toLocaleString()}`;
    cost.textContent = `~$${estimateMonthlyCost(bot, usage).toFixed(2)}`;
  };
  const update = (field, value) => { bot[field] = value; save(); refresh(); if (field === "name") renderBotList(); };

  const field = (label, name, hint, tag = "input") =>
    h("label", {}, label, h("span", {}, hint), h(tag, { name, value: bot[name], oninput: (e) => update(name, e.target.value) }));
  const select = (label, name, options) =>
    h("label", {}, label, h("select", { name, onchange: (e) => update(name, e.target.value) },
      options.map(([value, text]) => h("option", { value, selected: bot[name] === value }, text))));
  const number = (label, name) =>
    h("label", {}, label, h("input", { type: "number", min: 1, max: name === "turns" ? 100 : 10_000_000, value: usage[name],
      oninput: (e) => { usage[name] = Math.min(Number(e.target.max), Math.max(0, Math.floor(Number(e.target.value) || 0))); refresh(); } }));

  const docName = h("input", { placeholder: "Title, e.g. Shipping policy" });
  const docText = h("textarea", { placeholder: "Paste text here" });
  const addDoc = () => {
    if (!docText.value.trim()) return toast("Paste some text first.");
    bot.docs.push({ name: docName.value.trim() || `Note ${bot.docs.length + 1}`, text: docText.value });
    save();
    render();
  };

  const el = h("div", { className: "stack" },
    h("div", {},
      h("p", { className: "eyebrow" }, "Builder"),
      h("h2", {}, "Shape your bot"),
      h("p", { className: "muted" }, "Changes save automatically in this browser.")),
    h("div", { className: "split" },
      h("div", { className: "stack" },
        h("section", { className: "card" },
          field("Name", "name", "What the bot calls itself."),
          field("Greeting", "greeting", "The first message visitors see."),
          field("Personality", "persona", "Tone and character.", "textarea"),
          field("Job", "instructions", "What it should do.", "textarea"),
          field("Rules", "rules", "Limits and hand-off cases, one per line.", "textarea"),
          select("Model", "model", Object.entries(MODELS).map(([id, m]) => [id, m.label])),
          select("Effort", "effort", EFFORTS.map((e) => [e, e]))),
        h("section", { className: "card" },
          h("h3", {}, "Knowledge"),
          h("p", { className: "muted small" }, "Added to the system prompt. Best for short reference material."),
          bot.docs.map((doc, i) => h("div", { className: "doc" },
            h("span", {}, `${doc.name} · ~${estimateTokens(doc.text).toLocaleString()} tokens`),
            h("button", { className: "ghost", type: "button", onclick: () => { bot.docs.splice(i, 1); save(); render(); } }, "Remove"))),
          h("label", {}, "Add text", docName, docText),
          h("button", { className: "btn", type: "button", onclick: addDoc }, "Add to knowledge"),
          h("p"),
          dropZone("Or drop files", "Text, Markdown, CSV or JSON."))),
      h("div", { className: "stack sticky" },
        h("section", { className: "card" },
          h("h3", {}, "System prompt"),
          preview,
          h("div", { className: "row" },
            h("a", { className: "btn primary", href: "#/test" }, "Test chat"),
            h("button", { className: "btn danger", type: "button", onclick: () => {
              if (confirm(`Delete ${bot.name}? This can't be undone.`)) { store.remove(bot.id); go("studio"); }
            } }, "Delete bot"))),
        h("section", { className: "card" },
          h("h3", {}, "Monthly cost estimate"),
          number("Conversations per month", "conversations"),
          number("Messages per conversation", "turns"),
          number("Tokens per reply", "replyTokens"),
          h("div", { className: "stats" },
            h("div", { className: "stat" }, tokens, h("span", { className: "muted small" }, "prompt tokens")),
            h("div", { className: "stat" }, cost, h("span", { className: "muted small" }, "per month"))),
          h("p", { className: "muted small" }, "Rough: 4 characters per token, list prices, no caching discount. Thinking tokens add to real bills.")))));
  refresh();
  return el;
}

function testView() {
  const bot = store.active;
  if (!bot) return needBot();
  const chat = chatFor(bot);

  const log = h("div", { className: "chat", role: "log" });
  const add = (kind, text) => {
    const el = h("div", { className: `msg ${kind}` }, text);
    log.append(el);
    log.scrollTop = log.scrollHeight;
    return el;
  };
  chat.log.forEach((m) => add(m.kind, m.text));
  const record = (kind, text) => { chat.log.push({ kind, text }); return add(kind, text); };

  const mode = h("p", { className: "muted small" });
  const showMode = () => {
    mode.textContent = apiKey
      ? `Live mode: replies come from ${bot.model} and are billed to your key.`
      : "Offline preview: no AI. It only shows which knowledge matches your message.";
  };
  showMode();

  const input = h("input", { placeholder: "Type a message", autocomplete: "off", "aria-label": "Message" });
  const send = h("button", { className: "btn primary" }, "Send");
  const stop = h("button", { className: "btn", type: "button", hidden: true, onclick: () => chat.busy?.abort() }, "Stop");
  send.disabled = Boolean(chat.busy);

  async function submit(e) {
    e.preventDefault();
    const text = input.value.trim();
    if (!text || chat.busy) return;
    input.value = "";
    record("user", text);

    if (!apiKey) {
      const hits = searchKnowledge(bot, text);
      record("note", hits.length
        ? `Offline preview. Closest knowledge:\n\n${hits.map((p) => `[${p.name}] ${p.text.slice(0, 400)}`).join("\n\n")}`
        : "Offline preview. Nothing in the knowledge matches. Add an API key to get a real reply.");
      return;
    }

    chat.busy = new AbortController();
    send.disabled = true;
    stop.hidden = false;
    const bubble = add("bot", "…");
    let reply = "";
    try {
      const messages = [...chat.history, { role: "user", content: text }];
      const message = await sendLive({
        apiKey, bot, history: messages, signal: chat.busy.signal,
        onText: (delta) => { reply += delta; bubble.textContent = reply; log.scrollTop = log.scrollHeight; },
      });
      if (message.stop_reason === "refusal") {
        bubble.remove();
        record("error", "The model declined to answer that.");
      } else {
        chat.history = [...messages, { role: "assistant", content: message.content }];
        bubble.textContent = reply || "(no text reply)";
        chat.log.push({ kind: "bot", text: bubble.textContent });
        if (message.stop_reason === "max_tokens") record("note", "The reply was cut off at the length limit.");
      }
    } catch (error) {
      if (reply) chat.log.push({ kind: "bot", text: reply });
      else bubble.remove();
      record("error", error.message || "Something went wrong.");
    } finally {
      chat.busy = null;
      if (location.hash === "#/test") render();
    }
  }
  if (chat.busy) stop.hidden = false;

  return h("div", { className: "stack" },
    h("div", {}, h("p", { className: "eyebrow" }, "Test chat"), h("h2", {}, bot.name), mode),
    h("div", { className: "split" },
      h("section", { className: "card" },
        log,
        h("form", { className: "composer", onsubmit: submit }, input, send, stop)),
      h("section", { className: "card" },
        h("h3", {}, "Live replies"),
        h("p", { className: "muted small" }, "Paste your own Claude API key to talk to the real model. It stays in this page's memory and is gone when you reload. Messages and your bot's setup are sent to Anthropic."),
        h("label", {}, "API key", h("input", { type: "password", value: apiKey, autocomplete: "off", oninput: (e) => { apiKey = e.target.value.trim(); showMode(); } })),
        h("p", { className: "muted small" }, "Use a key with a low spend limit, and only on a copy of this site you trust."),
        h("button", { className: "btn", type: "button", onclick: () => { chat.busy?.abort(); chats.delete(bot.id); render(); } }, "Reset chat"))));
}

function exportView() {
  const bot = store.active;
  if (!bot) return needBot();
  const outputs = [
    ["Bot file", "Re-import it here or keep it as a backup.", `${slug(bot)}.json`, botJson(bot), "application/json"],
    ["System prompt", "Paste it into any chat model.", `${slug(bot)}-prompt.md`, systemPrompt(bot), "text/markdown"],
    ["Chat server", "A small Node.js server with a chat page. Your key stays on the server.", "server.mjs", serverCode(bot), "text/javascript"],
  ];
  return h("div", { className: "stack" },
    h("div", {}, h("p", { className: "eyebrow" }, "Export"), h("h2", {}, `Take ${bot.name} with you`), h("p", { className: "muted" }, "Your API key is never included. Knowledge text is, so check it before sharing.")),
    outputs.map(([title, hint, filename, content, type]) => h("section", { className: "card" },
      h("h3", {}, title), h("p", { className: "muted small" }, hint), h("pre", {}, content),
      h("div", { className: "row" },
        h("button", { className: "btn primary", type: "button", onclick: () => download(filename, content, type) }, `Download ${filename}`),
        h("button", { className: "btn", type: "button", onclick: () => navigator.clipboard.writeText(content).then(() => toast("Copied"), () => toast("Couldn't copy.")) }, "Copy")))));
}

function privacyView() {
  return h("div", { className: "card" },
    h("h2", {}, "Privacy"),
    h("p", {}, "Your progress, project answers, certificate name and bots are stored in this browser. There are no accounts, and clearing browser data erases them."),
    h("p", {}, "If you add an API key and send a live message, the message, chat history, bot setup and knowledge go to Anthropic. The Anthropic SDK is loaded from esm.sh at that moment."),
    h("p", {}, "The key is held in memory only and is never saved or exported."));
}

const routes = {
  "": libraryView, course: courseView, lesson: lessonView, project: projectView,
  certificate: certificateView, certificates: certificatesView, progress: progressView, quests: questsView, shop: shopView, speed: speedView,
  studio: studioView, build: buildView, test: testView, export: exportView, privacy: privacyView,
};
// Pages that belong to a bot; picking a bot elsewhere opens the builder.
const BOT_ROUTES = ["build", "test", "export"];

function renderBotList() {
  const list = document.getElementById("bot-list");
  list.replaceChildren(...(store.bots.length
    ? store.bots.map((b) => h("button", {
        type: "button", className: b.id === store.active?.id ? "active" : "",
        onclick: () => { store.select(b.id); go(BOT_ROUTES.includes(currentRoute()) ? currentRoute() : "build"); },
      }, b.name || "Untitled"))
    : [h("span", { className: "muted small", style: "padding: 0 10px" }, "None yet")]));
}

const currentRoute = () => location.hash.replace(/^#\/?/, "");

// The phone menu: one button that lists every page and tool.
const menuButton = document.getElementById("menu");
function setMenu(open) {
  document.body.classList.toggle("menu-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.lastElementChild.textContent = open ? "Close" : "Menu";
}
menuButton.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
window.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

function render() {
  const [name, ...args] = currentRoute().split("/");
  const route = Object.hasOwn(routes, name) ? name : "";
  view.replaceChildren(routes[route](...args));
  document.querySelectorAll("#nav a").forEach((a) => a.classList.toggle("active", a.dataset.route === ({ course: "", lesson: "", project: "", certificate: "certificates" }[route] ?? route)));
  document.body.dataset.route = route;
  setMenu(false);
  renderBotList();
  renderStatus();
  const log = view.querySelector(".chat");
  if (log) log.scrollTop = log.scrollHeight;
}

const saved = settleStreak();
if (saved) toast(`Streak freeze used to cover ${saved} missed day${saved > 1 ? "s" : ""}.`);
const mute = document.getElementById("sound");
const showMute = () => { mute.textContent = isMuted() ? "Sound: off" : "Sound: on"; };
mute.addEventListener("click", () => { toggleMuted(); showMute(); });
showMute();

const root = document.documentElement;
root.dataset.theme = localStorage.getItem("botsmith.theme") ?? "dark";
document.getElementById("theme").addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("botsmith.theme", root.dataset.theme);
});
// Keep a stray file drop from navigating away from the app.
for (const type of ["dragover", "drop"]) window.addEventListener(type, (e) => e.preventDefault());
window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); });
render();
startMotion(view);
