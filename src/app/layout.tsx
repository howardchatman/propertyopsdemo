export const revalidate = 0;

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PropertyOps | AI-Powered Property Management Operations Platform",
  description: "The all-in-one property management operations platform. Manage warehouses, offices, apartments, and commercial spaces with AI-powered automation. Handle accounting, maintenance, vendors, compliance, and tenant communications seamlessly.",
  keywords: "property management, commercial real estate, apartment management, warehouse management, AI property ops, maintenance tracking, tenant portal, vendor management, property accounting",
  openGraph: {
    title: "PropertyOps | AI-Powered Property Management",
    description: "The cream of the crop in property management operations. AI agents that answer phones, route information, and track all issues automatically.",
    url: "https://propertyopsdemo.vercel.app",
    siteName: "PropertyOps",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
