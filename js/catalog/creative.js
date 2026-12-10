import { inCategory } from "./make.js";

const c = inCategory("Creative");

export default [
  c("ai-storytelling", "Storytelling with AI", "Beginner", "Brainstorm characters and plots that stay yours.", [
    ["Characters", "Give a character a want, an obstacle and a flaw, then ask for questions that deepen them.", "Describe a character in three lines.",
      ["A compelling character usually has:", "A want and an obstacle", "No goals", "Only a name"],
      ["Asking for questions:", "Helps you deepen ideas", "Ends the story", "Removes your choices"]],
    ["Plot", "Ask for several possible turns and choose the one that follows from the character.", "List three twists and pick one.",
      ["The best twist:", "Grows from the character and story", "Is random", "Is copied"],
      ["Several options let you:", "Choose deliberately", "Write nothing", "Skip the ending"]],
    ["Revision", "Ask where pacing drags or logic breaks. You decide what to change.", "Get notes on one scene.",
      ["Useful feedback points to:", "Specific problems", "Nothing", "Only praise"],
      ["Who decides on edits?", "The author", "The tool", "No one"]],
  ], ["Short story", "Plan and draft a very short story with AI feedback."]),

  c("ai-blogging", "Blogging with AI", "Beginner", "From idea to a post worth reading.", [
    ["Angle", "Pick a specific angle from your experience instead of a broad topic.", "Narrow one topic into an angle.",
      ["A strong angle is:", "Specific", "Everything at once", "Copied"],
      ["Your experience:", "Makes a post distinctive", "Should be removed", "Is irrelevant"]],
    ["Drafting", "Outline first, write the key points yourself and use AI to improve clarity.", "Outline a post in five bullets.",
      ["Outlining first:", "Keeps the post focused", "Wastes the idea", "Is forbidden"],
      ["AI is well suited to:", "Clarity suggestions", "Inventing your memories", "Guaranteeing facts"]],
    ["Publishing", "Fact-check, credit sources and be open about meaningful AI help.", "Check the facts in a draft.",
      ["Before publishing:", "Fact-check", "Add fake quotes", "Remove credits"],
      ["Borrowed ideas should be:", "Credited", "Claimed", "Hidden"]],
  ], ["Publish-ready post", "Draft one post with sources checked."]),

  c("ai-video", "Video planning with AI", "Beginner", "Hooks, scripts and shot lists.", [
    ["The hook", "The opening should show why the video is worth watching, without promising what it won't deliver.", "Write three openings.",
      ["A good hook is:", "Interesting and honest", "Misleading", "Silent filler"],
      ["Breaking the hook's promise:", "Loses trust", "Builds loyalty", "Has no effect ever"]],
    ["Script", "Write the way you speak. Read it aloud and cut anything that makes you stumble.", "Read a script aloud and edit it.",
      ["To test a script:", "Read it aloud", "Count fonts", "Translate twice"],
      ["Spoken scripts should be:", "Natural and concise", "Full of long clauses", "Unreadable"]],
    ["Shot list", "List each shot, what it shows and roughly how long, so filming is efficient.", "Make a six-shot list.",
      ["A shot list helps:", "Plan filming", "Replace the camera", "Hide the plot"],
      ["Each entry should say:", "What the shot shows", "Your password", "Nothing"]],
  ], ["One-minute video", "Script and shot-list a one-minute video."]),

  c("ai-podcasting", "Podcasting with AI", "Beginner", "Plan episodes, questions and notes.", [
    ["Episode plan", "Decide the listener's takeaway and order segments to reach it.", "Outline a 20-minute episode.",
      ["An episode plan starts with:", "The takeaway", "The jingle length", "Random chat"],
      ["Segments should:", "Support the takeaway", "Contradict it randomly", "Be unplanned"]],
    ["Interviews", "Prepare open questions and follow-ups. Check facts about your guest.", "Write six guest questions.",
      ["Open questions invite:", "Detailed answers", "Yes or no only", "Silence"],
      ["Guest facts should be:", "Verified", "Guessed", "Exaggerated"]],
    ["Show notes", "Summaries and timestamps help listeners. Check them against the audio, and get consent for recording and transcription.", "Draft notes for a short recording.",
      ["Recording a guest requires:", "Their consent", "Nothing", "A secret mic"],
      ["Timestamps should be:", "Checked", "Invented", "Removed always"]],
  ], ["Episode kit", "Plan one episode with questions and notes."]),

  c("ai-music", "Music ideas with AI", "Beginner", "Explore lyrics and arrangement responsibly.", [
    ["Lyric ideas", "Give a theme, mood and an image from your life, then rewrite what comes back.", "Write a verse from one real image.",
      ["Personal images make lyrics:", "More specific", "Illegal", "Shorter always"],
      ["AI lines are best treated as:", "Raw material", "Final truth", "Another's property to copy"]],
    ["Arrangement", "Describe instruments, tempo and structure, and trust your ears over the suggestion.", "Sketch verse and chorus structure.",
      ["An arrangement request can include:", "Tempo and instruments", "Bank details", "Nothing"],
      ["The final judge is:", "Your listening", "The first output", "The word count"]],
    ["Rights", "Don't imitate a real artist's voice without permission, and read the tool's licence before release.", "Read one music tool's licence.",
      ["Cloning a singer's voice needs:", "Permission", "A fast computer only", "Nothing"],
      ["Before releasing AI music:", "Check the licence", "Assume all rights", "Remove credits"]],
  ], ["Song sketch", "Create a song outline and note its rights check."]),

  c("ai-design", "Design with AI", "Beginner", "Brief clearly and judge layouts.", [
    ["The brief", "State purpose, audience, content and constraints before asking for ideas.", "Write a brief for a poster.",
      ["A design brief includes:", "Purpose and audience", "Only a colour", "Nothing"],
      ["Constraints:", "Guide better ideas", "Block all design", "Don't matter"]],
    ["Hierarchy", "The most important thing should be seen first. Use size, contrast and space.", "Rank the items on a flyer.",
      ["Visual hierarchy shows:", "What to read first", "File size", "Who paid"],
      ["A tool for emphasis is:", "Contrast", "Clutter", "Tiny text"]],
    ["Accessibility", "Check contrast and readable sizes, and don't rely on colour alone.", "Check one design for contrast.",
      ["Meaning should not rely only on:", "Colour", "Words", "Shapes"],
      ["Low-contrast text is:", "Hard to read", "Always best", "Invisible to nobody"]],
  ], ["Poster concept", "Brief and refine an accessible poster."]),

  c("ai-branding", "Naming and branding", "Intermediate", "Generate options and check them properly.", [
    ["Brand basics", "Define who you serve, what you promise and your tone before naming anything.", "Write a one-sentence promise.",
      ["Naming should follow:", "A clear promise and audience", "A random draw", "A rival's name"],
      ["Tone describes:", "How the brand sounds", "The office size", "The tax rate"]],
    ["Name ideas", "Ask for many names in varied styles and test whether people can say and spell them.", "Shortlist five names.",
      ["A practical name is:", "Easy to say and spell", "Unpronounceable", "Identical to a rival"],
      ["Generate:", "Many varied options", "Only one", "None"]],
    ["Availability", "AI can't confirm a name is free. Search trademarks and domains, and get advice when it matters.", "Search one shortlisted name.",
      ["Can AI guarantee a name is unused?", "No, check registries", "Yes", "Only short names"],
      ["Copying a rival's brand:", "Risks legal trouble", "Is encouraged", "Is invisible"]],
  ], ["Brand sheet", "Define a promise, tone and checked name shortlist."]),

  c("ai-photo-editing", "Photo editing with AI", "Beginner", "Improve pictures without misleading.", [
    ["Common edits", "AI tools can remove objects, sharpen or change backgrounds. Keep your original.", "Plan edits for one photo.",
      ["Before editing:", "Keep the original", "Delete it", "Overwrite it"],
      ["AI tools can:", "Remove unwanted objects", "Recover any lost truth", "Read minds"]],
    ["Artifacts", "Zoom in on edges, hair and shadows, where edits often show.", "Inspect an edited area closely.",
      ["Check carefully:", "Edges and shadows", "File names only", "Nothing"],
      ["Zooming in:", "Reveals flaws", "Creates rights", "Adds pixels of truth"]],
    ["Honesty", "News, evidence and product photos shouldn't be altered in ways that mislead.", "Decide which edits are fair for a product photo.",
      ["Editing a product to hide damage is:", "Misleading", "Good service", "Required"],
      ["Evidence photos should:", "Not be deceptively altered", "Always be beautified", "Be replaced"]],
  ], ["Before and after", "Plan or perform honest edits and explain them."]),

  c("ai-game-ideas", "Game ideas with AI", "Beginner", "Design rules and test fun.", [
    ["Core loop", "Name what the player does repeatedly and why it stays interesting.", "Describe a core loop in one line.",
      ["A core loop is:", "The repeated main activity", "The credits", "The box art"],
      ["It should be:", "Worth repeating", "Hidden", "Painful on purpose"]],
    ["Rules", "Ask the AI to find loopholes and unclear cases in your rules.", "Write five rules and probe them.",
      ["AI can help find:", "Loopholes", "Guaranteed fun", "Players' secrets"],
      ["Unclear rules should be:", "Clarified", "Multiplied", "Ignored"]],
    ["Playtesting", "Only real players show whether a game is fun. Watch where they get stuck.", "Plan a ten-minute playtest.",
      ["Fun is best judged by:", "Real players", "The designer alone", "A chatbot alone"],
      ["During a playtest:", "Observe confusion", "Explain nonstop", "Look away"]],
  ], ["Paper prototype", "Design a small game and a playtest plan."]),
];
