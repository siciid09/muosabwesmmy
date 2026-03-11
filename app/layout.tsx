import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ramadan Promo - Share & Win 🎁",
    template: "%s | Hormuud Promo",
  },
  description:
    "Join the Hormuud Promo campaign. Share with friends and unlock rewards.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}

        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id="99a19525-71a8-4637-824a-6365c15b55c3"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
