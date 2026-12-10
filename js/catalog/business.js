import { inCategory } from "./make.js";

const c = inCategory("Business");

export default [
  c("ai-startup", "Testing a business idea", "Beginner", "Use AI to question your idea before you spend on it.", [
    ["Naming the problem", "Describe who has the problem and what they do today. Ask the AI to challenge your assumptions.", "Write your riskiest assumption.",
      ["A strong idea starts with:", "A specific problem", "A logo", "A large loan"],
      ["Ask the AI to:", "Challenge assumptions", "Only agree", "Spend money"]],
    ["Talking to people", "AI can draft interview questions, but simulated customers are not evidence. Talk to real ones.", "Draft five open questions.",
      ["Real demand is shown by:", "Real people's behaviour", "An AI role-play", "Your hopes"],
      ["A good interview question is:", "Open and about past behaviour", "Leading", "A sales pitch"]],
    ["Small experiments", "Choose a cheap test with a clear pass mark decided in advance.", "Define one experiment and its pass mark.",
      ["Set the pass mark:", "Before the test", "After seeing results", "Never"],
      ["A first test should be:", "Small and cheap", "Huge", "Irreversible"]],
  ], ["Validation plan", "Plan one experiment for a business idea."]),

  c("ai-marketing", "Marketing with AI", "Beginner", "Clear messages for real audiences.", [
    ["Know the audience", "Describe the customer's need in their words and ask for messages that address it.", "Describe one customer in three lines.",
      ["Good marketing prompts describe:", "The audience and its need", "Only your pride", "Nothing"],
      ["Using customers' words:", "Makes messages relevant", "Is forbidden", "Hides the offer"]],
    ["Honest claims", "Never publish claims you can't back up, and don't invent testimonials or reviews.", "Check an advert for unsupported claims.",
      ["AI-written fake reviews are:", "Dishonest and not to be used", "Good practice", "Required"],
      ["A claim needs:", "Evidence", "Exclamation marks", "Repetition"]],
    ["Testing", "Compare two messages with real audiences and change one element at a time.", "Write two headlines that differ in one way.",
      ["A clean comparison changes:", "One element", "Everything", "Nothing"],
      ["Which result counts?", "Real audience response", "The AI's favourite", "The longest"]],
  ], ["Campaign draft", "Prepare an honest two-version campaign."]),

  c("ai-social-media", "Social media with AI", "Beginner", "Plan posts that still sound like you.", [
    ["Content ideas", "Give your topic, audience and goal, then choose ideas you have something real to say about.", "Pick three post ideas.",
      ["Choose ideas that:", "You can speak to honestly", "Copy others", "Mislead"],
      ["An idea prompt should include:", "Audience and goal", "Passwords", "Nothing"]],
    ["Your voice", "Share samples of your own writing and edit drafts until they sound like you.", "Edit one draft into your voice.",
      ["To keep your voice:", "Provide samples and edit", "Post unread", "Copy strangers"],
      ["Generic drafts should be:", "Made specific", "Posted in bulk", "Made vaguer"]],
    ["Platform rules", "Follow each platform's rules on automation and labelling, which can change.", "Read one platform's rule on AI content.",
      ["Platform AI rules:", "Should be checked and may change", "Never change", "Don't exist"],
      ["Mass automated replies may:", "Break platform rules", "Always help", "Be invisible"]],
  ], ["Two-week calendar", "Plan two weeks of posts with a review step."]),

  c("ai-copywriting", "Copywriting with AI", "Intermediate", "Headlines, product pages and calls to action.", [
    ["Benefits", "List features, then say what each lets the reader do. Ask for plain wording.", "Turn three features into benefits.",
      ["A benefit explains:", "What the reader gains", "The warehouse size", "Your mood"],
      ["Plain wording:", "Is easier to understand", "Hurts always", "Needs jargon"]],
    ["Variations", "Ask for several angles, then pick and combine. The first option is rarely the only good one.", "Generate five headline angles.",
      ["Asking for variations helps you:", "Compare angles", "Avoid choosing", "Waste ink"],
      ["After variations you should:", "Select and refine", "Publish all", "Delete all"]],
    ["Accuracy", "Check every feature, price and guarantee against the real product.", "Audit a product description.",
      ["Product copy must match:", "The real product", "The dream product", "A rival's"],
      ["An invented guarantee:", "Must be removed", "Boosts trust safely", "Is harmless"]],
  ], ["Product page", "Write a product page and verify each claim."]),

  c("ai-seo", "Search-friendly content", "Intermediate", "Help readers find useful pages.", [
    ["Reader intent", "Work out what a searcher wants to accomplish and answer that directly.", "Name the intent behind one search.",
      ["Content should first serve:", "The reader's need", "Keyword count", "Word padding"],
      ["Search intent is:", "What the searcher wants to do", "A password", "A font"]],
    ["Adding value", "Mass-produced pages with nothing new help nobody and search engines may rank them poorly. Add your experience and checks.", "Add one original example to a draft.",
      ["What makes AI-assisted content better?", "Original experience and fact checks", "More copies", "Hidden text"],
      ["Thin mass pages:", "Offer little value", "Are always best", "Guarantee ranking"]],
    ["Structure", "Clear titles, headings and short paragraphs help people scan.", "Re-outline a long page.",
      ["Headings help readers:", "Scan and find answers", "Sleep", "Leave"],
      ["A good title:", "Describes the page honestly", "Misleads for clicks", "Is blank"]],
  ], ["Helpful article", "Outline an article that answers one real question."]),

  c("ai-sales", "Sales conversations", "Beginner", "Prepare better without faking relationships.", [
    ["Preparation", "Summarise public information about a prospect and verify it before relying on it.", "Prepare three questions for a prospect.",
      ["Research about a prospect should be:", "Verified", "Invented", "Private snooping"],
      ["Preparation helps you:", "Ask better questions", "Skip listening", "Promise anything"]],
    ["Outreach", "Keep messages short, relevant and truthful, and respect opt-outs and local marketing law.", "Draft a four-line introduction.",
      ["Someone opts out. You:", "Stop contacting them", "Message more", "Change sender and continue"],
      ["Good outreach is:", "Relevant and truthful", "Mass and vague", "Deceptive"]],
    ["Objections", "Role-play likely concerns and practise honest answers, including when you aren't a fit.", "Rehearse one objection.",
      ["If your product doesn't fit, you should:", "Say so", "Pretend it does", "Hide limits"],
      ["Role-play is for:", "Practising answers", "Replacing customers", "Faking data"]],
  ], ["Call plan", "Prepare research, questions and objection answers."]),

  c("ai-ecommerce", "AI for online shops", "Beginner", "Listings, questions and returns.", [
    ["Listings", "Give real specifications and ask for a scannable description. Never let the AI guess materials or sizes.", "Write a listing from a spec list.",
      ["Sizes and materials should come from:", "Real specifications", "AI guesses", "Competitors"],
      ["A scannable listing:", "Makes details easy to find", "Hides price", "Is one block"]],
    ["Customer questions", "Draft answers from your policies and review anything about money or safety.", "Answer a returns question from a policy.",
      ["Policy answers should follow:", "Your actual policy", "Wishful thinking", "Another shop's"],
      ["Money-related replies need:", "Human review", "No check", "Randomness"]],
    ["Learning from reviews", "AI can group review themes. Read a sample yourself to confirm them.", "Group ten sample reviews by theme.",
      ["Themes from AI should be:", "Spot-checked", "Assumed perfect", "Ignored"],
      ["Negative reviews are:", "Useful feedback", "Always fake", "To be forged over"]],
  ], ["Listing set", "Create three accurate listings and an FAQ."]),

  c("ai-freelancing", "Freelancing with AI", "Intermediate", "Deliver value and set honest expectations.", [
    ["Offering a service", "Define a clear outcome a client cares about. Your judgement is part of what they pay for.", "Describe one service in two sentences.",
      ["Clients mostly pay for:", "A useful outcome", "Your tool list", "Long prompts"],
      ["Your judgement:", "Adds value", "Is irrelevant", "Should be hidden"]],
    ["Disclosure", "Agree how AI may be used and how client data is handled before starting.", "Write a one-line AI use clause to discuss.",
      ["Agree AI use:", "Before the work", "After a dispute", "Never"],
      ["Client data should be:", "Handled as agreed", "Reused freely", "Published"]],
    ["Quality", "Review every deliverable. Delivering unchecked output risks your reputation.", "Make a delivery checklist.",
      ["Before delivery you should:", "Review the work", "Send raw output", "Skip testing"],
      ["Unchecked output risks:", "Errors and lost trust", "Nothing", "Faster approval always"]],
  ], ["Service sheet", "Define a service, its AI use and quality checks."]),

  c("ai-finance-literacy", "Money questions and AI", "Beginner", "Learn concepts while keeping decisions careful.", [
    ["Learning terms", "AI can explain terms like interest or inflation. Confirm figures and rules with official sources.", "Ask for a simple explanation of compound interest.",
      ["Current rates and rules should be confirmed with:", "Official sources", "Memory of a chatbot", "A meme"],
      ["AI is useful here for:", "Explaining concepts", "Guaranteeing profit", "Holding your money"]],
    ["Budgets", "Use rounded or made-up figures when asking for budget layouts, and never share account details.", "Draft budget categories.",
      ["Never share:", "Account numbers and PINs", "Category names", "The word budget"],
      ["For a budget template you can use:", "Rounded sample figures", "Your card number", "Passwords"]],
    ["Limits", "A chatbot is not a licensed adviser and doesn't know your full situation. Seek qualified advice for big decisions.", "List a decision you'd take to a professional.",
      ["For a major financial decision:", "Get qualified advice", "Follow the first reply", "Flip a coin"],
      ["A promise of guaranteed returns is:", "A warning sign", "Normal", "Proof"]],
  ], ["Learning budget", "Design a sample budget using made-up numbers and explain the terms."]),
];
