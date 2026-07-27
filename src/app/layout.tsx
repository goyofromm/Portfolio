import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeScript } from "@/components/ThemeScript";
import { AppProviders } from "@/providers/AppProviders";
import { SITE } from "@/lib/constants";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE.name} · ${SITE.brand}`,
  description:
    "Backend and Full Stack Developer portfolio by Gregorio Gonzalez Fromm. REST APIs, clean architecture, Node.js, NestJS, and cloud-native systems.",
  keywords: [
    "Backend Developer",
    "Full Stack Developer",
    "Node.js",
    "NestJS",
    "REST APIs",
    "Gregorio Gonzalez Fromm",
    "FlowerDev",
  ],
  authors: [{ name: SITE.name }],
  openGraph: {
    title: `${SITE.name} · ${SITE.brand}`,
    description: "Backend / Full Stack Developer portfolio focused on reliable systems.",
    type: "website",
    locale: "en_US",
    alternateLocale: "es_ES",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <head>
        <ThemeScript />
      </head>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
