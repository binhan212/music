import Link from "next/link";
import { notFound } from "next/navigation";

import { ProgressButton } from "@/features/progress/client/progress-button";
import { QuizForm } from "@/features/quizzes/client/quiz-form";
import { findPublishedLessonBySlug } from "@/features/lessons/server/lesson-repository";

type LessonPageProps = { params: Promise<{ lessonSlug: string }> };

export default async function LessonPage({ params }: LessonPageProps) {
  const { lessonSlug } = await params;
  const lesson = await findPublishedLessonBySlug(lessonSlug);
  if (!lesson) notFound();

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 py-10 sm:px-8">
      <Link
        className="text-sm font-bold text-amber-800 hover:underline"
        href={`/learn/${lesson.module.course.slug}`}
      >
        ← {lesson.module.course.title}
      </Link>
      <header className="mt-8 border-b border-amber-100 pb-8">
        <p className="font-bold tracking-wide text-amber-700">
          BÀI HỌC · {lesson.estimatedMinutes} PHÚT
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-stone-900">{lesson.title}</h1>
        <p className="mt-4 text-lg leading-8 text-stone-600">{lesson.module.objective}</p>
        <div className="mt-6">
          <ProgressButton lessonId={lesson.id} />
        </div>
      </header>
      <article className="prose prose-stone mt-8 max-w-none rounded-3xl bg-white p-6 shadow-sm sm:p-8">
        <div dangerouslySetInnerHTML={{ __html: lesson.contentHtml }} />
        <p className="mt-5 text-lg leading-8 text-stone-700">
          Hãy đọc mục tiêu, sau đó thử nhận biết nốt trên piano ở bài luyện bên dưới. Bạn không cần
          chơi nhanh — sự đều đặn quan trọng hơn tốc độ.
        </p>
      </article>
      {lesson.quiz ? (
        <section className="mt-10">
          <div className="mb-5">
            <p className="font-bold tracking-wide text-amber-700">KIỂM TRA NHANH</p>
            <h2 className="mt-1 text-2xl font-black text-stone-900">Bạn đã nắm được chưa?</h2>
          </div>
          <QuizForm
            passScore={lesson.quiz.passScore}
            questions={lesson.quiz.questions}
            quizId={lesson.quiz.id}
          />
        </section>
      ) : null}
      <aside className="mt-10 rounded-3xl bg-stone-900 p-6 text-white">
        <p className="font-bold text-amber-300">SẴN SÀNG THỰC HÀNH?</p>
        <h2 className="mt-2 text-2xl font-black">Luyện bài Chào Piano</h2>
        <p className="mt-3 text-stone-300">
          Nghe giai điệu, xem phím được gợi ý và luyện từng đoạn.
        </p>
        <Link
          className="mt-5 inline-flex rounded-full bg-amber-400 px-4 py-2 font-bold text-stone-950 hover:bg-amber-300"
          href="/learn/songs/chao-piano"
        >
          Mở bài luyện
        </Link>
      </aside>
    </main>
  );
}
