import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Piano Bắt Đầu",
  description: "Học piano miễn phí cho người mới bắt đầu.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
