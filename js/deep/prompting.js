import { q, lesson, field } from "./make.js";

export default {
  id: "prompting",
  title: "Prompting",
  level: "Beginner",
  category: "Foundations",
  depth: "In-depth",
  blurb: "Brief AI clearly, shape the output, improve it and test prompts you reuse.",
  lessons: [
    lesson("give-context", "Give context and purpose", 7, {
      body: [
        "The model only works from what it is given plus its general training. It doesn't know your reader, your history or why the task matters unless you say.",
        "A useful brief covers the goal, the audience, the background and the constraints. Imagine handing the task to a capable new colleague on their first day: what would they need?",
        "Reasons help. \"Keep it short because people read this on their phones\" lets the model make sensible choices you didn't list. \"Keep it short\" alone leaves it guessing how short and why.",
        "More text is not automatically better. Include what changes the answer and leave out what doesn't.",
        "A common mistake is asking for the final result before the facts exist. If you haven't decided what you want from your landlord, ask the AI to list questions you should answer first, answer them, then request the draft.",
      ],
      example: { label: "Weak and strong", text: "Weak:\n\"Write an email to my landlord.\"\n\nStrong:\n\"Write a short email asking my landlord to fix a leaking kitchen\ntap. I reported it two weeks ago and have had no reply. I want a\nrepair date, and I want to stay on good terms. Polite but clear.\"" },
      takeaways: ["State goal, audience, background and limits.", "Explain why a constraint exists.", "Include what changes the answer."],
      tryIt: "Take a one-line prompt you've used. Add audience, purpose and one reason behind a constraint, then compare results.",
      quiz: [
        q("Which addition most improves \"Write a product description\"?", "The real details of the product and a description of the people who are likely to buy it", "A request to make it sound amazing, professional and very persuasive", "Several exclamation marks", "Facts and audience give the model something to work with."),
        q("Why explain the reason behind a constraint?", "It helps with cases your instruction didn't cover", "It guarantees that every fact in the reply has been checked for you", "It lets you skip describing the audience", "Reasons generalise better than bare rules."),
        q("Which detail should you leave out of a recipe request?", "The history of your phone", "The foods you're allergic to and anything else you can't eat", "How much time you have", "It doesn't change the answer."),
        q("The answer is generic. What is the likeliest cause?", "The prompt lacked specifics about your situation", "The model was not asked politely enough at the start of the message", "The reply needed more emojis", "Generic input tends to get generic output."),
      ],
    }),
    lesson("show-the-shape", "Shape the output", 8, {
      body: [
        "Say what you want back: format, length, tone, reading level and what to leave out. If another program or person will use the result, describe exactly what they need.",
        "Examples are powerful. The model may copy them closely, so say which qualities to imitate, and give more than one varied example if you don't want near copies.",
        "State what to do as well as what to avoid. \"Use everyday words and define any technical term\" is easier to follow than \"don't be complicated\".",
        "Separate your material from your instructions with clear labels or tags, especially when you paste long text.",
        "Match the shape to the use. A decision needs the recommendation first; a checklist needs one action per line; text going into a spreadsheet needs fixed columns. Picture where the answer will end up and describe that.",
      ],
      example: { label: "Instructions and material, kept apart", text: "Summarise the notes below for a busy manager.\nReturn: three bullets of decisions, then one line on risks.\nIf no risk is mentioned, write \"None noted\".\n\n<notes>\n...paste here...\n</notes>" },
      takeaways: ["Describe format and length.", "Label pasted material.", "Say what to do when information is missing."],
      tryIt: "Ask for one summary as bullets and as a table. Add an instruction for missing information and test it with notes that lack it.",
      quiz: [
        q("You gave one example and every result looks nearly identical to it. What helps?", "Say which qualities to copy and give varied examples", "Repeat that same example several more times so the pattern is clearer", "Remove the task description", "Variety shows what is essential."),
        q("Why tell the model what to do when information is missing?", "So it doesn't fill the gap with a guess", "So the reply is padded out to the same length even when notes are thin", "So the notes are saved", "An explicit way out reduces invention."),
        q("Why put pasted notes inside labelled tags?", "So that your instructions stay clearly separate from the material you want worked on", "So the model skips over the notes and relies on its own knowledge", "To stop the model reading them", "Clear boundaries reduce confusion."),
        q("Which instruction is easiest to follow?", "Use everyday words and define technical terms", "Don't be too complicated, too vague, too long or too strange", "Be better than last time", "It states a concrete positive behaviour."),
      ],
    }),
    lesson("iterate", "Improve through follow-ups", 6, {
      body: [
        "Treat the first answer as information about what your prompt communicated. If it missed, ask what you left unsaid.",
        "Give feedback that points at something: which part, what is wrong and what you want instead. \"Better\" gives no direction.",
        "Change one or two things at a time so you know what helped.",
        "Long chats can carry earlier mistakes forward. When a conversation drifts, start a new one and fold what you learned into the first message.",
        "You can also ask the model to explain how it read your request, or to ask you questions before rewriting. Misunderstandings often show up there. Treat its explanation as a clue, not a reliable account of why it answered as it did.",
      ],
      example: { label: "Useful feedback", text: "\"The second paragraph assumes readers know what a lease clause\nis. Explain it in one sentence, and cut the closing summary.\"" },
      takeaways: ["Point, explain, request.", "Change little by little.", "Restart when a chat drifts."],
      tryIt: "Take one answer through three rounds. Then write a single fresh prompt that gets the final result in one go.",
      quiz: [
        q("Which follow-up gives the best direction?", "Cut paragraph three and explain \"clause\" simply", "This still isn't what I had in mind, so please have another proper go", "Try harder please", "It names the part and the change."),
        q("A long chat keeps returning to an idea you rejected. What is a good fix?", "Start a fresh chat and state the decision you have already made right at the beginning", "Keep replying that you rejected it, in capital letters, until it stops", "Ask it to forget your whole goal", "A clean start drops the baggage."),
        q("Why change only one or two things per round?", "So you can tell what caused the improvement", "Because a model can only ever read one instruction in each message", "To make the chat longer", "It isolates cause and effect."),
        q("The result misses your audience. What should you check first?", "Whether the prompt ever actually described who the audience is and what they need", "Whether you asked the model firmly enough to try its very hardest", "Whether the reply has a title", "Misses often trace to missing information."),
      ],
    }),
    lesson("test-prompts", "Test prompts you reuse", 9, {
      body: [
        "A prompt you use once only needs to work once. A prompt you reuse, or build into a tool, should be tested.",
        "Collect a handful of realistic inputs, including awkward ones: empty, very long, off-topic and ambiguous. Write what good behaviour looks like for each.",
        "Run all of them after every change. A fix for one case can quietly break another.",
        "Results vary between runs and between models, so repeat important cases and retest when you switch model.",
        "Keep the prompt, the test cases and the results together, with the date and model used. When behaviour changes months later, that record shows whether the prompt, the input or the model is what changed.",
      ],
      example: { label: "A small test set for a summary prompt", text: "Input                      Good behaviour\nNormal meeting notes       Three decisions, one risk line\nNotes with no decisions    Says none were made\nEmpty input                Asks for the notes\nShopping list              Says these aren't meeting notes" },
      takeaways: ["Test awkward inputs.", "Define good behaviour first.", "Rerun after every change."],
      tryIt: "Write five test inputs for a prompt you reuse and record pass or fail for each.",
      quiz: [
        q("Which set tests a prompt best?", "Typical, empty, off-topic and unusually long inputs", "Five slightly reworded versions of the input that already works well", "Only the example you wrote the prompt for", "Variety exposes failures."),
        q("You fixed one failing case. What next?", "Run the whole set of cases again, including all the ones that passed before the change", "Check only that case again, since the others already passed earlier", "Delete the old cases", "Fixes can cause regressions."),
        q("You move the prompt to a different model. What should you do?", "Retest, since behaviour can differ", "Nothing, because a good prompt behaves identically on every model", "Remove the instructions", "Models respond differently."),
        q("What should empty input usually produce?", "A clear request for the missing material", "A plausible summary of what such notes would usually have contained", "A copy of the previous user's data", "Better to ask than invent."),
      ],
    }),
  ],
  project: {
    title: "A tested, reusable prompt",
    brief: "Write a prompt for something you do often and test it.",
    fields: [
      field("prompt", "Your full prompt", "Include goal, audience, background and constraints."),
      field("format", "Why it's shaped this way", "Explain your format choices and the missing-information rule."),
      field("tests", "Test cases and results", "At least three inputs, including an awkward one, with what happened."),
      field("changes", "What you changed", "What failed, and how did you fix it?"),
    ],
  },
};
