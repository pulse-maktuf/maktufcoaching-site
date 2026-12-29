import type { Metadata } from "next";
import { Sora, DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookingModalProvider from "@/components/BookingModalProvider";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "MaktufCoaching | Elite Rocket League Coaching",
  description:
    "Systematic mechanical mastery and 1-on-1 Rocket League coaching with Coach Maktuf, pro freestyler for Pulse Clan with 10,000+ hours in RL.",
  openGraph: {
    title: "MaktufCoaching | Elite Rocket League Coaching",
    description:
      "Systematic mechanical mastery and 1-on-1 Rocket League coaching with Coach Maktuf.",
    images: ["/images/og-image.webp"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/og-image.webp"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <BookingModalProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </BookingModalProvider>
      </body>
    </html>
  );
}
