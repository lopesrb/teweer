import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Teweer — Website Templates",
  description: "Professional website templates built with Next.js and Tailwind CSS",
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
