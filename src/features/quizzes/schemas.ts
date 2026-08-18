import { z } from "zod";

export const quizAnswerSchema = z.record(z.string().min(1), z.string().min(1));

export const quizSubmissionSchema = z.object({
  anonymousId: z.string().uuid(),
  quizId: z.string().cuid(),
  answers: quizAnswerSchema,
});
