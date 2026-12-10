// Library, course, lesson, project and certificate pages.
import { COURSES, CATEGORIES, findCourse } from "./courses.js";
import { progress, saveProgress, projectState, projectChecks, courseStatus, completedCount, issueCertificate } from "./progress.js";
import { drawCertificate, SITE } from "./certificate.js";
import { store } from "./bot.js";
import { h, toast } from "./dom.js";
import { coursePath, celebrate, renderStatus } from "./play.js";
import { homePanel } from "./arcade.js";
import { rewardProject } from "./game.js";

const persist = () => {
  if (!saveProgress()) toast("Couldn't save: browser storage is full or blocked.");
};

const meter = (percent) => h("progress", { max: 100, value: percent, "aria-label": `${percent}% complete` });
const eyebrow = (text) => h("p", { className: "eyebrow" }, text);
const link = (href, text, primary = false) => h("a", { className: primary ? "btn primary" : "btn", href }, text);
const depthOf = (course) => course.depth ?? "Short course";
const notFound = () => h("div", { className: "card" }, h("h2", {}, "Page not found"), link("#/", "Back to the library", true));

function courseCard(course) {
  const status = courseStatus(course);
  return h("a", { className: "card course", href: `#/course/${course.id}` },
    eyebrow(`${course.category} · ${depthOf(course)}`),
    h("h3", {}, course.title),
    h("p", { className: "muted small" }, course.blurb),
    meter(status.percent),
    h("span", { className: "muted small" }, status.complete ? "Completed" : `${status.percent}% done`));
}

// Remembered while the page is open, so going back keeps the learner's place.
const filters = { query: "", category: "" };

export function libraryView() {
  const grid = h("div", { className: "grid" });
  const count = h("p", { className: "muted small", role: "status" });
  const chips = h("div", { className: "row chips" });
  const show = () => {
    const q = filters.query.trim().toLowerCase();
    const hits = COURSES.filter((c) => (!filters.category || c.category === filters.category) &&
      (!q || [c.title, c.blurb, c.category, ...c.lessons.map((l) => l.title)].join(" ").toLowerCase().includes(q)));
    grid.replaceChildren(...(hits.length ? hits.map(courseCard) : [h("p", { className: "muted" }, "No course matches that.")]));
    count.textContent = `Showing ${hits.length} of ${COURSES.length} courses`;
    chips.replaceChildren(...["", ...CATEGORIES].map((category) => h("button", {
      type: "button", className: `btn${filters.category === category ? " primary" : ""}`,
      "aria-pressed": String(filters.category === category),
      onclick: () => { filters.category = category; show(); },
    }, category || "All")));
  };
  show();
  const lessons = COURSES.reduce((n, c) => n + c.lessons.length, 0);
  const stat = (value, label) => h("div", { className: "card stat" }, h("strong", {}, String(value)), h("span", { className: "muted small" }, label));

  return h("div", { className: "stack" },
    h("section", {},
      eyebrow(`${SITE} · AI learning library`),
      h("h1", {}, "Learn AI.", h("br"), "Play to win."),
    ),
    homePanel(),
    h("div", { className: "stats" }, stat(COURSES.length, "courses"), stat(lessons, "lessons"), stat(completedCount(), "completed by you")),
    h("section", {},
      h("h2", {}, "Courses"),
      h("label", {}, "Search", h("input", { type: "search", value: filters.query, placeholder: "e.g. prompt, safety, chatbot", oninput: (e) => { filters.query = e.target.value; show(); } })),
      chips, count, grid));
}

export function courseView(courseId) {
  const course = findCourse(courseId);
  if (!course) return notFound();
  const status = courseStatus(course);

  return h("div", { className: "stack narrow" },
    h("div", {}, h("a", { className: "muted small", href: "#/" }, "← Library"),
      eyebrow(`${course.level} · ${depthOf(course)}`), h("h2", {}, course.title), h("p", { className: "muted" }, course.blurb), meter(status.percent)),
    coursePath(course));
}

export function projectView(courseId) {
  const course = findCourse(courseId);
  if (!course) return notFound();
  const { project } = course;
  const state = projectState(course);
  if (!state.done && courseStatus(course).passed < course.lessons.length) {
    return h("div", { className: "card narrow" }, h("h2", {}, "Project locked"),
      h("p", { className: "muted" }, "Finish every lesson in this course first."), link(`#/course/${course.id}`, "See the path", true));
  }
  const list = h("ul", { className: "checks" });
  const submit = h("button", { className: "btn primary", type: "button" });
  const after = h("div", { className: "row" });

  const refresh = () => {
    const checks = projectChecks(course, store.bots);
    list.replaceChildren(...checks.map((c) => h("li", { className: c.ok ? "ok" : "" }, `${c.ok ? "✓" : "○"} ${c.label}`)));
    submit.disabled = state.done || !checks.every((c) => c.ok);
    submit.textContent = state.done ? "Project complete" : "Mark project complete";
    after.replaceChildren(...(state.done ? [link(`#/certificate/${course.id}`, "Get your certificate", true)] : []));
  };
  submit.addEventListener("click", () => {
    state.done = true;
    persist();
    const xp = rewardProject(course.id);
    if (xp) { toast(`Project complete: +${xp} XP`); celebrate(); }
    renderStatus();
    refresh();
  });
  // Editing an answer reopens the project.
  const change = () => { state.done = false; persist(); refresh(); };

  const studio = project.bot && [
    h("div", { className: "row" }, link("#/studio", "Open the studio", true)),
    h("label", { className: "choice" },
      h("input", { type: "checkbox", checked: state.tested, onchange: (e) => { state.tested = e.target.checked; change(); } }),
      "I tested my bot with my own questions"),
  ];
  const written = (project.fields ?? []).map((f) => h("label", {}, f.label, h("span", {}, f.hint),
    h("textarea", { value: state.answers[f.id] ?? "", oninput: (e) => { state.answers[f.id] = e.target.value; change(); } })));
  refresh();

  return h("div", { className: "stack narrow" },
    h("div", {},
      h("a", { className: "muted small", href: `#/course/${course.id}` }, `← ${course.title}`),
      eyebrow("Project"), h("h2", {}, project.title), h("p", { className: "muted" }, project.brief)),
    h("section", { className: "card" }, studio, written),
    h("section", { className: "card" }, h("h3", {}, "Checklist"),
      h("p", { className: "muted small" }, "These checks confirm the work is filled in. They don't grade its quality."),
      list, h("div", { className: "row" }, submit, after)));
}

export function certificateView(courseId) {
  const course = findCourse(courseId);
  if (!course) return notFound();
  const status = courseStatus(course);
  if (!status.complete) {
    return h("div", { className: "card narrow" },
      h("h2", {}, "Certificate locked"),
      h("p", { className: "muted" }, `${course.title}: ${status.passed} of ${course.lessons.length} lessons passed, project ${status.projectDone ? "complete" : "not complete"}.`),
      link(`#/course/${course.id}`, "Continue the course", true));
  }

  const area = h("div", { className: "stack" });
  const show = (cert) => {
    const canvas = drawCertificate(course, cert);
    canvas.className = "certificate";
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", `Certificate of completion for ${cert.name}, ${course.title}`);
    const save = () => canvas.toBlob((blob) => {
      if (!blob) return toast("Couldn't create the image.");
      const url = URL.createObjectURL(blob);
      h("a", { href: url, download: `certificate-${course.id}.png` }).click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
    area.replaceChildren(canvas, h("div", { className: "row" }, h("button", { className: "btn primary", type: "button", onclick: save }, "Download PNG")));
  };

  const issued = progress.certificates[course.id];
  const name = h("input", { value: issued?.name ?? progress.name, maxLength: 60, required: true, autocomplete: "name" });
  if (issued) show(issued);

  return h("div", { className: "stack narrow" },
    h("div", {}, eyebrow("Certificate"), h("h2", {}, `You finished ${course.title}`)),
    h("form", { className: "card", onsubmit: (e) => {
      e.preventDefault();
      if (!name.value.trim()) return toast("Enter your name.");
      show(issueCertificate(course, name.value.trim()));
    } },
      h("label", {}, "Name on the certificate", name),
      h("button", { className: "btn primary" }, issued ? "Update name" : "Create certificate")),
    area);
}

export function certificatesView() {
  const started = COURSES.filter((c) => courseStatus(c).percent > 0 || progress.certificates[c.id]);
  return h("div", { className: "stack narrow" },
    h("div", {}, eyebrow("Certificates"), h("h2", {}, "Your certificates"),
      h("p", { className: "muted" }, "Finish every lesson and the project in a course to unlock its certificate.")),
    started.length
      ? h("section", { className: "card" }, started.map((c) => {
          const s = courseStatus(c);
          return h("a", { className: "doc", href: `#/certificate/${c.id}` },
            h("span", {}, c.title), h("span", { className: "muted small" }, progress.certificates[c.id] ? "Issued" : s.complete ? "Ready" : `${s.percent}% done`));
        }))
      : h("section", { className: "card" }, h("p", {}, "You haven't started a course yet."), link("#/", "Browse the library", true)));
}
