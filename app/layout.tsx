import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sarte Automotive | Avtomobilga oid barcha xizmatlar",
  description: "Sarte Automotive — avtoservis, moyka, avtomobil savdosi va showroom bir manzilda.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="uz"><body>{children}</body></html>;
}