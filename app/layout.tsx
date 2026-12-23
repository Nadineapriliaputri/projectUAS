import type { Metadata } from "next";
import RouteNavigation from "@/components/route-navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: "SIAGA PLUS Balikpapan",
  description: "Pemantauan cuaca dan pelaporan bencana Balikpapan",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <RouteNavigation />
        {children}
      </body>
    </html>
  );
}
