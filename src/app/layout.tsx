import type { Metadata } from "next";
import "@/app/globals.css";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import { CartProvider } from "@/context/CartContext";

// 1. Import optimized Google Fonts matching the screenshot
import { Marcellus, Poppins } from "next/font/google";

const serifFont = Marcellus({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-serif",
});

const sansFont = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Royal Mandi House | Premium Arabic Dining & Stay",
  description: "Experience genuine luxury Arabic cuisine, signature authentic Mandi, and state-of-the-art room experiences in Mangalore.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${serifFont.variable} ${sansFont.variable} antialiased bg-royal-lightBg text-royal-charcoal min-h-screen flex flex-col font-sans`}>
        <CartProvider>
          <Navbar />
          <main className="flex-grow pt-20">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
        </CartProvider>
      </body>
    </html>
  );
}