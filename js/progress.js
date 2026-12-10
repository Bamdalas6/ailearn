// Learner progress, kept in this browser.
import { COURSES } from "./courses.js";

const KEY = "aishelf.progress";
export const MIN_ANSWER = 40;

function load() {
  const empty = { passed: {}, projects: {}, certificates: {}, name: "" };
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return saved && typeof saved === "object" ? { ...empty, ...saved } : empty;
  } catch {
    return empty;
  }
}

export const progress = load();

export function saveProgress() {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}

const lessonKey = (course, lesson) => `${course.id}/${lesson.id}`;
export const isPassed = (course, lesson) => progress.passed[lessonKey(course, lesson)] === true;
export const markPassed = (course, lesson) => {
  progress.passed[lessonKey(course, lesson)] = true;
  return saveProgress();
};

export const projectState = (course) => (progress.projects[course.id] ??= { answers: {}, tested: false, done: false });

// Checks that work is complete. It can't judge quality.
export function projectChecks(course, bots) {
  const state = projectState(course);
  const written = (course.project.fields ?? []).map((f) => {
    const min = f.min ?? MIN_ANSWER;
    return { label: `${f.label}: at least ${min} characters`, ok: (state.answers[f.id] ?? "").trim().length >= min };
  });
  if (!course.project.bot) return written;
  const score = (b) => [b.persona, b.instructions, b.rules].filter((t) => t.trim().length >= 20).length + (b.docs.length ? 1 : 0);
  const best = [...bots].sort((a, b) => score(b) - score(a))[0];
  const filled = (key) => Boolean(best && best[key].trim().length >= 20);
  return [
    { label: "A bot with a personality", ok: filled("persona") },
    { label: "The same bot has a job", ok: filled("instructions") },
    { label: "The same bot has rules", ok: filled("rules") },
    { label: "The same bot has knowledge", ok: Boolean(best?.docs.length) },
    { label: "You tested it with your own questions", ok: state.tested },
    ...written,
  ];
}

export function courseStatus(course) {
  const passed = course.lessons.filter((l) => isPassed(course, l)).length;
  const done = projectState(course).done;
  const steps = course.lessons.length + 1;
  return {
    passed,
    projectDone: done,
    percent: Math.round(((passed + (done ? 1 : 0)) / steps) * 100),
    complete: passed === course.lessons.length && done,
  };
}

export const completedCount = () => COURSES.filter((c) => courseStatus(c).complete).length;

export function issueCertificate(course, name) {
  const existing = progress.certificates[course.id];
  progress.name = name;
  progress.certificates[course.id] = {
    name,
    date: existing?.date ?? new Date().toISOString().slice(0, 10),
    id: existing?.id ?? crypto.randomUUID().slice(0, 8).toUpperCase(),
  };
  saveProgress();
  return progress.certificates[course.id];
}
