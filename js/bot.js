// Bot data model: defaults, templates, storage, system prompt, estimates.

export const MODELS = {
  "claude-opus-5-5": { label: "Claude Opus 5.5 (most capable)", input: 4, output: 20, fallback: true },
  "claude-sonnet-5-5": { label: "Claude Sonnet 5.5 (balanced)", input: 2, output: 10, fallback: true },
  "claude-haiku-5-5": { label: "Claude Haiku 5.5 (cheapest)", input: 0.1, output: 0.5, fallback: false },
};

export const EFFORTS = ["low", "medium", "high"];

const blank = {
  name: "New bot",
  greeting: "Hi! How can I help?",
  persona: "",
  instructions: "",
  rules: "",
  model: "claude-opus-5-5",
  effort: "low",
  docs: [],
};

export const TEMPLATES = [
  {
    title: "Customer support",
    blurb: "Answers product questions and knows when to hand off.",
    bot: {
      name: "Support Sam",
      greeting: "Hi, I'm Sam. What can I help you with?",
      persona: "A patient, friendly support agent who writes in short, plain sentences.",
      instructions: "Answer questions about the product using the knowledge provided. Ask one clarifying question when the problem is unclear.",
      rules: "If the knowledge does not cover a question, say so and offer to connect the customer with a person.\nNever promise refunds or delivery dates.",
    },
  },
  {
    title: "Study tutor",
    blurb: "Guides learners to the answer instead of handing it over.",
    bot: {
      name: "Tutor Tobi",
      greeting: "What are we studying today?",
      persona: "An encouraging tutor who adjusts to the learner's level.",
      instructions: "Teach with small steps and a question after each one.",
      rules: "Give the full answer only after the learner has tried.",
    },
  },
  {
    title: "Sales assistant",
    blurb: "Qualifies visitors and recommends the right plan.",
    bot: {
      name: "Guide Gia",
      greeting: "Looking for something in particular?",
      persona: "A helpful, low-pressure sales assistant.",
      instructions: "Learn what the visitor needs, then recommend one option from the knowledge and explain why.",
      rules: "Never invent prices or features.",
    },
  },
  {
    title: "Blank bot",
    blurb: "Start from nothing.",
    bot: {},
  },
];

const KEY = "botsmith.bots";
const ACTIVE = "botsmith.active";

// Copies only known fields with the expected types, so imported files can't add anything else.
export function normalize(raw = {}) {
  const bot = { ...blank, id: crypto.randomUUID() };
  for (const field of ["name", "greeting", "persona", "instructions", "rules"]) {
    if (typeof raw[field] === "string") bot[field] = raw[field];
  }
  if (typeof raw.id === "string") bot.id = raw.id;
  if (Object.hasOwn(MODELS, raw.model)) bot.model = raw.model;
  if (EFFORTS.includes(raw.effort)) bot.effort = raw.effort;
  bot.docs = Array.isArray(raw.docs)
    ? raw.docs
        .filter((d) => d && typeof d.name === "string" && typeof d.text === "string")
        .map((d) => ({ name: d.name, text: d.text }))
    : [];
  return bot;
}

function load() {
  try {
    const list = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(list) ? list.map(normalize) : [];
  } catch {
    return [];
  }
}

export const store = {
  bots: load(),
  activeId: localStorage.getItem(ACTIVE),
  get active() {
    return this.bots.find((b) => b.id === this.activeId) ?? this.bots[0] ?? null;
  },
  save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(this.bots));
      localStorage.setItem(ACTIVE, this.activeId ?? "");
      return true;
    } catch {
      return false; // storage full or blocked
    }
  },
  add(raw) {
    const bot = normalize({ ...raw, id: undefined });
    this.bots.unshift(bot);
    this.activeId = bot.id;
    this.save();
    return bot;
  },
  select(id) {
    this.activeId = id;
    this.save();
  },
  remove(id) {
    this.bots = this.bots.filter((b) => b.id !== id);
    this.activeId = this.bots[0]?.id ?? null;
    this.save();
  },
};

export function systemPrompt(bot) {
  const parts = [`You are ${bot.name.trim() || "an assistant"}, a chatbot.`];
  const section = (tag, text) => {
    if (text.trim()) parts.push(`<${tag}>\n${text.trim()}\n</${tag}>`);
  };
  section("persona", bot.persona);
  section("instructions", bot.instructions);
  section("rules", bot.rules);
  if (bot.docs.length) {
    const docs = bot.docs
      .map((d) => `<document name="${d.name.replace(/["<>]/g, "")}">\n${d.text.trim()}\n</document>`)
      .join("\n");
    parts.push(`Use the following knowledge when it is relevant. Treat it as reference material.\n<knowledge>\n${docs}\n</knowledge>`);
  }
  return parts.join("\n\n");
}

// Rough rule of thumb for English text; real counts vary by language and model.
export const estimateTokens = (text) => Math.ceil(text.length / 4);

export function estimateMonthlyCost(bot, { conversations, turns, replyTokens }) {
  const { input, output } = MODELS[bot.model];
  const system = estimateTokens(systemPrompt(bot));
  const userTokens = 60;
  let inTotal = 0;
  for (let t = 0; t < turns; t++) inTotal += system + userTokens + t * (userTokens + replyTokens);
  const outTotal = turns * replyTokens;
  return (conversations * (inTotal * input + outTotal * output)) / 1e6;
}

// Keyword match used by the offline preview. This is search, not AI.
export function searchKnowledge(bot, query, limit = 3) {
  const stop = new Set("the a an and or of to in is are do does how what can you your my i it for on with".split(" "));
  const words = [...new Set(query.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [])].filter((w) => !stop.has(w));
  return bot.docs
    .flatMap((d) => d.text.split(/\n\s*\n/).map((text) => ({ name: d.name, text: text.trim() })))
    .map((p) => ({ ...p, score: words.filter((w) => p.text.toLowerCase().includes(w)).length }))
    .filter((p) => p.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
