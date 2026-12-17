import type { Metadata } from "next";
import { Sora, Syne } from "next/font/google";
import "../styles/globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Billnosh — Restaurant operations for every branch",
    template: "%s · Billnosh",
  },
  description:
    "Multi-tenant restaurant management and POS SaaS. Manage outlets, floors, menus, orders, kitchen tickets, and staff from one business account.",
  icons: {
    icon: [{ url: "/brand/billnosh-mark.png", type: "image/png" }],
    apple: [{ url: "/brand/billnosh-mark.png" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${syne.variable} ${sora.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
