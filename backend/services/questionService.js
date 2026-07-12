import { ChatGroq } from "@langchain/groq";
import { PromptTemplate } from "@langchain/core/prompts";
import "dotenv/config";


export async function generateQuestions(interest, level) {
  const llm = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,
  model: "llama-3.3-70b-versatile",
  temperature: 0.8,
});
  const prompt = PromptTemplate.fromTemplate(`
You are an expert cognitive assessment designer.

Generate exactly THREE assessment questions.

Interest:
{interest}

Knowledge Level:
{level}

Rules:
- Questions must match the user's interest.
- Adjust difficulty based on the user's knowledge level.
- Focus on curiosity, reasoning, learning, and decision making.
- Maximum 18 words each.
- Return ONLY a JSON array.

Example:
[
  "Question 1",
  "Question 2",
  "Question 3"
]
`);

  const formattedPrompt = await prompt.format({
    interest,
    level,
  });

  const response = await llm.invoke(formattedPrompt);

  return JSON.parse(response.content);
}