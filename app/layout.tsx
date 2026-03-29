import type { ReactNode } from "react";
import TopNav from "@/components/layout/TopNav";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-orange-50/30 text-neutral-900">
        <TopNav />
        <main className="mx-auto min-h-screen max-w-8xl px-4 py-6 sm:px-6 lg:px-6">
          {children}
        </main>
      </body>
    </html>
  );
}