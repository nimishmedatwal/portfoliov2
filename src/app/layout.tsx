import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nimish Medatwal — Software Engineer",
  description: "Full-stack software engineer specializing in AI/LLM applications, distributed systems, and high-performance web experiences.",
  openGraph: {
    title: "Nimish Medatwal — Software Engineer",
    description: "Building distributed systems, AI applications, and immersive digital experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
