import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Hind_Siliguri } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { LangProvider } from "@/lib/i18n";
import "./globals.css";
import "./brand.css";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-display" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const bn = Hind_Siliguri({ subsets: ["bengali", "latin"], weight: ["400", "600"], variable: "--font-bn" });

export const metadata: Metadata = {
  title: "InferHelix | AI agents for your customer chats",
  description: "Done-for-you AI agents for WhatsApp, Messenger and your website. Monthly plans from ৳5,000.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${display.variable} ${sans.variable} ${bn.variable}`}>
      <body className="bg-background text-foreground antialiased">
        <LangProvider>{children}</LangProvider>
        <Toaster />
      </body>
    </html>
  );
}