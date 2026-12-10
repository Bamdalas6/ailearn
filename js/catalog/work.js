import { inCategory } from "./make.js";

const c = inCategory("Work");

export default [
  c("ai-email", "Email with AI", "Beginner", "Write and reply faster without sounding like a machine.", [
    ["Replying well", "Paste the message you're answering, say your decision and the tone. The AI shouldn't decide what you agree to.", "Draft a polite reply that declines a request.",
      ["Who should decide what you agree to?", "You", "The AI", "Chance"],
      ["A good reply prompt includes:", "The message, your decision and tone", "Only 'reply'", "Your bank PIN"]],
    ["Tone control", "Name the relationship and tone, such as warm but brief. Compare two versions before choosing.", "Get a formal and a casual version of one message.",
      ["To adjust tone, you should:", "Describe the relationship and tone", "Use more fonts", "Send both"],
      ["Comparing versions helps you:", "Choose what fits", "Avoid reading", "Lose the draft"]],
    ["Final check", "Confirm names, dates, amounts and promises before sending.", "Check a draft for any promise you didn't intend.",
      ["Before sending, verify:", "Names, dates and amounts", "Only the greeting", "Nothing"],
      ["An invented commitment in a draft should be:", "Removed", "Kept", "Bolded"]],
  ], ["Reply kit", "Create reusable prompts for three kinds of email you often get."]),

  c("ai-meetings", "Better meetings", "Beginner", "Agendas, notes and follow-ups with AI.", [
    ["Agendas", "Give the goal, attendees' roles and time available, and ask for an agenda with timings.", "Draft a 30-minute agenda for a real topic.",
      ["A useful agenda prompt states:", "Goal, roles and time", "Only the room", "Nothing"],
      ["Timings help to:", "Keep the meeting on track", "Make it endless", "Remove the goal"]],
    ["Notes", "Ask for decisions, actions, owners and open questions as separate lists. Correct them while memory is fresh.", "Turn rough notes into those four lists.",
      ["Action items should include:", "An owner", "A joke", "A password"],
      ["When should notes be checked?", "Soon after the meeting", "Next year", "Never"]],
    ["Follow-up", "A short recap with next steps prevents confusion. Tell people if AI helped produce the record and invite corrections.", "Write a five-line recap.",
      ["A recap should contain:", "Next steps", "Gossip", "Every word spoken"],
      ["Why invite corrections?", "Records can be wrong", "To fill inboxes", "AI is never wrong"]],
  ], ["Meeting pack", "Build an agenda, notes template and follow-up for one recurring meeting."]),

  c("ai-spreadsheets", "Spreadsheets with AI", "Beginner", "Formulas, cleanup and checks.", [
    ["Asking for formulas", "Describe your columns, give two sample rows and say what result you expect. Name your spreadsheet app.", "Ask for a formula that totals sales by month.",
      ["What helps get a correct formula?", "Column names and sample rows", "Only 'fix it'", "A screenshot of your desk"],
      ["Why name the app?", "Functions differ between apps", "To advertise", "It doesn't matter ever"]],
    ["Testing formulas", "Try the formula on a few rows you can calculate by hand, including blanks.", "Verify one formula manually.",
      ["How do you test a formula?", "Compare with a hand calculation", "Trust it", "Hide the column"],
      ["Which edge case matters?", "Blank cells", "Font colour", "File name"]],
    ["Cleaning data", "Ask for a repeatable method for duplicates and inconsistent formats, and keep an untouched copy of the original.", "List three kinds of mess in a table you use.",
      ["Before cleaning data you should:", "Keep a copy of the original", "Delete the original", "Print it"],
      ["A repeatable method is better because:", "You can rerun and check it", "It is secret", "It is slower on purpose"]],
  ], ["Tidy a sheet", "Clean a sample spreadsheet and document your formulas."]),

  c("ai-presentations", "Presentations with AI", "Beginner", "Shape a story, then support it with slides.", [
    ["Story first", "Decide what the audience should know or do, then ask for an outline that leads there.", "State your talk's point in one sentence.",
      ["Start a presentation by deciding:", "The main message", "The transition effects", "The file size"],
      ["An outline should:", "Lead to the goal", "List every fact", "Avoid the point"]],
    ["Lean slides", "One idea per slide is easy to follow. Ask the AI to cut words and suggest a visual.", "Reduce a crowded slide to one idea.",
      ["A clear slide usually has:", "One main idea", "Ten paragraphs", "No purpose"],
      ["AI can help by:", "Cutting excess words", "Reading minds", "Attending for you"]],
    ["Rehearsal", "Ask the AI to play a sceptical listener and pose hard questions. Verify any figures you present.", "Prepare answers to three tough questions.",
      ["To rehearse, ask the AI to:", "Pose tough questions", "Praise everything", "Delete slides"],
      ["Figures on slides must be:", "Verified", "Rounded to taste", "Invented"]],
  ], ["Five-slide talk", "Outline a five-slide presentation and rehearse questions."]),

  c("ai-project-management", "Planning projects", "Intermediate", "Break down work and spot risks.", [
    ["Breaking work down", "Describe the outcome and constraints, then ask for tasks and dependencies. Your team knows what is missing.", "Break a small event into tasks.",
      ["A task plan prompt needs:", "Outcome and constraints", "Only a date", "A password"],
      ["Who should review the task list?", "People who do the work", "No one", "A stranger"]],
    ["Risks", "Ask what could go wrong, then rate likelihood and impact yourself and assign an owner.", "List five risks for a current plan.",
      ["Each significant risk should have:", "An owner", "A song", "No action"],
      ["Who judges likelihood?", "You, using real knowledge", "A coin", "Nobody"]],
    ["Status updates", "Give facts and ask for a short update showing progress, blockers and decisions needed. Don't let the draft soften bad news.", "Write an honest three-part update.",
      ["A status update should show:", "Progress, blockers and decisions", "Only good news", "Nothing specific"],
      ["Bad news should be:", "Stated clearly", "Hidden", "Replaced with jargon"]],
  ], ["Project one-pager", "Plan a small project with tasks, risks and an update template."]),

  c("ai-customer-support", "AI in customer support", "Intermediate", "Help customers faster and know when to hand off.", [
    ["Good answers", "Base replies on approved help content. If the content doesn't cover it, say so.", "Write an approved answer to a common question.",
      ["Support replies should be based on:", "Approved information", "Guesses", "Rumours"],
      ["Unknown answer?", "Say so and escalate", "Invent one", "Close the ticket"]],
    ["Handoff", "Set clear triggers for a human, such as complaints, refunds, safety issues or a direct request.", "List your handoff triggers.",
      ["A customer asks for a person. You should:", "Provide a route to one", "Refuse forever", "Loop the menu"],
      ["A safety issue should:", "Go to a human promptly", "Wait a month", "Be ignored"]],
    ["Measuring", "Check whether problems are actually solved, not only how fast the chat ends. Review failed conversations.", "Pick two measures of real help.",
      ["A better measure than speed alone is:", "Whether the problem was solved", "Message length", "Emoji count"],
      ["Why review failures?", "To improve answers", "To blame customers", "To delete evidence"]],
  ], ["Support playbook", "Write answers, handoff rules and measures for one product."]),

  c("ai-hr", "AI in hiring and HR", "Intermediate", "Use help carefully where people's livelihoods are involved.", [
    ["Job descriptions", "Ask for plain language and separate must-haves from nice-to-haves. Remove wording that could discourage good applicants.", "Rewrite a job advert in plain language.",
      ["A clear advert separates:", "Essential and optional skills", "Fonts and colours", "Nothing"],
      ["Why check wording?", "It may deter good applicants", "To make it longer", "To hide the role"]],
    ["Screening risks", "Automated screening can be unfair, and laws about it differ by place. Keep human review and get qualified advice.", "Find out who in your organisation approves hiring tools.",
      ["Should AI alone reject candidates?", "No, keep human review", "Yes, silently", "Only on Fridays"],
      ["Rules on AI hiring:", "Vary by location", "Never exist", "Are identical everywhere"]],
    ["Confidential records", "Employee information is sensitive. Use only approved tools and the minimum necessary data.", "List data an HR prompt doesn't need.",
      ["Employee data in AI tools should be:", "Minimal and approved", "Complete and public", "Shared widely"],
      ["A performance record belongs in:", "Only approved systems", "Any free chatbot", "Social media"]],
  ], ["Fair hiring aid", "Draft an advert and a human-reviewed screening checklist."]),

  c("ai-research", "Research with AI", "Intermediate", "Scope questions and keep sources honest.", [
    ["Sharpening questions", "Ask the AI to narrow a broad topic into answerable questions, then pick one that matters to you.", "Turn a broad interest into one question.",
      ["A good research question is:", "Specific and answerable", "As broad as possible", "Secret"],
      ["AI can help to:", "Narrow a topic", "Replace all evidence", "Guarantee truth"]],
    ["Finding sources", "Treat suggested references as leads. Confirm each exists and read it before citing.", "Verify two suggested references.",
      ["A suggested reference should be:", "Confirmed and read", "Cited unseen", "Edited to fit"],
      ["Why?", "References can be invented", "Libraries are closed", "Citations don't matter"]],
    ["Synthesis", "Compare what sources say, where they disagree and how strong the evidence is.", "Make a table of two sources' claims.",
      ["Good synthesis shows:", "Agreement and disagreement", "Only one side", "No sources"],
      ["Evidence strength should be:", "Considered", "Ignored", "Assumed equal"]],
  ], ["Mini review", "Answer a focused question using sources you have checked."]),

  c("ai-translation", "Translation and languages at work", "Beginner", "Communicate across languages with care.", [
    ["Giving context", "Say the audience, region and formality. The same word can need different translations.", "Translate a greeting for a client and a friend.",
      ["Translation improves when you state:", "Audience and formality", "Your shoe size", "Nothing"],
      ["Regional differences:", "Can change the right wording", "Never matter", "Only affect numbers"]],
    ["Checking meaning", "Back-translation can reveal problems but can also miss them. A fluent speaker is the better check.", "Back-translate a short paragraph.",
      ["The strongest check is:", "A fluent human reviewer", "Word count", "Back-translation alone"],
      ["Back-translation:", "Helps but can miss errors", "Proves perfection", "Is useless always"]],
    ["High stakes", "Legal, medical and safety texts call for qualified translators.", "Identify a document where you'd hire a professional.",
      ["A medical consent form needs:", "A qualified translator", "A quick guess", "No translation"],
      ["Why?", "Errors can cause real harm", "AI cannot output text", "It is only style"]],
  ], ["Bilingual message", "Prepare and verify a short notice in two languages."]),
];
