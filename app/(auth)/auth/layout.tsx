import { Header } from "@/shared/ui/header";
import type { Metadata } from "next";
import "../../globals.css";
import { FlickeringGrid } from "@/shared/components/ui/flickering-grid";
import { AuthLogo } from "@/shared/ui/auth-logo";

export const metadata: Metadata = {
  title: "Авторизация",
};

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="w-full h-screen flex flex-col">
        <Header.Default />
        <main className="flex-1 flex flex-col items-center justify-center overflow-hidden relative">
          {children}
          <FlickeringGrid
            className="absolute inset-0 z-0 size-full"
            squareSize={4}
            gridGap={6}
            color="#6B7280"
            maxOpacity={0.5}
            flickerChance={0.03}
          />
          <AuthLogo />
        </main>
      </body>
    </html>
  );
}
