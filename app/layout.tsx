import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Lato } from "next/font/google";
import "./globals.css";

const lato = Lato({
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Education Web | Professional University Template",
  description: "Join with us and be a part of the success.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={lato.className}>
      <body className="font-sans bg-white text-gray-900 antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
