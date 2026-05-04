import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CaretRight, CaretLeft } from '@phosphor-icons/react';

const SLIDES = [
  {
    id: 1,
    title: 'أيفون 15 برو ماكس',
    subtitle: 'تقسيط مريح حتى 12 شهر',
    eyebrow: 'وصل حديثاً',
    image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=800&auto=format&fit=crop',
    gradient: 'linear-gradient(135deg, #070D1A 0%, #1A0A2E 100%)',
    accent: 'cyan'
  },
  {
    id: 2,
    title: 'عروض الفلاش',
    subtitle: 'خصومات تصل إلى 30%',
    eyebrow: 'عرض محدود',
    image: 'https://images.unsplash.com/photo-1706505001250-716492efb113?q=80&w=800&auto=format&fit=crop',
    gradient: 'linear-gradient(135deg, #1A0A0A 0%, #2D0808 100%)',
    accent: 'red',
    timer: true
  },
  {
    id: 3,
    title: 'استبدل هاتفك',
    subtitle: 'واحصل على خصم فوري بقيمة جهازك القديم',
    eyebrow: 'برنامج التبديل',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800&auto=format&fit=crop',
    gradient: 'linear-gradient(135deg, #071A10 0%, #0A2E1A 100%)',
    accent: 'green'
  }
];

export const HeroCarousel: React.FC = () => {
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[260px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 flex items-center px-6"
          style={{ background: SLIDES[current].gradient }}
        >
          <div className="flex-1 flex flex-col items-start gap-2 z-10">
            <span className={`text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-pill bg-bg-elevated border border-border text-accent-${SLIDES[current].accent}`}>
              {SLIDES[current].eyebrow}
            </span>
            <h1 className="text-h1 text-white leading-tight">
              {SLIDES[current].title}
            </h1>
            <p className={`text-[14px] text-accent-${SLIDES[current].accent === 'cyan' ? 'green' : SLIDES[current].accent}`}>
              {SLIDES[current].subtitle}
            </p>
            <button className="mt-4 px-6 py-2 bg-accent-primary text-white rounded-[10px] font-bold shadow-lg hover:scale-105 transition-transform">
              اشترِ الآن
            </button>
          </div>
          
          <div className="flex-1 h-full flex items-center justify-center">
            <img
              src={SLIDES[current].image}
              alt=""
              className="max-h-[80%] object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5 z-20">
        {SLIDES.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? 'w-4 bg-accent-primary' : 'w-1.5 bg-white/30'}`}
          />
        ))}
      </div>
    </div>
  );
};
