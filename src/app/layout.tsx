import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smart Growth Ventures | Research, Education & Investment",
  description:
    "A premium stock market education and consultation website for Smart Growth Ventures.",
  icons: {
    icon: "/sgv-site-icon.png",
    shortcut: "/sgv-site-icon.png",
    apple: "/sgv-site-icon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
