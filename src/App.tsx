import React from 'react';
import { MagnifyingGlass, X, SlidersHorizontal } from '@phosphor-icons/react';
import { useStore } from './store/useStore';
import { BottomNav } from './components/layout/BottomNav';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ComparisonPage } from './pages/ComparisonPage';
import { AdminPage } from './pages/AdminPage';
import { SocialProofToast, WhatsAppAssistant } from './components/home/SocialFeatures';
import { PriceRangeFilter } from './components/ui/PriceRangeFilter';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const { currentPage, searchQuery, setSearchQuery, setPage } = useStore();

  const [showFilters, setShowFilters] = React.useState(false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    if (currentPage !== 'home' && currentPage !== 'products') {
      setPage('home');
    }
  };

  const clearSearch = () => setSearchQuery('');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'product-detail':
        return <ProductDetailPage />;
      case 'compare':
        return <ComparisonPage />;
      case 'profile':
        return <AdminPage />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-[80vh] px-10 text-center">
            <h2 className="text-h1 mb-4">قريباً...</h2>
            <p className="text-text-secondary">جاري العمل على هذه الصفحة لنقدم لكم أفضل تجربة تسوق في موريتانيا.</p>
            <button 
              onClick={() => window.location.reload()}
              className="mt-8 px-8 py-3 bg-accent-primary text-white font-bold rounded-pill"
            >
              العودة للرئيسية
            </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-bg-base text-text-primary pb-16 overflow-x-hidden">
      <header className="h-28 sm:h-16 px-4 flex flex-col sm:flex-row items-center justify-between bg-bg-surface/50 sticky top-0 z-[100] backdrop-blur-sm gap-2 py-2 sm:py-0">
        <div className="flex items-center justify-between w-full sm:w-auto">
          <div className="text-[20px] font-black tracking-tighter flex items-center gap-2 cursor-pointer" onClick={() => setPage('home')}>
            <span className="text-accent-primary">Volt</span>
            <span>X</span>
          </div>
          
          <div className="flex sm:hidden items-center gap-4">
            <div className="relative">
                <span className="text-[12px] font-bold">🛒</span>
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-accent-primary text-white text-[10px] flex items-center justify-center rounded-full">0</span>
            </div>
          </div>
        </div>

        <div className="relative flex-grow max-w-md w-full mx-0 sm:mx-4 flex items-center gap-2">
          <div className="relative flex-grow">
            <MagnifyingGlass 
              size={18} 
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted" 
            />
            <input
              type="text"
              placeholder="ابحث عن منتج..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full bg-bg-elevated border border-border rounded-pill py-2 pr-10 pl-10 text-[14px] focus:outline-none focus:border-accent-primary transition-colors text-right"
              dir="rtl"
            />
            {searchQuery && (
              <button 
                onClick={clearSearch}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary"
              >
                <X size={16} />
              </button>
            )}
          </div>
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2 rounded-lg border transition-all ${showFilters ? 'bg-accent-primary border-accent-primary text-white' : 'bg-bg-elevated border-border text-text-secondary'}`}
          >
            <SlidersHorizontal size={20} />
          </button>
        </div>

        <div className="hidden sm:flex items-center gap-4">

           {/* Placeholder for cart count */}
           <div className="relative">
              <span className="text-[12px] font-bold">🛒</span>
              <span className="absolute -top-2 -right-2 w-4 h-4 bg-accent-primary text-white text-[10px] flex items-center justify-center rounded-full">0</span>
           </div>
        </div>
      </header>

      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-bg-surface border-b border-border overflow-hidden sticky top-[112px] sm:top-16 z-[90]"
          >
            <div className="p-4 max-w-md mx-auto">
              <PriceRangeFilter />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>

        {renderPage()}
      </main>

      <SocialProofToast />
      <WhatsAppAssistant />
      <BottomNav />
    </div>
  );
}

