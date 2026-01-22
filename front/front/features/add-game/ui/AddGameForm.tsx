'use client';

import { useState, useEffect } from 'react';
import { useGameStore } from '@/front/entities/game/model/store';
import { useRouter } from 'next/navigation';
import { GENRES } from '@/front/shared/consts/genres';
import { STATUSES, GameStatus } from '@/front/shared/consts/statuses';
import { PLATFORMS } from '@/front/shared/consts/platforms'; // Импорт платформ
import toast from 'react-hot-toast'; // Импорт уведомлений

export const AddGameForm = () => {
  const { createGame, games, fetchGames } = useGameStore();
  const router = useRouter();
  
  const [imageType, setImageType] = useState<'url' | 'file'>('url');
  
  const [formData, setFormData] = useState({
    title: '',
    image: '',
    genre: GENRES[0],
    status: 'PLANNED' as GameStatus,
    platform: PLATFORMS[0], // Платформа по умолчанию
    rating: 0, // Рейтинг (0 - без оценки)
    totalMissions: '',
    completedMissions: '',
  });

  useEffect(() => {
    if (games.length === 0) fetchGames();
  }, [games.length, fetchGames]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFormData({ ...formData, image: reader.result as string });
      reader.readAsDataURL(file);
    }
  };

  const total = Number(formData.totalMissions);
  const completed = Number(formData.completedMissions);
  const calculatedProgress = total > 0 ? Math.round((completed / total) * 100) : 0;
  const finalProgress = Math.min(calculatedProgress, 100);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
        return toast.error('Введите название игры!'); // Красивая ошибка
    }

    const isDuplicate = games.some(g => g.title.trim().toLowerCase() === formData.title.trim().toLowerCase());
    if (isDuplicate) {
        return toast.error('Такая игра уже есть!');
    }

    await createGame({
      title: formData.title,
      image: formData.image || 'https://via.placeholder.com/400x300?text=No+Image',
      genre: formData.genre,
      status: formData.status,
      platform: formData.platform,
      rating: formData.rating,
      progress: finalProgress,
    });

    toast.success('Игра добавлена!'); // Успех
    router.push('/');
  };

  const inputClass = "w-full bg-[#0f1011] text-white p-3 rounded border border-[#2a475e] focus:border-[#66c0f4] focus:outline-none transition-colors";
  const activeTabClass = "bg-[#66c0f4] text-[#0f1011]";
  const inactiveTabClass = "bg-[#0f1011] text-gray-400 hover:text-white";

  return (
    <form onSubmit={handleSubmit} className="bg-[#1b2838] p-8 rounded-lg shadow-xl max-w-xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold text-white mb-6 border-b border-[#2a475e] pb-4">Добавить в библиотеку</h2>

      {/* Название */}
      <div>
        <label className="block text-[#66c0f4] text-xs font-bold uppercase mb-2">Название</label>
        <input type="text" className={inputClass} value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="Например: Cyberpunk 2077" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Жанр */}
        <div>
          <label className="block text-[#66c0f4] text-xs font-bold uppercase mb-2">Жанр</label>
          <select className={inputClass} value={formData.genre} onChange={(e) => setFormData({ ...formData, genre: e.target.value })}>
            {GENRES.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>
        {/* Статус */}
        <div>
          <label className="block text-[#66c0f4] text-xs font-bold uppercase mb-2">Статус</label>
          <select className={inputClass} value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value as GameStatus })}>
            {Object.entries(STATUSES).map(([key, value]) => (<option key={key} value={key}>{value.label}</option>))}
          </select>
        </div>
      </div>

      {/* ПЛАТФОРМА И РЕЙТИНГ */}
      <div className="grid grid-cols-2 gap-4">
         <div>
            <label className="block text-[#66c0f4] text-xs font-bold uppercase mb-2">Платформа</label>
            <select className={inputClass} value={formData.platform} onChange={(e) => setFormData({ ...formData, platform: e.target.value })}>
                {PLATFORMS.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
         </div>
         
         {/* Звездочки */}
         <div>
            <label className="block text-[#66c0f4] text-xs font-bold uppercase mb-2">Моя оценка</label>
            <div className="flex gap-2 items-center h-[46px]">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        type="button"
                        onClick={() => setFormData({ ...formData, rating: star })}
                        className={`text-2xl transition-transform hover:scale-125 ${star <= formData.rating ? 'text-yellow-400' : 'text-gray-600'}`}
                    >
                        ★
                    </button>
                ))}
            </div>
         </div>
      </div>

      {/* Обложка */}
      <div>
        <label className="block text-[#66c0f4] text-xs font-bold uppercase mb-2">Обложка</label>
        <div className="flex mb-4 border border-[#2a475e] rounded overflow-hidden">
          <button type="button" onClick={() => setImageType('url')} className={`flex-1 py-2 text-sm font-bold ${imageType === 'url' ? activeTabClass : inactiveTabClass}`}>Ссылка</button>
          <button type="button" onClick={() => setImageType('file')} className={`flex-1 py-2 text-sm font-bold ${imageType === 'file' ? activeTabClass : inactiveTabClass}`}>Файл</button>
        </div>
        {imageType === 'url' ? (
          <input type="text" placeholder="https://..." className={inputClass} onChange={(e) => setFormData({ ...formData, image: e.target.value })} />
        ) : (
          <input type="file" accept="image/*" className="w-full text-gray-400" onChange={handleFileChange} />
        )}
        {formData.image && <img src={formData.image} alt="Preview" className="mt-4 h-32 rounded border border-[#2a475e] object-cover" />}
      </div>

      {/* Миссии */}
      <div className="bg-[#171a21] p-4 rounded border border-[#2a475e]">
         <div className="flex justify-between items-end mb-4">
            <label className="text-[#66c0f4] text-xs font-bold uppercase">Прогресс</label>
            <span className="text-3xl font-bold text-white">{finalProgress}%</span>
         </div>
         <div className="grid grid-cols-2 gap-4">
            <input type="number" placeholder="Всего" className={inputClass} value={formData.totalMissions} onChange={(e) => setFormData({ ...formData, totalMissions: e.target.value })} />
            <input type="number" placeholder="Пройдено" className={inputClass} value={formData.completedMissions} onChange={(e) => setFormData({ ...formData, completedMissions: e.target.value })} />
         </div>
         <div className="w-full h-2 bg-[#0f1011] rounded-full overflow-hidden mt-4">
            <div className="h-full bg-gradient-to-r from-[#1a9fff] to-[#66c0f4]" style={{ width: `${finalProgress}%` }} />
         </div>
      </div>

      <button type="submit" className="w-full bg-[#1a9fff] text-white font-bold py-4 rounded hover:bg-[#66c0f4] transition-all mt-4">Сохранить</button>
    </form>
  );
};