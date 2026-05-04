import React from 'react';
import { Flame, Clock } from '@phosphor-icons/react';
import { MOCK_PRODUCTS } from '../../store/useStore';
import { PriceDisplay } from '../ui/PriceDisplay';

export const FlashDeals: React.FC = () => {
  const deals = MOCK_PRODUCTS.filter(p => p.flashDeal);

  return (
    <section className="py-6">
      <div className="flex items-center justify-between px-4 mb-4">
        <div className="flex items-center gap-2">
          <Flame weight="fill" className="text-accent-red" size={26} />
          <h2 className="text-h2">عروض اليوم فقط</h2>
        </div>
        <div className="flex items-center gap-1 text-accent-red text-[13px] font-bold">
          <Clock size={16} />
          <span>ينتهي في 03:42:17</span>
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto no-scrollbar px-4 pb-4">
        {deals.map((product) => (
          <div
            key={product.id}
            className="flex-shrink-0 w-[160px] bg-bg-surface border border-border rounded-card p-3 relative shadow-level-1"
          >
            <div className="absolute top-2 left-2 z-10 bg-accent-red text-white text-[10px] font-bold px-2 py-0.5 rounded-pill">
              -25%
            </div>
            <div className="h-[100px] bg-bg-elevated/50 rounded-lg flex items-center justify-center mb-3">
              <img
                src={product.image}
                alt=""
                className="max-h-[80%] object-contain mix-blend-lighten"
                referrerPolicy="no-referrer"
              />
            </div>
            <h3 className="text-[13px] font-bold text-text-primary truncate mb-2">
              {product.nameAr}
            </h3>
            <PriceDisplay amountMRU={product.variants[0].priceMRU} size="sm" />
            <div className="mt-2 flex items-center gap-1 text-[10px] text-accent-red font-mono">
              <Clock size={12} />
              <span>01:14:55</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
