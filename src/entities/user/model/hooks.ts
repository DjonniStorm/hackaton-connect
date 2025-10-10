import { useQuery } from "@tanstack/react-query";
import type { User } from "./types";

const fakeUser: User = {
  id: 1,
  encryptedKey: "abc123xyz456",
  games: [
    {
      id: 1,
      title: "Cyber Warriors",
      genre: "Action",
      userId: 1,
      metrics: [
        {
          id: 1,
          buildDate: new Date("2025-01-01"),
          lastUpdate: new Date("2025-02-01"),
          downloadsCount: 150000,
          averageRating: 4.5,
          dailyVisits: 2000,
          retentionTimeMinutes: 45,
        },
        {
          id: 2,
          buildDate: new Date("2025-03-01"),
          lastUpdate: new Date("2025-04-01"),
          downloadsCount: 180000,
          averageRating: 4.6,
          dailyVisits: 2500,
          retentionTimeMinutes: 50,
        },
      ],
    },
    {
      id: 2,
      title: "Galaxy Strike",
      genre: "RPG",
      userId: 1,
      metrics: [
        {
          id: 1,
          buildDate: new Date("2025-01-15"),
          lastUpdate: new Date("2025-02-20"),
          downloadsCount: 120000,
          averageRating: 4.2,
          dailyVisits: 1800,
          retentionTimeMinutes: 40,
        },
      ],
    },
  ],
};

const useUser = (token: string = "") => {
  return useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      //   const res = await fetch("url", {
      //     headers: {
      //       TOKEN: token,
      //     },
      //   });
      //   const data = (await res.json()) as User;
      await new Promise((res) => setTimeout(res, 600));
      return fakeUser;
    },
  });
};

export { useUser };
