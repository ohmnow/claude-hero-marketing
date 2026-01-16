import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Claude Hero - 10X Pair Programmer for Claude Code",
  description: "An intelligent Claude Code plugin that monitors your workflow and provides real-time guidance to help you ship production-grade apps faster.",
  keywords: ["Claude Code", "AI", "pair programmer", "developer tools", "workflow", "productivity"],
  authors: [{ name: "Claude Hero Team" }],
  openGraph: {
    title: "Claude Hero - 10X Pair Programmer",
    description: "Ship faster with AI-powered workflow guidance for Claude Code",
    url: "https://claudehero.dev",
    siteName: "Claude Hero",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Claude Hero - 10X Pair Programmer",
    description: "Ship faster with AI-powered workflow guidance for Claude Code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
