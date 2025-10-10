import { ProfilePage } from "@/pages/profile/ui/ProfilePage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Личный кабинет",
};

export default function Profile() {
  return (
    <>
      <ProfilePage />
    </>
  );
}
