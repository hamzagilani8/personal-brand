import type { Metadata } from "next";
// Attempting alternative font import syntax structure for compatibility
import *as Geist from "next/font/google";
import { Geist_Mono } from "next/font/google"; 

export const metadata: Metadata = {
  title: "Syed Hamza Gilani | Portfolio", 
  description: "Personal portfolio of Syed Hamza Gilani.",
};

const geistSans = Geist({ // Using 'as' here to potentially resolve string parsing conflicts
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}