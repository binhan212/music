import { redirect } from "next/navigation";

import { findFirstPublishedCourse } from "@/features/courses/server/course-repository";

export default async function LearnPage() {
  const course = await findFirstPublishedCourse();
  if (!course) {
    return <main className="p-8">Chưa có lộ trình được xuất bản.</main>;
  }

  redirect(`/learn/${course.slug}`);
}
