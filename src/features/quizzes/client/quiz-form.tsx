"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { getOrCreateAnonymousId } from "@/features/identity/client/anonymous-id";
import { submitQuiz } from "@/features/quizzes/server/quiz-actions";
import { quizAnswerSchema } from "@/features/quizzes/schemas";

type QuizQuestion = {
  id: string;
  prompt: string;
  options: unknown;
};

type QuizFormProps = {
  quizId: string;
  passScore: number;
  questions: QuizQuestion[];
};

const formSchema = z.object({ answers: quizAnswerSchema });
type FormValues = z.infer<typeof formSchema>;

function asOptions(value: unknown): { id: string; text: string }[] {
  const parsed = z.array(z.object({ id: z.string(), text: z.string() })).safeParse(value);
  return parsed.success ? parsed.data : [];
}

export function QuizForm({ quizId, passScore, questions }: QuizFormProps) {
  const [result, setResult] = useState<{
    score: number;
    passed: boolean;
    explanations: Record<string, string>;
  } | null>(null);
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { answers: {} },
  });

  async function onSubmit(values: FormValues) {
    setResult(null);
    try {
      setResult(
        await submitQuiz({
          anonymousId: getOrCreateAnonymousId(),
          quizId,
          answers: values.answers,
        }),
      );
    } catch {
      form.setError("root", { message: "Chưa thể nộp bài. Hãy thử lại." });
    }
  }

  return (
    <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
      {questions.map((question, questionIndex) => (
        <fieldset className="rounded-2xl border border-stone-200 bg-white p-5" key={question.id}>
          <legend className="px-1 font-bold text-stone-900">
            {questionIndex + 1}. {question.prompt}
          </legend>
          <div className="mt-4 space-y-3">
            {asOptions(question.options).map((option) => (
              <label
                className="flex cursor-pointer items-start gap-3 rounded-xl p-2 hover:bg-amber-50"
                key={option.id}
              >
                <input
                  className="mt-1 size-4 accent-amber-700"
                  type="radio"
                  value={option.id}
                  {...form.register(`answers.${question.id}`)}
                />
                <span>{option.text}</span>
              </label>
            ))}
          </div>
          {result ? (
            <p className="mt-3 text-sm text-stone-600">{result.explanations[question.id]}</p>
          ) : null}
        </fieldset>
      ))}
      {form.formState.errors.root ? (
        <p className="text-sm font-medium text-red-700">{form.formState.errors.root.message}</p>
      ) : null}
      <button
        className="rounded-full bg-amber-700 px-5 py-3 font-bold text-white hover:bg-amber-800 disabled:opacity-60"
        disabled={form.formState.isSubmitting}
        type="submit"
      >
        {form.formState.isSubmitting ? "Đang chấm..." : "Nộp bài"}
      </button>
      {result ? (
        <p
          aria-live="polite"
          className={`font-bold ${result.passed ? "text-emerald-700" : "text-amber-800"}`}
        >
          Bạn đạt {result.score}% —{" "}
          {result.passed ? "Đã qua bài kiểm tra!" : `Cần ${passScore}% để qua. Hãy thử lại nhé.`}
        </p>
      ) : null}
    </form>
  );
}
