import { useQuery } from "@tanstack/react-query";
import type { GameResponseDto, GameMetricsResponseDto } from "@/entities/game";

const randomInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;
const randomFloat = (min: number, max: number, precision = 2) =>
  parseFloat((Math.random() * (max - min) + min).toFixed(precision));

const genres = [
  "Action",
  "RPG",
  "Simulation",
  "Strategy",
  "Shooter",
  "Adventure",
];
const titles = [
  "Cyber Warriors",
  "Galaxy Strike",
  "Neon Drift",
  "Dungeon Forge",
  "Star Horizon",
];

function generateMockGame(id: number): GameResponseDto {
  const title = titles[id % titles.length];
  const genre = genres[randomInt(0, genres.length - 1)];

  const metricsCount = randomInt(3, 5);
  const metrics: GameMetricsResponseDto[] = Array.from(
    { length: metricsCount },
    (_, idx) => {
      const baseDownloads = randomInt(10_000, 500_000);
      const growth = randomInt(0, 50_000) * idx;

      return {
        id: idx + 1,
        buildDate: new Date(Date.now() - (metricsCount - idx) * 86400000 * 7),
        lastUpdate: new Date(Date.now() - idx * 86400000 * 3),
        downloadsCount: baseDownloads + growth,
        averageRating: randomFloat(3.2, 4.9),
        dailyVisits: randomInt(200, 10000),
        retentionTimeMinutes: randomInt(10, 120),
      };
    }
  );

  return { id, title, genre, userId: randomInt(1, 1000), metrics };
}

const data = Array.from({ length: 15 }, (_, i) => generateMockGame(i + 1));

export function getMockGames(): GameResponseDto[] {
  return data;
}

export const useGames = () => {
  return useQuery({
    queryKey: ["games"],
    queryFn: async () => {
      await new Promise((res) => setTimeout(res, 600));
      return getMockGames();
    },
  });
};

export const useGame = (id: string) => {
  return useQuery({
    queryKey: ["games", id],
    queryFn: async () => {
      await new Promise((res) => setTimeout(res, 600));
      return data.find((elem) => elem.id === Number(id));
    },
  });
};
