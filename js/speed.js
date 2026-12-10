// Question bank for the speed round: short, quick-to-read questions that are
// separate from the lesson quizzes, so a round never replays a lesson.
// Format: [question, right answer, wrong answer, wrong answer]
// A true/false question has only one wrong answer: [question, "True", "False"].
const T = "True";
const F = "False";

const BANK = [
  // How chatbots work
  ["A chatbot like Claude is built on a...", "Large language model", "Rule-based decision tree", "Keyword search index"],
  ["An LLM writes a reply by...", "Predicting likely next pieces of text", "Retrieving a stored answer for your question", "Running a fixed script of replies"],
  ["The small pieces of text a model reads are called...", "Tokens", "Packets", "Bytes"],
  ["Roughly, one token is...", "A short word or part of a word", "A full sentence of text", "One page of a document"],
  ["The context window is the amount of text a model...", "Can consider at one time", "Has stored from every user", "Can send in one reply only"],
  ["Training is the stage where a model...", "Learns patterns from lots of text", "Answers questions from real users live", "Checks each prompt for harmful requests"],
  ["Using a trained model to answer you is called...", "Inference", "Compilation", "Indexing"],
  ["A chatbot 'remembers' earlier turns because...", "The earlier messages are sent along each time", "It updates its own training after each reply", "It stores a private note on your device"],
  ["By default, does a chat change the underlying model?", "No, the model stays the same between chats", "Yes, it learns from every message instantly", "Yes, but only after you give it a thumbs up"],
  ["A higher temperature setting usually makes replies...", "More varied and less predictable", "Shorter and more strictly factual", "Slower and more expensive to generate"],
  ["A low temperature setting is best when you want...", "Consistent, repeatable answers", "Wild, surprising creative ideas", "Longer and more detailed replies"],
  ["A multimodal model can work with...", "Text, images and other input types", "Several users in the same chat", "Many languages but only text"],
  ["Generative AI mainly...", "Creates new text, images or audio", "Sorts and labels existing files", "Speeds up internet connections"],
  ["A system prompt is...", "Hidden instructions shaping the bot's behaviour", "The first message that a user types in", "The error message shown when a chat fails"],
  ["Who usually writes a product's system prompt?", "The team building the product", "Each visitor as they chat", "The company that makes the screen"],
  ["Which is NOT something an LLM does by itself?", "Check today's news with no tools", "Continue a piece of text you give it", "Summarise a paragraph that you paste"],
  ["A longer context window mainly lets a model...", "Read more text in one go", "Be correct more often", "Reply more quickly"],
  ["Which pair is a model's input and output?", "Your prompt and its reply", "Your password and its hash", "Your file and its size"],
  ["An AI model and an AI app are the same thing.", "False", "True"],
  ["A model can sound confident and still be wrong.", "True", "False"],
  ["Chatbots understand language exactly as people do.", "False", "True"],
  ["Bigger models never need their answers checked.", "False", "True"],

  // Accuracy and hallucinations
  ["When a model states something false as fact, it is called a...", "Hallucination", "Overflow", "Timeout"],
  ["Hallucinations are most likely when you ask for...", "Exact details it may never have seen", "A friendly and simple greeting", "A rewrite of your own short paragraph"],
  ["You find a citation you can't verify. Best move?", "Look the source up before using it", "Keep it, it sounds authoritative", "Ask the AI to confirm it again"],
  ["Which request is most likely to get an invented answer?", "The page number of an obscure quote", "A summary of text that you pasted in", "A shorter version of your own email"],
  ["Grounding an answer means...", "Basing it on sources you provide", "Making it shorter and simpler", "Removing opinions from it"],
  ["For medical, legal or money decisions, AI answers should be...", "Checked with a qualified source", "Trusted if the tone is calm", "Trusted if they cite numbers"],
  ["Why can AI be out of date?", "Its training data has a cut-off point", "Its memory is wiped every night", "Servers delete old facts weekly"],
  ["Asking 'Are you sure?' proves an answer is right.", "False", "True"],
  ["Pasting a source and asking the AI to quote only from it...", "Reduces made-up details", "Guarantees there are no mistakes", "Makes the answer longer"],
  ["The safest way to use an AI statistic in a report is to...", "Trace it to the original source", "Round it to look reliable", "Add 'studies show' in front"],

  // Prompting
  ["Which prompt usually gets the better answer?", "One stating goal, audience and format", "One that is kept as short as possible", "One that sounds especially polite and formal"],
  ["Telling the AI who the answer is for helps it...", "Match tone and level of detail", "Process the request faster", "Use a more powerful model"],
  ["Showing an example of the output you want is called...", "Few-shot prompting", "Prompt chaining", "Fine-tuning"],
  ["'Give me a table with three columns' sets the...", "Output format", "Model size", "Temperature"],
  ["The first answer is off. Best next step?", "Say exactly what to change and retry", "Repeat the same prompt again but louder", "Start over from scratch with a new account"],
  ["Splitting a big task into steps usually...", "Improves the quality of the result", "Makes the AI refuse the task", "Increases the chance of errors"],
  ["Which detail makes a prompt clearer?", "The length and tone you want", "Extra exclamation marks", "A longer greeting"],
  ["'Think step by step' invites the model to...", "Lay out its reasoning in order", "Pause for a moment before it replies", "Use fewer tokens in the final reply"],
  ["Which is the best summary prompt?", "'Summarise this in 3 bullets for a manager.'", "'Please make this a lot shorter for me.'", "'Summarise this, and make the result really good.'"],
  ["A role prompt looks like...", "'Act as a patient maths tutor.'", "'Reply in under 50 words.'", "'Use a table.'"],
  ["The AI can't see your files unless you...", "Paste or upload the content", "Name the file in your prompt", "Mention the folder it is in"],
  ["'Iterating' on a prompt means...", "Improving it over several attempts", "Repeating it until it works", "Making it longer each time"],
  ["Asking an AI to list its assumptions helps you...", "See where it may be guessing", "Make the answer shorter", "Skip checking the result"],
  ["Which constraint belongs in a good prompt?", "A word limit", "A deadline for the AI", "A password"],
  ["Vague prompts tend to give vague answers.", "True", "False"],
  ["It's wise to include passwords in a prompt for better results.", "False", "True"],
  ["Which is the clearest instruction?", "'List 5 risks of this plan, one per line.'", "'Tell me about all of the risks you see.'", "'What do you think of the plan overall?'"],
  ["Which request gives the AI the most to work with?", "'Rewrite this email to be firm but friendly: [email]'", "'Make this email better for me, please.'", "'Fix my writing so it sounds more like a pro.'"],

  // Safety, privacy and ethics
  ["Which should stay out of a public chatbot?", "Customer records and passwords", "A recipe you want scaled up", "A poem you wrote yourself"],
  ["Before sharing a document with an AI tool, check whether it...", "Contains private or confidential details", "Is saved in the right file format for it", "Is longer than the tool's page limit allows"],
  ["AI bias often comes from...", "Patterns in the data it learned from", "A fault in the keyboard the user types on", "The speed of the internet connection used"],
  ["A sensible habit with AI advice is to...", "Treat it as a draft to review", "Use it as the final word", "Ask it to review itself only"],
  ["A deepfake is...", "Media faked to look real", "A very deep neural network", "A hidden file on a computer"],
  ["Prompt injection is when...", "Hidden text tries to override instructions", "A user types a prompt far too quickly", "A model is retrained without any notice"],
  ["If your school asks you to disclose AI help, you should...", "Disclose it as the rules say", "Disclose it only if asked twice", "Leave it out if you edited it"],
  ["Personal data is information that...", "Can identify a particular person", "Is stored on a personal computer", "Is older than a year"],
  ["A tool's data policy tells you...", "How your inputs may be stored or used", "How fast the tool is likely to reply", "Which underlying model the tool runs on"],
  ["Why keep a human in the loop for important decisions?", "Mistakes can seriously affect people", "Humans can type faster than any AI tool", "AI tools refuse to make decisions alone"],
  ["Writing fake reviews with AI is...", "Deceptive and often against the rules", "Fine if each of the reviews is different", "Allowed as long as you disclose it later"],
  ["Which is safest to include in a prompt?", "Made-up sample data", "A real customer's address", "A colleague's salary"],
  ["Anything you type into an AI tool is automatically private.", "False", "True"],
  ["AI answers can be unfair to some groups of people.", "True", "False"],

  // Building chatbots
  ["A chatbot's knowledge base is...", "Documents it can draw on to answer", "The chat history of past users", "A list of banned words"],
  ["Retrieval means...", "Finding relevant text for the model", "Recovering a chat that was deleted", "Reloading the model after it crashes"],
  ["Why give a support bot a 'hand off to a human' rule?", "Some questions shouldn't be handled alone", "It lowers the running cost of each reply", "It makes the bot sound a little friendlier"],
  ["A fallback reply is used when the bot...", "Doesn't know or can't help", "Gets a very long question", "Is asked to repeat itself"],
  ["Testing a chatbot should include...", "Tricky and off-topic questions", "Only the questions you expect", "Only questions from the docs"],
  ["Where is a chatbot's tone of voice usually set?", "In the system prompt", "In the browser settings", "In the model's file name"],
  ["Should a support bot pretend to be a human?", "No, it should be clear it's a bot", "Yes, it builds trust faster", "Yes, if the user doesn't ask"],
  ["API stands for...", "Application Programming Interface", "Automated Prompt Input Interface", "Advanced Processing Index Interface"],
  ["An API key should be...", "Kept secret", "Printed in the app's footer", "Shared with every teammate"],
  ["Where must an API key NOT be placed?", "Front-end code that anyone can read", "A server environment variable", "A secrets manager"],
  ["Which is a good rule for a support bot?", "Say 'I don't know' rather than guess", "Always give some kind of answer", "Never mention what it can't do"],
  ["The best way to improve a bot is to...", "Read real chats and fix the gaps", "Add more friendly emojis to its replies", "Make all of its replies a lot longer"],
  ["Good knowledge documents are...", "Accurate, current and clearly written", "Long, detailed and overlapping", "Copied from several old versions"],
  ["A bot's greeting should explain...", "What it can help with", "How it was trained", "Which model it runs on"],

  // Coding with AI
  ["When AI writes code for you, you should...", "Read and test it before using it", "Run it straight in production", "Trust it if it compiles"],
  ["A bug is...", "A mistake in a program", "A tool that tests a program", "A slow part of a program"],
  ["Which helps AI fix a bug best?", "The error message and the related code", "A description of how annoying it is", "Only the name of the file"],
  ["Unit tests check that...", "Small parts of code behave as expected", "The whole app looks the way you want", "The code is fast on every device"],
  ["A real risk of AI-written code is that it...", "May hide subtle errors or insecure code", "Always relies on very outdated languages", "Can never be changed by hand once written"],
  ["Version control such as Git lets you...", "Track and undo changes", "Run code on more computers", "Speed up slow programs"],
  ["Should secrets be committed to a public repository?", "No, never", "Yes, if the repository is small", "Yes, if you delete them later"],
  ["Asking AI to explain code line by line helps you...", "Understand what it really does", "Reduce the amount of code", "Skip writing tests"],
  ["Refactoring means...", "Improving structure, not behaviour", "Adding brand new features to the code", "Rewriting everything in a new language"],
  ["JSON is a format for...", "Structured data", "Compressed images", "Encrypted passwords"],
  ["Before pasting work code into an AI tool, you should...", "Check what your company allows", "Remove only the comments", "Rename the variables"],
  ["A good coding prompt includes the...", "Language, goal and constraints", "Name of your editor theme", "Time you need it by"],

  // Work, study and creativity
  ["AI is most helpful for study when used as a...", "Tutor that explains and quizzes you", "Shortcut that does the thinking for you", "Source you never need to question"],
  ["Having AI quiz you practises...", "Active recall", "Speed reading", "Passive review"],
  ["An AI first draft should be...", "Edited and checked by you", "Sent as soon as it is ready", "Rewritten by another AI only"],
  ["Which is a good fit for AI at work?", "Drafting and summarising routine text", "Making final hiring decisions alone", "Replacing every review step"],
  ["To keep your own voice, you can...", "Give the AI samples of your writing", "Ask it to sound a bit more formal", "Use much shorter prompts every time"],
  ["Summarising a long email thread helps by...", "Saving reading time", "Replacing the original thread", "Adding missing details"],
  ["Which request is best for learning?", "'Explain this simply, then test me.'", "'Give me the answers to this.'", "'Summarise the chapter for me.'"],
  ["Brainstorming with AI works best when you...", "Ask for many options, then refine", "Take the very first idea it gives you", "Ask only for the single best idea"],
  ["AI image generators turn...", "Text descriptions into pictures", "Photographs into 3D models", "Sketches into code"],
  ["A good image prompt describes the...", "Subject, style and mood", "File size and format", "Camera brand and price"],
  ["AI-made art raises questions about...", "Credit and copyright", "Screen resolution", "Battery life"],
  ["When translating something important with AI, you should...", "Have a fluent speaker check it", "Trust it if it sounds natural", "Translate it twice and compare"],
  ["Using AI for a job application, the details must be...", "True and your own", "Polished even if embellished", "Matched to the job ad word for word"],
  ["Meeting notes written by AI should be...", "Checked before they are shared", "Shared right away to save time", "Treated as the official record"],
  ["Good practice with AI at work includes...", "Following your organisation's rules", "Using whichever tool is quickest", "Keeping your AI use private"],
  ["AI can help you plan a study timetable.", "True", "False"],
  ["AI always knows what you meant without explanation.", "False", "True"],
  ["AI tools save time but still need your judgment.", "True", "False"],
];

// Everything gets an id so recently played questions can be remembered.
const rows = BANK.map(([prompt, right, ...wrong], i) => ({ id: `s${i}`, q: prompt, right, wrong }));
export const SPEED_COUNT = rows.length;

const shuffle = (list) => {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

// Returns a question with its options in a fresh random order.
export function fromRow(row) {
  const options = shuffle([row.right, ...row.wrong]);
  // "True" and "False" always read in the same order.
  if (row.wrong.length === 1 && row.right in { True: 1, False: 1 }) options.sort().reverse();
  return { id: row.id, q: row.q, options, answer: options.indexOf(row.right) };
}

// A deck that avoids questions you saw recently: unseen ones first, newest last.
export function deck(seen) {
  const fresh = shuffle(rows.filter((r) => !seen.includes(r.id)));
  const old = shuffle(rows.filter((r) => seen.includes(r.id)));
  return [...fresh, ...old];
}
