import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Solana Stablecoin Yields",
  description: "Find the best stablecoin yield strategies on Solana — lending, LP, fixed yield, loop/multiply, yield-bearing and delta neutral.",
  openGraph: {
    title: "Solana Stablecoin Yields",
    description: "Find the best stablecoin yield strategies on Solana",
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
      <body>{children}</body>
    </html>
  );
}
