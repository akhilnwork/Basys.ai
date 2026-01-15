import type { Metadata } from "next";
import { Sora } from "next/font/google";
import "./globals.css";
import QueryProvider from "../providers/QueryProvider";

const sora = Sora({
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: "--font-sora",
});

export const metadata: Metadata = {
  title: "FASLOG Clinical Review Workbench",
  description: "Clinical evidence review workbench for case queue and review.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={sora.variable}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght@100..700&display=optional"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
