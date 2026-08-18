import Link from "next/link";
import { notFound } from "next/navigation";

import { requireAdmin } from "@/features/admin/server/require-admin";
import { AdminLessonEditorForm } from "@/features/content/client/admin-lesson-editor-form";
import { prisma } from "@/lib/prisma";

type AdminLessonPageProps = { params: Promise<{ lessonId: string }> };

export default async function AdminLessonPage({ params }: AdminLessonPageProps) {
  await requireAdmin();
  const { lessonId } = await params;
  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    include: { module: { include: { course: { select: { title: true } } } } },
  });
  if (!lesson) notFound();

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-5 py-10 sm:px-8">
      <Link className="text-sm font-bold text-amber-800 hover:underline" href="/admin">
        ← Admin CMS
      </Link>
      <header className="mt-7 rounded-3xl bg-stone-900 p-8 text-white">
        <p className="font-bold tracking-wide text-amber-300">{lesson.module.course.title}</p>
        <h1 className="mt-2 text-4xl font-black">{lesson.title}</h1>
      </header>
      <AdminLessonEditorForm initialContentHtml={lesson.contentHtml} lessonId={lesson.id} />
    </main>
  );
}
