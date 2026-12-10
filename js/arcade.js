// Home panel, daily quests, gem shop and the speed round.
import { COURSES } from "./courses.js";
import { isPassed, courseStatus } from "./progress.js";
import * as game from "./game.js";
import { h, toast } from "./dom.js";
import { says, sound, celebrate } from "./fx.js";
import { renderStatus } from "./play.js";
import { deck as speedDeck, fromRow, SPEED_COUNT } from "./speed.js";

const eyebrow = (text) => h("p", { className: "eyebrow" }, text);
const link = (href, text, primary = false) => h("a", { className: primary ? "btn primary" : "btn", href }, text);

function questList(refresh) {
  return h("div", {}, game.quests().map((q) => h("div", { className: "quest" },
    h("span", { className: "quest-icon", "aria-hidden": "true" }, q.icon),
    h("div", { className: "quest-body" },
      h("strong", {}, q.name),
      h("progress", { max: q.target, value: q.value, "aria-label": `${q.value} of ${q.target}` })),
    q.claimed
      ? h("span", { className: "muted small" }, "Claimed ✓")
      : h("button", { className: `btn${q.done ? " primary" : ""}`, type: "button", disabled: !q.done, onclick: () => {
          const got = game.claimQuest(q.id);
          if (!got) return;
          sound("coin");
          celebrate();
          toast(`+${got} gems`);
          renderStatus();
          refresh();
        } }, `💎 ${q.gems}`))));
}

// The course the learner is partway through, or the first one not yet finished.
function nextCourse() {
  const open = COURSES.filter((c) => !courseStatus(c).complete);
  return open.find((c) => courseStatus(c).percent > 0) ?? open[0] ?? COURSES[0];
}

export function homePanel() {
  const root = h("div", { className: "home-panel" });
  const refresh = () => {
    const course = nextCourse();
    const lesson = course.lessons.find((l) => !isPassed(course, l));
    const run = game.streak();
    const greeting = game.todayXp() >= game.DAILY_GOAL ? "Daily goal smashed. Anything extra is a bonus!"
      : run > 0 ? `You're on a ${run} day streak. Let's keep it going!`
      : "Hi, I'm Byte. One short lesson starts your streak!";
    root.replaceChildren(
      says(game.todayXp() >= game.DAILY_GOAL ? "cheer" : "happy", greeting),
      h("section", { className: "card hero" },
        eyebrow(courseStatus(course).percent ? "Continue learning" : "Start learning"),
        h("h2", {}, course.title),
        h("p", { className: "muted" }, lesson ? `Next lesson: ${lesson.title}` : `Next: ${course.project.title}`),
        h("a", { className: "btn primary wide", href: lesson ? `#/lesson/${course.id}/${lesson.id}` : `#/project/${course.id}` }, courseStatus(course).percent ? "Continue" : "Start")),
      h("section", { className: "card" }, h("h3", {}, "Daily quests"), questList(refresh)));
  };
  refresh();
  return root;
}

export function questsView() {
  const root = h("div", { className: "stack narrow" });
  const refresh = () => root.replaceChildren(
    h("div", {}, eyebrow("Daily quests"), h("h2", {}, "Today's challenges"), h("p", { className: "muted" }, "New quests arrive at midnight. Claim your gems before then.")),
    h("section", { className: "card" }, questList(refresh)));
  refresh();
  return root;
}

export function shopView() {
  const root = h("div", { className: "stack narrow" });
  const act = (problem, done) => {
    if (problem) return toast(problem);
    sound("coin");
    toast(done);
    renderStatus();
    refresh();
  };
  const refresh = () => root.replaceChildren(
    h("div", {}, eyebrow("Shop"), h("h2", {}, `💎 ${game.gems()} gems`), h("p", { className: "muted" }, "Gems are earned by learning. They can't be bought with money.")),
    h("section", { className: "card" }, Object.entries(game.SHOP).map(([id, item]) => h("div", { className: "quest" },
      h("span", { className: "quest-icon", "aria-hidden": "true" }, item.icon),
      h("div", { className: "quest-body" }, h("strong", {}, item.name),
        h("span", { className: "muted small" }, id === "freeze" ? `${item.text} You hold ${game.freezes()}.` : item.text)),
      h("button", { className: "btn", type: "button", onclick: () => act(game.buy(id), `${item.name} bought`) }, `💎 ${item.price}`)))),
    says("happy", "Want to change my colour?"),
    h("div", { className: "grid" }, game.OUTFITS.map((o) => {
      const wearing = game.outfit().id === o.id;
      return h("div", { className: "card center" },
        h("span", { className: "swatch", style: `background:${o.color}` }),
        h("h3", {}, o.name),
        h("button", { className: `btn${wearing ? " primary" : ""}`, type: "button", disabled: wearing, onclick: () => act(game.wear(o.id), `Byte is now ${o.name}`) },
          wearing ? "Wearing" : game.owns(o.id) ? "Wear" : `💎 ${o.price}`));
    })));
  refresh();
  return root;
}

export function speedView() {
  const root = h("div", { className: "stack narrow" });

  const intro = () => root.replaceChildren(
    h("div", {}, eyebrow("Speed round"), h("h2", {}, `${game.SPEED_SECONDS} seconds. How many?`),
      h("p", { className: "muted" }, `Quick questions from a bank of ${SPEED_COUNT}, separate from the lesson quizzes. You see new ones first before any repeat. 1 XP per correct answer, up to ${game.SPEED_CAP} XP a day. No hearts lost.`)),
    says("happy", game.bestSpeed() ? `Your best score is ${game.bestSpeed()}. Beat it!` : "Ready? Answer as many as you can."),
    h("button", { className: "btn primary wide", type: "button", onclick: play }, "Start the clock"));

  function play() {
    const ends = Date.now() + game.SPEED_SECONDS * 1000;
    const deck = speedDeck(game.speedSeen());
    let score = 0;
    let over = false;
    const clock = h("strong", { className: "clock" });
    const tally = h("span", {}, "Score 0");
    const area = h("div", { className: "stack" });

    const ask = () => {
      // New questions come first; the bank only wraps round after all have been shown.
      const row = deck.shift();
      deck.push(row);
      const question = fromRow(row);
      game.rememberSpeed(question.id);
      let answered = false;
      const options = question.options.map((text, i) => h("button", { type: "button", className: "option", onclick: () => {
        if (answered || over) return;
        answered = true;
        const right = i === question.answer;
        options[question.answer].classList.add("right");
        if (right) { score++; tally.textContent = `Score ${score}`; }
        else options[i].classList.add("wrong");
        sound(right ? "right" : "wrong");
        // A wrong answer shows the right one a little longer.
        setTimeout(() => { if (!over && area.isConnected) ask(); }, right ? 350 : 1300);
      } }, text));
      area.replaceChildren(h("h2", {}, question.q), h("div", { className: "options" }, options));
    };

    const finish = () => {
      over = true;
      const result = game.rewardSpeed(score);
      renderStatus();
      sound("done");
      if (result.record && score > 0) celebrate();
      root.replaceChildren(h("div", { className: "card center" },
        says(score ? "cheer" : "sad", result.record && score ? "New record!" : "Time! Nice try."),
        h("h2", {}, `${score} correct`),
        h("p", {}, `+${result.xp} XP · best ${game.bestSpeed()}`),
        h("div", { className: "row centered" },
          h("button", { className: "btn primary", type: "button", onclick: play }, "Play again"),
          link("#/", "Home"))));
    };

    const tick = () => {
      // Leaving the page abandons the round.
      if (!root.isConnected) return clearInterval(timer);
      const left = Math.max(0, Math.ceil((ends - Date.now()) / 1000));
      clock.textContent = `⏱ ${left}s`;
      if (left === 0) { clearInterval(timer); finish(); }
    };

    root.replaceChildren(h("div", { className: "row spread" }, clock, tally), area);
    const timer = setInterval(tick, 250);
    clock.textContent = `⏱ ${game.SPEED_SECONDS}s`;
    ask();
  }

  intro();
  return root;
}
