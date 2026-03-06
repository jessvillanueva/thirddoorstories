import "./globals.css";
import type { Metadata } from "next";
import Header from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "Third Door Stories",
  description: "Stories of the hidden builder world.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="pt-24">{children}</main>
      </body>
    </html>
  );
}
