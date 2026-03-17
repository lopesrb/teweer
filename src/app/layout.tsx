import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Teweer — Professional Websites for Local Businesses",
  description: "Teweer builds fast, professional websites for local businesses. Starter, Professional, and Premium packages tailored for small-town markets.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
