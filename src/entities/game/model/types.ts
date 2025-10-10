interface GameMetricsResponseDto {
  id: number;
  buildDate: Date;
  lastUpdate: Date;
  downloadsCount: number;
  averageRating: number;
  dailyVisits: number;
  retentionTimeMinutes: number;
}
interface GameResponseDto {
  id: number;
  title: string;
  genre: string;
  userId: number;
  metrics: Array<GameMetricsResponseDto>;
}

interface GameMetricsRequestDto {
  gameId: number;
  buildDate: Date;
  lastUpdateDate: Date;
  downloadsCount: number;
  averageRating: number;
  dailyVisits: number;
  retentionTimeMinutes: number;
}

interface GameRequestDto {
  title: string;
  genre: string;
  userId: number;
}

export type {
  GameMetricsResponseDto,
  GameResponseDto,
  GameMetricsRequestDto,
  GameRequestDto,
};
