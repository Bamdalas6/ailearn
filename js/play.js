// Game screens: the status bar, the course path, the one-question lesson player and the progress page.
import { findCourse } from "./courses.js";
import { isPassed, markPassed, courseStatus, progress, saveProgress } from "./progress.js";
import * as game from "./game.js";
import { h, toast } from "./dom.js";
import { says, sound, celebrate } from "./fx.js";
export { celebrate };

const eyebrow = (text) => h("p", { className: "eyebrow" }, text);
const link = (href, text, primary = false) => h("a", { className: primary ? "btn primary" : "btn", href }, text);
const bar = (value, max, label) => h("progress", { max, value: Math.min(value, max), "aria-label": label });

export function renderStatus() {
  const heart = game.hearts();
  const level = game.level();
  const today = game.todayXp();
  const chip = (icon, text, title, href = "#/progress") => h("a", { className: "chip", href, title }, h("span", { "aria-hidden": "true" }, icon), ` ${text}`);
  document.getElementById("status").replaceChildren(
    chip("🔥", `${game.streak()} day streak`, "Days in a row that you earned XP"),
    chip("⭐", `Level ${level.number} · ${game.totalXp()} XP`, "Experience points"),
    chip("❤️", `${heart.count}/${game.MAX_HEARTS} hearts`, heart.minutes ? `Next heart in ${heart.minutes} min` : "Hearts full"),
    chip("🎯", today >= game.DAILY_GOAL ? "Daily goal done" : `${today}/${game.DAILY_GOAL} XP today`, "Daily goal", "#/quests"),
    chip("💎", `${game.gems()} gems`, "Spend gems in the shop", "#/shop"));
}

// Lessons open one after another.
export const isUnlocked = (course, index) =>
  index === 0 || isPassed(course, course.lessons[index]) || isPassed(course, course.lessons[index - 1]);

export function coursePath(course) {
  const status = courseStatus(course);
  const allPassed = status.passed === course.lessons.length;
  const nodes = [
    ...course.lessons.map((l, i) => ({
      title: l.title, meta: `${l.minutes} min`, icon: "★", href: `#/lesson/${course.id}/${l.id}`,
      done: isPassed(course, l), open: isUnlocked(course, i),
    })),
    { title: `Project: ${course.project.title}`, meta: `+${game.XP.project} XP`, icon: "🛠", href: `#/project/${course.id}`, done: status.projectDone, open: allPassed || status.projectDone },
    { title: "Certificate", meta: status.complete ? "Ready" : "Finish the path", icon: "🎓", href: `#/certificate/${course.id}`, done: Boolean(progress.certificates[course.id]), open: status.complete },
  ];
  // A chest sits after every second lesson.
  for (let after = Math.min(2, course.lessons.length); after <= course.lessons.length; after += 2) {
    const key = `${course.id}:${after}`;
    const at = nodes.findIndex((n) => n.href === `#/lesson/${course.id}/${course.lessons[after - 1].id}`);
    nodes.splice(at + 1, 0, { chest: key, title: "Treasure chest", done: game.chestOpened(key), open: course.lessons.slice(0, after).every((l) => isPassed(course, l)) });
  }
  const current = nodes.findIndex((n) => n.open && !n.done);
  const chest = (n) => {
    const face = n.done ? "📭" : "🎁";
    const meta = h("span", { className: "muted small" }, n.done ? "Opened" : n.open ? "Tap to open" : "Pass the lessons above");
    if (!n.open || n.done) return [h("span", { className: `node chest ${n.done ? "done" : "locked"}`, role: "img", "aria-label": `Treasure chest, ${n.done ? "opened" : "locked"}` }, face), h("strong", {}, n.title), meta];
    const button = h("button", { type: "button", className: "node chest open wiggle", "aria-label": "Open treasure chest", onclick: () => {
      const got = game.openChest(n.chest);
      if (!got) return;
      sound("coin");
      celebrate();
      toast(`+${got} gems`);
      button.textContent = "📭";
      button.className = "node chest done";
      button.disabled = true;
      meta.textContent = `+${got} gems`;
      renderStatus();
    } }, face);
    return [button, h("strong", {}, n.title), meta];
  };
  return h("ol", { className: "path" }, nodes.map((n, i) => {
    const state = n.done ? "done" : n.open ? "open" : "locked";
    const face = n.done ? "✓" : n.open ? n.icon : "🔒";
    const label = `${n.title}, ${n.done ? "completed" : n.open ? "available" : "locked"}`;
    const shift = `--shift:${[0, 56, 84, 56, 0, -56, -84, -56][i % 8]}px`;
    const marker = i === current && h("span", { className: "start" }, n.chest ? "Reward!" : "Start here");
    if (n.chest) return h("li", { style: shift }, marker, chest(n));
    return h("li", { style: shift },
      marker,
      n.open
        ? h("a", { className: `node ${state}`, href: n.href, "aria-label": label }, face)
        : h("span", { className: `node ${state}`, role: "img", "aria-label": label }, face),
      h("strong", {}, n.title),
      h("span", { className: "muted small" }, n.meta));
  }));
}

export function lessonView(courseId, lessonId) {
  const course = findCourse(courseId);
  const index = course?.lessons.findIndex((l) => l.id === lessonId) ?? -1;
  if (index < 0) return h("div", { className: "card" }, h("h2", {}, "Page not found"), link("#/", "Back to the library", true));
  const lesson = course.lessons[index];
  const back = h("a", { className: "muted small", href: `#/course/${course.id}` }, `← ${course.title}`);
  if (!isUnlocked(course, index)) {
    return h("div", { className: "card narrow" }, h("h2", {}, "Lesson locked"),
      h("p", { className: "muted" }, "Finish the lesson before this one first."), link(`#/course/${course.id}`, "See the path", true));
  }

  const repeat = isPassed(course, lesson);
  const next = course.lessons[index + 1];
  const root = h("article", { className: "stack narrow" });
  const show = (...children) => {
    root.replaceChildren(...children.filter(Boolean));
    renderStatus();
    window.scrollTo(0, 0);
    root.querySelector("[data-focus]")?.focus();
  };
  const heading = (text) => h("h2", { tabIndex: -1, "data-focus": "" }, text);

  // Practising a passed lesson is always allowed, and is how hearts are earned back.
  const outOfHearts = () => !repeat && game.hearts().count === 0;
  const rest = () => {
    const practice = course.lessons.find((l) => isPassed(course, l));
    show(back, h("div", { className: "card center" },
      says("sad", "Oh no, we're out of hearts!", 100),
      heading("Out of hearts"),
      h("p", { className: "muted" }, `Your next heart arrives in ${game.hearts().minutes} min. You can also earn one now by practising a lesson you've passed.`),
      h("div", { className: "row centered" },
        practice ? link(`#/lesson/${course.id}/${practice.id}`, "Practise to earn a heart", true) : h("button", { className: "btn primary", type: "button", onclick: () => { game.gainHeart(); toast("Review the lesson, then try again."); read(); } }, "Review the lesson for a heart"),
        link("#/shop", "Refill in the shop"),
        link("#/", "Back to the library"))));
  };

  const read = () => show(
    h("div", {}, back,
      eyebrow(`Lesson ${index + 1} of ${course.lessons.length} · ${lesson.minutes} min${repeat ? " · practice" : ""}`),
      heading(lesson.title),
      ...lesson.body.map((p) => h("p", {}, p))),
    lesson.example && h("section", {}, h("h3", {}, lesson.example.label), h("pre", {}, lesson.example.text)),
    lesson.takeaways && h("section", { className: "card" }, h("h3", {}, "Remember"), h("ul", {}, lesson.takeaways.map((t) => h("li", {}, t)))),
    h("section", { className: "card" }, h("h3", {}, "Try it"), h("p", {}, lesson.tryIt), course.project.bot && link("#/studio", "Open the studio")),
    h("button", { className: "btn primary wide", type: "button", onclick: () => (outOfHearts() ? rest() : quiz()) }, `Start quiz · ${lesson.quiz.length} questions`));

  function quiz() {
    // A missed question goes to the back of the line until it is answered correctly.
    const queue = [...lesson.quiz];
    let solved = 0;
    let mistakes = 0;
    let combo = 0;

    const ask = () => {
      const question = queue[0];
      let choice = null;
      let checked = false;
      const lives = h("span", {}, repeat ? "Practice" : `❤️ ${game.hearts().count}`);
      const feedback = h("div", { className: "verdict", role: "status" });
      const action = h("button", { className: "btn primary wide", type: "button", disabled: true }, "Check");
      const options = question.options.map((text, i) => h("button", {
        type: "button", className: "option", "aria-pressed": "false",
        onclick: () => {
          if (checked) return;
          choice = i;
          options.forEach((o, j) => { o.classList.toggle("picked", j === i); o.setAttribute("aria-pressed", String(j === i)); });
          action.disabled = false;
        },
      }, text));

      action.addEventListener("click", () => {
        if (checked) {
          if (!queue.length) return finish(mistakes);
          return outOfHearts() ? rest() : ask();
        }
        checked = true;
        queue.shift();
        const right = choice === question.answer;
        options.forEach((o, i) => {
          o.disabled = true;
          if (i === question.answer) o.classList.add("right");
          else if (i === choice) o.classList.add("wrong");
        });
        sound(right ? "right" : "wrong");
        if (right) {
          solved++;
          combo++;
          game.recordCombo(combo);
        } else {
          combo = 0;
          mistakes++;
          queue.push(question);
          if (!repeat) {
            game.loseHeart();
            lives.textContent = `❤️ ${game.hearts().count}`;
          }
          renderStatus();
        }
        feedback.className = `verdict ${right ? "good" : "bad"}`;
        const text = right
          ? `${combo >= 3 ? `\u{1F525} ${combo} in a row!` : "Correct!"} ${question.why ?? ""}`
          : `Not quite. The answer is: ${question.options[question.answer]}. You'll see this one again.`;
        feedback.replaceChildren(says(right ? (combo >= 3 ? "cheer" : "happy") : "sad", text, 52));
        action.textContent = "Continue";
        action.focus();
      });

      show(
        h("div", { className: "row quiz-top" },
          h("a", { className: "ghost", href: `#/course/${course.id}`, "aria-label": "Leave the quiz" }, "✕"),
          bar(solved, lesson.quiz.length, `${solved} of ${lesson.quiz.length} correct`),
          lives),
        heading(question.q),
        h("div", { className: "options" }, options),
        feedback,
        action);
    };
    ask();
  }

  function finish(mistakes) {
    const wasStreak = game.streak();
    if (!markPassed(course, lesson)) toast("Couldn't save your progress.");
    const reward = game.rewardLesson({ perfect: mistakes === 0, repeat });
    const badges = game.newBadges();
    const ready = game.quests().filter((q) => q.done && !q.claimed).length;
    celebrate();
    sound("done");
    const stat = (value, label) => h("div", { className: "card stat" }, h("strong", {}, value), h("span", { className: "muted small" }, label));
    show(h("div", { className: "card center" },
      says("cheer", mistakes === 0 ? "Flawless! You're amazing." : "You did it! Every miss taught you something.", 110),
      heading(mistakes === 0 ? "Perfect lesson!" : "Lesson complete!"),
      h("div", { className: "stats" }, stat(`+${reward.xp}`, "XP"), stat(`\u{1F48E} ${reward.gems}`, "gems"), stat(`\u{1F525} ${game.streak()}`, "day streak")),
      h("p", { className: "muted small" }, `${mistakes} ${mistakes === 1 ? "mistake" : "mistakes"}`),
      game.streak() > wasStreak && h("p", {}, "Streak extended. Come back tomorrow to keep it going."),
      repeat && h("p", { className: "muted" }, "Practice earns a heart back."),
      badges.map((b) => h("p", { className: "unlock" }, `${b.icon} Badge unlocked: ${b.name}`)),
      ready > 0 && h("p", {}, h("a", { href: "#/quests" }, `${ready} quest reward${ready > 1 ? "s" : ""} ready to claim`)),
      h("div", { className: "row centered" },
        next ? link(`#/lesson/${course.id}/${next.id}`, "Next lesson", true) : link(`#/project/${course.id}`, "Go to the project", true),
        link(`#/course/${course.id}`, "Back to the path"))));
  }

  // Keys 1-3 pick an answer, Enter checks or continues.
  root.addEventListener("keydown", (e) => {
    const options = root.querySelectorAll(".option");
    if (!options.length || e.repeat) return;
    if (/^[1-9]$/.test(e.key)) options[Number(e.key) - 1]?.click();
    else if (e.key === "Enter" && !e.target.closest("a, button:not(.option), .option:not(.picked):not(:disabled)")) {
      e.preventDefault();
      root.querySelector("button.wide")?.click();
    }
  });

  read();
  return root;
}

export function progressView() {
  const level = game.level();
  const week = game.lastWeek();
  const top = Math.max(game.DAILY_GOAL, ...week.map((d) => d.xp));
  const earned = game.badges();
  saveProgress();
  const stat = (value, label) => h("div", { className: "card stat" }, h("strong", {}, value), h("span", { className: "muted small" }, label));
  return h("div", { className: "stack narrow" },
    h("div", {}, eyebrow("Your progress"), h("h2", {}, `Level ${level.number}`),
      bar(level.into, level.size, "Progress to the next level"),
      h("p", { className: "muted small" }, `${level.size - level.into} XP to level ${level.number + 1}`)),
    h("div", { className: "stats" }, stat(`🔥 ${game.streak()}`, "day streak"), stat(`⭐ ${game.totalXp()}`, "total XP"), stat(`❤️ ${game.hearts().count}`, "hearts")),
    h("section", { className: "card" }, h("h3", {}, "Last 7 days"),
      h("ul", { className: "week" }, week.map((d) => h("li", { title: `${d.day}: ${d.xp} XP` },
        h("span", { className: "small" }, String(d.xp)),
        h("i", { className: d.xp >= game.DAILY_GOAL ? "met" : d.frozen ? "frozen" : "", style: `height:${Math.round((d.xp / top) * 80) + 4}px` }),
        h("span", { className: "muted small" }, new Date(`${d.day}T12:00`).toLocaleDateString(undefined, { weekday: "short" })))))),
    h("p", { className: "muted small" }, `Streak freezes held: ${game.freezes()} \u00b7 Best speed round: ${game.bestSpeed()}`),
    h("section", {}, h("h3", {}, "Badges"),
      h("div", { className: "grid" }, earned.map((b) => h("div", { className: `card center badge${b.earned ? "" : " off"}` },
        h("p", { className: "big", "aria-hidden": "true" }, b.icon),
        h("h3", {}, b.name),
        h("p", { className: "muted small" }, b.earned ? "Earned" : `${b.goal} (${Math.min(b.value, b.target)}/${b.target})`))))));
}
