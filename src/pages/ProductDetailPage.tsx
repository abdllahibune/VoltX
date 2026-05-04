import React from 'react';
import { CaretLeft, Star, Heart, ListBullets, CaretDown, CheckCircle } from '@phosphor-icons/react';
import { useStore, MOCK_PRODUCTS } from '../store/useStore';
import { PaymentSection } from '../components/payment/PaymentSection';
import { StickyAddToCart } from '../components/product/StickyAddToCart';
import { PriceDisplay } from '../components/ui/PriceDisplay';
import { cn } from '../lib/utils';

export const ProductDetailPage: React.FC = () => {
  const { selectedProductId, setPage, addToCart } = useStore();
  const product = MOCK_PRODUCTS.find(p => p.id === selectedProductId);
  const [selectedVariant, setSelectedVariant] = React.useState(product?.variants[0]);
  const [expandedSpecs, setExpandedSpecs] = React.useState(true);

  if (!product || !selectedVariant) return null;

  return (
    <div className="flex flex-col pb-44 animate-in fade-in duration-500">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 h-16 bg-bg-base/80 backdrop-blur-md z-[80] flex items-center justify-between px-4 border-b border-border">
        <button onClick={() => setPage('home')} className="p-2 text-text-primary">
          <CaretLeft size={24} weight="bold" />
        </button>
        <span className="text-[16px] font-bold truncate max-w-[200px]">{product.nameAr}</span>
        <div className="flex gap-2">
          <button className="p-2"><Heart size={24} /></button>
        </div>
      </div>

      <div className="mt-16">
        {/* Gallery */}
        <div className="w-full h-[300px] bg-bg-surface flex items-center justify-center p-8">
          <img
            src={product.image}
            alt={product.nameAr}
            className="max-h-full max-w-full object-contain"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="px-5 py-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-bg-elevated text-text-secondary px-3 py-0.5 rounded-pill text-[11px] font-bold border border-border">
              {product.brand}
            </span>
             {product.flashDeal && (
              <span className="bg-accent-red/10 text-accent-red border border-accent-red/20 px-3 py-0.5 rounded-pill text-[11px] font-bold">
                عرض الفلاش
              </span>
            )}
          </div>

          <h1 className="text-h1 mb-2">{product.nameAr}</h1>
          <p className="text-[16px] text-text-secondary mb-4 font-medium">{product.nameFr}</p>

          <div className="flex items-center gap-3 mb-8">
            <div className="flex text-accent-primary">
              {[...Array(5)].map((_, i) => (
                 <Star key={i} weight={i < Math.floor(product.rating) ? "fill" : "regular"} size={16} />
              ))}
            </div>
            <span className="text-[14px] font-bold text-text-primary">{product.rating}</span>
            <span className="text-[13px] text-text-muted">({product.reviewCount} تقييم)</span>
          </div>

          {/* Variants */}
          <div className="mb-8">
            <h3 className="text-h3 mb-4">اختر اللون</h3>
            <div className="flex gap-4">
              {product.variants.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setSelectedVariant(v)}
                  className={cn(
                    "w-10 h-10 rounded-full border-2 transition-all p-1",
                    selectedVariant.id === v.id ? "border-accent-primary" : "border-transparent"
                  )}
                >
                  <div className="w-full h-full rounded-full shadow-inner" style={{ background: v.colorHex }} />
                </button>
              ))}
            </div>
          </div>

          {product.variants[0].storage && (
            <div className="mb-8">
              <h3 className="text-h3 mb-4">السعة</h3>
              <div className="flex gap-3">
                {product.variants.map((v) => (
                   <button
                    key={v.id}
                    onClick={() => setSelectedVariant(v)}
                    className={cn(
                      "px-6 py-2 rounded-pill font-bold border transition-all text-[14px]",
                      selectedVariant.id === v.id 
                        ? "bg-accent-primary text-white border-accent-primary" 
                        : "bg-bg-elevated text-text-secondary border-border"
                    )}
                  >
                    {v.storage}
                  </button>
                ))}
              </div>
            </div>
          )}

          <PaymentSection priceMRU={selectedVariant.priceMRU} />

          {/* Specs */}
          <div className="mt-8 border border-border rounded-card overflow-hidden">
            <button
              onClick={() => setExpandedSpecs(!expandedSpecs)}
              className="w-full p-4 flex items-center justify-between bg-bg-surface hover:bg-bg-elevated transition-colors"
            >
              <div className="flex items-center gap-2">
                <ListBullets size={20} className="text-accent-cyan" />
                <span className="font-bold">المواصفات التقنية</span>
              </div>
              <CaretDown className={cn("transition-transform", expandedSpecs && "rotate-180")} />
            </button>
            {expandedSpecs && (
              <div className="p-4 bg-bg-base/30 divide-y divide-border/50">
                {Object.entries(product.specs).map(([key, val]) => (
                  <div key={key} className="py-3 flex justify-between gap-4">
                    <span className="text-[13px] text-text-muted flex-shrink-0 w-24">{key}</span>
                    <span className="text-[14px] text-text-primary text-left">{val}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <div className="bg-bg-surface border border-accent-cyan/20 p-4 rounded-card mt-6 flex items-center gap-3">
             <div className="w-10 h-10 rounded-full bg-accent-cyan/10 flex items-center justify-center">
                <CheckCircle size={24} className="text-accent-cyan" />
             </div>
             <div>
                <h4 className="text-[14px] font-bold text-text-primary">مقارنة ذكية</h4>
                <p className="text-[12px] text-text-secondary">هذا المنتج أفضل بنسبة 15% من منافسيه في نفس الفئة</p>
             </div>
          </div>

        </div>
      </div>

      <StickyAddToCart 
        priceMRU={selectedVariant.priceMRU} 
        onAdd={() => addToCart(product.id, selectedVariant.id)} 
      />
    </div>
  );
};
