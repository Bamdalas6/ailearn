import { q, lesson, field } from "./make.js";

export default {
  id: "study-with-ai",
  title: "Study with AI",
  level: "Beginner",
  category: "Learning and teaching",
  depth: "In-depth",
  blurb: "Use AI as a tutor that helps you think, practise and remember.",
  lessons: [
    lesson("explain", "Getting explanations that stick", 7, {
      body: [
        "A good explanation starts from what you already know. Tell the AI your level, what makes sense so far and the exact point where you lose the thread.",
        "Ask for one idea at a time, with a concrete example. If an analogy helps, also ask where the analogy breaks down, because every comparison is wrong somewhere.",
        "Then close the explanation and say the idea back in your own words. Ask the AI to point out what is missing or mistaken. The effort of explaining shows gaps that reading hides.",
        "Compare important points with your textbook or course notes. A clear explanation can still be a wrong one.",
      ],
      example: { label: "A request that finds the gap", text: "\"I understand that plants make food from light. I don't get why\nthey also need oxygen. Explain just that, with one example, then\nask me a question to check I followed.\"" },
      takeaways: ["Say where you're stuck.", "Explain it back.", "Check against course material."],
      tryIt: "Pick one confusing idea. Get an explanation, then write it in your own words and ask for gaps.",
      quiz: [
        q("Which request is most likely to help you?", "Saying what you understand and the exact step that confuses you", "Asking for a complete overview of the whole subject so that nothing could possibly be missed", "Asking it to be clever", "Locating the gap lets the explanation target it."),
        q("Why ask where an analogy breaks down?", "Comparisons mislead at some point, and you need to know where", "A longer analogy with more detail is always a more accurate description of the real thing", "Analogies are never useful", "Knowing the limits prevents wrong conclusions."),
        q("What best shows whether you understood?", "Explaining it back without looking", "Rereading the explanation twice until every sentence in it feels familiar and comfortable", "Saving the chat", "Producing it yourself exposes gaps."),
        q("The AI's explanation disagrees with your textbook. What now?", "Check carefully and ask your teacher if it stays unclear", "Assume the newer text from the AI wins", "Ignore both", "Resolve conflicts with reliable sources."),
      ],
    }),
    lesson("practice", "Practice that builds memory", 8, {
      body: [
        "Rereading feels productive but often leaves weak memory. Pulling an answer out of your head, called retrieval practice, tends to help more.",
        "Ask the AI to quiz you one question at a time and wait. Answer before you see anything else, even if you are unsure.",
        "Spread practice over several days and mix topics. Returning to something after a gap is harder, and that effort is useful.",
        "Keep a list of the questions you missed and test those again later. Double-check any marking that looks odd, especially calculations.",
      ],
      example: { label: "A quiz instruction", text: "\"Quiz me on these notes. One question at a time. Don't show the\nanswer until I reply. If I'm wrong, give a hint first. At the end,\nlist the topics I missed.\"" },
      takeaways: ["Answer before looking.", "Space and mix practice.", "Revisit misses."],
      tryIt: "Do a five-question quiz today and repeat the missed ones in two days.",
      quiz: [
        q("Which is retrieval practice?", "Answering from memory before checking", "Rereading the highlighted parts of the chapter slowly until they all look familiar to you", "Copying a summary neatly", "It requires recall."),
        q("Why ask the AI to wait before giving answers?", "So you make the effort of recalling first", "So the model has more time to work out which answer you would most like to receive", "So the answers change", "Seeing the answer removes the practice."),
        q("You have six days before a test. Which plan is better?", "Short sessions on several days, mixing topics", "One very long session on the final evening, when all of the material will be freshest", "Reading the contents page daily", "Spacing and mixing usually help retention."),
        q("What should happen to questions you got wrong?", "Note them and test yourself on them again later", "Delete them so the score looks better", "Memorise only the question numbers", "Misses show where to work."),
      ],
    }),
    lesson("feedback", "Feedback on your own work", 8, {
      body: [
        "Write your own attempt first. Feedback on your work teaches you; a finished answer from the AI mostly teaches you what the AI writes.",
        "Give the task and any marking criteria. Ask for two strengths, the most important problem and a question that helps you fix it.",
        "Tell it not to rewrite your work. Otherwise it may quietly replace your ideas and voice.",
        "Treat feedback as one opinion. It may miss what your instructor values, or praise weak work. Decide what to change and why.",
      ],
      example: { label: "Feedback without a rewrite", text: "\"Here is my paragraph and the marking criteria. Don't rewrite it.\nTell me the biggest weakness and ask me one question that would\nhelp me improve it.\"" },
      takeaways: ["Attempt first.", "Ask for guidance, not replacement.", "You decide the changes."],
      tryIt: "Get feedback on a paragraph you wrote, revise it yourself and compare the two versions.",
      quiz: [
        q("What should come before asking for feedback?", "Your own attempt", "The AI's model answer", "A final grade", "Feedback needs something of yours."),
        q("Why say \"don't rewrite it\"?", "So the ideas and the revision remain your own work", "So that the reply is shorter and takes you much less time to read through carefully", "So the reply is always one word", "Rewrites take over the learning."),
        q("The AI praises your essay highly. What does that guarantee?", "Nothing about your grade", "A top mark", "That no errors exist", "It is one fallible opinion."),
        q("What makes feedback more relevant?", "Sharing the task and marking criteria", "Hiding the question", "Asking for compliments only", "Criteria anchor the comments."),
      ],
    }),
    lesson("honesty", "Honest use", 7, {
      body: [
        "Rules differ between schools, courses and even assignments. Check before using AI on anything graded, and ask when the rule is unclear.",
        "Submitting AI writing as your own where it isn't allowed is misconduct. It also leaves you without the skill the task was meant to build.",
        "Where help is allowed, say how you used it. Keep your drafts and notes so you can show your process.",
        "A useful test: could you explain and defend every part of what you hand in, without the chat open?",
      ],
      example: { label: "A short use statement", text: "\"I used an AI tool to quiz me and to point out an unclear paragraph.\nI wrote and revised the text myself and checked the sources.\"" },
      takeaways: ["Check the rule first.", "Disclose permitted help.", "Be able to defend your work."],
      tryIt: "Write a use statement for a recent piece of work, even if it says you used no AI.",
      quiz: [
        q("The assignment says nothing about AI. What is the safest step?", "Ask the instructor before using it", "Assume that anything the instructions do not mention must be allowed for this assignment", "Use it and delete the chat", "Asking avoids a wrong assumption."),
        q("What is a good test of your own understanding?", "Whether you can explain your work without the chat", "Whether the finished piece is longer and more polished than the work you usually hand in", "Whether it was finished quickly", "Ownership means you can defend it."),
        q("Why keep drafts and notes?", "They show how your work developed", "They raise the word count", "They hide the sources", "Process evidence supports honesty."),
        q("AI help is allowed with disclosure. What do you do?", "Say what you used it for", "Leave it unmentioned, since permission was already given and nobody needs to hear more", "Claim you used none", "Disclosure was the condition."),
      ],
    }),
  ],
  project: {
    title: "Your study system",
    brief: "Use AI to learn one real topic over at least two sessions.",
    fields: [
      field("topic", "Topic and goal", "What do you want to be able to do?"),
      field("method", "What you did", "Explanations, quizzing and feedback: what did you ask?"),
      field("missed", "What you got wrong", "Which gaps appeared, and what did you do about them?"),
      field("honesty", "Honest use", "Which rules apply, and how would you disclose your use?"),
    ],
  },
};
