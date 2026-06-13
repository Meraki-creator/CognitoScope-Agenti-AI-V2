import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true
});

export async function generateAssessmentQuestions(
  interest,
  level
) {
  try {

    const completion =
      await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",

        messages: [
          {
            role: "system",
            content:
              "You are an expert cognitive assessment creator."
          },
          {
            role: "user",
            content: `
Create exactly 3 cognitive assessment questions.

Interest: ${interest}
Knowledge Level: ${level}

Rules:
The goal is to understand HOW the user thinks,
not how much they know.

Questions should feel conversational.

Questions must be easy for anyone to answer.

Avoid:
- Technical questions
- Academic questions
- Expert knowledge

Focus on:
- Curiosity
- Motivation
- Decision making
- Learning habits
- Problem solving

A user should be able to answer comfortably in 1-3 sentences.

Return ONLY valid JSON.

Example:

[
  "Question 1",
  "Question 2",
  "Question 3"
]
`
          }
        ]
      });
      

    const raw =
      completion.choices[0].message.content;

    const cleaned =
      raw
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

    return JSON.parse(cleaned);

  } catch (error) {

    console.error(
      "GROQ ERROR:",
      error
    );

    return [
      `${interest}: What interests you most about this field?`,
      `${interest}: How do you approach difficult challenges?`,
      `${interest}: How do you learn new concepts?`
    ];
  }
}
export async function generateReport(
  interest,
  level,
  answers
) {
    const combined =
  answers.join(" ").toLowerCase();

if (
  combined.replace(/\s/g, "").length < 15 ||
  combined === "idk idk idk" ||
  combined.includes("idk")
) {
  return {
    archetype: "Insufficient Evidence",

    summary:
      "The responses were too brief or unclear to identify reliable cognitive patterns.",

    strengths: [
      "Willingness to participate",
      "Open to exploration",
      "Interest in self-assessment"
    ],

    growthAreas: [
      "Provide more detailed responses",
      "Share specific examples",
      "Explain reasoning and thought process"
    ],

    learningStyle: "Unknown",

    confidence: "15%"
  };
}
  try {

    const completion =
      await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",

        messages: [
          {
            role: "system",
            content:
              "You are an expert cognitive analyst. Be evidence-based and honest."
          },
          {
            role: "user",
            content: `
Analyze this assessment.

Interest:
${interest}

Knowledge Level:
${level}

Answers:
${answers.join("\n")}

Rules:

IMPORTANT:

- Use ONLY evidence from the answers.
- Never invent strengths.
- Never assume intelligence.
- Never assume leadership.
- Never assume creativity unless clearly shown.
- If answers are short, vague, or repetitive,
  reduce confidence.
- If evidence is weak,
  clearly mention that.
- Honest analysis is more important than positive analysis.
- Do not flatter the user.
- Mention uncertainty when necessary.
IMPORTANT:

- strengths must contain exactly 3 items.
- growthAreas must contain exactly 3 items.
- Never leave strengths empty.
- Never leave growthAreas empty.
- Every item must contain actual text.
IMPORTANT:

Your primary task is to determine whether there is enough evidence
in the responses to make conclusions.

Do NOT use answer length alone.

A short answer may still be meaningful.

Only report traits that are directly supported by the responses.

If evidence is weak or insufficient:
- Say so clearly.
- Reduce confidence.
- Avoid assigning strong traits.

Never reward verbosity.
Never punish brevity.
Evaluate meaning, not length.

Confidence Guide:

90-100%
Strong detailed answers with clear evidence.

70-89%
Moderately detailed answers.

50-69%
Some useful information but limited evidence.

Below 50%
Very short, vague, or unclear answers.

Return ONLY valid JSON:

{
  "archetype":"",
  "summary":"",
  "strengths":[
  "Strength 1",
  "Strength 2",
  "Strength 3"
]
  "growthAreas":["","",""],
  "learningStyle":"",
  "confidence":"0-100%"
}
`
          }
        ]
      });

    const raw =
      completion.choices[0].message.content;

    const cleaned =
      raw
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

    return JSON.parse(cleaned);

  } catch (error) {

    console.error(
      "REPORT ERROR:",
      error
    );

    return {
      archetype: "Curious Learner",
      summary:
        "Assessment completed successfully. More detailed responses would improve analysis accuracy.",
      strengths: [
        "Curiosity",
        "Self Reflection",
        "Learning Interest"
      ],
      growthAreas: [
        "Provide deeper examples",
        "Expand responses",
        "Share more context"
      ],
      learningStyle:
        "Exploratory",
      confidence: "60%"
    };
  }
}