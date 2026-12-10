import { inCategory } from "./make.js";

const c = inCategory("Learning and teaching");

export default [
  c("ai-for-teachers", "AI for teachers", "Beginner", "Plan lessons and keep professional judgement.", [
    ["Lesson drafts", "State age group, goal and time. Adapt the draft to the learners you know.", "Draft a 40-minute lesson outline.",
      ["A lesson prompt should state:", "Age, goal and time", "Pupils' home addresses", "Nothing"],
      ["The draft should be:", "Adapted by the teacher", "Used unread", "Shown as fact"]],
    ["Materials", "Check examples and answer keys for errors and suitability.", "Verify an answer key.",
      ["Answer keys from AI:", "Need checking", "Are always right", "Replace marking rules"],
      ["Materials should be:", "Suitable for the learners", "Random", "Unreviewed"]],
    ["Student data", "Follow school policy and keep identifiable pupil information out of unapproved tools.", "Remove identifiers from a sample comment.",
      ["Pupil information should go into:", "Only approved tools", "Any app", "Public chats"],
      ["Which rules apply?", "School policy and law", "None", "Chatbot preference"]],
  ], ["Lesson pack", "Produce a checked lesson outline and activity."]),

  c("ai-language-learning", "Learning a language", "Beginner", "Practise conversation and get feedback.", [
    ["Conversation practice", "Set your level and a scenario, and ask for one turn at a time.", "Role-play ordering food.",
      ["For practice, ask for:", "One turn at a time", "The whole dialogue at once", "No replies"],
      ["Stating your level:", "Keeps it suitable", "Stops the chat", "Is irrelevant"]],
    ["Corrections", "Ask for the correction and a short reason. Confirm doubtful points in a good reference.", "Get two sentences corrected.",
      ["A helpful correction includes:", "A reason", "Only a sigh", "A new topic"],
      ["Doubtful grammar claims:", "Check a reference", "Memorise at once", "Ignore forever"]],
    ["Habit", "Short regular sessions help memory more than rare long ones for many learners.", "Schedule three short sessions.",
      ["A practical habit is:", "Short, regular practice", "One session a year", "Reading only the title"],
      ["Reviewing old words:", "Supports memory", "Erases them", "Is cheating"]],
  ], ["Two-week plan", "Plan daily practice with a scenario and review."]),

  c("ai-exam-prep", "Exam preparation", "Beginner", "Revise actively with AI.", [
    ["A revision plan", "Share the topics, date and weak areas, then adjust the plan to your real week.", "Make a one-week plan.",
      ["A plan should reflect:", "Your weak areas and time", "Only favourite topics", "Nothing"],
      ["Plans should be:", "Adjusted as you go", "Fixed forever", "Unrealistic"]],
    ["Active recall", "Answer questions from memory before looking. It reveals what you actually know.", "Do five questions without notes.",
      ["Active recall means:", "Retrieving from memory", "Rereading only", "Highlighting everything"],
      ["It reveals:", "Gaps", "Your future grade exactly", "Nothing"]],
    ["Mock answers", "Compare feedback with the official marking guidance, which AI may not know.", "Mark one answer against a rubric.",
      ["The authority on marking is:", "Official exam guidance", "The chatbot", "A guess"],
      ["AI feedback is:", "A second opinion", "The final grade", "Always wrong"]],
  ], ["Revision system", "Build a revision schedule with recall questions."]),

  c("ai-academic-writing", "Academic writing", "Intermediate", "Strengthen arguments with integrity.", [
    ["Thesis", "State your claim and ask what a critic would say.", "Write a one-sentence thesis.",
      ["A thesis is:", "A clear arguable claim", "A title page", "A list of fonts"],
      ["Asking for counterarguments:", "Strengthens the work", "Destroys it", "Is cheating always"]],
    ["Structure", "Each paragraph should advance one point supported by evidence.", "Outline three paragraphs.",
      ["A paragraph should:", "Advance one point with evidence", "Cover everything", "Avoid evidence"],
      ["An outline helps:", "Order the argument", "Hide the thesis", "Add citations by magic"]],
    ["Integrity", "Follow your institution's AI rules and cite only sources you have verified.", "Find your institution's rule.",
      ["Cite sources that:", "You have verified", "Sound right", "The AI invented"],
      ["AI rules are set by:", "Your institution or instructor", "No one", "The tool alone"]],
  ], ["Argument outline", "Create a thesis, counterargument and sourced outline."]),

  c("ai-reading", "Reading hard texts", "Beginner", "Understand dense material without skipping it.", [
    ["Preview", "Read headings and the introduction, then write what you expect to learn.", "Preview an article.",
      ["Previewing helps you:", "Form a map of the text", "Finish without reading", "Forget more"],
      ["Writing expectations:", "Focuses attention", "Spoils it", "Is useless"]],
    ["Asking questions", "Paste a passage you may share and ask about the part that confuses you, then reread.", "Ask about one difficult sentence.",
      ["After an explanation:", "Reread the original", "Skip the text", "Delete notes"],
      ["Best to ask about:", "The specific confusing part", "Everything vaguely", "Nothing"]],
    ["Own summary", "Summarise from memory and compare with the text.", "Write three sentences from memory.",
      ["Summarising from memory:", "Tests understanding", "Replaces reading", "Copies the author"],
      ["Compare your summary with:", "The original", "The cover", "Another topic"]],
  ], ["Reading notes", "Work through a challenging article and write your own summary."]),

  c("ai-public-speaking", "Public speaking practice", "Beginner", "Prepare, rehearse and handle questions.", [
    ["Message", "Choose three points the audience should remember.", "List your three points.",
      ["A memorable talk has:", "A few clear points", "Fifty equal points", "No point"],
      ["Points should suit:", "The audience", "Only the speaker", "Nobody"]],
    ["Rehearsal", "Practise aloud and time yourself. Ask AI to tighten wording, not to speak for you.", "Time a two-minute version.",
      ["Rehearsal should be:", "Aloud and timed", "Only silent", "Skipped"],
      ["AI can:", "Suggest tighter wording", "Feel your nerves", "Stand on stage"]],
    ["Questions", "Predict questions and practise saying when you don't know.", "Answer three likely questions.",
      ["If you don't know an answer:", "Say so and follow up", "Invent one", "Leave"],
      ["Predicting questions:", "Builds readiness", "Guarantees them", "Wastes time always"]],
  ], ["Three-point talk", "Prepare and rehearse a short talk."]),
];
