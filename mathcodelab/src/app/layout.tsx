import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { AuthProvider } from "@/components/providers/session-provider";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "MeruDB - The Control Plane for PostgreSQL",
  description: "Enterprise PostgreSQL management platform. Control plane for Postgres running anywhere with Agentic DBAs powered by proprietary AI tuning models.",
  keywords: ["PostgreSQL", "database", "DBA", "AI", "enterprise", "control plane", "database management", "postgres"],
  authors: [{ name: "MeruDB" }],
  openGraph: {
    title: "MeruDB - The Control Plane for PostgreSQL",
    description: "Enterprise PostgreSQL management with Agentic DBAs. Master PostgreSQL through gamified learning.",
    type: "website",
    siteName: "MeruDB",
  },
  twitter: {
    card: "summary_large_image",
    title: "MeruDB - The Control Plane for PostgreSQL",
    description: "Enterprise PostgreSQL management with Agentic DBAs",
  },
  robots: {
    index: true,
    follow: true,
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
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased min-h-screen bg-background db-pattern`}
      >
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
