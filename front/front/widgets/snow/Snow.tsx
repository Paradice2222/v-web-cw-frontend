'use client';

import Snowfall from 'react-snowfall';

export const Snow = () => {
  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 9999, // Снег поверх всего
        pointerEvents: 'none', // чтобы сквозь снег можно было кликать
      }}
    >
      <Snowfall 
        // Цвет снежинок (сделаем чуть голубоватым под стиль Steam)
        color="#dee4fd" 
        // Количество снежинок
        snowflakeCount={150} 
        // Размер снежинок (от 0.5 до 3.0)
        radius={[0.5, 3.0]} 
        // Скорость падения
        speed={[0.5, 2.5]} 
        // Колебание ветра
        wind={[-0.5, 2.0]}
      />
    </div>
  );
};