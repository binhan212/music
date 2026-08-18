import Link from "next/link";

const promises = [
  "Học theo từng bước, không cần biết nhạc lý trước.",
  "Tập ngay với piano ảo bằng chuột, cảm ứng hoặc bàn phím.",
  "Hoàn thành bài hát đầu tiên với tốc độ luyện phù hợp.",
];

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col px-6 py-12 sm:px-10">
      <header className="flex items-center justify-between">
        <p className="text-lg font-black tracking-tight text-amber-700">Piano Bắt Đầu</p>
        <Link
          className="font-semibold text-amber-800 underline-offset-4 hover:underline"
          href="/learn"
        >
          Vào lộ trình
        </Link>
      </header>
      <section className="grid flex-1 items-center gap-10 py-16 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="mb-4 font-semibold text-amber-700">HỌC PIANO MIỄN PHÍ</p>
          <h1 className="max-w-2xl text-4xl font-black tracking-tight text-stone-900 sm:text-6xl">
            Chơi bài đầu tiên, từ nốt nhạc đầu tiên.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-stone-600">
            Lộ trình ngắn cho người hoàn toàn mới: làm quen với phím đàn, nhạc lý cơ bản và luyện
            một bài hát trọn vẹn.
          </p>
          <Link
            className="mt-8 inline-flex rounded-full bg-amber-700 px-6 py-3 font-bold text-white transition hover:bg-amber-800 focus:ring-4 focus:ring-amber-300 focus:outline-none"
            href="/learn"
          >
            Bắt đầu học miễn phí
          </Link>
        </div>
        <aside className="rounded-3xl border border-amber-100 bg-white p-7 shadow-sm">
          <p className="font-bold text-stone-900">Bạn sẽ làm được gì?</p>
          <ul className="mt-5 space-y-4 text-stone-700">
            {promises.map((promise) => (
              <li className="flex gap-3" key={promise}>
                <span aria-hidden className="font-black text-amber-700">
                  ✓
                </span>
                <span>{promise}</span>
              </li>
            ))}
          </ul>
        </aside>
      </section>
    </main>
  );
}
