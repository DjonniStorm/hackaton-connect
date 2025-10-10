import { Roboto_Mono } from "next/font/google";
import { Header } from "@/shared/ui/header";
import { Footer } from "@/shared/ui/footer";
import type { Metadata } from "next";
import "../globals.css";
import { AppProviders } from "@/app/providers";
import { Toaster } from "@/shared/components/ui/sonner";

const robotoFont = Roboto_Mono({
  weight: "400",
  subsets: ["cyrillic"],
});

export const metadata: Metadata = {
  title: "undefined",
  description: "Приложение просмотра аналитики по игровым площадкам",
  openGraph: {
    title: "undefined",
    description: "Приложение просмотра аналитики по игровым площадкам",
    type: "website",
    url: "https://hackaton-connect.vercel.app",
    images: [
      {
        url: "/images/super-girl.png", // путь к картинке
        width: 1200,
        height: 630,
        alt: "альтушка.png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`antialiased ${robotoFont.className} min-h-screen flex flex-col overflow-scroll`}
      >
        <AppProviders>
          <Header.App />
          <main className="flex-1">{children}</main>
          <Footer />
        </AppProviders>
        <Toaster />
      </body>
    </html>
  );
}
