"use server";

import { quizSubmissionSchema } from "@/features/quizzes/schemas";
import { prisma } from "@/lib/prisma";

export async function submitQuiz(input: unknown) {
  const data = quizSubmissionSchema.parse(input);
  const quiz = await prisma.quiz.findUnique({
    where: { id: data.quizId },
    include: { questions: { orderBy: { order: "asc" } } },
  });

  if (!quiz) {
    throw new Error("Không tìm thấy bài kiểm tra.");
  }

  const correctAnswers = quiz.questions.filter(
    (question) => data.answers[question.id] === question.correctOptionId,
  ).length;
  const score = Math.round((correctAnswers / quiz.questions.length) * 100);

  await prisma.quizAttempt.create({
    data: { anonymousId: data.anonymousId, quizId: quiz.id, score, answers: data.answers },
  });

  return {
    score,
    passed: score >= quiz.passScore,
    explanations: Object.fromEntries(
      quiz.questions.map((question) => [question.id, question.explanation]),
    ),
  };
}
