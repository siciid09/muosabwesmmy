import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://yourdomain.com"),

  title: {
    default: "ramadan Promo - Share & Win Rewards 🎁",
    template: "%s | Hormuud Promo",
  },

  description:
    "Join the Hormuud Promo campaign. Share with friends, unlock steps, and win exciting rewards instantly.",

  keywords: [
    "Hormuud",
    "Hormuud promo",
    "Somalia promo",
    "Share and win",
    "Rewards campaign",
    "Mobile promotion",
  ],

  authors: [{ name: "Hormuud Promo Team" }],

  creator: "Hormuud Promo",
  publisher: "Hormuud Promo",

  openGraph: {
    title: "Hormuud Promo - Share & Win Rewards 🎁",
    description:
      "Share the app, unlock levels, and win rewards. Join the campaign now!",
    url: "https://yourdomain.com",
    siteName: "Hormuud Promo",
    images: [
      {
        url: "/og-image.jpg", // put this image inside /public
        width: 1200,
        height: 630,
        alt: "Hormuud Promo Campaign",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Hormuud Promo - Share & Win 🎁",
    description:
      "Join the promo campaign and unlock rewards by sharing with friends.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};
