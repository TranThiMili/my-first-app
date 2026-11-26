import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Web của tôi",
  description: "Học Next.js từ đầu",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>
        <nav className="flex gap-4 border-b p-4">
          <Link href="/">Trang chủ</Link>
          <Link href="/about">Giới thiệu</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}