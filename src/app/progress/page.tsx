import { ProgressOverview } from "@/features/progress/client/progress-overview";

export default function ProgressPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl items-center px-5 py-10 sm:px-8">
      <section className="w-full rounded-3xl border border-amber-100 bg-white p-8 text-center shadow-sm">
        <p className="font-bold tracking-wide text-amber-700">TIẾN ĐỘ CỦA BẠN</p>
        <h1 className="mt-3 text-3xl font-black text-stone-900">Hành trình piano của bạn</h1>
        <ProgressOverview />
      </section>
    </main>
  );
}
