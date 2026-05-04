import React from 'react';
import { ShieldCheck, Truck, CreditCard, ArrowCounterClockwise } from '@phosphor-icons/react';

const TRUST_ITEMS = [
  { icon: ShieldCheck, label: 'ضمان سنة' },
  { icon: Truck, label: 'توصيل نواكشوط' },
  { icon: CreditCard, label: 'تقسيط مريح' },
  { icon: ArrowCounterClockwise, label: 'إرجاع 14 يوم' },
];

export const TrustBar: React.FC = () => {
  return (
    <div className="bg-bg-surface border-y border-border py-6 mt-8">
      <div className="grid grid-cols-4 gap-2 px-4">
        {TRUST_ITEMS.map((item, i) => {
          const Icon = item.icon;
          return (
            <div key={i} className="flex flex-col items-center gap-2 text-center">
              <Icon size={24} className="text-accent-cyan" weight="duotone" />
              <span className="text-[11px] text-text-secondary font-medium leading-tight">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
