import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/component/ui/footer";
import { SessionProvider } from "@/lib/context/session-context";  

import "./globals.css";
import { Header } from "../component/ui/header";
import { ThemeProvider } from "@/component/theme-provider";


// Initialize the fonts
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "AI Therapy Agent",
  description: "Your personal AI therapy companion",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider>
          <SessionProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          </SessionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
