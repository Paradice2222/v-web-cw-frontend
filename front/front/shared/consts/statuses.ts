export const STATUSES = {
  PLANNED: { label: 'В планах', color: 'text-gray-400 border-gray-400 bg-gray-400/10' },
  PLAYING: { label: 'Прохожу', color: 'text-yellow-400 border-yellow-400 bg-yellow-400/10' },
  COMPLETED: { label: 'Прошел', color: 'text-green-400 border-green-400 bg-green-400/10' },
  DROPPED: { label: 'Забросил', color: 'text-red-400 border-red-400 bg-red-400/10' },
} as const;

export type GameStatus = keyof typeof STATUSES;