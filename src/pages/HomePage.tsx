import React from 'react';
import { HeroCarousel } from '../components/home/HeroCarousel';
import { FlashDeals } from '../components/home/FlashDeals';
import { CategoryPills } from '../components/home/CategoryPills';
import { TrustBar } from '../components/home/TrustBar';
import { ProductCard } from '../components/product/ProductCard';
import { useStore, MOCK_PRODUCTS } from '../store/useStore';
import { Sparkle, MagnifyingGlassMinus } from '@phosphor-icons/react';

export const HomePage: React.FC = () => {
  const { searchQuery, minPrice, maxPrice } = useStore();

  const filteredProducts = MOCK_PRODUCTS.filter((product) => {
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = (
      product.nameAr.toLowerCase().includes(searchLower) ||
      product.nameFr.toLowerCase().includes(searchLower) ||
      product.brand.toLowerCase().includes(searchLower)
    );

    const mainPrice = product.variants[0].priceMRU;
    const matchesPrice = mainPrice >= minPrice && mainPrice <= maxPrice;

    return matchesSearch && matchesPrice;
  });

  const isFiltering = searchQuery !== '' || minPrice > 0 || maxPrice < 20000;

  return (
    <div className="flex flex-col pb-24">
      {!isFiltering && (
        <>
          <HeroCarousel />
          <FlashDeals />
          
          <div className="px-4 mt-2">
            <h2 className="text-h2 font-bold mb-4 flex items-center gap-2">
               التصنيفات
            </h2>
            <CategoryPills />
          </div>
        </>
      )}

      <section className="px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            {isFiltering ? (
              <h2 className="text-h2 text-text-primary">
                {searchQuery ? `نتائج البحث عن: "${searchQuery}"` : 'تصفية المنتجات'}
              </h2>
            ) : (
              <>
                <Sparkle weight="fill" className="text-accent-cyan" size={24} />
                <h2 className="text-h2">الأكثر مبيعاً</h2>
              </>
            )}
          </div>
          {!isFiltering && <button className="text-[13px] text-accent-primary font-bold">عرض الكل</button>}
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 px-10 text-center gap-4">
            <MagnifyingGlassMinus size={64} className="text-text-muted" />
            <div>
              <h3 className="text-h2 mb-2">عذراً، لم نجد ما تبحث عنه</h3>
              <p className="text-text-secondary">حاول تغيير خيارات البحث أو تصفية السعر.</p>
            </div>
          </div>
        )}
      </section>

      {!isFiltering && <TrustBar />}
    </div>
  );
};
