import { q, lesson, field } from "./make.js";

export default {
  id: "ai-job-search",
  title: "Job search with AI",
  level: "Beginner",
  category: "Everyday life",
  depth: "In-depth",
  blurb: "Understand roles, write truthful applications and practise interviews.",
  lessons: [
    lesson("reading-adverts", "Reading a job advert", 7, {
      body: [
        "Start by understanding the role. Paste the advert and ask for the main duties, essential requirements and nice-to-haves in separate lists.",
        "Check the lists against the original. Summaries can promote a preference into a requirement or drop a deadline.",
        "Mark each requirement as met, partly met or not met, with your own evidence. You don't need to meet everything to apply, but you shouldn't pretend.",
        "Watch for warning signs such as requests for payment or bank details early on. Verify the employer through its official channels.",
      ],
      example: { label: "An evidence map", text: "Requirement           Status   My evidence\nCustomer service      met      two years at a pharmacy counter\nSpreadsheets          partly   kept stock lists\nSecond language       not met  -" },
      takeaways: ["Separate essentials.", "Map real evidence.", "Verify the employer."],
      tryIt: "Make an evidence map for one real or sample advert.",
      quiz: [
        q("An advert asks you to pay a fee to get the interview. What should you do?", "Treat it as a warning sign and verify independently", "Pay the fee quickly, since serious employers often use it to reserve interview places", "Send your bank PIN instead", "Upfront fees are a common scam signal."),
        q("You partly meet a requirement. How should you describe it?", "State honestly what you have done", "Claim to be an expert", "Copy the advert's wording as your history", "Accuracy protects you."),
        q("Why compare the AI's lists with the original advert?", "It may change or omit requirements", "Because job adverts stop being valid once an AI tool has produced a summary of them", "It increases your score", "Summaries can distort."),
        q("What is the evidence map for?", "Connecting each requirement to something you actually did", "Listing companies you dislike", "Replacing your CV with a table of hopes", "It grounds the application."),
      ],
    }),
    lesson("tailoring-a-cv", "Tailoring a CV", 8, {
      body: [
        "Give the AI your real experience and the requirements. Ask it to suggest which items to move up and how to word them clearly.",
        "Strong lines say what you did and what resulted. Use numbers only if they are true and you could explain them.",
        "Tell it to add nothing. Then compare every line with your notes, because wording can inflate \"helped with\" into \"led\".",
        "Remove sensitive details before pasting, such as ID numbers and your full address.",
      ],
      example: { label: "Honest improvement", text: "Notes:    answered customers, fixed the booking sheet\nGood:     Answered customer questions at the front desk and\n          corrected errors in the booking sheet.\nInflated: Led customer strategy and redesigned booking systems." },
      takeaways: ["Real experience only.", "Check for inflation.", "Strip sensitive data."],
      tryIt: "Rewrite three CV lines and underline any word you couldn't defend.",
      quiz: [
        q("The AI turned \"helped organise\" into \"directed\". What should you do?", "Change it back to what you really did", "Keep the stronger verb, because recruiters expect every line to sound like leadership", "Add a number to support it", "It overstates your role."),
        q("When should a CV include a number?", "When it is true and you can explain it", "In every single line, using a generous estimate wherever you did not keep a record", "Never under any circumstances", "Unsupported numbers can be exposed."),
        q("Which should you remove before pasting a CV into a chatbot?", "ID numbers and your home address", "Your job titles", "The skills you used", "They aren't needed for wording."),
        q("What instruction helps keep a CV truthful?", "Use only the experience I provide and add nothing", "Make me sound as senior and impressive as possible, filling gaps where that helps", "Fill any gaps convincingly", "It rules out invention."),
      ],
    }),
    lesson("cover-letters", "Cover letters that sound like you", 7, {
      body: [
        "Before asking for a draft, write two reasons this role interests you and one example showing you can do it.",
        "Ask for a short letter built on those points. Delete praise that could be sent to any employer.",
        "Verify anything it says about the organisation. An invented project or value is embarrassing in an interview.",
        "Follow the employer's instructions, including any rule about AI use in applications.",
      ],
      example: { label: "Generic versus specific", text: "Generic:  I am passionate about your innovative company.\nSpecific: I have used your clinic's booking line for my family,\n          and I'd like to help make that first call easier." },
      takeaways: ["Bring your own reasons.", "Verify company claims.", "Follow application rules."],
      tryIt: "Replace every generic sentence in a draft with a specific one or delete it.",
      quiz: [
        q("Which sentence is strongest?", "I ran the weekend stall for a year and handled the cash count", "I am a hardworking and dynamic team player", "Your company is the best company", "It is concrete and checkable."),
        q("The draft mentions an award the company won. What first?", "Confirm it from a reliable source", "Keep it near the top, because praising the company will matter more than being exact", "Move it to the first line unchecked", "It may be invented."),
        q("The employer forbids AI-written applications. What should you do?", "Follow the rule", "Use AI and hide it", "Submit two letters", "Their instructions apply."),
        q("What should you prepare before drafting?", "Your own reasons and an example", "A list of buzzwords", "Someone else's letter to copy", "Substance comes from you."),
      ],
    }),
    lesson("interview-practice", "Interview practice", 8, {
      body: [
        "Ask the AI to act as an interviewer for the role and ask one question at a time, with follow-ups.",
        "Answer aloud. A useful shape is situation, your action and result, using true examples.",
        "Ask for feedback on clarity and length. Don't memorise a script; practise the points so you can respond naturally.",
        "Prepare your own questions too. Using hidden AI help during a real interview can breach its rules and misrepresent you.",
      ],
      example: { label: "Situation, action, result", text: "Situation: two staff were off sick on a market day.\nAction:    I set up a queue list and told people the wait.\nResult:    everyone was served before closing." },
      takeaways: ["One question at a time.", "True stories, clear shape.", "Practise, don't script."],
      tryIt: "Answer five practice questions aloud and improve the weakest.",
      quiz: [
        q("Why practise answering aloud?", "It reveals length and clarity problems that typing hides", "Because the AI can only judge whether your answers are true when it hears you say them", "It guarantees the job", "Speaking is the real task."),
        q("Which answer shape is useful?", "Situation, what you did, and the result", "Opinion, complaint and apology", "A list of adjectives", "It gives concrete evidence."),
        q("You have no example for a question. What is best?", "Say so honestly and describe how you would approach it", "Invent a detailed and convincing story, since interviewers rarely check any examples", "Repeat the question until time ends", "Invented stories unravel."),
        q("Is secretly reading AI answers during a live interview a good idea?", "No, it can break rules and misrepresent you", "Yes, if the camera is angled well", "Yes, for hard questions only", "It deceives the employer."),
      ],
    }),
  ],
  project: {
    title: "A truthful application",
    brief: "Prepare one application. Leave out ID numbers and other sensitive details.",
    fields: [
      field("map", "Evidence map", "Key requirements and your real evidence."),
      field("cv", "CV lines", "Three tailored, defensible lines."),
      field("letter", "Letter core", "Your reasons and example, in your voice."),
      field("practice", "Interview practice", "A question, your answer and what you improved."),
    ],
  },
};
