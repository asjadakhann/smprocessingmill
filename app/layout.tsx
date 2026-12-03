import type { Metadata } from "next";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "SM Processing Mills | Weaving Trust, One Thread at a Time",
  description:
    "SM Processing Mills, Faisalabad: quality woven fabric manufacturing with in-house weaving, processing and stitching since 2010.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${jakarta.variable} antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
