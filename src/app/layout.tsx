import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Global Crest CPA | Halifax's Trusted Chartered Professional Accountant",
  description:
    "Expert bookkeeping, personal & corporate tax preparation, GST/HST filing services in Halifax, Nova Scotia. 5-star rated CPA firm. Book your free consultation today.",
  keywords: [
    "CPA Halifax",
    "accountant Halifax",
    "tax preparation Nova Scotia",
    "bookkeeping Halifax",
    "corporate tax Canada",
    "GST HST filing",
    "Global Crest CPA",
  ],
  openGraph: {
    title: "Global Crest CPA | Halifax's Trusted Chartered Professional Accountant",
    description:
      "Expert bookkeeping, personal & corporate tax preparation, GST/HST filing services in Halifax, Nova Scotia.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
