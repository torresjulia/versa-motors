import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Versa Motors | Seminovos com Procedência e Garantia",
  description:
    "Compre seu seminovo com segurança na Versa Motors. Veículos inspecionados, garantia de 6 meses e financiamento facilitado. São Paulo – SP.",
  keywords: [
    "seminovos",
    "carros usados",
    "revenda de carros",
    "financiamento de veículos",
    "São Paulo",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} scroll-smooth`}>
      <body className="bg-brand-black text-brand-white antialiased">
        {children}
      </body>
    </html>
  );
}
