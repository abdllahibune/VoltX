import React from 'react';
import { ChartLineUp, Package, Users, Receipt, WhatsappLogo, CaretRight } from '@phosphor-icons/react';
import { useStore, MOCK_PRODUCTS } from '../store/useStore';
import { PriceDisplay } from '../components/ui/PriceDisplay';

export const AdminPage: React.FC = () => {
  const stats = [
    { label: 'المبيعات اليوم', value: '45,800 MRU', icon: ChartLineUp, color: 'text-accent-primary' },
    { label: 'الطلبات الجديدة', value: '12', icon: Package, color: 'text-accent-cyan' },
    { label: 'معدل التحويل', value: '4.2%', icon: Users, color: 'text-accent-green' },
  ];

  return (
    <div className="flex flex-col p-4 pb-24 animate-in slide-in-from-right duration-500">
      <div className="flex items-center gap-2 mb-8">
        <h1 className="text-h1">لوحة التحكم</h1>
        <span className="text-[12px] bg-accent-primary/20 text-accent-primary px-2 py-0.5 rounded-full font-bold">المشرف</span>
      </div>

      <div className="grid grid-cols-1 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-bg-surface border border-border p-5 rounded-card flex items-center justify-between shadow-level-1">
            <div>
              <p className="text-[13px] text-text-secondary mb-1">{stat.label}</p>
              <h2 className="text-[24px] font-bold text-text-primary">{stat.value}</h2>
            </div>
            <stat.icon size={32} className={stat.color} weight="duotone" />
          </div>
        ))}
      </div>

      <h2 className="text-h2 mb-4">المنتجات النشطة</h2>
      <div className="space-y-3">
        {MOCK_PRODUCTS.map((p) => (
          <div key={p.id} className="bg-bg-surface border border-border rounded-xl p-3 flex items-center gap-3">
             <img src={p.image} alt="" className="w-12 h-12 rounded bg-bg-elevated object-contain" referrerPolicy="no-referrer" />
             <div className="flex-grow">
                <h4 className="text-[14px] font-bold truncate">{p.nameAr}</h4>
                <p className="text-[12px] text-text-muted">المخزون: {p.variants[0].stock} قطعة</p>
             </div>
             <button className="p-2 text-accent-cyan">
                تعديل
             </button>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-bg-elevated p-6 rounded-card border border-whatsapp/30">
        <div className="flex items-center gap-2 mb-2">
           <WhatsappLogo weight="fill" className="text-whatsapp" size={24} />
           <h3 className="font-bold">مساعد الذكاء الاصطناعي</h3>
        </div>
        <p className="text-[12px] text-text-secondary leading-relaxed mb-4">
          البوت يقوم حالياً بالرد على استفسارات 24 عميل في الوقت الفعلي.
        </p>
        <button className="w-full py-3 bg-whatsapp text-white rounded-[10px] font-bold text-[14px]">
           فتح سجل المحادثات
        </button>
      </div>
    </div>
  );
};
