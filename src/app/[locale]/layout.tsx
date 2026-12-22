import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { owner } from "@/constants/owner";
import { AppContextProvider } from "@/context/AppContext";
import { hasLocale, NextIntlClientProvider, type Messages } from "next-intl";
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Suspense, type ReactNode } from "react";
import { routing } from "@/routing";

const inter = Inter({
  subsets: ["latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const { firstName, surName } = owner;

export const metadata: Metadata = {
  title: `${firstName} ${surName} - Portfolio`,
  description: `Backend-first Fullstack developer / Data engineer portfolio of ${firstName} ${surName}.`,
  icons: {
    icon: "/favicon.ico",
  }
};

// Definiujemy typ dla params jako Promise
interface RootLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function RootLayout({ children, params }: RootLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  let messages: Messages;
  try {
    messages = await getMessages();
  } catch {
    notFound();
  }

  return (
    <html lang={locale} className={`${inter.variable}`} suppressHydrationWarning>
      <body className={`${inter.className} dark antialiased`}>
        <NextIntlClientProvider messages={messages}>
          <Suspense fallback={<div className="bg-primary h-screen w-screen" />}>
            <AppContextProvider>
              {children}
            </AppContextProvider>
          </Suspense>
        </NextIntlClientProvider>
      </body>
    </html>   
  );
}
