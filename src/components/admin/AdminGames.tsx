import React, { useState } from 'react';
import { 
  Plus, 
  Edit2, 
  Trash2, 
  Search, 
  Image as ImageIcon,
  ChevronRight,
  Package,
  Layers,
  ArrowLeft
} from 'lucide-react';
import { Game, GameCategory } from '../../types';
import { GAMES, GAME_PRODUCTS } from '../../constants';

export default function AdminGames() {
  const [view, setView] = useState<'list' | 'edit-game' | 'manage-items'>('list');
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [search, setSearch] = useState('');

  const filteredGames = GAMES.filter(g => g.name.toLowerCase().includes(search.toLowerCase()));

  const handleManageItems = (game: Game) => {
    setSelectedGame(game);
    setView('manage-items');
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {view === 'list' && (
        <>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-grow max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-jade-accent w-4 h-4" />
              <input 
                type="text" 
                placeholder="Cari Game..."
                className="w-full pl-12 pr-6 py-4 rounded-2xl bg-jade-dark border border-jade-mid text-text-main placeholder-text-dim/50 focus:outline-none focus:ring-2 focus:ring-jade-accent/50 transition-all font-medium shadow-xl"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button className="flex items-center justify-center gap-2 px-8 py-4 bg-jade-accent hover:bg-jade-glow text-jade-bg rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-xl shadow-jade-accent/20">
              <Plus className="w-5 h-5" /> Tambah Game
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGames.map((game) => (
              <div key={game.id} className="bg-jade-dark/50 border border-jade-mid rounded-3xl overflow-hidden group hover:border-jade-accent transition-all flex flex-col">
                <div className="h-40 relative overflow-hidden">
                  <img 
                    src={game.image} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    alt={game.name}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-jade-dark to-transparent opacity-60"></div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-jade-accent text-jade-bg text-[9px] font-black uppercase rounded-lg shadow-lg">
                      {game.category}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-xl font-bold text-text-main mb-1">{game.name}</h3>
                  <p className="text-text-dim text-xs font-black uppercase tracking-widest mb-6">{game.developer}</p>
                  
                  <div className="grid grid-cols-2 gap-3 mt-auto">
                    <button 
                      onClick={() => handleManageItems(game)}
                      className="flex items-center justify-center gap-2 py-3 rounded-xl bg-jade-mid/20 text-text-main hover:bg-jade-mid/40 transition-all text-[10px] font-black uppercase tracking-widest border border-jade-mid"
                    >
                      <Package className="w-4 h-4 text-jade-accent" /> Produk
                    </button>
                    <div className="flex gap-2">
                       <button className="flex-1 flex items-center justify-center p-3 rounded-xl bg-jade-bg border border-jade-mid text-text-dim hover:text-jade-accent transition-all">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="flex-1 flex items-center justify-center p-3 rounded-xl bg-jade-bg border border-jade-mid text-text-dim hover:text-red-400 transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {view === 'manage-items' && selectedGame && (
        <div className="bg-jade-dark/50 border border-jade-mid rounded-3xl p-8 lg:p-10 animate-in fade-in slide-in-from-right-4 duration-500">
          <button 
            onClick={() => setView('list')}
            className="flex items-center gap-2 text-text-dim hover:text-jade-glow transition-colors mb-8 group cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-widest">Kembali ke Daftar Game</span>
          </button>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-jade-mid shadow-2xl">
                <img src={selectedGame.image} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
              </div>
              <div>
                <h3 className="text-3xl font-black text-text-main tracking-tight font-serif italic mb-1">{selectedGame.name}</h3>
                <p className="text-jade-accent text-xs font-black uppercase tracking-widest">Daftar Nominal Top Up</p>
              </div>
            </div>
            <button className="flex items-center justify-center gap-2 px-6 py-4 bg-jade-accent hover:bg-jade-glow text-jade-bg rounded-xl font-black text-xs uppercase tracking-widest transition-all">
              <Plus className="w-4 h-4" /> Tambah Nominal
            </button>
          </div>

          <div className="bg-jade-bg/50 rounded-2xl border border-jade-mid overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-jade-mid/30 text-[10px] uppercase font-black tracking-widest text-text-dim">
                  <th className="px-8 py-5">Nama Item</th>
                  <th className="px-8 py-5">Harga (IDR)</th>
                  <th className="px-8 py-5">Promo (IDR)</th>
                  <th className="px-8 py-5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-jade-mid/10">
                {(GAME_PRODUCTS[selectedGame.id] || []).map((item: any) => (
                  <tr key={item.id} className="hover:bg-jade-mid/10 transition-colors">
                    <td className="px-8 py-5">
                      <span className="text-sm font-bold text-text-main">{item.name}</span>
                    </td>
                    <td className="px-8 py-5">
                      <span className="text-sm font-black text-text-dim">
                        {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(item.price)}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      {item.promoPrice ? (
                        <span className="text-sm font-black text-jade-glow">
                          {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(item.promoPrice)}
                        </span>
                      ) : (
                        <span className="text-[10px] uppercase font-black text-text-dim/30">-</span>
                      )}
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex justify-end gap-2">
                        <button className="p-2 rounded-lg bg-jade-bg border border-jade-mid text-text-dim hover:text-jade-accent transition-all">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button className="p-2 rounded-lg bg-jade-bg border border-jade-mid text-text-dim hover:text-red-400 transition-all">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
