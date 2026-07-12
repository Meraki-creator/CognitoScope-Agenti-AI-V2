import { z } from "zod";

export const ReportSchema = z.object({
  archetype: z.string(),

  summary: z.string(),

  strengths: z.array(z.string()).length(3),

  growthAreas: z.array(z.string()).length(3),

  learningStyle: z.string(),

  confidence: z.string(),
});