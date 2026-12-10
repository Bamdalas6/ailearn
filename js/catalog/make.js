// Compact course format used by the catalog files.
// lesson: [title, text, exercise, question, question]
// question: [prompt, correct option, wrong option, wrong option]
// project: [title, brief]

const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Moves the correct option to a position that depends on the question, so it isn't always first.
function question([q, right, ...wrong]) {
  const answer = [...q].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % (wrong.length + 1);
  const options = [...wrong];
  options.splice(answer, 0, right);
  return { q, options, answer };
}

const FIELDS = [
  { id: "plan", label: "Your goal", hint: "What are you making or solving, and for whom?" },
  { id: "prompt", label: "Your prompt or steps", hint: "What did you ask the AI, or what will you ask?" },
  { id: "check", label: "Your check", hint: "How did you verify or improve the result?" },
];

export const inCategory = (category) => (id, title, level, blurb, lessons, [projectTitle, brief]) => ({
  id,
  title,
  level,
  category,
  blurb,
  lessons: lessons.map(([lessonTitle, text, tryIt, ...questions]) => ({
    id: slug(lessonTitle),
    title: lessonTitle,
    minutes: 4,
    body: [text],
    tryIt,
    quiz: questions.map(question),
  })),
  project: { title: projectTitle, brief, fields: FIELDS },
});
