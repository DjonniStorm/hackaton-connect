import { DashboardPage } from "@/pages/dashboard";
import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";

export const metadata: Metadata = {
  title: "dashboard",
};

export default function Dashboard() {
  return (
    <Suspense
      fallback={
        <Image
          src="/images/arcade-robot.png"
          alt="loader"
          width={400}
          height={400}
        />
      }
    >
      <DashboardPage />
    </Suspense>
  );
}
