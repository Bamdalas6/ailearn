// Game rules: XP, levels, streak, hearts, gems, quests, chests, shop and badges.
// Everything is stored with the learner's progress in this browser.
import { progress, saveProgress, isPassed, courseStatus } from "./progress.js";
import { COURSES } from "./courses.js";

export const MAX_HEARTS = 5;
export const HEART_MINUTES = 20;
export const DAILY_GOAL = 30;
export const SPEED_SECONDS = 60;
export const SPEED_CAP = 30;
export const XP = { lesson: 10, perfect: 5, practice: 3, project: 50 };
export const GEMS = { lesson: 5, perfect: 5 };

export const SHOP = {
  hearts: { price: 40, icon: "❤️", name: "Refill hearts", text: "Back to full hearts right now." },
  freeze: { price: 50, icon: "🧊", name: "Streak freeze", text: "Saves your streak if you miss a day. Hold up to 2." },
};
export const OUTFITS = [
  { id: "lime", name: "Lime", price: 0, color: "#b8f35a" },
  { id: "sky", name: "Sky", price: 60, color: "#6cd4ff" },
  { id: "sunset", name: "Sunset", price: 80, color: "#ff9a62" },
  { id: "grape", name: "Grape", price: 120, color: "#c49bff" },
];

const count = (n) => (Number.isFinite(n) && n > 0 ? Math.floor(n) : 0);
const object = (o) => (o && typeof o === "object" && !Array.isArray(o) ? o : {});

// Repairs anything missing or malformed in saved data.
function state() {
  const g = (progress.game ??= {});
  for (const key of ["xp", "perfect", "gems", "freezes", "best"]) g[key] = count(g[key]);
  for (const key of ["days", "frozen", "daily", "chests", "rewarded", "earned", "announced"]) g[key] = object(g[key]);
  g.hearts = Number.isInteger(g.hearts) ? Math.min(MAX_HEARTS, Math.max(0, g.hearts)) : MAX_HEARTS;
  g.heartsAt = Number.isFinite(g.heartsAt) ? g.heartsAt : Date.now();
  g.owned = Array.isArray(g.owned) ? g.owned : ["lime"];
  g.outfit = OUTFITS.some((o) => o.id === g.outfit) ? g.outfit : "lime";
  g.speedSeen = Array.isArray(g.speedSeen) ? g.speedSeen.filter((id) => typeof id === "string").slice(-120) : [];
  g.muted = g.muted === true;
  return g;
}

// Calendar day in the learner's own time zone.
function dayKey(date = new Date()) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

const daysAgo = (n) => {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() - n);
  return dayKey(d);
};

// If days were missed and there are enough freezes to cover all of them, spend them.
export function settleStreak() {
  const g = state();
  const missed = [];
  for (let back = 1; back <= g.freezes + 1; back++) {
    const day = daysAgo(back);
    if (g.days[day] || g.frozen[day]) {
      if (!missed.length) return 0;
      for (const d of missed) g.frozen[d] = true;
      g.freezes -= missed.length;
      saveProgress();
      return missed.length;
    }
    missed.push(day);
  }
  return 0;
}

// A streak stays alive until a whole unprotected day is missed. Frozen days don't add to it.
export function streak() {
  const { days, frozen } = state();
  let back = days[daysAgo(0)] ? 0 : 1;
  let length = 0;
  while (days[daysAgo(back)] || frozen[daysAgo(back)]) {
    if (days[daysAgo(back)]) length++;
    back++;
  }
  return length;
}

export const lastWeek = () =>
  [6, 5, 4, 3, 2, 1, 0].map((n) => ({ day: daysAgo(n), xp: count(state().days[daysAgo(n)]), frozen: Boolean(state().frozen[daysAgo(n)]) }));

export function hearts() {
  const g = state();
  const now = Date.now();
  const step = HEART_MINUTES * 60_000;
  if (g.hearts >= MAX_HEARTS || g.heartsAt > now) g.heartsAt = now;
  const regained = Math.floor((now - g.heartsAt) / step);
  if (regained > 0) {
    g.hearts = Math.min(MAX_HEARTS, g.hearts + regained);
    g.heartsAt += regained * step;
    saveProgress();
  }
  const minutes = g.hearts >= MAX_HEARTS ? 0 : Math.ceil((g.heartsAt + step - now) / 60_000);
  return { count: g.hearts, minutes };
}

export function loseHeart() {
  hearts();
  const g = state();
  g.hearts = Math.max(0, g.hearts - 1);
  saveProgress();
}

export function gainHeart() {
  hearts();
  const g = state();
  g.hearts = Math.min(MAX_HEARTS, g.hearts + 1);
  saveProgress();
}

// Level n needs 50 more XP than level n-1 did.
export function level(xp = state().xp) {
  let number = 1;
  let floor = 0;
  let size = 100;
  while (xp >= floor + size) {
    floor += size;
    size += 50;
    number++;
  }
  return { number, into: xp - floor, size };
}

export const totalXp = () => state().xp;
export const todayXp = () => count(state().days[dayKey()]);
export const gems = () => state().gems;
export const freezes = () => state().freezes;
export const bestSpeed = () => state().best;
export const speedSeen = () => state().speedSeen;
// Remember which speed questions were shown so the next rounds start with new ones.
export function rememberSpeed(id) {
  const g = state();
  g.speedSeen = [...g.speedSeen.filter((x) => x !== id), id].slice(-120);
  saveProgress();
}
export const isMuted = () => state().muted;
export const toggleMuted = () => { const g = state(); g.muted = !g.muted; saveProgress(); return g.muted; };

// Today's counters, used by the daily quests.
function today() {
  const g = state();
  const key = dayKey();
  const t = object(g.daily[key]);
  for (const field of ["lessons", "perfect", "combo", "speed", "speedXp"]) t[field] = count(t[field]);
  t.claimed = Array.isArray(t.claimed) ? t.claimed : [];
  g.daily = { [key]: t };
  return t;
}

function addXp(amount) {
  const g = state();
  if (amount <= 0) return;
  g.xp += amount;
  g.days[dayKey()] = todayXp() + amount;
}

export function recordCombo(length) {
  const t = today();
  if (length > t.combo) { t.combo = length; saveProgress(); }
}

// Call after a lesson is finished. `repeat` means it had been passed before.
export function rewardLesson({ perfect, repeat }) {
  const xp = repeat ? XP.practice : XP.lesson + (perfect ? XP.perfect : 0);
  const earned = repeat ? 0 : GEMS.lesson + (perfect ? GEMS.perfect : 0);
  const t = today();
  t.lessons++;
  if (perfect) { t.perfect++; state().perfect++; }
  addXp(xp);
  state().gems += earned;
  if (repeat) gainHeart();
  saveProgress();
  return { xp, gems: earned };
}

// A course project pays out only once, even if it is edited and completed again.
export function rewardProject(courseId) {
  const g = state();
  if (g.rewarded[courseId]) return 0;
  g.rewarded[courseId] = true;
  addXp(XP.project);
  g.gems += 20;
  saveProgress();
  return XP.project;
}

export function rewardSpeed(score) {
  const g = state();
  const t = today();
  const xp = Math.max(0, Math.min(score, SPEED_CAP - t.speedXp));
  t.speed++;
  t.speedXp += xp;
  addXp(xp);
  const record = score > g.best;
  if (record) g.best = score;
  saveProgress();
  return { xp, record };
}

const QUEST_POOL = [
  { id: "xp", icon: "⭐", name: "Earn 30 XP", target: 30, gems: 15, value: () => todayXp() },
  { id: "lessons", icon: "📘", name: "Finish 2 lessons", target: 2, gems: 15, value: (t) => t.lessons },
  { id: "combo", icon: "🔥", name: "Get 4 right in a row", target: 4, gems: 10, value: (t) => t.combo },
  { id: "perfect", icon: "🎯", name: "Finish a lesson with no mistakes", target: 1, gems: 20, value: (t) => t.perfect },
  { id: "speed", icon: "⏱️", name: "Play a speed round", target: 1, gems: 10, value: (t) => t.speed },
];

// Three quests a day, chosen by the date.
export function quests() {
  const t = today();
  const start = [...dayKey()].reduce((n, c) => n + c.charCodeAt(0), 0);
  // The speed round needs a passed lesson, so it isn't offered to brand new learners.
  const pool = QUEST_POOL.filter((q) => q.id !== "speed" || lessonCount() > 0);
  return [0, 1, 2].map((i) => {
    const q = pool[(start + i) % pool.length];
    const value = Math.min(q.value(t), q.target);
    return { ...q, value, done: value >= q.target, claimed: t.claimed.includes(q.id) };
  });
}

export function claimQuest(id) {
  const quest = quests().find((q) => q.id === id);
  if (!quest || !quest.done || quest.claimed) return 0;
  today().claimed.push(id);
  state().gems += quest.gems;
  saveProgress();
  return quest.gems;
}

export const chestOpened = (key) => Boolean(state().chests[key]);

export function openChest(key) {
  const g = state();
  if (g.chests[key]) return 0;
  g.chests[key] = true;
  const amount = 15 + Math.floor(Math.random() * 16);
  g.gems += amount;
  saveProgress();
  return amount;
}

export function buy(item) {
  const g = state();
  const product = SHOP[item];
  if (!product) return "That item doesn't exist.";
  if (item === "hearts" && hearts().count >= MAX_HEARTS) return "Your hearts are already full.";
  if (item === "freeze" && g.freezes >= 2) return "You already hold 2 freezes.";
  if (g.gems < product.price) return "Not enough gems yet.";
  g.gems -= product.price;
  if (item === "hearts") g.hearts = MAX_HEARTS;
  else g.freezes++;
  saveProgress();
  return "";
}

export const outfit = () => OUTFITS.find((o) => o.id === state().outfit);
export const owns = (id) => state().owned.includes(id);

export function wear(id) {
  const g = state();
  const item = OUTFITS.find((o) => o.id === id);
  if (!item) return "That colour doesn't exist.";
  if (!g.owned.includes(id)) {
    if (g.gems < item.price) return "Not enough gems yet.";
    g.gems -= item.price;
    g.owned.push(id);
  }
  g.outfit = id;
  saveProgress();
  return "";
}

const lessonCount = () => COURSES.reduce((n, c) => n + c.lessons.filter((l) => isPassed(c, l)).length, 0);

export function badges() {
  const g = state();
  const lessons = lessonCount();
  const courses = COURSES.filter((c) => courseStatus(c).complete).length;
  const certificates = Object.keys(progress.certificates).length;
  const run = streak();
  const list = [
    ["🌱", "First step", "Finish one lesson", lessons, 1],
    ["📚", "Bookworm", "Finish 10 lessons", lessons, 10],
    ["🧠", "Scholar", "Finish 40 lessons", lessons, 40],
    ["🎯", "Sharpshooter", "5 lessons with no mistakes", g.perfect, 5],
    ["🔥", "On a roll", "3-day streak", run, 3],
    ["⚡", "Unstoppable", "7-day streak", run, 7],
    ["⭐", "Rising star", "Earn 250 XP", g.xp, 250],
    ["⏱️", "Quick thinker", "Score 10 in a speed round", g.best, 10],
    ["🏆", "Course champion", "Complete a course", courses, 1],
    ["🎓", "Graduate", "Create 3 certificates", certificates, 3],
  ];
  return list.map(([icon, name, goal, value, target]) => {
    // Once earned, a badge stays, even if a streak later ends.
    if (value >= target) g.earned[name] = true;
    const earned = Boolean(g.earned[name]);
    return { icon, name, goal, earned, value: earned ? target : value, target };
  });
}

// Badges earned since the last time this was asked.
export function newBadges() {
  const g = state();
  const fresh = badges().filter((b) => b.earned && !g.announced[b.name]);
  for (const b of fresh) g.announced[b.name] = true;
  saveProgress();
  return fresh;
}
