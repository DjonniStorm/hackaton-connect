import { useQuery } from "@tanstack/react-query";
import type { GameResponseDto } from "./types";

const useGames = (available: boolean) => {
  return useQuery({
    queryKey: ["games"],
    queryFn: async () => {
      const res = await fetch("url");
      const data = (await res.json()) as GameResponseDto[];
      return data;
    },
    enabled: available,
  });
};

export { useGames };
