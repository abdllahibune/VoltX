import React from 'react';
import { DeviceMobile, Desktop, Headset, Monitor, Laptop, SpeakerHigh } from '@phosphor-icons/react';
import { cn } from '../../lib/utils';

const CATEGORIES = [
  { id: 'phones', label: 'هواتف', icon: DeviceMobile },
  { id: 'tablets', label: 'تابلت', icon: DeviceMobile }, // Fallback to mobile icon if tablet is ambiguous
  { id: 'acc', label: 'إكسسوارات', icon: Headset },
  { id: 'audio', label: 'سماعات', icon: SpeakerHigh },
  { id: 'screens', label: 'شاشات', icon: Monitor },
  { id: 'laptop', label: 'لابتوب', icon: Laptop },
];

export const CategoryPills: React.FC = () => {
  const [active, setActive] = React.useState('phones');

  return (
    <div className="flex gap-3 overflow-x-auto no-scrollbar px-4 py-4">
      {CATEGORIES.map((cat) => {
        const Icon = cat.icon;
        const isActive = active === cat.id;

        return (
          <button
            key={cat.id}
            onClick={() => setActive(cat.id)}
            className={cn(
              "flex-shrink-0 w-16 h-[72px] flex flex-col items-center justify-center gap-2 rounded-card transition-all duration-200 border border-transparent",
              isActive 
                ? "bg-bg-elevated border-accent-primary shadow-level-1" 
                : "bg-bg-surface hover:bg-bg-elevated"
            )}
          >
            <Icon size={24} className={isActive ? "text-accent-primary" : "text-accent-cyan"} />
            <span className={cn(
              "text-[10px] font-medium transition-colors",
              isActive ? "text-text-primary" : "text-text-secondary"
            )}>
              {cat.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};
