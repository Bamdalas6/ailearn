// Format for in-depth courses.
// q(question, correct option, wrong option, wrong option, explanation shown for a right answer)

export function q(prompt, right, wrong1, wrong2, why) {
  const answer = [...prompt].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % 3;
  const options = [wrong1, wrong2];
  options.splice(answer, 0, right);
  return { q: prompt, options, answer, why };
}

export const lesson = (id, title, minutes, { body, example, takeaways, tryIt, quiz }) =>
  ({ id, title, minutes, body, example, takeaways, tryIt, quiz });

export const field = (id, label, hint) => ({ id, label, hint, min: 120 });
