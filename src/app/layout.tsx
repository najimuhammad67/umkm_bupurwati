import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UMKM Bu Purwati | Camilan Tradisional Asli Blumah",
  description: "Camilan tradisional asli Blumah. Menyediakan Renginan, Keripik Singkong, Jenang, Lapis Legit, Wajik, dan Gemblong sejak 2010.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
