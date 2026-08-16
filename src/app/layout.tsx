import type { Metadata } from "next";
import { EB_Garamond, Be_Vietnam_Pro, Courier_Prime } from "next/font/google";
import "./globals.css";

const ebGaramond = EB_Garamond({
  variable: "--font-serif",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-sans",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
});

const courierPrime = Courier_Prime({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Vietnamese Odyssey — Sổ Tay Du Hành",
  description: "Trang web lưu giữ kỷ niệm, con dấu hành trình và câu nói để đời của nhóm 5 người bạn trên khắp dải đất hình chữ S.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${ebGaramond.variable} ${beVietnamPro.variable} ${courierPrime.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#140e0a] text-[#f5ebd9] selection:bg-[#d48c46] selection:text-[#1e1005]">
        {children}
      </body>
    </html>
  );
}

