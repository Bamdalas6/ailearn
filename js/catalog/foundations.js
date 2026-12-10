import { inCategory } from "./make.js";

const c = inCategory("Foundations");

export default [
  c("how-ai-learns", "How AI learns", "Beginner", "Training data, patterns and why data quality matters.", [
    ["Learning from examples", "Machine learning systems find patterns in many examples instead of following rules written one by one. What they learn depends heavily on what they were shown.", "Think of a task you learned from examples rather than rules.",
      ["How does a machine learning system mainly learn?", "From patterns in examples", "From one rule per situation", "By asking a person every time"],
      ["What strongly shapes what a model learns?", "Its training data", "The colour of the screen", "The user's keyboard"]],
    ["Training and using", "Training is when a model is adjusted using data. Using the finished model to answer is called inference, and ordinary chatting doesn't instantly retrain it.", "Explain training and inference to a friend in two sentences.",
      ["What is inference?", "Using a trained model to produce output", "Collecting passwords", "Deleting training data"],
      ["What happens during training?", "The model is adjusted using data", "The user reads a manual", "The screen is calibrated"]],
    ["Bad data, bad results", "If examples are narrow, wrong or unfair, results tend to be too. Testing on varied cases helps reveal the gaps.", "Name one group a photo dataset might under-represent.",
      ["A model trained only on sunny photos may:", "Struggle with night photos", "Handle every photo equally", "Refuse all photos"],
      ["How can gaps be found?", "Test on varied cases", "Test one easy case", "Avoid testing"]],
  ], ["Map a dataset", "Imagine training a model for a task you care about and plan its examples."]),

  c("tokens-and-context", "Tokens and context windows", "Beginner", "Understand what a model can hold in view at once.", [
    ["What tokens are", "Models read text as tokens, which can be whole words, parts of words or punctuation. Usage limits and prices are often counted in tokens.", "Guess how a long unusual word might be split.",
      ["A token can be:", "Part of a word", "Only a full page", "Only a number"],
      ["What is often measured in tokens?", "Usage and cost", "Screen brightness", "Battery size"]],
    ["The context window", "The context window is the amount of text a model can consider in one request. Very long material may need to be shortened or split.", "List what takes up space in a long chat.",
      ["The context window is:", "How much text can be considered at once", "The app's window size", "The number of users"],
      ["A document is too long for one request. You could:", "Split or condense it", "Make the font smaller", "Send it in capitals"]],
    ["Keeping context useful", "More text isn't always better. Include what bears on the task and leave out clutter that could distract.", "Trim a long request down to what matters.",
      ["What belongs in a prompt?", "Information relevant to the task", "Everything you own", "Random filler"],
      ["Why remove clutter?", "It can distract from the task", "Models charge for silence", "It deletes your files"]],
  ], ["Fit a long task", "Plan how you would work through a document too long to handle in one go."]),

  c("ai-ethics", "AI ethics basics", "Beginner", "Fairness, consent and responsibility in everyday AI use.", [
    ["Fairness", "AI can repeat unfair patterns from its data. Ask who might be disadvantaged and test with different kinds of people in mind.", "Imagine an AI screening tool and list who it might miss.",
      ["AI bias can come from:", "Patterns in training data", "Screen size", "Typing speed"],
      ["A useful fairness question is:", "Who could be disadvantaged?", "Which logo is nicer?", "Can we skip testing?"]],
    ["Consent", "People's words, faces and voices belong in AI tools only with a fair basis, often their permission.", "Think of one thing about a friend you shouldn't upload.",
      ["Before cloning someone's voice you need:", "Their permission", "A louder microphone", "Nothing"],
      ["A private message from a friend should be:", "Kept out unless they agree", "Posted to every tool", "Sold"]],
    ["Accountability", "When AI is part of a decision, someone still answers for the outcome, and affected people should be able to question it.", "Name who is accountable for an AI decision where you work or study.",
      ["Who answers for an AI-assisted decision?", "The people and organisation using it", "No one", "The keyboard"],
      ["Affected people should be able to:", "Question the decision", "Never find out", "Only agree"]],
  ], ["Ethics check", "Review one AI idea for fairness, consent and accountability."]),

  c("ai-privacy", "Privacy with AI tools", "Beginner", "Decide what to share and how to protect it.", [
    ["What counts as sensitive", "Passwords, ID numbers, health details, finances and other people's private information deserve special care.", "List five things you will never paste into a chatbot.",
      ["Which is sensitive?", "A medical record", "A public recipe", "A dictionary word"],
      ["Your password should be:", "Kept out of chatbots", "Shared for help", "Put in the prompt title"]],
    ["Reading settings", "Tools differ in how long they keep chats and whether they use them for training. Read the settings and policy of the one you use.", "Find the data settings of a tool you use.",
      ["Do all AI tools handle data the same way?", "No, so check each one", "Yes, always", "Only on weekends"],
      ["Where do you learn how chats are used?", "The tool's settings and policy", "The logo", "A guess"]],
    ["Anonymising", "Replace names and identifying details with placeholders. Remember that unusual combinations of facts can still identify someone.", "Rewrite a story about a real person with placeholders.",
      ["A good placeholder for a client's name is:", "Client A", "Their full name", "Their ID number"],
      ["Removing the name always makes data anonymous?", "No, other details can identify people", "Yes, always", "Only for long text"]],
  ], ["Clean a document", "Take a made-up document with personal details and prepare it for safe AI use."]),

  c("scams-deepfakes", "AI scams and deepfakes", "Beginner", "Protect yourself from synthetic voices, images and messages.", [
    ["New kinds of scams", "AI can make polished messages and imitate voices. Good grammar no longer shows that a message is genuine.", "Recall a suspicious message and what it asked for.",
      ["Is a well-written message proof it is real?", "No", "Yes", "Only if long"],
      ["AI may be used to imitate:", "A familiar voice", "Nothing", "Only robots"]],
    ["Verifying", "If someone urgently asks for money or codes, stop and contact them through a number or route you already trust.", "Agree a family check for urgent money requests.",
      ["A 'relative' calls urgently asking for money. You should:", "Call them back on a known number", "Send it immediately", "Share your PIN"],
      ["One-time codes should be:", "Kept to yourself", "Read to callers", "Posted online"]],
    ["Judging media", "Look for who published it first and whether reliable outlets confirm it. Visual flaws can hint, but their absence proves nothing.", "Trace where a viral image first appeared.",
      ["The strongest check on a surprising video is:", "Its source and independent confirmation", "How many likes it has", "Its length"],
      ["A video with no visible flaws is:", "Still possibly fake", "Certainly real", "Certainly old"]],
  ], ["Scam defence plan", "Write a short plan to protect your household or team from AI-assisted scams."]),

  c("choosing-ai-tools", "Choosing AI tools", "Beginner", "Compare tools by the job, not the hype.", [
    ["Start with the task", "Write down what you need done and what good looks like before comparing tools.", "Define success for one task in a sentence.",
      ["What comes first when choosing a tool?", "Defining the task", "Buying the priciest", "Counting adverts"],
      ["Why define success?", "So you can compare results", "To avoid using tools", "To hide the goal"]],
    ["A fair comparison", "Give each tool the same realistic examples, including a hard one, and judge the outputs side by side.", "Write three test inputs for a task.",
      ["A fair test uses:", "The same inputs for each tool", "Different inputs for each", "Only the vendor's demo"],
      ["Include which cases?", "Typical and difficult ones", "Only the easiest", "None"]],
    ["Cost and terms", "Look at price, limits, data handling and how hard it would be to switch later.", "Check the limits of one free plan.",
      ["Besides quality, check:", "Price and data handling", "Only the colour", "The mascot"],
      ["Why think about switching?", "To avoid being stuck", "To pay twice", "To delete your work"]],
  ], ["Tool scorecard", "Compare two tools on a task you care about."]),
];
