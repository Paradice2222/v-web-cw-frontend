import { GameStatus } from '@/front/shared/consts/statuses';

export interface Game {
  id: string;
  title: string;
  image: string;
  progress: number;
  genre: string;
  status: GameStatus;
  // 👇 Новые поля
  rating: number; // 1-5
  platform: string;
}