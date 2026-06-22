import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/common/Navbar";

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
      <body className="antialiased bg-royal-dark text-foreground min-h-screen">
        <Navbar />
        {/* Padding-top ensures page contents aren't covered by the absolute floating Navbar */}
        <main className="pt-20">
          {children}
        </main>
      </body>
    </html>
  );
}