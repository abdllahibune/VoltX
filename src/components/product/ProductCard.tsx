import React from 'react';
import { Heart, ShoppingCart } from '@phosphor-icons/react';
import { Product } from '../../types';
import { PriceDisplay } from '../ui/PriceDisplay';
import { useStore } from '../../store/useStore';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { toggleWishlist, wishlist, setPage, addToCart } = useStore();
  const isWishlisted = wishlist.includes(product.id);
  
  const mainVariant = product.variants[0];
  const lowStock = mainVariant.stock < 5;

  return (
    <motion.div
      whileTap={{ scale: 0.98, y: -2 }}
      className="bg-bg-surface border border-border rounded-card overflow-hidden flex flex-col relative group hover:border-accent-primary transition-all duration-200 shadow-level-1"
      onClick={() => setPage('product-detail', product.id)}
    >
      {/* Badges & Actions */}
      <div className="absolute top-2 left-2 z-10 flex flex-col gap-2">
        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-bg-elevated border border-border rounded-pill text-text-secondary">
          {product.brand}
        </span>
      </div>
      
      <button
        onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
        className="absolute top-2 right-2 z-10 p-2 rounded-full bg-bg-base/50 backdrop-blur-sm"
      >
        <Heart
          size={18}
          weight={isWishlisted ? "fill" : "regular"}
          className={isWishlisted ? "text-accent-red" : "text-text-primary"}
        />
      </button>

      {/* Image Area */}
      <div className="h-[160px] p-4 flex items-center justify-center bg-bg-elevated/30">
        <img
          src={product.image}
          alt={product.nameAr}
          className="max-h-full max-w-full object-contain mix-blend-lighten"
          referrerPolicy="no-referrer"
        />
        {lowStock && (
          <div className="absolute bottom-2 right-2">
            <span className="bg-accent-red text-white text-[10px] font-bold px-2 py-0.5 rounded-pill shadow-lg">
              آخر {mainVariant.stock} قطع!
            </span>
          </div>
        )}
      </div>

      {/* Info Area */}
      <div className="p-3 flex flex-col flex-grow">
        <h3 className="text-[14px] font-bold text-text-primary line-clamp-1 mb-1">
          {product.nameAr}
        </h3>
        
        {/* Variant Chips */}
        <div className="flex gap-1 mb-3">
          {product.variants.slice(0, 2).map((v) => (
            <span key={v.id} className="text-[10px] px-2 py-0.5 bg-bg-elevated rounded-pill text-text-secondary border border-border">
              {v.storage || v.colorName}
            </span>
          ))}
        </div>

        <div className="mt-auto">
          <PriceDisplay amountMRU={mainVariant.priceMRU} />
          
          {product.installmentAvailable && (
            <p className="text-[12px] text-accent-cyan mt-1 font-medium italic">
              أو من {Math.round(mainVariant.priceMRU / 12)} أوقية/شهر
            </p>
          )}

          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-1 text-[11px] text-text-secondary">
              <span className="text-accent-primary">★</span>
              <span>{product.rating}</span>
              <span className="text-text-muted">({product.reviewCount})</span>
            </div>

            <button
              onClick={(e) => { e.stopPropagation(); addToCart(product.id, mainVariant.id); }}
              className="p-2 bg-accent-primary rounded-full hover:scale-110 transition-transform shadow-lg"
            >
              <ShoppingCart size={18} weight="fill" className="text-white" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
