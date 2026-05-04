import React, { useState } from 'react';
import { 
  Plus, 
  Edit2, 
  Trash2, 
  CreditCard, 
  Smartphone, 
  Building2, 
  Store,
  SwitchCamera,
  CheckCircle2,
  XCircle,
  MoreVertical
} from 'lucide-react';
import { PAYMENT_METHODS } from '../../constants';

export default function AdminPayments() {
  const [methods, setMethods] = useState(PAYMENT_METHODS.map(m => ({ ...m, active: true })));

  const toggleStatus = (id: string) => {
    setMethods(prev => prev.map(m => m.id === id ? { ...m, active: !m.active } : m));
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'QrCode': return Smartphone;
      case 'Wallet': return CreditCard;
      case 'CreditCard': return Building2;
      case 'Store': return Store;
      default: return CreditCard;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-text-main font-serif italic">Payment Configuration</h2>
          <p className="text-text-dim text-xs uppercase tracking-widest mt-1">Manage e-wallets, banks, and retail payments</p>
        </div>
        <button className="flex items-center justify-center gap-2 px-8 py-4 bg-jade-accent hover:bg-jade-glow text-jade-bg rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-xl shadow-jade-accent/20">
          <Plus className="w-5 h-5" /> Add Payment Method
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {methods.map((method) => {
          const IconComponent = getIcon(method.icon);
          return (
            <div key={method.id} className={`bg-jade-dark/50 border rounded-3xl p-6 transition-all group ${method.active ? 'border-jade-mid hover:border-jade-accent' : 'border-red-900/50 grayscale opacity-60'}`}>
              <div className="flex justify-between items-start mb-6">
                <div className={`p-4 rounded-2xl ${method.active ? 'bg-jade-accent/10 border border-jade-accent/20' : 'bg-red-400/10 border border-red-400/20'}`}>
                  <IconComponent className={`w-8 h-8 ${method.active ? 'text-jade-accent' : 'text-red-400'}`} />
                </div>
                <div className="flex gap-1">
                  <button className="p-2 text-text-dim hover:text-jade-glow hover:bg-jade-bg rounded-lg transition-all">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-text-dim hover:text-red-400 hover:bg-jade-bg rounded-lg transition-all">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-text-main leading-tight">{method.name}</h3>
                  <p className="text-[10px] font-black text-text-dim uppercase tracking-widest mt-0.5">{method.group}</p>
                </div>

                <div className="flex justify-between items-center p-3 bg-jade-bg rounded-xl border border-jade-mid">
                  <span className="text-[10px] font-black text-text-dim uppercase tracking-widest">Admin Fee</span>
                  <span className="text-sm font-black text-jade-glow">
                    {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(method.fee)}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-2">
                    {method.active ? (
                      <CheckCircle2 className="w-4 h-4 text-jade-accent" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-500" />
                    )}
                    <span className={`text-[10px] font-black uppercase tracking-widest ${method.active ? 'text-jade-accent' : 'text-red-400'}`}>
                      {method.active ? 'Active' : 'Disabled'}
                    </span>
                  </div>
                  <button 
                    onClick={() => toggleStatus(method.id)}
                    className={`text-[10px] font-black uppercase tracking-[2px] transition-all ${method.active ? 'text-red-400 hover:text-red-300' : 'text-jade-accent hover:text-jade-glow'}`}
                  >
                    {method.active ? 'Deactivate' : 'Activate'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
