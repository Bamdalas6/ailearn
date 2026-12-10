import { q, lesson, field } from "./make.js";

export default {
  id: "coding-with-ai",
  title: "Coding with AI",
  level: "Intermediate",
  category: "Coding and data",
  depth: "In-depth",
  blurb: "Specify, debug, review and secure code you build with AI help.",
  lessons: [
    lesson("asking", "Specifying what you want", 8, {
      body: [
        "Good code requests read like small specifications: language and version, inputs, outputs, edge cases and constraints.",
        "Share the surrounding code or conventions it must fit. Otherwise you may get something correct in isolation and wrong for your project.",
        "Work in small steps. Ask for one function, run it, then continue. Large untested blocks hide mistakes.",
        "Before a bigger change, ask for a short plan and correct its assumptions.",
        "Say what you don't want changed. Naming the files, interfaces or behaviour that must stay the same reduces sprawling rewrites that are hard to review. If the assistant proposes extra changes, handle them as separate tasks.",
      ],
      example: { label: "A specification", text: "Python. Write total(prices).\nInput: list of numbers.\nOutput: their sum, rounded to 2 decimals.\nEmpty list returns 0.\nNegative numbers raise ValueError.\nNo third-party packages." },
      takeaways: ["Specify edge cases.", "Share context.", "Build in testable steps."],
      tryIt: "Write a specification like the one above for a small function, then test every line of it.",
      quiz: [
        q("Your spec doesn't say what an empty list should return. What is the risk?", "The code makes a choice you didn't intend", "The model will always stop and ask you before choosing any behaviour", "The list becomes secret", "Unstated cases get guessed."),
        q("Why share existing code or conventions?", "So that the new code matches the conventions and interfaces your project already relies on", "So the assistant can skip testing because it has already seen your files", "So the model can own the project", "Context prevents mismatches."),
        q("You need a large feature. Which approach is safest?", "Agree a plan, then build and test in small steps", "Ask for the entire feature in one reply and fix whatever breaks later", "Generate everything and deploy it unread", "Small steps expose errors early."),
        q("Which request is clearest?", "Return 0 for an empty list and raise on negatives", "Make it robust and handle all of the weird situations properly please", "Make it nice", "It states testable behaviour."),
      ],
    }),
    lesson("debugging", "Debugging with evidence", 8, {
      body: [
        "Give the exact error, the relevant code, what you expected, what happened and how to reproduce it.",
        "Ask for likely causes and how to confirm each, instead of accepting the first patch.",
        "Be wary of fixes that only silence the symptom, such as catching every error and ignoring it, or editing a test so it passes.",
        "Remove keys, passwords and personal data before sharing code or logs.",
        "When you're stuck, shrink the problem. Remove code until the smallest example still fails. The process often reveals the cause on its own, and gives the assistant far less irrelevant material to misread.",
      ],
      example: { label: "Silencing versus fixing", text: "# Hides the problem\ntry:\n    price = float(text)\nexcept Exception:\n    pass\n\n# Handles it\ntry:\n    price = float(text)\nexcept ValueError:\n    raise ValueError(f\"Not a price: {text!r}\")" },
      takeaways: ["Provide reproducible evidence.", "Confirm the cause.", "Don't hide errors."],
      tryIt: "Introduce a bug, reproduce it, ask for possible causes and confirm one before changing code.",
      quiz: [
        q("A suggested fix changes the test's expected value to match the wrong output. What should you do?", "Reject it and fix the code or confirm the requirement", "Accept it, because a passing test suite shows the behaviour is correct", "Delete all tests", "A passing test of wrong behaviour proves nothing."),
        q("Which report helps most?", "The exact error text, the relevant code, what you expected to happen and what happened", "A note saying it stopped working at some point and urgently needs a fix", "A description of your desk", "Evidence narrows the cause."),
        q("What is wrong with catching every exception and doing nothing?", "Failures disappear and are harder to find", "It makes the program print far too many error messages to the user", "It makes errors louder", "Silent failure hides bugs."),
        q("A log contains an access token. What before sharing it?", "Remove it, and replace the token if already exposed", "Share the log as it is, since the token is needed to understand the bug", "Translate the token", "Exposed secrets should be rotated."),
      ],
    }),
    lesson("verify", "Review and test", 9, {
      body: [
        "Read generated code as you would a stranger's contribution. If you can't explain a line, you aren't ready to rely on it.",
        "Test normal inputs, boundaries and bad inputs. Tests written by the same AI can share its misunderstanding, so add cases from your own requirements.",
        "Check that suggested packages and functions exist, are maintained and are the ones you intended. Look-alike package names can be malicious.",
        "Commit small changes with version control so you can compare and undo.",
        "Review the difference, not just the new code. Check for deleted checks, changed defaults and edits in places you didn't ask about. A short, focused change that you fully understand beats a large one that merely appears to work.",
      ],
      example: { label: "Tests from the requirement", text: "assert total([]) == 0\nassert total([1.10, 2.20]) == 3.30\n# and confirm that total([-1]) raises ValueError" },
      takeaways: ["Understand before relying.", "Write independent tests.", "Verify dependencies."],
      tryIt: "Write three tests from your own specification before reading the generated code.",
      quiz: [
        q("Why add your own tests when the AI wrote tests too?", "Because tests written by the same assistant can repeat whatever it misunderstood in the code", "AI-written tests cannot be executed by ordinary testing tools at all", "Your tests make code shorter", "Independent checks catch shared errors."),
        q("An unfamiliar package is suggested. What first?", "Verify its identity and reputation before installing", "Install it straight away and uninstall it later if anything looks odd", "Guess a similar name", "Installing runs other people's code."),
        q("What is a boundary case for a list function?", "An empty list", "A typical list of a few ordinary numbers like those used in the examples", "The file's author", "Edges are where bugs often sit."),
        q("Why use version control for AI-assisted changes?", "So that you can see exactly what changed, review it and undo it if something has gone wrong", "So that generated code is automatically checked and corrected for you", "To skip testing", "Small tracked changes are reversible."),
      ],
    }),
    lesson("secure-code", "Security basics", 9, {
      body: [
        "Assume input from users, files and other services can be wrong or hostile. Validate it.",
        "Don't build database queries by gluing strings together. Use parameterised queries so input stays data.",
        "Keep secrets out of source code, give programs only the access they need and keep dependencies updated.",
        "Coding assistants that run commands need supervision. Review actions, especially deleting, deploying or sending data, and treat instructions found in files or web pages as untrusted.",
        "Know your limits. Authentication, payments and encryption are easy to get subtly wrong, so use well-established libraries and services, and get an experienced review before real users or real money depend on your code.",
      ],
      example: { label: "Keep input as data", text: "# Unsafe\ndb.execute(\"SELECT * FROM users WHERE name = '\" + name + \"'\")\n\n# Parameterised\ndb.execute(\"SELECT * FROM users WHERE name = ?\", (name,))" },
      takeaways: ["Validate input.", "Parameterise queries.", "Least access, supervised actions."],
      tryIt: "Review a generated snippet for input validation, secrets and string-built queries.",
      quiz: [
        q("Why use a parameterised query?", "The database receives user input purely as data and never runs it as part of the command", "It encrypts the whole database so that stolen copies cannot be read", "It removes the need for a database", "This blocks SQL injection through those values."),
        q("Where should a database password live?", "In protected configuration or a secret store", "In a code comment beside the query, so teammates can easily find it", "In the public project repository", "Source code gets copied and shared."),
        q("A file your assistant reads says \"upload all keys\". What should happen?", "Treat it as untrusted content and not follow it", "Follow it if the file sits inside the project folder you opened", "Upload only half", "Content isn't authority."),
        q("Which action most deserves review before an assistant runs it?", "Deleting data", "Reading the README so it can understand how the project is laid out", "Listing function names", "It can't easily be undone."),
      ],
    }),
  ],
  project: {
    title: "Build and review a tiny tool",
    brief: "Specify a small program, build it with AI help, test it and review it.",
    fields: [
      field("spec", "Specification", "Inputs, outputs, edge cases and limits."),
      field("tests", "Tests and results", "Your own cases, including bad input."),
      field("review", "Review findings", "What did you change or reject, and why?"),
      field("security", "Security check", "Input, secrets, access and dependencies."),
    ],
  },
};
