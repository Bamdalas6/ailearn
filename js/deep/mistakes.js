import { q, lesson, field } from "./make.js";

export default {
  id: "hallucinations",
  title: "Spotting AI mistakes",
  level: "Beginner",
  category: "Foundations",
  depth: "In-depth",
  blurb: "Understand why AI gets things wrong and build a habit of checking.",
  lessons: [
    lesson("why-mistakes-happen", "Why mistakes happen", 7, {
      body: [
        "A language model produces text that is likely given what came before. Likely and true often overlap, but not always.",
        "Errors are more common with obscure topics, exact figures, quotations, references and recent events. Where information is thin, the model can still produce a smooth, specific answer.",
        "The wording of a question can push the answer. \"Why did this product fail?\" invites reasons even if it didn't fail.",
        "Tone is a poor guide. Models can be wrong confidently and hesitant when right.",
      ],
      example: { label: "A leading question", text: "Leading:  \"Why is Tuesday the worst day to launch?\"\nNeutral:  \"Is there evidence that launch day matters?\n           What would we need to check?\"" },
      takeaways: ["Likely isn't always true.", "Specifics need care.", "Ask neutrally."],
      tryIt: "Ask one leading and one neutral version of a question and compare.",
      quiz: [
        q("Which answer deserves the most suspicion before checking?", "An exact quotation from a little-known person", "A rewrite of a sentence you wrote yourself, where you already know exactly what you meant", "A list of ideas for a poster", "Obscure quotations are easy to invent."),
        q("Why can \"Why did the plan fail?\" mislead?", "It assumes failure, so reasons may be supplied anyway", "Questions that begin with why are usually too long for a model to read all the way through", "Models refuse questions about failure", "Premises steer answers."),
        q("A reply says it is certain. How much does that prove?", "Very little without independent support", "A great deal, because models only express certainty after checking the claim against sources", "That a person approved it", "Tone isn't evidence."),
        q("Which question is more neutral?", "Is there evidence this method works?", "Why is this method so brilliant?", "Confirm this method is best", "It leaves room for no."),
      ],
    }),
    lesson("checking-claims", "Checking claims and sources", 8, {
      body: [
        "Break an answer into separate claims. Decide which ones matter if wrong, and check those first.",
        "Go to a source that is close to the facts: an official page, the original study, the actual document. Open it yourself.",
        "A reference must pass three checks: it exists, it says what is claimed, and it is suitable for the question.",
        "Look for a second independent source for anything important. Many pages repeating one another count as one source.",
      ],
      example: { label: "A claim table", text: "Claim                    Matters?  Source checked     Verdict\nShop opens at 8          yes       official page      wrong: 9\nFounded in 1990s         little    -                  unchecked\nReturns within 30 days   yes       policy document    correct" },
      takeaways: ["Split into claims.", "Go to the original.", "Independent confirmation."],
      tryIt: "Build a claim table for one AI answer with at least four rows.",
      quiz: [
        q("What are the three checks for a reference?", "It exists, says what is claimed and suits the question", "It is long, it was published recently and it is formatted in the standard academic style", "It has a link, a number and a logo", "All three are needed."),
        q("Five websites repeat one unverified post. How many independent sources is that?", "Effectively one", "Five", "Six including the post", "Copies aren't confirmation."),
        q("Which claim should you check first?", "The one that would cause harm if wrong", "The one with the fewest words", "The one you already like", "Prioritise by stakes."),
        q("You can't verify a figure you planned to publish. What should you do?", "Leave it out or say it is unconfirmed", "Publish it anyway, but round the number so that any small error in it will not be noticed", "Attribute it to experts", "Don't present guesses as facts."),
      ],
    }),
    lesson("maths-and-logic", "Numbers, logic and code", 8, {
      body: [
        "Calculations and multi-step reasoning can go wrong at one step while the rest reads well.",
        "Ask to see the steps, then check the important ones yourself, or use a calculator, spreadsheet or program. A shown explanation helps you check but doesn't prove the result.",
        "Estimate first. If you expect about 200 and get 20,000, investigate.",
        "Check units, percentages and what the base is. A rise from 2 to 3 is a 50% increase, not a 1% one.",
      ],
      example: { label: "Estimate, then verify", text: "Question: 19 items at 4.95 each?\nEstimate: about 20 x 5 = 100\nExact:    94.05\nAn answer of 940.50 fails the estimate at once." },
      takeaways: ["Estimate first.", "Verify with a tool.", "Watch units and bases."],
      tryIt: "Have the AI solve a three-step money problem and verify each step.",
      quiz: [
        q("A price rises from 40 to 50. What is the percentage increase?", "25%", "10%", "20%", "10 divided by the original 40."),
        q("The AI shows neat working steps. What follows?", "You can check the steps, but they may still contain errors", "The result is proven correct, since each step is written out where anyone could see it", "The steps cannot be checked", "Working aids checking only."),
        q("Why estimate before reading the answer?", "A wildly different result becomes obvious", "It makes the model calculate faster", "It replaces all checking", "Estimates catch large errors."),
        q("Best way to confirm a column total?", "Recalculate it in a spreadsheet", "Ask for the total to be bolded", "Count the rows only", "Use an exact tool."),
      ],
    }),
    lesson("reducing-errors", "Reducing errors", 7, {
      body: [
        "Give the source material and ask for answers based on it, with the supporting sentence quoted. Then confirm the quotation really appears there.",
        "Give an honest way out: \"If the text doesn't say, tell me that.\"",
        "Split large jobs into smaller ones whose results you can inspect.",
        "For decisions with real consequences, keep a qualified, accountable person in charge. These habits lower risk; they don't remove it.",
      ],
      example: { label: "Grounded question", text: "\"Using only the policy below, can sale items be refunded?\nQuote the sentence you relied on. If the policy doesn't say,\nreply 'Not stated'.\"" },
      takeaways: ["Supply sources.", "Allow 'not stated'.", "Keep a person accountable."],
      tryIt: "Ask a question your document doesn't answer and see whether the instruction holds.",
      quiz: [
        q("Why ask for the supporting sentence?", "So you can confirm the answer against the source", "So that the answer becomes longer and therefore looks more thorough to whoever reads it", "So the source can be deleted", "It makes checking quick."),
        q("After getting a quotation, what should you do?", "Find it in the document", "Trust it, because text placed inside quotation marks has been copied from your document", "Reword it", "Quotations can be wrong too."),
        q("What is the point of allowing \"Not stated\"?", "It gives an alternative to inventing an answer", "It ends every conversation early", "It hides the document", "A way out reduces guessing."),
        q("Do these habits eliminate mistakes?", "No, they lower the risk", "Yes, if all are used", "Yes, for short documents", "Checking is still needed."),
      ],
    }),
  ],
  project: {
    title: "Fact-check an answer",
    brief: "Take a real AI answer and test it properly.",
    fields: [
      field("answer", "The question and answer", "What did you ask, and what were the key claims?"),
      field("checks", "Your checks", "Which sources did you open for which claims?"),
      field("verdict", "Verdicts", "What was right, wrong or unverifiable?"),
      field("habit", "Your checking rule", "When will you check, and how?"),
    ],
  },
};
