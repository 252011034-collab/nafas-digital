import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Sans, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const splineSansMono = Spline_Sans_Mono({
  weight: ["500"],
  subsets: ["latin"],
  variable: "--font-spline-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nafas Digital — KTP Pohon & Pemantauan Hutan Gunung Arjuno",
  description: "Platform paspor pohon digital dan pemantauan reboisasi transparan untuk kelestarian lereng Gunung Arjuno.",
  icons: {
    icon: "/images/Nafas Digital Logo.webp",
    shortcut: "/images/Nafas Digital Logo.webp",
    apple: "/images/Nafas Digital Logo.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`scroll-smooth ${plusJakartaSans.variable} ${instrumentSans.variable} ${splineSansMono.variable}`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
        />
      </head>
      <body className="bg-surface text-on-surface font-body antialiased selection:bg-accent-soft selection:text-on-accent-soft overflow-x-clip">
        <div className="overflow-x-clip w-full">{children}</div>
      </body>
    </html>
  );
}
