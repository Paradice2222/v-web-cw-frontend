'use client';

import Link from 'next/link';
import { useGameStore, SortOption } from '@/front/entities/game/model/store';
import { useAuthStore } from '@/front/entities/user/model/store'; 
import { GENRES } from '@/front/shared/consts/genres';

export const Header = () => {
  const { searchQuery, setSearchQuery, selectedGenre, setSelectedGenre, sortBy, setSortBy } = useGameStore();
  const { user, isAuth, logout } = useAuthStore(); 

  return (
    <header className="bg-[#171a21] border-b border-[#1b2838] sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <Link href="/" className="text-2xl font-black tracking-wider text-white uppercase shrink-0">
           БАЗА <span className="text-[#66c0f4]">ИГР</span>
        </Link>

        {/* --- УСЛОВИЕ --- */}
        {!isAuth ? (
           // Если НЕ вошел — показываем кнопку Вход
           <Link href="/login" className="bg-[#1a9fff] text-white px-6 py-2 rounded font-bold hover:bg-[#66c0f4] transition shadow-lg shadow-blue-500/20">
             Войти
           </Link>
        ) : (
          // Если ВОШЕЛ — показываем фильтры и кнопку Выйти
          <div className="flex-1 flex flex-wrap items-center gap-3 w-full md:w-auto justify-center md:justify-end">
              
              <input 
                  type="text" 
                  placeholder="Поиск..." 
                  className="bg-[#0f1011] text-white px-4 py-2 rounded-lg border border-[#2a475e] focus:border-[#66c0f4] focus:outline-none text-sm w-32 transition-colors"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
              />

              <select 
                  className="bg-[#0f1011] text-white px-4 py-2 rounded-lg border border-[#2a475e] focus:border-[#66c0f4] cursor-pointer text-sm outline-none"
                  value={selectedGenre}
                  onChange={(e) => setSelectedGenre(e.target.value)}
              >
                  <option value="Все">Все жанры</option>
                  {GENRES.map(genre => <option key={genre} value={genre}>{genre}</option>)}
              </select>

              <select 
                  className="bg-[#0f1011] text-[#66c0f4] font-bold px-4 py-2 rounded-lg border border-[#2a475e] focus:border-[#66c0f4] cursor-pointer text-sm outline-none"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
              >
                  <option value="newest">Сначала новые</option>
                  <option value="title">По алфавиту</option>
                  <option value="progress_desc">Прогресс (100%)</option>
                  <option value="progress_asc">Прогресс (0%)</option>
              </select>

              <Link href="/add" className="bg-[#1a9fff] hover:bg-[#66c0f4] text-white px-4 py-2 rounded-lg font-bold text-sm transition-colors">
                +
              </Link>

              {/* Блок пользователя */}
              <div className="flex items-center gap-3 border-l border-[#2a475e] pl-3 ml-2">
                  <div className="text-right hidden lg:block">
                      <p className="text-[10px] text-gray-400">Вы вошли как</p>
                      <p className="text-xs text-white font-bold max-w-[100px] truncate">{user?.email}</p>
                  </div>
                  <button onClick={logout} className="text-red-400 hover:text-red-300 text-sm font-bold border border-red-400/30 px-3 py-1 rounded hover:bg-red-400/10 transition">
                      Выйти
                  </button>
              </div>
          </div>
        )}
      </div>
    </header>
  );
};