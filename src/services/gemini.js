import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

export async function generateAssessmentQuestions(
  interest,
  level
) {
  try {

    const response =
      await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `
Create exactly 3 cognitive assessment questions.

Interest: ${interest}

Knowledge Level: ${level}

Level Rules:

If Beginner:
- Use simple language.
- Ask practical questions.
- Avoid technical terms.

If Intermediate:
- Ask deeper reasoning questions.
- Mix practical and conceptual thinking.

If Advanced:
- Ask expert-level questions.
- Use domain-specific concepts.
- Focus on analysis, evaluation, and complex decision-making.
Example:
[
  "Question 1",
  "Question 2",
  "Question 3"
]
`,
      });

    console.log(
      "RAW GEMINI:",
      response.text
    );
    console.log(
  "KEY:",
  import.meta.env.VITE_GEMINI_API_KEY
);

    const cleaned =
      response.text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

    return JSON.parse(cleaned);

  }catch (error) {

  console.error(
    "QUESTION ERROR:",
    error
  );

  alert(
    JSON.stringify(error, null, 2)
  );

  return [
    `ERROR 1 - ${interest} - ${level}`,
    `ERROR 2 - ${interest} - ${level}`,
    `ERROR 3 - ${interest} - ${level}`
  ];
}
}