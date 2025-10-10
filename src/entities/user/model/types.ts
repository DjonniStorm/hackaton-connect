import type { GameResponseDto } from "@/entities/game";

interface User {
  id: number;
  encryptedKey: string;
  games: Array<GameResponseDto>;
}

interface UsersRequestDto {
  userInfoId: string;
  encryptedKey: string;
}

export type { User, UsersRequestDto };
