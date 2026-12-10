import { q, lesson, field } from "./make.js";

export default {
  id: "creating-with-ai",
  title: "Creating images with AI",
  level: "Beginner",
  category: "Creative",
  depth: "In-depth",
  blurb: "Describe pictures well, refine them, keep a series consistent and use them fairly.",
  lessons: [
    lesson("describe", "Describing an image", 7, {
      body: [
        "An image tool can only use your words and any reference you give. Start with the subject and what it is doing, then the setting.",
        "Add how it should look: medium, style, lighting, colour, viewpoint and framing. \"Close-up\" and \"wide shot from above\" give very different pictures.",
        "Say what the image is for. A phone wallpaper, a diagram for children and a magazine cover need different space and detail.",
        "Describe what you want to see. Some tools handle \"no cars\" poorly, so \"an empty pedestrian street\" may work better.",
      ],
      example: { label: "Building a description", text: "Subject:  an elderly man repairing a bicycle\nSetting:  small workshop, morning\nLook:     watercolour, warm side light\nFraming:  medium shot, space at top for a title\nUse:      poster for a repair club" },
      takeaways: ["Subject, setting, look, framing.", "State the purpose.", "Describe what should be there."],
      tryIt: "Write a description using those five lines, then change only the framing.",
      quiz: [
        q("Which description gives the most control?", "A red kite over a grey beach, wide shot, overcast light, ink sketch", "A really beautiful, high quality, professional picture of a kite that looks amazing", "Kite", "It sets subject, setting, framing, light and medium."),
        q("You need room for a headline. What should you do?", "Ask for empty space where the text will go", "Generate the picture first and then stretch it afterwards until the words somehow fit in", "Add the word \"headline\" several times", "State layout needs."),
        q("\"No people\" keeps producing people. What may work better?", "Describing a deserted scene positively", "Writing \"no people\" fifty times", "Making the image smaller", "Describe the desired result."),
        q("Why state the purpose of an image?", "It affects composition, detail and format", "It grants copyright", "It makes the tool free", "Different uses need different pictures."),
      ],
    }),
    lesson("refine", "Refining step by step", 7, {
      body: [
        "Treat the first result as a test of your description. Decide what is right before listing what is wrong.",
        "Change one thing at a time: light, then angle, then style. If everything changes at once, you can't tell what helped.",
        "If your tool supports editing part of an image or using a reference, fix a small area instead of regenerating the whole picture.",
        "Keep a log of descriptions and results. It turns lucky accidents into something you can repeat.",
      ],
      example: { label: "A refinement log", text: "v1  base description          composition good, light flat\nv2  + low evening sun         light better, background busy\nv3  + plain wall behind       keep" },
      takeaways: ["Keep what works.", "One change per round.", "Log your versions."],
      tryIt: "Make three versions, changing one element each time, and record the effect.",
      quiz: [
        q("The composition is great but one hand is wrong. What is usually best?", "Edit only that area, if the tool allows it", "Regenerate the entire picture repeatedly until a version with perfect hands happens to appear", "Describe the sky in more detail", "A local edit preserves what works."),
        q("Why change one element per round?", "So you can see what that change did", "Because image tools are unable to follow a description that has more than one change in it", "It guarantees a perfect second try", "It isolates effects."),
        q("What belongs in a useful log?", "The description used and what happened", "Only the date you started", "Your account password", "It makes results repeatable."),
        q("Results vary even with the same words. What does that mean for you?", "Generate a few and compare before judging a change", "The words in your description have no real effect, so you may as well stop adjusting them", "The tool is certainly broken now", "Variation can mislead single comparisons."),
      ],
    }),
    lesson("inspect", "Inspecting for problems", 7, {
      body: [
        "Zoom in before you use anything. Check hands, teeth, text, reflections, shadows and objects that should connect.",
        "Check the facts a picture implies. A generated map, diagram, uniform or historical scene can look convincing and be wrong.",
        "Notice who appears and how. Results may lean on stereotypes you never asked for. Describe the variety and roles you actually want.",
        "Show it to someone else. After many versions you stop seeing obvious flaws.",
      ],
      example: { label: "A pre-publish check", text: "[ ] Hands, faces, edges\n[ ] Any lettering is correct\n[ ] Light and shadows agree\n[ ] Nothing factual is invented\n[ ] People shown fairly" },
      takeaways: ["Zoom in.", "Verify implied facts.", "Watch for stereotypes."],
      tryIt: "Run the checklist on one generated image and fix or reject it.",
      quiz: [
        q("An AI diagram of the heart looks polished. Before using it in class you should:", "Check every label and connection against a reliable source", "Use it as it is, because a diagram that looks this polished must be based on good sources", "Increase its size", "Visual quality isn't factual accuracy."),
        q("Where do flaws often hide?", "In hands, lettering and reflections", "Mainly in the centre of the picture, since tools put the least effort into the main subject", "Nowhere in recent images", "These deserve a close look."),
        q("All generated \"leaders\" look alike. What is a good response?", "Describe the range of people you want shown", "Accept it as a fact about leaders", "Remove all people from every project", "Defaults can carry stereotypes."),
        q("Why ask another person to look?", "Fresh eyes catch what you have stopped noticing", "It transfers ownership", "It sharpens the pixels", "Familiarity hides flaws."),
      ],
    }),
    lesson("fair-use", "Rights, consent and labelling", 8, {
      body: [
        "Don't make images of real people without consent, and never sexual, humiliating or deceptive ones. Doing so can cause serious harm and may be illegal.",
        "Usage rights depend on the tool's terms and the law where you are, and these differ. Don't assume you own, or can protect, everything you generate.",
        "Avoid recreating protected characters, logos or a living artist's recognisable work for commercial use without advice or permission.",
        "Label AI-made images when someone could take them for real. News, evidence and testimonials need particular care.",
      ],
      example: { label: "A clear label", text: "\"Illustration created with an AI image tool.\nThis scene did not happen.\"" },
      takeaways: ["Consent for real people.", "Read terms; laws differ.", "Label realistic images."],
      tryIt: "Read one tool's terms and write what you may and may not do with results.",
      quiz: [
        q("A friend asks for a fake photo of their boss looking drunk. What do you do?", "Refuse, because it is deceptive and harmful", "Make it, but only share it in a private group where everyone will understand it is a joke", "Make it, if the boss never asks", "It misrepresents a real person."),
        q("Do you automatically own full rights to every image you generate?", "No, it depends on terms and local law", "Yes, because writing the description makes you the legal owner of the picture everywhere", "Only if you saved it twice", "Rights vary."),
        q("Which most needs a clear AI label?", "A realistic picture of an event that never happened", "An obvious cartoon dragon in your private notes", "A colour swatch", "Viewers could believe it."),
        q("Before selling prints made with AI, what should you check?", "The tool's terms and relevant rights", "Only the printer's paper size", "How many versions you made", "Commercial use raises rights questions."),
      ],
    }),
  ],
  project: {
    title: "A three-image series",
    brief: "Create or fully plan three images that belong together.",
    fields: [
      field("idea", "Idea and audience", "What is the series for?"),
      field("prompts", "Descriptions", "Your three descriptions and what stays consistent."),
      field("log", "Refinement log", "What changed between versions, and why?"),
      field("fair", "Inspection and fair use", "What did you check, and how will you label it?"),
    ],
  },
};
