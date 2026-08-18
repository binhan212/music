import Link from "next/link";
import { notFound } from "next/navigation";

import { findPublishedCourseBySlug } from "@/features/courses/server/course-repository";

type CoursePageProps = { params: Promise<{ courseSlug: string }> };

export default async function CoursePage({ params }: CoursePageProps) {
  const { courseSlug } = await params;
  const course = await findPublishedCourseBySlug(courseSlug);
  if (!course) notFound();

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-5 py-10 sm:px-8">
      <Link className="text-sm font-bold text-amber-800 hover:underline" href="/">
        ← Trang chủ
      </Link>
      <header className="mt-8 rounded-3xl bg-stone-900 p-7 text-white sm:p-10">
        <p className="font-bold tracking-wide text-amber-300">LỘ TRÌNH CHO NGƯỜI MỚI</p>
        <h1 className="mt-3 text-3xl font-black sm:text-5xl">{course.title}</h1>
        <p className="mt-4 max-w-2xl text-stone-300">{course.description}</p>
        <p className="mt-6 text-sm font-bold text-amber-200">
          {course.estimatedMinutes} phút · {course.modules.length} mô-đun
        </p>
      </header>
      <ol className="mt-8 space-y-4">
        {course.modules.map((courseModule) => {
          const lesson = courseModule.lessons[0];
          return (
            <li
              className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"
              key={courseModule.id}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-amber-700">BƯỚC {courseModule.order}</p>
                  <h2 className="mt-1 text-xl font-black text-stone-900">{courseModule.title}</h2>
                  <p className="mt-2 text-stone-600">{courseModule.objective}</p>
                </div>
                {lesson ? (
                  <Link
                    className="rounded-full bg-amber-700 px-4 py-2 font-bold text-white hover:bg-amber-800"
                    href={`/learn/lessons/${lesson.slug}`}
                  >
                    Học {lesson.estimatedMinutes} phút
                  </Link>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </main>
  );
}
