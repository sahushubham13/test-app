import type { Metadata } from "next";
import { Caveat, Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "A question for you",
  description: "Something I’ve been waiting to ask you.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${caveat.variable} ${playfair.variable} h-full scroll-smooth antialiased`}
      style={{ colorScheme: "light" }}
    >
      <body className="min-h-full overflow-x-hidden">{children}</body>
    </html>
  );
}
