import Link from "next/link";

export default function AdminAccessDeniedPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl items-center px-6">
      <section className="rounded-3xl border border-amber-100 bg-white p-8 shadow-sm">
        <p className="font-bold text-amber-700">KHU VỰC QUẢN TRỊ</p>
        <h1 className="mt-3 text-3xl font-black text-stone-900">Bạn chưa có quyền truy cập</h1>
        <p className="mt-4 leading-7 text-stone-600">
          Đăng nhập bằng Google khi OAuth đã được cấu hình, sau đó quản trị viên hệ thống cần gán
          role <code>ADMIN</code> cho tài khoản của bạn trong database.
        </p>
        <Link
          className="mt-6 inline-flex rounded-full bg-amber-700 px-4 py-2 font-bold text-white"
          href="/"
        >
          Về trang chủ
        </Link>
      </section>
    </main>
  );
}
