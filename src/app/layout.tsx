import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchPalette } from "@/components/SearchPalette";
import { Toast } from "@/components/Toast";
import { GlobalKeys } from "@/components/GlobalKeys";

const sans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kiln — Everyday objects, made to be kept.",
  description:
    "Small-batch homeware from independent makers. A concept storefront built with Next.js for the Nathan AI Solutions portfolio.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={sans.variable}>
      <body style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <AnnouncementBar />
        <Nav />
        {children}
        <Footer />
        <CartDrawer />
        <SearchPalette />
        <Toast />
        <GlobalKeys />
      </body>
    </html>
  );
}
