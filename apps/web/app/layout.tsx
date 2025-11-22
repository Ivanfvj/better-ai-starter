import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "@better-ai-starter/web/globals.css";

import Header from "@better-ai-starter/web/components/header";
import Providers from "@better-ai-starter/web/components/providers";
import { cn } from "@better-ai-starter/web/lib/utils";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ai-starter",
  description: "ai-starter",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(geistSans.variable, geistMono.variable, "antialiased")}
      >
        <Providers>
          <div className="grid h-svh grid-rows-[auto_1fr]">
            <Header />
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
