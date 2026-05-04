import React from 'react';
import { Scales, X, Plus, ChartBar, Camera, GameController, Coins, Lightbulb } from '@phosphor-icons/react';
import { useStore, MOCK_PRODUCTS } from '../store/useStore';
import { PriceDisplay } from '../components/ui/PriceDisplay';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export const ComparisonPage: React.FC = () => {
  const { setPage } = useStore();
  const [items, setItems] = React.useState([MOCK_PRODUCTS[0], MOCK_PRODUCTS[1]]);
  const [selectedCase, setSelectedCase] = React.useState<string | null>(null);

  const specs = ['المعالج', 'الشاشة', 'الكاميرا'];

  return (
    <div className="flex flex-col pb-24 animate-in fade-in duration-500">
      <div className="p-4 border-b border-border bg-bg-surface flex items-center justify-between sticky top-0 z-50">
        <h1 className="text-h2 flex items-center gap-2">
          <Scales weight="bold" /> مقارنة الأجهزة
        </h1>
        <button className="text-[13px] text-accent-cyan font-bold">+ إضافة جهاز</button>
      </div>

      <div className="p-4">
        {/* Device Headers */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {items.map((item) => (
            <div key={item.id} className="bg-bg-surface border border-border rounded-card p-3 relative flex flex-col items-center">
              <button className="absolute top-1 right-1 p-1 text-text-muted hover:text-accent-red">
                <X size={16} />
              </button>
              <img src={item.image} alt="" className="h-24 object-contain mb-2 mix-blend-lighten" referrerPolicy="no-referrer" />
              <h3 className="text-[12px] font-bold text-center line-clamp-1">{item.nameAr}</h3>
              <PriceDisplay amountMRU={item.variants[0].priceMRU} size="sm" className="mt-2 items-center" />
            </div>
          ))}
        </div>

        {/* Spec Table */}
        <div className="space-y-6">
          {specs.map((spec) => (
             <div key={spec} className="space-y-2">
                <h4 className="text-[12px] text-text-muted font-bold px-2">{spec}</h4>
                <div className="grid grid-cols-2 gap-px bg-border overflow-hidden rounded-xl border border-border">
                   {items.map((item) => (
                      <div key={item.id} className={cn(
                        "bg-bg-surface p-3 text-[13px] min-h-[60px] flex items-center justify-center text-center leading-relaxed",
                        // Mock winner highlighting for visual demo
                        item.id === 'p1' && "bg-accent-cyan/5 border-l border-l-accent-cyan"
                      )}>
                        {item.specs[spec] || 'غير متوفر'}
                        {item.id === 'p1' && <span className="absolute top-1 left-1 bg-accent-cyan text-bg-base text-[8px] font-bold px-1 rounded">الأفضل</span>}
                      </div>
                   ))}
                </div>
             </div>
          ))}
        </div>

        {/* Use Case Widget */}
        <div className="mt-12 bg-bg-surface border border-border rounded-card p-5">
           <div className="flex items-center gap-2 mb-4">
              <Lightbulb size={24} className="text-accent-cyan" />
              <h3 className="text-h3">أيهما يناسبك؟</h3>
           </div>
           
           <div className="grid grid-cols-2 gap-3 mb-6">
              {[
                { id: 'gaming', label: 'ألعاب', icon: GameController },
                { id: 'photo', label: 'تصوير', icon: Camera },
                { id: 'work', label: 'أعمال', icon: ChartBar },
                { id: 'economy', label: 'اقتصادي', icon: Coins },
              ].map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCase(c.id)}
                  className={cn(
                    "flex items-center gap-2 p-3 rounded-xl border transition-all",
                    selectedCase === c.id ? "bg-accent-primary/10 border-accent-primary" : "bg-bg-elevated border-border"
                  )}
                >
                  <c.icon size={20} className={selectedCase === c.id ? "text-accent-primary" : "text-accent-cyan"} />
                  <span className="text-[13px] font-bold">{c.label}</span>
                </button>
              ))}
           </div>

           {selectedCase && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-bg-elevated p-4 rounded-xl border border-accent-cyan/30"
            >
               <h4 className="text-accent-primary font-bold mb-1">ننصحك بـ {items[0].nameAr}</h4>
               <p className="text-[12px] text-text-secondary leading-relaxed">
                 بناءً على اختيارك، هذا الجهاز يوفر أفضل أداء للمعالجة الرسومية والشاشة اللازمة لتجربة لعب مثالية.
               </p>
               <button onClick={() => setPage('product-detail', items[0].id)} className="w-full mt-4 py-2 bg-accent-primary text-white rounded-[10px] font-bold text-[13px]">
                  اشترِ الآن
               </button>
            </motion.div>
           )}
        </div>
      </div>
    </div>
  );
};
