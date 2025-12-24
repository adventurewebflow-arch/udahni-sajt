import type { Metadata } from "next";
import { Sora, Montserrat, Inter } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Udahni Avanturu - Planinarske ture i avanture u prirodi",
  description: "Otkrijte lepotu Srbije kroz nezaboravne planinarske ture i avanture u prirodi. Rezervišite svoju sledeću avanturu danas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sr">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
