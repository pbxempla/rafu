import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { TopBar } from "@/components/layout/TopBar";
import { ReadyToShipProvider } from "@/components/ReadyToShipContext";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Agentation } from "agentation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rafu Calcutta",
  description: "Rafu Calcutta online store",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><SmoothScroll />
        <ReadyToShipProvider>
          <TopBar />
          <Header />
          {children}
          <Footer />
          <CartDrawer />
        </ReadyToShipProvider>
        {process.env.NODE_ENV === "development" && <Agentation />}
      </body>
    </html>
  );
}
