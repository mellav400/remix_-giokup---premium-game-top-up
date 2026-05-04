import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  ChevronRight, 
  Eye, 
  Download,
  Calendar
} from 'lucide-react';
import { Order } from '../../types';

interface OrdersProps {
  orders: Order[];
}

export default function AdminOrders({ orders }: OrdersProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Success' | 'Pending' | 'Failed'>('All');

  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.name.toLowerCase().includes(search.toLowerCase()) || o.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-jade-dark/50 border border-jade-mid p-6 rounded-3xl">
        <div className="relative flex-grow max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-jade-accent w-4 h-4" />
          <input 
            type="text" 
            placeholder="Cari ID Order atau Username..."
            className="w-full pl-12 pr-6 py-3 rounded-2xl bg-jade-bg border border-jade-mid text-text-main placeholder-text-dim/50 focus:outline-none focus:ring-2 focus:ring-jade-accent/50 transition-all text-sm font-medium"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex bg-jade-bg p-1 rounded-xl border border-jade-mid">
            {['All', 'Success', 'Pending', 'Failed'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status as any)}
                className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                  statusFilter === status 
                    ? 'bg-jade-accent text-jade-bg shadow-md' 
                    : 'text-text-dim hover:text-text-main'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
          <button className="p-3 rounded-xl bg-jade-mid/20 text-jade-accent border border-jade-mid hover:bg-jade-mid/40 transition-all">
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="bg-jade-dark/50 border border-jade-mid rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-jade-bg text-text-dim text-[10px] uppercase font-black tracking-widest border-b border-jade-mid/30">
                <th className="px-6 py-5">Order ID</th>
                <th className="px-6 py-5">User & Game</th>
                <th className="px-6 py-5">Nominal</th>
                <th className="px-6 py-5">Metode</th>
                <th className="px-6 py-5">Status</th>
                <th className="px-6 py-5">Tanggal</th>
                <th className="px-6 py-5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-jade-mid/10">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-jade-mid/5 transition-colors group">
                    <td className="px-6 py-5">
                      <span className="text-xs font-black text-jade-accent font-mono tracking-tighter">{order.id}</span>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-sm font-bold text-text-main leading-tight">{order.name}</p>
                      <p className="text-[10px] text-text-dim font-black uppercase tracking-widest mt-0.5">{order.gameName}</p>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-sm font-black text-jade-glow">
                        {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(order.price || order.amount)}
                      </p>
                      <p className="text-[10px] text-text-dim font-medium">{order.item}</p>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        {order.paymentLogo && (
                          <img src={order.paymentLogo} className="h-4 w-auto object-contain bg-white rounded px-1" referrerPolicy="no-referrer" />
                        )}
                        <span className="text-[10px] font-black text-text-dim uppercase tracking-widest">{order.paymentMethod}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase border ${
                        order.status === 'Success' ? 'bg-jade-accent/10 text-jade-accent border-jade-accent/20' :
                        order.status === 'Pending' ? 'bg-amber-400/10 text-amber-400 border-amber-400/20' :
                        'bg-red-400/10 text-red-400 border-red-400/20'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2 text-text-dim">
                        <Calendar className="w-3 h-3" />
                        <span className="text-[10px] font-bold">{order.date}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <button className="p-2 rounded-lg bg-jade-mid/10 text-jade-accent hover:bg-jade-accent hover:text-jade-bg transition-all">
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <Search className="w-10 h-10 text-jade-mid/40" />
                      <p className="text-text-dim font-bold uppercase text-xs tracking-widest">Pesanan tidak ditemukan</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
