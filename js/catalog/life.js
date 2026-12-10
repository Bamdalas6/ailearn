import { inCategory } from "./make.js";

const c = inCategory("Everyday life");

export default [
  c("ai-cooking", "Cooking with AI", "Beginner", "Meal ideas with sensible safety checks.", [
    ["Meal ideas", "List ingredients, time, skill and preferences.", "Ask for a meal from five ingredients.",
      ["A useful cooking prompt lists:", "Ingredients and time", "Only 'food'", "Passwords"],
      ["Mentioning skill level:", "Gives suitable recipes", "Ruins taste", "Changes the oven"]],
    ["Allergies", "State allergies, but still read labels yourself. Don't rely on AI to guarantee safety.", "Check labels for one recipe.",
      ["For allergy safety:", "Check ingredient labels yourself", "Trust the recipe", "Guess"],
      ["AI guarantees allergen safety?", "No", "Yes", "For desserts"]],
    ["Food safety", "Confirm cooking temperatures and storage times with official food safety guidance.", "Look up guidance for one food.",
      ["Cooking temperatures should be confirmed with:", "Official guidance", "A rumour", "Colour alone"],
      ["A doubtful instruction should be:", "Verified", "Followed", "Shared"]],
  ], ["Week of meals", "Plan meals and a shopping list with safety checks."]),

  c("ai-travel", "Travel planning with AI", "Beginner", "Itineraries you can actually follow.", [
    ["Preferences", "Share budget range, pace, interests and mobility needs.", "Describe your ideal day.",
      ["A good itinerary prompt includes:", "Pace and interests", "Passport number", "Nothing"],
      ["Mobility needs:", "Help make plans realistic", "Are irrelevant", "Should be hidden always"]],
    ["Verify details", "Opening hours, prices and entry rules change. Check official sources.", "Verify one attraction's hours.",
      ["Visa rules should be checked with:", "Official authorities", "A chatbot only", "A postcard"],
      ["Prices from AI:", "May be outdated", "Are live always", "Are legally binding"]],
    ["Backup plans", "Ask for alternatives for bad weather or closures, and leave free time.", "Add one rainy-day option.",
      ["A resilient plan has:", "Alternatives", "No gaps at all", "One fixed minute plan"],
      ["Free time:", "Absorbs delays", "Causes closures", "Is forbidden"]],
  ], ["Three-day trip", "Plan a short trip and verify key details."]),

  c("ai-health-info", "Health information and AI", "Beginner", "Prepare questions while leaving care to professionals.", [
    ["Understanding terms", "AI can explain medical words in plain language. It can't examine you.", "Ask what a common term means.",
      ["AI can reasonably help to:", "Explain terms", "Diagnose with certainty", "Replace an exam"],
      ["A chatbot can examine you?", "No", "Yes", "By typing"]],
    ["Preparing a visit", "List symptoms, timing and questions to bring to a clinician.", "Write three questions for a visit.",
      ["Bring to a clinician:", "Symptoms, timing and questions", "Only a screenshot verdict", "Nothing"],
      ["Treatment changes should be:", "Discussed with a professional", "Made from chat alone", "Guessed"]],
    ["Emergencies", "For urgent or severe symptoms, contact emergency services instead of asking a chatbot.", "Save your local emergency number.",
      ["Severe chest pain calls for:", "Emergency services", "A longer prompt", "Waiting a week"],
      ["In an emergency, a chatbot is:", "Not the thing to rely on", "The first stop", "A doctor"]],
  ], ["Visit prep", "Make a question sheet using made-up details."]),

  c("ai-productivity", "Personal productivity", "Beginner", "Plan your week without over-planning.", [
    ["Priorities", "List commitments and ask what matters most, then decide yourself.", "Choose three priorities.",
      ["Priorities are finally set by:", "You", "The tool", "Alphabet"],
      ["Listing commitments:", "Shows conflicts", "Adds hours", "Is pointless"]],
    ["Breaking tasks", "Turn a vague task into a first step small enough to start today.", "Define one next step.",
      ["A good next step is:", "Small and concrete", "Vague", "A year long"],
      ["Vague tasks are:", "Easier to postpone", "Quick to finish", "Self-completing"]],
    ["Review", "At the week's end, note what slipped and why, then adjust.", "Write a two-line review.",
      ["A weekly review helps you:", "Adjust plans", "Blame the calendar", "Forget goals"],
      ["Overloaded weeks suggest:", "Planning less", "Adding more", "Ignoring sleep"]],
  ], ["Weekly system", "Design a weekly plan and review routine."]),

  c("ai-parents", "AI for parents and carers", "Beginner", "Guide children's use with conversation.", [
    ["Understanding use", "Ask children what tools they use and try them together.", "Plan a ten-minute conversation.",
      ["A good first step is:", "Asking and exploring together", "Assuming the worst silently", "Ignoring it"],
      ["Trying a tool yourself:", "Helps you guide", "Locks it", "Is pointless"]],
    ["Safety rules", "Agree what stays private and respect each service's age requirements.", "Agree three family rules.",
      ["Age requirements should be:", "Checked and respected", "Faked", "Ignored"],
      ["Children should keep private:", "Address and school details", "Favourite colour only", "Nothing"]],
    ["Wellbeing", "Chatbots aren't people. Keep real relationships and adult help available.", "Name trusted adults a child can go to.",
      ["A child upset by a chat should:", "Talk to a trusted adult", "Keep it secret", "Only ask the bot"],
      ["Chatbots are:", "Software, not people", "Family members", "Doctors"]],
  ], ["Family AI agreement", "Draft rules and a check-in routine."]),

  c("ai-accessibility", "AI for accessibility", "Beginner", "Make information easier to use.", [
    ["Plain language", "Ask for shorter sentences and defined terms, then check nothing important was lost.", "Simplify a notice.",
      ["After simplifying, check:", "Meaning is preserved", "Only length", "Nothing"],
      ["Plain language:", "Helps many readers", "Removes all facts", "Suits nobody"]],
    ["Descriptions and captions", "AI can draft image descriptions and captions. Review names and meaning.", "Describe one image for someone who can't see it.",
      ["Auto captions should be:", "Reviewed", "Assumed perfect", "Removed"],
      ["A good description conveys:", "What matters in the image", "Only file size", "Every pixel"]],
    ["Ask users", "People with disabilities are the best judges of whether something works for them.", "Plan how to get user feedback.",
      ["The best judge of accessibility is:", "The people who rely on it", "A guess", "The tool alone"],
      ["Feedback should lead to:", "Changes", "Silence", "Removal of access"]],
  ], ["Accessible notice", "Rewrite a notice and plan user feedback."]),
];
