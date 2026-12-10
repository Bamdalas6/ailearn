import { inCategory } from "./make.js";

const c = inCategory("Coding and data");

export default [
  c("python-with-ai", "Python with AI", "Beginner", "Learn first programs with a patient helper.", [
    ["First programs", "Ask for a tiny example, run it and change one line to see what happens.", "Print your name, then change the message.",
      ["A good way to learn code is to:", "Run and modify small examples", "Only read", "Copy huge programs"],
      ["Changing one line at a time:", "Shows its effect", "Breaks learning", "Is impossible"]],
    ["Errors", "Read the last lines of an error, then ask what the message means before asking for a fix.", "Cause a name error on purpose.",
      ["An error message is:", "A clue about the problem", "Noise to delete", "A virus"],
      ["Ask first:", "What the error means", "For a new computer", "Nothing"]],
    ["Practice", "Write your own attempt, then ask for a review.", "Solve a small task before asking.",
      ["Learning improves when you:", "Try before asking", "Never try", "Memorise outputs"],
      ["A review request should include:", "Your code", "Only the title", "Passwords"]],
  ], ["Small script", "Write and test a tiny Python script."]),

  c("web-pages-with-ai", "Web pages with AI", "Beginner", "HTML, CSS and checking in the browser.", [
    ["Structure", "HTML describes content and structure, and CSS describes how it looks.", "Make a page with a heading and list.",
      ["HTML mainly defines:", "Structure and content", "Server electricity", "Email"],
      ["CSS mainly controls:", "Appearance", "Databases", "Passwords"]],
    ["Responsive layout", "Test narrow and wide screens. Ask for layouts that wrap instead of overflowing.", "View a page at phone width.",
      ["Why test narrow screens?", "Many visitors use phones", "Phones show nothing", "It changes the domain"],
      ["Overflowing content should:", "Wrap or scroll sensibly", "Be ignored", "Be hidden from all"]],
    ["Accessibility", "Use real buttons and labels, and give images meaningful alternative text.", "Add alt text to an image.",
      ["Alternative text helps:", "People using screen readers", "Only designers", "The cable"],
      ["A clickable action should use:", "A button or link", "A blank space", "A comment"]],
  ], ["Personal page", "Build and check a one-page site."]),

  c("sql-with-ai", "SQL with AI", "Intermediate", "Ask questions of data safely.", [
    ["Describing tables", "Give table and column names and an example of the result you want.", "Describe two related tables.",
      ["A query request needs:", "The table structure", "Production passwords", "Nothing"],
      ["An example result:", "Clarifies the goal", "Confuses always", "Runs the query"]],
    ["Reading queries", "Ask for a clause-by-clause explanation and check join conditions.", "Explain a simple query line by line.",
      ["A wrong join can:", "Duplicate or lose rows", "Improve accuracy always", "Do nothing ever"],
      ["Before trusting a query:", "Understand it", "Run it on live data blind", "Shorten names"]],
    ["Safety", "Try changes on test data first, and have a backup before updating or deleting.", "Write a SELECT to preview rows a delete would hit.",
      ["Before a DELETE:", "Preview rows and have a backup", "Run it twice", "Remove the WHERE"],
      ["Test data is:", "Safe for experiments", "The live database", "Useless"]],
  ], ["Query set", "Write and verify three queries on sample data."]),

  c("data-analysis-ai", "Data analysis with AI", "Intermediate", "Move from questions to careful conclusions.", [
    ["The question", "State the decision the analysis should inform before making charts.", "Write a question your data could answer.",
      ["Analysis should start with:", "A question", "A pie chart", "A conclusion"],
      ["Knowing the decision:", "Focuses the work", "Biases nothing ever", "Is pointless"]],
    ["Data checks", "Look for missing values, duplicates and impossible entries.", "List checks for a sample table.",
      ["An age of 400 is:", "A value to investigate", "Surely correct", "Best averaged in"],
      ["Missing values should be:", "Noticed and handled openly", "Silently invented", "Ignored always"]],
    ["Conclusions", "A correlation alone doesn't show cause. Report uncertainty and sample size.", "Find an alternative explanation for a trend.",
      ["Two things rising together prove cause?", "No", "Yes", "Only in summer"],
      ["Reporting sample size:", "Helps judge confidence", "Hides truth", "Is decoration"]],
  ], ["Data story", "Answer a question from a small dataset and state limits."]),

  c("api-basics", "APIs for AI apps", "Intermediate", "How apps talk to models.", [
    ["Requests and responses", "An API lets your program send a request and receive a response in an agreed format.", "Sketch what a chat request might contain.",
      ["An API is:", "A defined way for programs to communicate", "A type of screen", "A password list"],
      ["A response is:", "What the service sends back", "The cable", "The user's mood"]],
    ["Keys", "API keys identify and bill you. Keep them on a server or in a secret store, never in public code.", "Check where a project keeps its secrets.",
      ["API keys belong:", "In secure server-side storage", "In public web pages", "In screenshots"],
      ["A leaked key should be:", "Revoked and replaced", "Left alone", "Shared"]],
    ["Failures", "Requests can fail or be limited. Handle errors, retry sensibly and tell the user.", "List three failures to handle.",
      ["When rate limited:", "Wait before retrying", "Hammer the service", "Crash silently"],
      ["Users should:", "See a clear message", "See nothing", "Be blamed"]],
  ], ["API design note", "Plan a small app that calls a model, with key handling and errors."]),

  c("no-code-automation", "No-code automation", "Beginner", "Connect steps without writing programs.", [
    ["Triggers and actions", "An automation starts with a trigger and performs actions. Write the flow in words first.", "Describe one trigger and two actions.",
      ["A trigger is:", "The event that starts a flow", "The final report", "A user's name"],
      ["Writing the flow first:", "Exposes gaps", "Slows everything forever", "Is impossible"]],
    ["Approval steps", "Put a human check before sending messages, spending money or deleting things.", "Mark where approval is needed.",
      ["Which needs approval?", "Sending customer emails automatically", "Reading a label", "Counting rows"],
      ["Approval steps:", "Limit costly mistakes", "Add errors", "Hide actions"]],
    ["Monitoring", "Log runs and get alerts on failure. Give each automation an owner.", "Decide what you'd log.",
      ["If an automation fails:", "Someone should be alerted", "Nobody should know", "Delete the logs"],
      ["Each automation needs:", "An owner", "A mascot", "Secrecy"]],
  ], ["Automation map", "Design one automation with approval and alerts."]),

  c("ai-agents", "Understanding AI agents", "Intermediate", "Systems that plan and use tools.", [
    ["What agents do", "An agent uses a model to choose steps and tools toward a goal, often over several turns.", "Describe a task that needs several steps.",
      ["An AI agent typically:", "Chooses actions toward a goal", "Only prints one word", "Is a person"],
      ["Tools let an agent:", "Act or look things up", "Ignore the goal", "Become human"]],
    ["Permissions", "Give only the access the task needs and require approval for risky actions.", "List the minimum access for an assistant.",
      ["An agent should have:", "The least access it needs", "Every password", "Unlimited spending"],
      ["Deleting records should:", "Require approval", "Be automatic always", "Be unlogged"]],
    ["Untrusted input", "Web pages and emails may contain instructions meant to mislead an agent. Treat them as data.", "Think how a malicious email might try to redirect an agent.",
      ["Instructions hidden in a web page should be:", "Treated as untrusted data", "Obeyed", "Forwarded to everyone"],
      ["This risk is often called:", "Prompt injection", "Screen burn", "Cold start"]],
  ], ["Agent safety plan", "Design an agent task with limits and approvals."]),

  c("testing-ai-apps", "Testing AI apps", "Advanced", "Measure quality instead of guessing.", [
    ["Test sets", "Collect realistic inputs, including difficult and unwanted ones, with notes on good behaviour.", "Write ten test inputs.",
      ["A test set should include:", "Hard and unusual cases", "Only the demo", "Nothing"],
      ["Each case benefits from:", "A description of good behaviour", "A random score", "Secrecy"]],
    ["Grading", "Use exact checks where possible and clear rubrics elsewhere. Spot-check any automated grader.", "Write a three-point rubric.",
      ["A rubric:", "Makes judgement consistent", "Removes all judgement", "Is a model"],
      ["Automated graders should be:", "Checked against human judgement", "Trusted blindly", "Hidden"]],
    ["Regression", "Rerun the set after changing prompts or models and compare results.", "Plan when to rerun tests.",
      ["After switching models:", "Rerun the tests", "Assume equality", "Delete tests"],
      ["A regression is:", "Something that got worse", "A new logo", "A faster network"]],
  ], ["Evaluation plan", "Create a test set and rubric for an AI feature."]),
];
