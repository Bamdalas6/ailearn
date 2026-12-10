import { q, lesson, field } from "./make.js";

export default {
  id: "ai-at-work",
  title: "AI at work",
  level: "Beginner",
  category: "Work",
  depth: "In-depth",
  blurb: "Use AI for writing, meetings and routines while protecting accuracy and data.",
  lessons: [
    lesson("writing", "Drafting emails and documents", 8, {
      body: [
        "AI is good at turning rough notes into a first draft. The decisions stay with you: what you're asking, what you're promising and what you're refusing.",
        "Brief it with the reader, the one thing they should do, your notes and the tone. Ask it to mark gaps instead of filling them.",
        "Edit as a reviewer. Hunt for invented facts, commitments you didn't make, padding and phrases you would never say.",
        "Think about when not to use it. A sensitive apology or hard conversation may be better in your own words.",
        "For longer documents, ask for an outline first and fix its logic before any prose is written. Then draft section by section. It is far easier to move a bullet point than to untangle several pages that answer the wrong question.",
      ],
      example: { label: "A brief that guards against invention", text: "Draft an email to a client.\nPurpose: tell them delivery moves from Tuesday to Friday.\nNotes: supplier delay; we'll call on Thursday to confirm.\nDon't add compensation or reasons I haven't given.\nPut [CHECK] next to anything you're unsure of." },
      takeaways: ["You make the decisions.", "Ask for gaps to be marked.", "Review for invented commitments."],
      tryIt: "Draft a real, non-sensitive update from notes. Count what you had to correct.",
      quiz: [
        q("The draft offers the client a discount you never mentioned. What do you do?", "Take it out before sending, because nobody with the authority to offer it has agreed to it", "Send it as written, since the client will be pleased with the offer", "Keep it but shrink the font", "Sending it could commit your organisation."),
        q("Which instruction best reduces invented details?", "Mark anything missing instead of filling it in", "Fill any gaps with whatever sounds most reasonable for this client", "Make it as long as possible", "It gives a safe alternative to guessing."),
        q("What belongs in a drafting brief?", "Reader, desired action, notes and tone", "Only the subject line, so the model has freedom to decide the rest", "Your password and your current mood", "These shape a usable draft."),
        q("Which message may be better written without a draft from AI?", "A personal apology to a close colleague", "A routine reminder to the whole team about tomorrow's room booking", "A list of agenda headings", "Some messages need your own voice."),
      ],
    }),
    lesson("summaries", "Summaries and meeting notes", 7, {
      body: [
        "Ask for the summary you will use: decisions, actions with owners and dates, open questions and risks.",
        "Summaries can drop a condition, merge two people or turn a suggestion into a decision. Check consequential items against the source.",
        "Get permission before recording or transcribing, and follow your organisation's rules about where transcripts go.",
        "Send the record promptly and invite corrections.",
        "Long transcripts may exceed what a tool can consider at once, or details in the middle may get less attention. Split by agenda item, summarise each, then combine, and spot-check items from different parts of the source.",
      ],
      example: { label: "A structure that exposes gaps", text: "Decisions:\nActions (owner, date; write \"unassigned\" if none):\nOpen questions:\nThings suggested but not agreed:" },
      takeaways: ["Request a usable structure.", "Separate suggestions from decisions.", "Get consent and verify."],
      tryIt: "Summarise a document you may share using that structure, then check every item against the original.",
      quiz: [
        q("The notes say \"Sam will send it Monday\", but Sam only suggested someone could. What happened?", "Something that was only suggested has been recorded as though it were a firm commitment", "The summary kept Sam's exact words but placed them in the wrong order", "Nothing, notes are always exact", "This is a common summary error."),
        q("An action has no owner in the meeting. What should the notes say?", "That it's unassigned", "The name of whoever spoke the most, since they probably meant to do it", "Nothing about the action", "Showing the gap lets someone fix it."),
        q("What comes before recording a meeting?", "Getting consent from the people involved and checking what your organisation allows", "Telling attendees afterwards that a transcript now exists somewhere", "Deleting the agenda", "Recording affects other people."),
        q("Which items most need checking against the source?", "Deadlines, amounts and decisions", "The greetings and the small talk at the very start of the meeting", "The page margins", "Errors there have consequences."),
      ],
    }),
    lesson("company-rules", "Data, approval and rules", 7, {
      body: [
        "Know which tools are approved and what data may go into each. An account your company provides can have different terms from a personal one.",
        "Sort information before you paste: public, internal, confidential or personal. When unsure, treat it as more sensitive and ask.",
        "Placeholders and rounded figures often give enough for help with wording or structure.",
        "If you shared something you shouldn't have, report it quickly. Early reporting leaves more options.",
        "Other people's expectations matter even where a tool is allowed. A client contract may restrict where their information goes. If your work involves someone else's data, check what was promised to them as well as your internal policy.",
      ],
      example: { label: "Safer rewrite", text: "Instead of the real contract:\n\"Explain how a clause limiting liability usually works,\n and what questions I should ask our legal team.\"" },
      takeaways: ["Use approved tools.", "Classify before pasting.", "Report mistakes early."],
      tryIt: "List five kinds of information you handle and mark which may go into which tool. Note who can confirm.",
      quiz: [
        q("You're unsure whether a sales figure is confidential. What is best?", "Hold it back and ask", "Paste it in now and check afterwards whether that was permitted", "Assume numbers are always public", "Disclosure is hard to undo."),
        q("You pasted client data into an unapproved tool. What next?", "Report it promptly through the proper channel", "Delete the chat and say nothing, because the problem is then gone", "Paste more to bury it", "Quick reporting helps limit harm."),
        q("Can a personal account and a company account of one product handle data differently?", "Yes, so check the terms that apply", "No, the same product always applies identical data terms to everyone", "Only on holidays", "Plans and agreements differ."),
        q("What often lets you get help without exposing data?", "Asking general questions and swapping real names and figures for obvious placeholders", "Pasting the full real file but asking the tool to forget it afterwards", "Typing it in lower case", "Structure and wording rarely need real values."),
      ],
    }),
    lesson("improve-a-routine", "Improving a routine", 9, {
      body: [
        "Choose a repeated task with clear inputs and a result you can check. Write the current steps and time before changing anything.",
        "Add AI to one step, keep a human review where mistakes would matter and run it beside the old way for a while.",
        "Measure total time including checking and fixing, plus the errors that got through.",
        "Document the prompt, the review step and what to do when it fails, so a colleague could run it.",
        "Decide in advance what would make you stop: for example, errors reaching a customer, or checking taking longer than writing. Revisit the routine after a few weeks, because inputs and tools change.",
      ],
      example: { label: "Honest measurement", text: "Old way:  40 min writing\nNew way:   5 min prompting + 15 min checking and fixing\nSaving:   20 min, if error rate is no worse" },
      takeaways: ["Baseline first.", "Count checking time.", "Make it repeatable."],
      tryIt: "Time one routine both ways and record errors found in each.",
      quiz: [
        q("Drafting now takes 5 minutes instead of 40, but checking takes 30. What was saved?", "5 minutes", "35 minutes", "40 minutes", "40 minus 35 total."),
        q("Why record the old process first?", "So that you have a real starting point to compare the new way of working against later", "So you can show the new process is faster without measuring it", "To make it slower", "Without a baseline, gains are guesses."),
        q("Where should human review stay?", "Where a mistake would matter", "Only on the first run, because one good result shows it can be trusted", "Only on the page title", "One success doesn't prove reliability."),
        q("What makes a new routine usable by a colleague?", "A written prompt, review step and fallback", "A memory of roughly what you typed the last time it happened to work", "A secret password in the prompt", "Documentation makes it repeatable."),
      ],
    }),
  ],
  project: {
    title: "Improve one work routine",
    brief: "Redesign a weekly task with AI and measure the result. Don't include confidential details.",
    fields: [
      field("routine", "The routine today", "Steps, inputs and time taken."),
      field("prompt", "The new prompt and steps", "Where does AI fit, and what data goes in?"),
      field("review", "Review and fallback", "What is checked, by whom, and what if it fails?"),
      field("result", "Measured result", "Time including checking, errors and your decision."),
    ],
  },
};
