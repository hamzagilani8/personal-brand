import type { Metadata } from "next";
import { Geist, Geist_Mono } from \"next/font/google\";
import \"./globals.css\"; // CORRECTED: Use relative path for globals.css

const geistSans = Geist({
  variable: \"--font-geist-sans\",
  subsets: [\"latin\"],
});

const geistMono = Geist_Mono({
  variable: \"--font-geist-mono\",
  subsets: [\"latin\"],
});

export const metadata: Metadata = {
  title: \"Syed Hamza Gilani | Portfolio\", // Updated title placeholder
  description: \"Personal portfolio of Syed Hamza Gilani.\", // Updated description placeholder
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang=\"en\"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className=\"min-h-full flex flex-col\">
        {children}
      </body>
    </html>
  );
}