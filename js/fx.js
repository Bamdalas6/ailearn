// Mascot, sounds and confetti.
import * as game from "./game.js";
import { h } from "./dom.js";

// Byte, the robot guide. The markup is fixed; nothing from users goes into it.
export function mascot(mood = "happy", size = 96) {
  const mouth = {
    happy: '<path d="M38 66q12 10 24 0" fill="none" stroke="#15171a" stroke-width="4" stroke-linecap="round"/>',
    cheer: '<path d="M36 62q14 20 28 0z" fill="#15171a"/>',
    sad: '<path d="M38 70q12 -10 24 0" fill="none" stroke="#15171a" stroke-width="4" stroke-linecap="round"/>',
  }[mood];
  const holder = h("span", { className: `mascot ${mood}`, "aria-hidden": "true" });
  holder.innerHTML = `<svg viewBox="0 0 100 100" width="${size}" height="${size}">
    <line x1="50" y1="20" x2="50" y2="8" stroke="${game.outfit().color}" stroke-width="5"/>
    <circle cx="50" cy="8" r="6" fill="${game.outfit().color}"/>
    <rect x="4" y="46" width="12" height="22" rx="6" fill="${game.outfit().color}"/>
    <rect x="84" y="46" width="12" height="22" rx="6" fill="${game.outfit().color}"/>
    <rect x="12" y="20" width="76" height="70" rx="26" fill="${game.outfit().color}"/>
    <rect x="22" y="32" width="56" height="46" rx="18" fill="#fbfaf4"/>
    <circle cx="38" cy="50" r="6" fill="#15171a"/><circle cx="62" cy="50" r="6" fill="#15171a"/>
    ${mouth}</svg>`;
  return holder;
}

export const says = (mood, text, size = 84) =>
  h("div", { className: "says" }, mascot(mood, size), h("p", { className: "bubble" }, text));

const TUNES = {
  right: [[660, 0], [880, 0.09]],
  wrong: [[220, 0], [165, 0.12]],
  done: [[523, 0], [659, 0.1], [784, 0.2], [1047, 0.32]],
  coin: [[988, 0], [1319, 0.07]],
};

let audio;
export function sound(name) {
  if (game.isMuted()) return;
  try {
    audio ??= new AudioContext();
    audio.resume();
    for (const [frequency, delay] of TUNES[name]) {
      const tone = audio.createOscillator();
      const volume = audio.createGain();
      const start = audio.currentTime + delay;
      tone.type = "triangle";
      tone.frequency.value = frequency;
      volume.gain.setValueAtTime(0.12, start);
      volume.gain.exponentialRampToValueAtTime(0.001, start + 0.18);
      tone.connect(volume).connect(audio.destination);
      tone.start(start);
      tone.stop(start + 0.2);
    }
  } catch { /* sound is optional */ }
}

export function celebrate() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const layer = h("div", { className: "confetti", "aria-hidden": "true" });
  for (let i = 0; i < 70; i++) {
    layer.append(h("i", { style: `left:${Math.random() * 100}%;background:hsl(${Math.random() * 360} 80% 60%);animation-delay:${Math.random() * 0.5}s` }));
  }
  document.body.append(layer);
  setTimeout(() => layer.remove(), 3000);
}
