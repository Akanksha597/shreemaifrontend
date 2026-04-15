import { Geist, Geist_Mono } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";

import Navbar from "../app/Compoent/Navbar/Navbar";
import Footer from "../app/Compoent/Footer"

// ✅ Correct toast import
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://yourdomain.com"), // ⚠️ change to your real domain

  title: {
    default: "Shreem AI - AI Product Engineering Company",
    template: "%s | Shreem AI",
  },

  description:
    "Shreem AI is an AI-powered product engineering company specializing in website development, mobile apps, SaaS platforms, and intelligent digital solutions.",

  keywords: [
    "AI company India",
    "AI development company Pune",
    "website development",
    "mobile app development",
    "SaaS development",
    "UI UX design",
    "AI solutions",
    "digital transformation",
  ],

  authors: [{ name: "Shreem AI" }],
  creator: "Shreem AI",
  publisher: "Shreem AI",

  openGraph: {
    title: "Shreem AI - AI Product Engineering Company",
    description:
      "Transforming ideas into intelligent digital experiences using AI, automation, and modern technology.",
    url: "https://shreemai.com/",
    siteName: "Shreem AI",
    images: [
      {
        url: "/Assests/cropimage.png", // put inside public folder
        width: 1200,
        height: 630,
        alt: "Shreem AI",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Shreem AI",
    description:
      "AI-powered digital solutions including web, mobile, SaaS, and UI/UX design.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        {/* ✅ Toast container (FIXED) */}
        <ToastContainer position="top-right" autoClose={3000} />

        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}