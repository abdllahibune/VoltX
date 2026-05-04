import React from 'react';
import { useStore } from '../../store/useStore';
import { formatMRU } from '../../lib/utils';
import { cn } from '../../lib/utils';

export const PriceRangeFilter: React.FC = () => {
  const { minPrice, maxPrice, setMinPrice, setMaxPrice } = useStore();

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(Number(e.target.value), maxPrice - 100);
    setMinPrice(value);
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(Number(e.target.value), minPrice + 100);
    setMaxPrice(value);
  };

  return (
    <div className="p-4 bg-bg-surface border border-border rounded-card space-y-4">
      <div className="flex items-center justify-between">
         <h3 className="text-[14px] font-bold text-text-primary">نطاق السعر</h3>
         <span className="text-[12px] text-text-secondary">
           {formatMRU(minPrice)} - {formatMRU(maxPrice)}
         </span>
      </div>

      <div className="relative h-2 bg-bg-elevated rounded-full">
        {/* Fill */}
        <div 
          className="absolute h-full bg-accent-primary rounded-full"
          style={{ 
            left: `${(minPrice / 20000) * 100}%`, 
            right: `${100 - (maxPrice / 20000) * 100}%` 
          }}
        />
        
        {/* Input Sliders */}
        <input 
          type="range"
          min="0"
          max="20000"
          value={minPrice}
          onChange={handleMinChange}
          className="absolute w-full appearance-none bg-transparent pointer-events-none z-10 [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-accent-primary [&::-webkit-slider-thumb]:rounded-full"
        />
        <input 
          type="range"
          min="0"
          max="20000"
          value={maxPrice}
          onChange={handleMaxChange}
          className="absolute w-full appearance-none bg-transparent pointer-events-none z-10 [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-accent-primary [&::-webkit-slider-thumb]:rounded-full"
        />
      </div>

      <div className="flex gap-4">
        <div className="flex-1 space-y-1">
          <label className="text-[11px] text-text-muted">الأدنى</label>
          <input 
            type="number" 
            value={minPrice} 
            onChange={handleMinChange}
            className="w-full bg-bg-elevated border border-border rounded-lg px-2 py-1 text-[13px] focus:outline-none focus:border-accent-primary"
          />
        </div>
        <div className="flex-1 space-y-1">
          <label className="text-[11px] text-text-muted">الأقصى</label>
          <input 
            type="number" 
            value={maxPrice} 
            onChange={handleMaxChange}
            className="w-full bg-bg-elevated border border-border rounded-lg px-2 py-1 text-[13px] focus:outline-none focus:border-accent-primary"
          />
        </div>
      </div>
    </div>
  );
};
