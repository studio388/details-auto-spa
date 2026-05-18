import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Details Auto Spa Regina Inc. | Premium Car Detailing Regina",
  description: "Regina's Premier Choice for Auto Detailing. Professional interior & exterior car cleaning, truck detailing, and restoration services in Regina, SK. Get your free quote today!",
  keywords: ["Car detailing Regina", "Auto detailing Regina SK", "Truck detailing Regina", "Interior car cleaning Regina", "ceramic coating Regina"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-body bg-[#121212] text-[#B0B0B0]">
        {children}
      </body>
    </html>
  );
}
