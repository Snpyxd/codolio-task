import type { Metadata } from "next";
import "./globals.css";
import { CursorFollower } from "@/components/CursorFollower";

export const metadata: Metadata = {
  title: "DSA Practice Sheet",
  description: "Interactive question management with topics, sub-topics, and drag-and-drop reordering",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen">
        <CursorFollower />
        {children}
      </body>
    </html>
  );
}
