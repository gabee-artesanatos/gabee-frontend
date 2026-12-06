import type { Metadata } from "next";
import {
  Homemade_Apple,
  Libre_Baskerville,
  Manrope,
} from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Footer } from "@/components/global/footer";
import { Header } from "@/components/global/header";
import { WhatsAppButton } from "@/components/global/whatsappButton";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-libre-baskerville",
});

const homemadeApple = Homemade_Apple({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-homemade-apple",
});

export const metadata: Metadata = {
  title: "Gabee",
  description: "A vida tem nossas impressões",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={cn(
        "h-full antialiased font-sans",
        manrope.variable,
        libreBaskerville.variable,
        homemadeApple.variable
      )}
    >
      <body className="min-h-full flex flex-col bg-background">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
