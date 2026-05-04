import React from 'react';
import { cn, formatMRU, formatMRO } from '../../lib/utils';

interface PriceDisplayProps {
  amountMRU: number;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const PriceDisplay: React.FC<PriceDisplayProps> = ({ amountMRU, className, size = 'md' }) => {
  const mruSize = {
    sm: 'text-[14px]',
    md: 'text-[18px]',
    lg: 'text-[24px]',
    xl: 'text-[38px]',
  }[size];

  const mroSize = {
    sm: 'text-[9px]',
    md: 'text-[11px]',
    lg: 'text-[13px]',
    xl: 'text-[16px]',
  }[size];

  return (
    <div className={cn("flex flex-col gap-0.5", className)}>
      <span className={cn("font-bold text-accent-primary", mruSize)}>
        {formatMRU(amountMRU)}
      </span>
      <span className={cn("font-normal text-text-muted", mroSize)}>
        {formatMRO(amountMRU)}
      </span>
    </div>
  );
};
