import React from 'react';
import { House, DeviceMobile, Scales, Heart, User } from '@phosphor-icons/react';
import { useStore } from '../../store/useStore';
import { cn } from '../../lib/utils';

export const BottomNav: React.FC = () => {
  const { currentPage, setPage } = useStore();

  const navItems = [
    { id: 'home', label: 'الرئيسية', icon: House },
    { id: 'products', label: 'المنتجات', icon: DeviceMobile },
    { id: 'compare', label: 'مقارنة', icon: Scales },
    { id: 'favorites', label: 'المفضلة', icon: Heart },
    { id: 'profile', label: 'حسابي', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-[64px] bg-bg-surface/80 backdrop-blur-md border-t border-border z-[100] flex items-center justify-around px-4 shadow-level-3">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentPage === item.id;
        
        return (
          <button
            key={item.id}
            onClick={() => setPage(item.id as any)}
            className="relative flex flex-col items-center justify-center p-2 transition-all duration-200"
          >
            <Icon
              size={isActive ? 22 : 20}
              weight={isActive ? "fill" : "regular"}
              className={cn(
                "transition-colors duration-200",
                isActive ? "text-accent-primary" : "text-text-muted hover:text-text-secondary"
              )}
            />
            {isActive && (
              <>
                <span className="text-[10px] font-bold text-accent-primary mt-1">
                  {item.label}
                </span>
                <div className="absolute -bottom-1 w-1 h-1 bg-accent-primary rounded-full" />
              </>
            )}
          </button>
        );
      })}
    </nav>
  );
};
