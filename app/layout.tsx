import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Reel Maker AI",
  description: "Create stunning video reels with AI assistance",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
