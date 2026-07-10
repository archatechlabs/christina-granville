import type { Metadata } from "next";
import { Bebas_Neue, Montserrat, Pacifico } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const pacifico = Pacifico({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pacifico",
});

export const metadata: Metadata = {
  title: "Christina Granville | Ms. Basketball",
  description:
    "Christina Granville — Athlete, Host, Storyteller & Brand Partner. The Face of Basketball Culture.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Christina Granville | Ms. Basketball",
    description: "The Face of Basketball Culture.",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${montserrat.variable} ${pacifico.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
