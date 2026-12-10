import { q, lesson, field } from "./make.js";

export default {
  id: "ai-basics",
  title: "AI basics",
  level: "Beginner",
  category: "Foundations",
  depth: "In-depth",
  blurb: "How chatbots work, where they help, where they fail and how to use them responsibly.",
  lessons: [
    lesson("what-is-a-model", "What a language model does", 7, {
      body: [
        "A language model is a program trained on a very large amount of text. Given some text, it estimates what is likely to come next and produces it one small piece at a time. Those pieces are called tokens: whole words, parts of words or punctuation.",
        "Training is the stage where the model is adjusted using that text. Using the finished model to produce a reply is called inference. Chatting with it doesn't retrain it on the spot, although some services keep chats and may use them later, depending on their settings and terms.",
        "A chatbot is a model placed inside a conversation. Each time you send a message, the app gives the model the earlier turns along with the new one. That is why it can follow up on what you said. Some apps also add saved memories, search results or files to that input.",
        "The model usually isn't fetching a stored answer. It composes a new one, with some variation, so the same question can come back worded differently. Because it aims at likely text, a fluent answer and a true answer are not guaranteed to be the same thing.",
      ],
      example: { label: "One conversation, seen from the model", text: "Turn 1  You: Suggest a name for my cat.\n        AI:  How about Pepper?\nTurn 2  You: Something shorter.\n\nOn turn 2 the app sends all of this to the model. Without turn 1,\n\"Something shorter\" would make no sense." },
      takeaways: ["Models produce text piece by piece.", "Context comes from what is sent with your message.", "Fluent is not the same as correct."],
      tryIt: "Ask the same open question in two new chats. Note what stays the same and what changes. Then ask a follow-up that only makes sense in context.",
      quiz: [
        q("You say \"make it shorter\" and the chatbot shortens its last reply. Why does that work?", "The earlier turns are sent to the model with your new message", "The model permanently learned your preference for short replies just then", "A person reads the chat and edits the reply", "The app includes the conversation so far, so \"it\" can be resolved."),
        q("Two new chats give differently worded answers to one question. What is the likeliest reason?", "Replies are generated fresh and include some variation", "Each chat searches a different private database of prepared answers", "The first chat used up the stored answer", "Generation involves some variation."),
        q("What is inference?", "Using an already trained model to produce a reply to the input it has just been given", "Permanently adjusting a model by feeding it large amounts of training text", "Checking a reply against a source", "Training builds the model; inference uses it."),
        q("A reply is detailed, confident and well written. What does that tell you about accuracy?", "Not enough; it still needs checking where it matters", "It is probably accurate, since models only write confidently when sure", "It is accurate if it includes numbers", "Style is not evidence."),
      ],
    }),
    lesson("strengths-and-limits", "Strengths, limits and checking", 9, {
      body: [
        "AI is often strong at work where you can judge the result yourself: drafting, rewriting, summarising material you provide, brainstorming, explaining a concept and helping with code you can run.",
        "It is riskier when you can't easily tell whether the answer is right. A model may invent names, quotes, references, figures or product features. This is often called hallucination.",
        "A model's built-in knowledge stops at some point in time. Unless the tool searches or you supply the document, it may not know recent changes. It also knows nothing about your situation beyond what it has been given.",
        "Match your checking to the stakes. For a birthday message, a read-through is enough. For a dosage, a contract term or a figure in a report, go to a reliable primary source or a qualified person. Asking the same model \"are you sure?\" is not an independent check.",
      ],
      example: { label: "Turning a claim into a check", text: "AI says: \"A 2019 study found that 73% of teams ...\"\n\n1. Find the study itself, not another summary of it.\n2. Confirm it exists, and note who ran it.\n3. Read what the 73% measures.\n4. If you can't confirm it, leave it out." },
      takeaways: ["Prefer tasks whose results you can judge.", "Check in proportion to what's at stake.", "Verify outside the chat."],
      tryIt: "Ask for three facts about a subject you know well, with sources. Check each source and mark it confirmed, wrong or unverifiable.",
      quiz: [
        q("Which task carries the least risk from an AI error?", "Brainstorming a list of party themes that you will then look over and choose from yourself", "Copying a medicine dose from the reply because it sounds clinical and precise", "Citing a court case you haven't looked up", "You judge each idea, and a weak one costs little."),
        q("The AI gives a source with an author, title and year. What next?", "Find it and confirm it says what's claimed", "Use it as given, since an author, title and year show it was looked up", "Ask the same chat whether it's real", "Detailed references can still be invented."),
        q("You ask about a rule that changed last month. What is the safest approach?", "Check the current official text", "Trust the reply if it mentions a recent year and sounds confident about it", "Rephrase until two replies agree", "Built-in knowledge may be out of date."),
        q("Why isn't asking \"are you sure?\" enough?", "The same model can repeat or reverse an error with equal confidence", "Asking that always forces the model to change its answer to the opposite one", "It always makes the model refuse", "Verification needs an independent source."),
      ],
    }),
    lesson("using-ai-safely", "Privacy and responsibility", 7, {
      body: [
        "Treat a public chatbot like an outside service. Don't paste passwords, one-time codes, ID or bank numbers, or private details about other people. Check how the tool stores chats and whether it uses them for training.",
        "Removing a name isn't always enough. A job title, town and unusual event together can point to one person. Share the minimum the task needs and replace details with placeholders.",
        "Your school or employer may limit which tools you can use and for what. Find out before you start, not after.",
        "You are responsible for what you send, publish or decide. Review output for errors, unfair assumptions and anything you wouldn't say yourself, and be open about AI help when people would reasonably want to know.",
      ],
      example: { label: "Minimising what you share", text: "Instead of:\n\"Rewrite this warning to Jane Doe, our only night nurse in\n Ward 4, who was late on 3 May.\"\n\nTry:\n\"Rewrite this note to a team member about one late arrival.\n Keep it factual and kind.\"" },
      takeaways: ["Share the minimum.", "Know the rules that apply to you.", "The final work is yours."],
      tryIt: "Take a real request containing personal details. Rewrite it so the AI can still help without knowing who is involved.",
      quiz: [
        q("You want help wording feedback about a colleague. Which approach is best?", "Describe the behaviour without identifying the person", "Paste their full staff record so the advice fits their personal history", "Include their name but delete the date", "The task needs the behaviour, not the identity."),
        q("A story has the name removed but says \"the only dentist in our village\". Is it anonymous?", "No, because the remaining details in the story still point to one particular person", "Yes, because without a name there is no way to work out who is meant", "Yes, if the chat is deleted afterwards", "Combinations of facts can identify someone."),
        q("An AI draft you sent contained a false claim. Who is accountable?", "You, as the sender", "The company that made the model, because the claim came from its system", "Only the maker of the keyboard", "Sending it makes it your statement."),
        q("Your workplace has no clear rule about a new AI tool. What should you do first?", "Ask the person responsible before sharing work data", "Assume anything that isn't explicitly banned is fine for client data", "Test it with real client files", "Ask before data leaves your organisation."),
      ],
    }),
    lesson("first-real-task", "Your first real task", 9, {
      body: [
        "Pick a task that is real, small and checkable, such as planning a study week or rewriting a notice. Write down what a good result looks like before you open the chat.",
        "Give context and constraints, read the first answer critically, then ask for specific changes. Two or three rounds usually teach you more than one long first message.",
        "Check facts that matter, edit in your own voice, and compare the time spent with doing it by hand. Sometimes AI isn't the faster route, and that is useful to learn.",
        "Save prompts that worked, with a note about what you still had to fix. That record becomes your own method.",
      ],
      example: { label: "A small, checkable task", text: "Goal: a notice about a changed meeting time.\nGood result: under 60 words, states old time, new time,\nplace and who to ask.\n\nThat list lets you judge the draft in seconds." },
      takeaways: ["Define good before you start.", "Iterate with specific feedback.", "Record what you had to fix."],
      tryIt: "Complete one small task from start to finish and write three lines: what worked, what was wrong and whether it saved time.",
      quiz: [
        q("Which is the best first task for learning?", "Rewriting a short notice you can check yourself", "Rebuilding your team's whole filing system in one long conversation", "Filing a legal appeal without any review", "Small and checkable lets you learn safely."),
        q("Why define a good result before prompting?", "So that you have something concrete to judge the answer against when it arrives", "So the model is forced to produce a correct answer on its first attempt", "So you never need to edit", "Criteria prevent accepting whatever appears."),
        q("The first draft is close but too formal. What's the best next step?", "Say which parts sound too formal and describe the tone you would like them to have instead", "Start a new chat and send the identical prompt until the tone changes", "Accept it to avoid wasting time", "Specific feedback moves the draft."),
        q("The AI route took longer than doing it by hand. What should you conclude?", "That task or approach may not suit AI yet", "AI is never worth using, so you can stop testing it on any other task", "You should stop measuring", "Judge per task, with evidence."),
      ],
    }),
  ],
  project: {
    title: "Your AI use plan",
    brief: "Plan one real task where AI could help, try it and report what you found.",
    fields: [
      field("task", "The task and what good looks like", "What do you want done, and how will you judge it?"),
      field("check", "What you checked", "What could be wrong, and how did you find out?"),
      field("private", "What you kept out", "Which details didn't you share, and why?"),
      field("result", "Result", "What worked, what failed and would you do it again?"),
    ],
  },
};
