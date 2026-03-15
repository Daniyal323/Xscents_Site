import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { LuxuryCursor } from "@/components/LuxuryCursor";
import { EmailPopup } from "@/components/EmailPopup";

export const metadata: Metadata = {
  title: "XSCENTS — Maison de Parfum",
  description: "Experience the essence of pure luxury. Crafted fragrances for the modern era.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-body antialiased min-h-screen flex flex-col selection:bg-xscents-gold/30">
        <Header />
        <main className="flex-1 pt-20">{children}</main>
        <Footer />
        <CartDrawer />
        <LuxuryCursor />
        <EmailPopup />
      </body>
    </html>
  );
}
