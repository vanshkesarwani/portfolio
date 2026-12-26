import type { Metadata, Viewport } from "next";
import {
  Playfair_Display,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  Caveat,
} from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-eta-ten-63aw55x8vl.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Vansh Kumar Kesarwani — Associate Software Engineer | MERN & AI Developer",
    template: "%s | Vansh Kumar Kesarwani",
  },
  description:
    "Portfolio of Vansh Kumar Kesarwani — Associate Software Engineer (VastoraTech Intern), MERN Stack Developer, React Native Developer, and AI & Machine Learning Enthusiast.",
  keywords: [
    "Vansh Kumar Kesarwani",
    "Associate Software Engineer",
    "MERN Stack Developer",
    "React Native Developer",
    "AI Machine Learning",
    "VastoraTech",
    "Portfolio",
  ],
  authors: [{ name: "Vansh Kumar Kesarwani", url: "https://github.com/vanshkesarwani" }],
  creator: "Vansh Kumar Kesarwani",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Vansh Kumar Kesarwani",
    title: "Vansh Kumar Kesarwani — I Turn Ideas Into Digital Experiences.",
    description:
      "Associate Software Engineer, MERN Stack Developer, React Native Developer & AI/ML Enthusiast.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vansh Kumar Kesarwani — Associate Software Engineer",
    description:
      "I Turn Ideas Into Digital Experiences. MERN Stack, React Native & AI/ML Portfolio.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#06070A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} ${caveat.variable}`}
    >
      <body className="bg-[#06070A] text-[#F7F4ED] antialiased selection:bg-[#F97316] selection:text-[#06070A]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
