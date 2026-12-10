// Course list. In-depth courses live in ./deep, short ones in ./catalog.
// In each quiz question, `answer` is the index of the correct option.
import deepBasics from "./deep/basics.js";
import deepPrompting from "./deep/prompting.js";
import deepChatbot from "./deep/chatbot.js";
import deepWork from "./deep/work.js";
import deepCoding from "./deep/coding.js";
import deepStudy from "./deep/study.js";
import deepImages from "./deep/images.js";
import deepMistakes from "./deep/mistakes.js";
import deepJobs from "./deep/jobs.js";
import foundations from "./catalog/foundations.js";
import work from "./catalog/work.js";
import business from "./catalog/business.js";
import creative from "./catalog/creative.js";
import tech from "./catalog/tech.js";
import learning from "./catalog/learning.js";
import life from "./catalog/life.js";

export const COURSES = [
  deepBasics, deepPrompting, deepChatbot, deepWork, deepCoding, deepStudy, deepImages, deepMistakes, deepJobs,
  ...foundations, ...work, ...business, ...creative, ...tech, ...learning, ...life,
];

export const CATEGORIES = [...new Set(COURSES.map((c) => c.category))];

export const findCourse = (id) => COURSES.find((c) => c.id === id);
