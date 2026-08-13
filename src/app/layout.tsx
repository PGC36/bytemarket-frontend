import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { CartPanel } from "@/modules/cart/components/CartPanel";
import { CartWidget } from "@/modules/cart/components/CartWidget";
import { CartProvider } from "@/modules/cart/context/CartContext";
import { Footer } from "@/shared/components/Footer";
import { Header } from "@/shared/components/Header";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ByteMarket",
  description: "Tienda de hardware y componentes de computadora.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} flex min-h-screen flex-col antialiased`}>
        <CartProvider>
          <Header cartSlot={<CartWidget />} />
          <div className="flex-1">{children}</div>
          <Footer />
          <CartPanel />
        </CartProvider>
      </body>
    </html>
  );
}
