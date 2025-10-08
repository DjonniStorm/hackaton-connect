import { Roboto_Mono } from "next/font/google";
import { Header } from "@/shared/ui/header";
import { Footer } from "@/shared/ui/footer";
import type { Metadata } from "next";
import "../../globals.css";

const robotoFont = Roboto_Mono({
  weight: "400",
  subsets: ["cyrillic"],
});

export const metadata: Metadata = {
  title: "undefined",
  description: "Приложение просмотра аналитики по игровым площадкам",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`antialiased ${robotoFont.className}`}>
        <Header.App />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
