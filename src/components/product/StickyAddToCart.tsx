import React from 'react';
import { ShoppingCart } from '@phosphor-icons/react';
import { PriceDisplay } from '../ui/PriceDisplay';
import { motion } from 'motion/react';

interface StickyAddToCartProps {
  priceMRU: number;
  onAdd: () => void;
}

export const StickyAddToCart: React.FC<StickyAddToCartProps> = ({ priceMRU, onAdd }) => {
  return (
    <div className="fixed bottom-[64px] left-0 right-0 h-[72px] bg-bg-surface/90 backdrop-blur-md border-t border-border z-[90] flex items-center justify-between px-6 shadow-level-3">
      <PriceDisplay amountMRU={priceMRU} size="md" />
      
      <motion.button
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
        onClick={onAdd}
        className="px-8 py-3 bg-accent-primary text-white rounded-[10px] font-bold flex items-center gap-2 shadow-lg hover:scale-105 active:scale-95 transition-transform"
      >
        <ShoppingCart weight="fill" size={20} />
        أضف للسلة
      </motion.button>
    </div>
  );
};
