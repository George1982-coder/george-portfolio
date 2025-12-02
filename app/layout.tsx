import type { Metadata } from "next";

import "./globals.css";
import { LanguageProvider } from "./contexts/LanguageContext";

export const metadata: Metadata = {
  title: "George Machaidze - Portfolio",
  description: "Full-stack developer specializing in React, Next.js, and modern web development. View my projects and get in touch.",
  keywords: ["portfolio", "web developer", "React", "Next.js", "TypeScript", "frontend developer"],
  authors: [{ name: "George Machaidze" }],
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
  themeColor: "#0d2626",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className="antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
