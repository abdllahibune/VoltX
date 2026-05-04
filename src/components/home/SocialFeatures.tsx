import React from 'react';
import { WhatsappLogo } from '@phosphor-icons/react';
import { motion, AnimatePresence } from 'motion/react';

export const WhatsAppAssistant: React.FC = () => {
  return (
    <div className="fixed bottom-[80px] left-6 z-[90]">
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", damping: 12 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 bg-whatsapp flex items-center justify-center rounded-full shadow-level-2 relative"
      >
        <WhatsappLogo size={32} weight="fill" className="text-white" />
        <div className="absolute top-0 right-0 w-3 h-3 bg-accent-green rounded-full border-2 border-white" />
        
        {/* Tooltip */}
        <div className="absolute right-[calc(100%+12px)] top-1/2 -translate-y-1/2 bg-bg-elevated px-3 py-1.5 rounded-pill border border-border whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-[12px] font-bold text-text-primary">تحدث معنا الآن</span>
        </div>
      </motion.button>
    </div>
  );
};

export const SocialProofToast: React.FC = () => {
  const [visible, setVisible] = React.useState(false);
  const [data, setData] = React.useState({ name: 'محمد', city: 'نواكشوط', product: 'iPhone 15', time: '8 دقائق' });

  React.useEffect(() => {
    const interval = setInterval(() => {
      setVisible(true);
      setTimeout(() => setVisible(false), 4000);
    }, 25000);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-[80px] left-4 right-4 z-[95] bg-bg-elevated border border-border border-r-3 border-r-accent-green p-3 rounded-card shadow-level-2 flex items-center gap-3"
        >
           <div className="w-10 h-10 rounded-full bg-bg-surface flex items-center justify-center text-accent-cyan font-bold border border-border">
            {data.name[0]}
          </div>
          <p className="text-[12px] text-text-secondary leading-normal">
            <span className="font-bold text-text-primary">{data.name}</span> من <span className="font-bold text-text-primary">{data.city}</span> اشترى <span className="text-accent-primary">{data.product}</span> منذ {data.time}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
