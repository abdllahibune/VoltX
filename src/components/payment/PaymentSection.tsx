import React from 'react';
import { CreditCard, Bank, CalendarDots, WhatsappLogo, UploadSimple } from '@phosphor-icons/react';
import { PriceDisplay } from '../ui/PriceDisplay';
import { cn } from '../../lib/utils';

interface PaymentSectionProps {
  priceMRU: number;
}

export const PaymentSection: React.FC<PaymentSectionProps> = ({ priceMRU }) => {
  const [activeTab, setActiveTab] = React.useState<'direct' | 'epay' | 'install'>('direct');
  const [installPeriod, setInstallPeriod] = React.useState(12);

  const tabs = [
    { id: 'direct', label: 'دفع فوري', icon: CreditCard },
    { id: 'epay', label: 'الدفع الإلكتروني', icon: Bank },
    { id: 'install', label: 'التقسيط', icon: CalendarDots },
  ];

  const calculateInstallment = (period: number) => {
    const monthly = Math.round((priceMRU * 1.1) / period); // 10% interest for mock
    return monthly;
  };

  return (
    <div className="bg-bg-surface border border-border rounded-card p-4 my-6 shadow-level-1">
      <div className="flex border-b border-border mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "flex-1 py-3 text-[14px] font-bold flex flex-col items-center gap-1 transition-all border-b-2",
              activeTab === tab.id 
                ? "border-accent-primary text-text-primary" 
                : "border-transparent text-text-muted hover:text-text-secondary"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'direct' && (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
          <PriceDisplay amountMRU={priceMRU} size="xl" className="mb-2" />
          <div className="inline-block bg-accent-green/10 text-accent-green text-[13px] font-bold px-3 py-1 rounded-pill mb-4 border border-accent-green/20">
             وفر 600 أوقية عند الدفع النقدي
          </div>
          <div className="flex gap-4 grayscale opacity-50">
             {/* Payment Logos Placeholders */}
             <div className="h-6 w-10 bg-text-muted rounded" />
             <div className="h-6 w-10 bg-text-muted rounded" />
             <div className="h-6 w-10 bg-text-muted rounded" />
          </div>
        </div>
      )}

      {activeTab === 'epay' && (
        <div className="grid grid-cols-2 gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
          {['Bankily', 'Masrivi', 'Sedad', 'MyMoney'].map((method) => (
            <button key={method} className="bg-bg-elevated border border-border p-3 rounded-xl flex flex-col items-center gap-2 hover:border-accent-cyan transition-all">
              <div className="w-8 h-8 rounded-full bg-accent-cyan/20 flex items-center justify-center text-accent-cyan font-bold text-[10px]">
                {method[0]}
              </div>
              <span className="text-[13px] font-bold">{method}</span>
            </button>
          ))}
          <div className="col-span-2 mt-4 p-4 border border-dashed border-border rounded-xl flex flex-col items-center gap-2">
            <UploadSimple size={24} className="text-text-muted" />
            <span className="text-[12px] text-text-muted text-center">أرفق إيصال التحويل بمجرد إتمام العملية</span>
          </div>
          <button className="col-span-2 mt-2 py-3 bg-whatsapp text-white rounded-[10px] font-bold flex items-center justify-center gap-2">
            <WhatsappLogo weight="fill" size={20} />
            أرسل الإيصال عبر الواتساب
          </button>
        </div>
      )}

      {activeTab === 'install' && (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="flex gap-2 mb-6">
            {[3, 6, 9, 12].map((p) => (
              <button
                key={p}
                onClick={() => setInstallPeriod(p)}
                className={cn(
                  "flex-1 py-2 text-[12px] font-bold rounded-pill transition-all",
                  installPeriod === p ? "bg-accent-primary text-white" : "bg-bg-elevated text-text-secondary"
                )}
              >
                {p} شهر
              </button>
            ))}
          </div>

          <div className="bg-bg-elevated p-4 rounded-xl border border-border">
            <div className="flex justify-between items-end mb-2">
              <span className="text-[14px] text-text-secondary">القسط الشهري:</span>
              <PriceDisplay amountMRU={calculateInstallment(installPeriod)} size="md" className="items-end" />
            </div>
            <div className="flex justify-between text-[12px] text-text-muted">
              <span>المجموع:</span>
              <span>{priceMRU * 1.1} MRU</span>
            </div>
          </div>

          <button className="w-full mt-6 py-4 bg-accent-primary text-white rounded-[10px] font-bold shadow-lg">
            اطلب التقسيط الآن
          </button>
        </div>
      )}
    </div>
  );
};
