import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Elina Sargsyan — Product Manager",
  description:
    "Product Manager with engineering roots. I build products that move metrics, teams that move fast, and systems that scale. AI-fluent, data-driven, and obsessed with clarity.",
  openGraph: {
    title: "Elina Sargsyan — Product Manager",
    description: "PM portfolio: case studies, shipped products, and the thinking behind them.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
