import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jet = JetBrains_Mono({
  variable: "--font-jet",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "AI Front Desk — the receptionist your website never had",
  description:
    "A live demo of an AI receptionist for small businesses: it answers visitors from your business info, asks the right questions, and drops a qualified lead in your inbox. Watch both sides of the conversation at once.",
  openGraph: {
    title: "AI Front Desk",
    description:
      "Chat as a customer on a demo business site — and watch the qualified lead assemble itself in the owner's back office, live.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jet.variable} h-full antialiased`}>
      <head>
        <link
          rel="preconnect"
          href="https://api.fontshare.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://api.fontshare.com/v2/css?f[]=gambetta@500,600,700&f[]=general-sans@400,500,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="grain min-h-full flex flex-col">{children}</body>
    </html>
  );
}
