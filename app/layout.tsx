import type { Metadata } from "next";
import { Big_Shoulders, Inter, Space_Mono } from "next/font/google";
import "./globals.css";

const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const FAVICON_SVG =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#16130f"/><text x="32" y="46" font-family="Georgia, serif" font-weight="900" font-size="40" fill="#ffc72c" text-anchor="middle">W</text></svg>`
  );

export const metadata: Metadata = {
  title: "Where NYC — Where in New York do you actually belong?",
  description:
    "NYC has 200+ neighborhoods. We'll help you find the one that actually fits your life. Take the 2-minute quiz.",
  icons: {
    icon: FAVICON_SVG,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bigShoulders.variable} ${inter.variable} ${spaceMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">{children}</body>
    </html>
  );
}
