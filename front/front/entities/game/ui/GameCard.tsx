'use client';

import { Game } from '@/front/shared/types';
import { useGameStore } from '../model/store';
import Link from 'next/link';
import { STATUSES } from '@/front/shared/consts/statuses';
import toast from 'react-hot-toast'; // Импорт

interface Props {
  game: Game;
}

export const GameCard = ({ game }: Props) => {
  const deleteGame = useGameStore((state) => state.deleteGame);
  const statusConfig = STATUSES[game.status] || STATUSES.PLANNED;

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    if (window.confirm(`Удалить "${game.title}"?`)) {
        deleteGame(game.id);
        toast.success('Игра удалена'); // Уведомление
    }
  };

  return (
    <div className="group relative bg-[#1b2838] hover:bg-[#2a475e] transition-all duration-300 rounded-lg overflow-hidden shadow-lg border border-transparent hover:border-[#66c0f4]">
      
      <div className="absolute top-2 right-2 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <Link href={`/edit/${game.id}`} className="bg-black/60 hover:bg-[#1a9fff] text-white p-2 rounded-full w-9 h-9 flex items-center justify-center">✏️</Link>
          <button onClick={handleDelete} className="bg-black/60 hover:bg-red-600 text-white p-2 rounded-full w-9 h-9 flex items-center justify-center">🗑️</button>
      </div>

      <div className="h-48 w-full overflow-hidden bg-black relative">
        <span className="absolute bottom-2 left-2 bg-black/70 text-white text-[10px] font-bold uppercase px-2 py-1 rounded backdrop-blur-sm z-10">
            {game.genre}
        </span>
        <span className={`absolute top-2 left-2 border text-[10px] font-bold uppercase px-2 py-1 rounded backdrop-blur-sm z-10 ${statusConfig.color}`}>
            {statusConfig.label}
        </span>

        {game.image ? (
          <img src={game.image} alt={game.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-500">Нет фото</div>
        )}
      </div>

      <div className="p-4 bg-[#171a21]">
        <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-white truncate flex-1 mr-2" title={game.title}>{game.title}</h3>
            {/* ПЛАТФОРМА */}
            <span className="text-gray-500 text-xs border border-gray-600 px-1 rounded">{game.platform || 'PC'}</span>
        </div>

        {/* РЕЙТИНГ */}
        <div className="flex mb-3">
            {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className={`text-sm ${star <= (game.rating || 0) ? 'text-yellow-400' : 'text-gray-700'}`}>★</span>
            ))}
        </div>

        <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
          <span>Прогресс</span>
          <span className="text-[#66c0f4] font-bold">{game.progress || 0}%</span>
        </div>
        <div className="w-full h-2 bg-[#0f1011] rounded-full overflow-hidden border border-[#2a475e]">
          <div className="h-full bg-gradient-to-r from-[#1a9fff] to-[#66c0f4]" style={{ width: `${game.progress || 0}%` }} />
        </div>
      </div>
    </div>
  );
};