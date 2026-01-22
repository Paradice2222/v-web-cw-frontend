import { create } from 'zustand';
import axios from 'axios';
import { Game } from '@/front/shared/types';

// Возможные варианты сортировки
export type SortOption = 'newest' | 'title' | 'progress_desc' | 'progress_asc';

interface GameState {
  games: Game[];
  isLoading: boolean;
  // Фильтры и Сортировка
  searchQuery: string;
  selectedGenre: string;
  sortBy: SortOption; // <-- Новое поле

  fetchGames: () => Promise<void>;
  createGame: (gameData: Omit<Game, 'id'>) => Promise<void>;
  deleteGame: (id: string) => Promise<void>;
  updateGame: (game: Game) => Promise<void>;
  
  setSearchQuery: (query: string) => void;
  setSelectedGenre: (genre: string) => void;
  setSortBy: (option: SortOption) => void; // <-- Новое действие
}

export const useGameStore = create<GameState>((set) => ({
  games: [],
  isLoading: false,
  searchQuery: '',
  selectedGenre: 'Все',
  sortBy: 'newest', // По умолчанию: сначала новые

  fetchGames: async () => {
    set({ isLoading: true });
    try {
      const response = await axios.get<Game[]>('/api/games');
      set({ games: response.data, isLoading: false });
    } catch (error) {
      console.error('Ошибка:', error);
      set({ isLoading: false });
    }
  },

  createGame: async (gameData) => {
    const response = await axios.post<Game>('/api/games', gameData);
    set((state) => ({ games: [response.data, ...state.games] }));
  },

  deleteGame: async (id) => {
    await axios.delete(`/api/games?id=${id}`);
    set((state) => ({ games: state.games.filter((g) => g.id !== id) }));
  },

  updateGame: async (updatedGame) => {
    await axios.put('/api/games', updatedGame);
    set((state) => ({
      games: state.games.map((g) => (g.id === updatedGame.id ? updatedGame : g)),
    }));
  },

  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedGenre: (genre) => set({ selectedGenre: genre }),
  setSortBy: (option) => set({ sortBy: option }), // <--
}));