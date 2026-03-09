import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import "./globals.css";

const kanit = Kanit({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-kanit",
});

export const metadata: Metadata = {
  title: "Beverage Concierge AI",
  description: "AI ผู้ช่วยแนะนำเครื่องดื่มที่เหมาะกับคุณ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className={`${kanit.className} antialiased text-[#111827] min-h-screen relative`}>
        <div className="absolute inset-0 bg-gradient-to-br from-[#F3F4F6] via-[#E2E8F0] to-[#CFD8DC] -z-10" />
        <div className="min-h-screen flex flex-col items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-white/60 backdrop-blur-xl shadow-2xl rounded-3xl overflow-hidden border border-white/50">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
