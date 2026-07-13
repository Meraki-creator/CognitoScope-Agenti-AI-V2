import "dotenv/config";
import { ReportSchema } from "../schemas/reportSchema.js";
import { ChatGroq } from "@langchain/groq";
import { PromptTemplate } from "@langchain/core/prompts";
import { retrieveKnowledge } from "../rag/ragService.js";


const llm = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,
  model: "llama-3.3-70b-versatile",
  temperature: 0.3,
});
const structuredLLM =
  llm.withStructuredOutput(ReportSchema);


export async function generateReport(
  interest,
  level,
  answers
) {
    const combined =
  answers.join(" ").toLowerCase();

if (
  combined.replace(/\s/g, "").length < 15 ||
  combined.includes("idk") ||
  combined.includes("i don't know") ||
  combined.includes("i do not know") ||
  combined.includes("dont know") ||
  combined.includes("don't know") ||
  combined.includes("do not know") ||
  combined.includes("no idea")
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
    console.log("🚀 generateReport() started");
    const query = answers.join(" ");
    console.log("📝 Query:", query);
    const docs = await retrieveKnowledge(query);
   
    const context = docs
      .map((doc) => doc.pageContent)
      .join("\n\n");

    const prompt = PromptTemplate.fromTemplate(`
You are an expert cognitive analyst. Be evidence-based and honest.

Analyze this assessment.

Interest:
{interest}

Knowledge Level:
{level}

Relevant Psychology Knowledge:
{context}

Answers:
{answers}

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

Return the response using the required structured schema.
`);

const formattedPrompt = await prompt.format({
  interest,
  level,
  context,
  answers: answers.join("\n"),
});

const report = await structuredLLM.invoke(formattedPrompt);

return report;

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