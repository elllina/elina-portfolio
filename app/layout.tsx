import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Elina Sargsyan — Product Manager",
  description:
    "Product Manager focused on strategy and direction — aligning vision, goals, and features with the audiences that matter. Engineering roots, AI-native workflow.",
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
