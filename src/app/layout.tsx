import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OpenClawd Extension Pack — Turn openclaw into a real agent orchestrator",
  description:
    "12,500+ lines of production code for openclaw. Autonomous goal execution, parallel task planning, trend monitoring, 24 pre-built agents, and a full Mission Control dashboard. $29 one-time.",
  openGraph: {
    title: "OpenClawd Extension Pack — 12.5K lines of agent orchestration for openclaw",
    description:
      "Autonomous goals with budget governance. Parallel task planning. 24 agents. A full dashboard. Turn openclaw into a real agent orchestrator. $29 launch price.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OpenClawd Extension Pack for openclaw",
    description:
      "12.5K lines of production code. Autonomous goals, parallel planning, 24 agents, full dashboard. $29.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
