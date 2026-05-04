/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const APP_LOGO_URL = 'logo giok up-1.jpg';

import { 
  Gamepad2, 
  LayoutDashboard, 
  Search, 
  User, 
  Menu, 
  X, 
  ArrowRight,
  ShieldCheck,
  Zap,
  CreditCard,
  ShoppingBag,
  History,
  Settings,
  ShoppingCart,
  Trash2,
  Check,
  Plus,
  Minus,
  ChevronRight,
  ChevronLeft,
  LogOut,
  Sparkles,
  Flame,
  Lock,
  KeyRound,
  AlertCircle,
  Coins,
  FileText
} from 'lucide-react';
import { GAMES, PAYMENT_METHODS, GAME_PRODUCTS, PROMOS } from './constants';
import { Game, GameCategory, CartItem, Promo } from './types';
import AdminDashboard from './components/admin/AdminDashboard';
import AdminOrders from './components/admin/AdminOrders';
import AdminGames from './components/admin/AdminGames';
import AdminPayments from './components/admin/AdminPayments';
import AdminLogs from './components/admin/AdminLogs';
import AdminSettings from './components/admin/AdminSettings';

function ProductCard({ item, selectedGame, selectedProduct, onSelect }: any) {
  const discount = item.promoPrice ? Math.round(((item.price - item.promoPrice) / item.price) * 100) : 0;
  const formattedPrice = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(item.promoPrice || item.price).replace('Rp', 'Rp.');
  const formattedOriginal = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(item.price).replace('Rp', 'Rp.');

  return (
    <button
      onClick={() => onSelect(item)}
      className={`rounded-2xl border-2 transition-all relative overflow-hidden group flex flex-col h-full text-left ${
        selectedProduct?.id === item.id 
          ? 'border-jade-glow ring-4 ring-jade-glow/10 translate-y-[-4px]' 
          : 'border-jade-mid bg-jade-dark/50 hover:border-jade-accent hover:translate-y-[-2px]'
      }`}
    >
      <div className="bg-text-main h-20 flex items-center justify-center relative p-3 transition-colors group-hover:bg-white overflow-hidden">
        <div className="relative w-12 h-12 flex items-center justify-center">
          <img 
            src={selectedGame.image} 
            className="h-full w-full object-contain filter drop-shadow-md" 
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute top-0 right-0 bg-jade-glow/20 w-10 h-10 rounded-bl-[30px] flex items-start justify-end p-1.5">
          <div className={`w-6 h-6 rounded-full flex items-center justify-center shadow-md transition-colors ${
            selectedProduct?.id === item.id ? 'bg-jade-glow text-jade-bg' : 'bg-jade-accent text-jade-bg'
          }`}>
            <Coins className="w-3 h-3" />
          </div>
        </div>
        {item.promoPrice && (
          <div className="absolute top-2 left-2 bg-amber-500 text-white text-[7px] font-black px-1.5 py-0.5 rounded-full shadow-lg">SALE</div>
        )}
      </div>
      <div className="p-4 flex-grow flex flex-col justify-between">
        <div>
          <p className={`text-[10px] font-black uppercase tracking-tight line-clamp-1 mb-1 transition-colors ${
            selectedProduct?.id === item.id ? 'text-jade-glow' : 'text-text-main'
          }`}>
            {item.name}
          </p>
          <div className="space-y-0.5">
            <p className={`text-[11px] font-bold ${
              selectedProduct?.id === item.id ? 'text-jade-glow' : 'text-jade-accent'
            }`}>
              Harga: <span className={selectedProduct?.id === item.id ? 'text-text-main' : ''}>{formattedPrice}</span>
            </p>
            {item.promoPrice && (
              <p className="text-[9px] text-text-dim/60 font-medium">
                (Diskon -{discount}%, dari <span className="line-through">{formattedOriginal}</span>)
              </p>
            )}
          </div>
        </div>
        {selectedProduct?.id === item.id && (
          <motion.div 
            layoutId={`selected-indicator-${item.id}`}
            className="h-1 w-6 bg-jade-glow shadow-[0_0_8px_rgba(118,225,201,0.5)] mt-3 rounded-full"
          />
        )}
      </div>
    </button>
  );
}

export default function App() {
  const [view, setView] = useState<'user' | 'admin' | 'login' | 'history' | 'cart' | 'checkout'>('user');
  const [adminActiveSubView, setAdminActiveSubView] = useState<'overview' | 'orders' | 'games' | 'payments' | 'logs' | 'settings'>('overview');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<{username: string, role: 'user' | 'admin'} | null>(null);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');

  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCartIds, setSelectedCartIds] = useState<string[]>([]);
  const [justAdded, setJustAdded] = useState(false);

  const [userOrders, setUserOrders] = useState<any[]>([]);
  const [allOrders, setAllOrders] = useState<any[]>([
    { id: 'GK-9021', name: 'Alif K.', item: '86 Diamonds (MLBB)', price: 20000, status: 'Success', date: '19/04/2026, 12:45:00', paymentMethod: 'QRIS' },
    { id: 'GK-9022', name: 'Sarah W.', item: '300 Genesis (GI)', price: 75000, status: 'Success', date: '19/04/2026, 13:10:00', paymentMethod: 'DANA' },
    { id: 'GK-9023', name: 'Budi S.', item: '1,000 VP (Valorant)', price: 145000, status: 'Pending', date: '19/04/2026, 13:30:00', paymentMethod: 'BCA' },
    { id: 'GK-9024', name: 'Rina T.', item: '86 Diamonds (MLBB)', price: 20000, status: 'Failed', date: '19/04/2026, 13:55:00', paymentMethod: 'GoPay' },
  ]);

  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<GameCategory | 'All'>('All');
  const [userId, setUserId] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [selectedPayment, setSelectedPayment] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [lastPurchaseSummary, setLastPurchaseSummary] = useState<any>(null);
  const [showToast, setShowToast] = useState(false);

  const [recommendedIndex, setRecommendedIndex] = useState(0);

  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<Promo | null>(null);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  const filteredGames = GAMES.filter(game => {
    const matchesSearch = game.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = category === 'All' || game.category === category;
    return matchesSearch && matchesCategory;
  });

  // Recommended Games: Popular + Promo Games
  const recommendedGames = React.useMemo(() => {
    return GAMES.filter(game => {
      const isPopular = game.popular;
      const hasPromo = GAME_PRODUCTS[game.id]?.some(p => p.promoPrice);
      return isPopular || hasPromo;
    });
  }, []);

  // Rolling effect: 5 seconds
  React.useEffect(() => {
    if (recommendedGames.length === 0) return;
    const interval = setInterval(() => {
      setRecommendedIndex((prev) => (prev + 1) % recommendedGames.length);
    }, 12000);
    return () => clearInterval(interval);
  }, [recommendedGames]);

  const featuredGame = recommendedGames[recommendedIndex] || GAMES[0];
  const promoGames = GAMES.filter(g => g.latest).slice(0, 3);
  const popularGames = GAMES.filter(g => g.popular).slice(0, 5);
  const trendingGames = GAMES.slice().reverse().slice(0, 4);

  const handleGameClick = (game: Game) => {
    setSelectedGame(game);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (loginForm.username === 'admin' && loginForm.password === 'admin123') {
      setIsLoggedIn(true);
      setCurrentUser({ username: 'admin', role: 'admin' });
      setView('admin');
    } else if (loginForm.username === 'user1' && loginForm.password === 'user123') {
      setIsLoggedIn(true);
      setCurrentUser({ username: 'user1', role: 'user' });
      setView('user');
    } else {
      setLoginError('Username atau password salah.');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setView('user');
    setLoginForm({ username: '', password: '' });
  };

  const handleBackToHome = () => {
    setSelectedGame(null);
    setSelectedProduct(null);
    setSelectedPayment(null);
    setUserId('');
    setView('user');
    setIsSuccess(false);
    setIsProcessing(false);
    setSearchQuery('');
    
    // Reset Promo
    setAppliedPromo(null);
    setPromoCode('');
    setPromoError('');
    setPromoSuccess('');
  };

  const handleApplyPromo = () => {
    setPromoError('');
    setPromoSuccess('');
    
    if (!promoCode.trim()) {
      setPromoError('Masukkan kode promo terlebih dahulu');
      return;
    }
    
    const promo = PROMOS.find(p => p.kode_promo.toUpperCase() === promoCode.toUpperCase());
    
    if (!promo) {
      setPromoError('Kode promo tidak valid');
      return;
    }

    // Validation
    const now = new Date();
    const expiryDate = new Date(promo.tanggal_berlaku);
    if (now > expiryDate) {
      setPromoError('Kode promo telah kedaluwarsa');
      return;
    }

    const selectedItems = cart.filter(item => selectedCartIds.includes(item.cartId));
    const subtotal = selectedItems.reduce((sum, item) => sum + (item.promoPrice || item.price), 0);

    if (promo.min_transaksi && subtotal < promo.min_transaksi) {
      setPromoError(`Minimal transaksi Rp ${promo.min_transaksi.toLocaleString('id-ID')} untuk menggunakan promo ini`);
      return;
    }

    if (promo.kode_promo === 'NEWUSER' && userOrders.length > 0) {
      setPromoError('Promo ini hanya berlaku untuk pengguna baru');
      return;
    }

    setAppliedPromo(promo);
    setPromoSuccess('Promo berhasil digunakan!');
  };

  const removePromo = () => {
    setAppliedPromo(null);
    setPromoCode('');
    setPromoSuccess('');
  };

  const handleAddToCart = () => {
    if (!selectedGame || !selectedProduct || !userId) {
      alert('Mohon isi User ID dan pilih nominal terlebih dahulu!');
      return;
    }

    const newCartItem: CartItem = {
      cartId: `CRT-${Math.floor(Math.random() * 1000000)}`,
      gameId: selectedGame.id,
      gameName: selectedGame.name,
      gameImage: selectedGame.image,
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      price: selectedProduct.price,
      promoPrice: selectedProduct.promoPrice,
      userId: userId,
      whatsapp: whatsapp
    };

    setCart(prev => [...prev, newCartItem]);
    setSelectedCartIds(prev => [...prev, newCartItem.cartId]);
    setJustAdded(true);
    setShowToast(true);
    
    // Animation feedback
    setTimeout(() => {
      setJustAdded(false);
    }, 1000);

    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  const removeFromCart = (cartId: string) => {
    setCart(prev => prev.filter(item => item.cartId !== cartId));
    setSelectedCartIds(prev => prev.filter(id => id !== cartId));
  };

  const toggleSelectCartItem = (cartId: string) => {
    setSelectedCartIds(prev => 
      prev.includes(cartId) ? prev.filter(id => id !== cartId) : [...prev, cartId]
    );
  };

  const toggleSelectAll = () => {
    if (selectedCartIds.length === cart.length) {
      setSelectedCartIds([]);
    } else {
      setSelectedCartIds(cart.map(item => item.cartId));
    }
  };

  const handlePurchase = () => {
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      const selectedItems = view === 'checkout' 
        ? cart.filter(item => selectedCartIds.includes(item.cartId))
        : [{ 
            productName: selectedProduct?.name, 
            gameName: selectedGame?.name, 
            price: selectedProduct?.promoPrice || selectedProduct?.price || 0 
          }];

      const subtotal = selectedItems.reduce((sum, item) => sum + (item.promoPrice || item.price), 0);
      let totalDiscount = 0;
      if (appliedPromo) {
        totalDiscount = appliedPromo.tipe_potongan === 'persen' 
          ? (subtotal * appliedPromo.potongan_harga / 100)
          : appliedPromo.potongan_harga;
      }

      const newOrders = selectedItems.map(item => {
        const orderId = `GK-${Math.floor(10000 + Math.random() * 90000)}`;
        const itemSubtotal = (item.promoPrice || item.price);
        const itemDiscount = subtotal > 0 ? (itemSubtotal / subtotal) * totalDiscount : 0;
        const itemFee = (selectedPayment?.fee / selectedItems.length || 0);

        return {
          id: orderId,
          name: currentUser?.username || 'Guest',
          item: `${item.productName} (${item.gameName})`,
          gameName: item.gameName,
          productName: item.productName,
          amount: Math.max(0, itemSubtotal + itemFee - itemDiscount),
          price: Math.max(0, itemSubtotal + itemFee - itemDiscount),
          status: 'Success' as const,
          date: new Date().toLocaleString('id-ID'),
          paymentMethod: selectedPayment?.name,
          paymentLogo: selectedPayment?.logo,
          promoDetails: appliedPromo ? {
            code: appliedPromo.kode_promo,
            discount: itemDiscount
          } : undefined
        };
      });

      setAllOrders(prev => [...newOrders, ...prev]);

      if (isLoggedIn) {
        setUserOrders(prev => [...newOrders, ...prev]);
      }

      setLastPurchaseSummary({
        orders: newOrders,
        totalAmount: newOrders.reduce((sum, o) => sum + o.amount, 0),
        paymentMethod: selectedPayment?.name,
        paymentLogo: selectedPayment?.logo
      });

      // Clear from cart the processed items
      if (view === 'checkout') {
        setCart(prev => prev.filter(item => !selectedCartIds.includes(item.cartId)));
        setSelectedCartIds([]);
      }

      setIsProcessing(false);
      setIsSuccess(true);
      setOrderNumber(newOrders.map(o => o.id).join(', '));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2000);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: 20 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed top-24 right-4 z-[100] bg-jade-dark border border-jade-glow shadow-[0_0_30px_rgba(118,225,201,0.2)] rounded-2xl p-4 flex items-center gap-4 min-w-[320px] backdrop-blur-md"
          >
            <div className="w-12 h-12 bg-jade-accent rounded-xl flex items-center justify-center text-jade-bg shadow-lg shadow-jade-accent/20">
              <Check className="w-7 h-7" />
            </div>
            <div>
              <p className="text-sm font-black text-text-main uppercase tracking-widest leading-none mb-1">Berhasil!</p>
              <p className="text-[11px] text-text-dim font-bold">Produk ditambahkan ke keranjang</p>
            </div>
            <div className="ml-auto">
              <motion.div 
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: 3, ease: 'linear' }}
                className="h-1 bg-jade-accent rounded-full absolute bottom-0 left-0"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 bg-jade-bg/95 backdrop-blur-md text-text-main shadow-lg border-b border-jade-mid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2 cursor-pointer" onClick={handleBackToHome}>
              <div className="w-10 h-10 bg-jade-accent rounded-xl flex items-center justify-center shadow-lg transform rotate-3 hover:rotate-0 transition-transform overflow-hidden">
                <img src={APP_LOGO_URL} alt="GiokUp Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <span className="text-2xl font-extrabold tracking-tighter text-text-main">
                Giok<span className="text-jade-glow">Up</span>
              </span>
            </div>

            {/* Navbar Search - Desktop */}
            {!selectedGame && view === 'user' && (view === 'user' || view === 'history') && (
              <div className="hidden lg:flex items-center flex-grow max-w-md mx-8 relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-jade-accent w-4 h-4 transition-colors group-focus-within:text-jade-glow" />
                <input 
                  type="text" 
                  placeholder="Cari game favoritmu..."
                  className="w-full pl-11 pr-4 py-2.5 rounded-full bg-jade-dark border border-jade-mid text-text-main text-xs font-bold placeholder:text-text-dim/50 focus:outline-none focus:ring-2 focus:ring-jade-glow/20 focus:border-jade-glow transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            )}

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <button 
                onClick={handleBackToHome}
                className={`text-sm font-medium transition-colors hover:text-jade-glow ${view === 'user' && !selectedGame ? 'text-jade-glow' : 'text-text-dim'}`}
              >
                Home
              </button>
              {isLoggedIn && (
                <button 
                  onClick={() => setView('history')}
                  className={`text-sm font-medium transition-colors hover:text-jade-glow ${view === 'history' ? 'text-jade-glow' : 'text-text-dim'}`}
                >
                  Riwayat
                </button>
              )}
              {isLoggedIn && currentUser?.role === 'admin' && (
                <button 
                  onClick={() => setView('admin')}
                  className={`text-sm font-medium transition-colors hover:text-jade-glow ${view === 'admin' ? 'text-jade-glow' : 'text-text-dim'}`}
                >
                  Admin Panel
                </button>
              )}
              <div className="flex items-center gap-4 border-l border-jade-mid pl-8">
                {/* Cart Icon Desktop */}
                <button 
                  onClick={() => setView('cart')}
                  className="relative p-2 text-text-dim hover:text-jade-glow transition-all mr-2"
                >
                  <motion.div
                    animate={justAdded ? { scale: [1, 1.3, 1], rotate: [0, -10, 10, 0] } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    <ShoppingCart className="w-5 h-5" />
                  </motion.div>
                  {cart.length > 0 && (
                    <motion.span 
                      key={cart.length}
                      initial={{ scale: 0.5, opacity: 0, backgroundColor: '#10b981' }}
                      animate={{ scale: 1, opacity: 1, backgroundColor: '#ef4444' }}
                      transition={{ type: 'spring', damping: 10, stiffness: 400 }}
                      className="absolute -top-1 -right-1 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-lg"
                    >
                      {cart.length}
                    </motion.span>
                  )}
                </button>

                {isLoggedIn ? (
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col items-end">
                      <span className="text-xs font-bold text-text-main leading-none">{currentUser?.username}</span>
                      <span className="text-[10px] text-jade-accent font-black uppercase tracking-tighter">{currentUser?.role}</span>
                    </div>
                    <button 
                      onClick={handleLogout}
                      className="p-2 rounded-lg bg-jade-mid/20 text-text-dim hover:text-red-400 transition-colors"
                      title="Logout"
                    >
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => setView('login')}
                    className="bg-jade-accent px-5 py-2 rounded-full text-sm font-bold shadow-lg shadow-jade-accent/20 hover:scale-105 transition-all flex items-center gap-2 text-jade-bg"
                  >
                    <User className="w-4 h-4" />
                    Sign In
                  </button>
                )}
              </div>
            </div>

            {/* Mobile Actions */}
            <div className="flex md:hidden items-center gap-2">
              <button 
                onClick={() => setView('cart')}
                className="relative p-2 text-jade-accent hover:text-jade-glow transition-all"
              >
                <ShoppingCart className="w-5 h-5" />
                {cart.length > 0 && (
                  <motion.span 
                    key={cart.length}
                    initial={{ scale: 0.5, opacity: 0, backgroundColor: '#10b981' }}
                    animate={{ scale: 1, opacity: 1, backgroundColor: '#ef4444' }}
                    transition={{ type: 'spring', damping: 10, stiffness: 400 }}
                    className="absolute -top-1 -right-1 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-lg"
                  >
                    {cart.length}
                  </motion.span>
                )}
              </button>
              <button 
                className="p-2 text-jade-accent hover:text-jade-glow transition-colors"
                onClick={() => setSidebarOpen(!isSidebarOpen)}
              >
                {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isSidebarOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-jade-dark border-t border-jade-mid overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4">
                {/* Mobile Search */}
                {!selectedGame && view === 'user' && (
                  <div className="relative mb-4">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-jade-accent w-4 h-4" />
                    <input 
                      type="text" 
                      placeholder="Cari game..."
                      className="w-full pl-11 pr-4 py-3 rounded-xl bg-jade-bg border border-jade-mid text-text-main text-sm font-bold"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                )}
                
                <button 
                  onClick={() => { handleBackToHome(); setSidebarOpen(false); }}
                  className={`w-full text-left px-4 py-3 rounded-xl font-bold flex items-center gap-3 ${view === 'user' && !selectedGame ? 'bg-jade-accent text-jade-bg' : 'text-text-dim'}`}
                >
                  <Gamepad2 className="w-5 h-5" /> Home
                </button>
                {isLoggedIn && (
                  <button 
                    onClick={() => { setView('history'); setSidebarOpen(false); }}
                    className={`w-full text-left px-4 py-3 rounded-xl font-bold flex items-center gap-3 ${view === 'history' ? 'bg-jade-accent text-jade-bg' : 'text-text-dim'}`}
                  >
                    <History className="w-5 h-5" /> Riwayat Belanja
                  </button>
                )}
                {isLoggedIn && currentUser?.role === 'admin' && (
                  <button 
                    onClick={() => { setView('admin'); setSidebarOpen(false); }}
                    className={`w-full text-left px-4 py-3 rounded-xl font-bold flex items-center gap-3 ${view === 'admin' ? 'bg-jade-accent text-jade-bg' : 'text-text-dim'}`}
                  >
                    <LayoutDashboard className="w-5 h-5" /> Admin Panel
                  </button>
                )}
                <div className="pt-4 border-t border-jade-mid">
                  {isLoggedIn ? (
                    <div className="space-y-4">
                      <div className="px-4 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-jade-accent flex items-center justify-center text-jade-bg font-black">
                          {currentUser?.username[0].toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-text-main">{currentUser?.username}</p>
                          <p className="text-[10px] text-jade-accent font-black uppercase tracking-widest">{currentUser?.role}</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => { handleLogout(); setSidebarOpen(false); }}
                        className="w-full text-left px-4 py-3 rounded-xl font-bold text-red-400 flex items-center gap-3"
                      >
                        <LogOut className="w-5 h-5" /> Logout
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => { setView('login'); setSidebarOpen(false); }}
                      className="w-full bg-jade-accent text-jade-bg px-4 py-4 rounded-xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2"
                    >
                      <User className="w-5 h-5" /> Sign In
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="flex-grow bg-jade-bg">
        <AnimatePresence mode="wait">
          {view === 'login' ? (
            <motion.div
              key="login-page"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4"
            >
              <div className="w-full max-w-md bg-jade-dark border border-jade-mid rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-jade-accent/5 rounded-full -mr-16 -mt-16 blur-3xl" />
                
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-jade-mid/30 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-jade-mid">
                    <Lock className="w-8 h-8 text-jade-accent" />
                  </div>
                  <h2 className="text-2xl font-black text-text-main font-serif italic tracking-tight uppercase">Selamat Datang</h2>
                  <p className="text-text-dim text-sm mt-1">Masuk untuk melanjutkan ke GiokUp</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                  {loginError && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-red-400/10 border border-red-400/20 text-red-400 p-4 rounded-xl flex items-center gap-3 text-sm font-bold"
                    >
                      <AlertCircle className="w-5 h-5 flex-shrink-0" />
                      {loginError}
                    </motion.div>
                  )}

                  <div className="space-y-2">
                    <label className="text-xs font-black text-text-dim uppercase tracking-widest flex items-center gap-2">
                      <User className="w-3 h-3 text-jade-accent" /> Username
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="Masukkan username"
                      className="w-full px-4 py-4 rounded-xl bg-jade-bg border border-jade-mid text-text-main focus:outline-none focus:ring-1 focus:ring-jade-glow focus:border-jade-glow transition-all font-bold placeholder:text-text-dim/30"
                      value={loginForm.username}
                      onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black text-text-dim uppercase tracking-widest flex items-center gap-2">
                      <KeyRound className="w-3 h-3 text-jade-accent" /> Password
                    </label>
                    <input 
                      type="password" 
                      required
                      placeholder="Masukkan password"
                      className="w-full px-4 py-4 rounded-xl bg-jade-bg border border-jade-mid text-text-main focus:outline-none focus:ring-1 focus:ring-jade-glow focus:border-jade-glow transition-all font-bold placeholder:text-text-dim/30"
                      value={loginForm.password}
                      onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-4 bg-jade-accent hover:bg-jade-glow text-jade-bg rounded-xl font-black text-sm uppercase tracking-widest transition-all shadow-lg shadow-jade-accent/20"
                  >
                    Masuk Sekarang
                  </button>
                </form>

                <div className="mt-6 text-center">
                  <button 
                    onClick={() => setView('user')}
                    className="text-xs font-bold text-text-dim hover:text-jade-accent transition-colors underline underline-offset-4"
                  >
                    Kembali ke Beranda
                  </button>
                </div>
              </div>
            </motion.div>
          ) : view === 'cart' ? (
            <motion.div
              key="cart-page"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto px-4 py-12"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-black text-text-main font-serif italic uppercase tracking-tight">Keranjang Belanja</h2>
                <button 
                  onClick={handleBackToHome}
                  className="text-xs font-bold text-text-dim hover:text-jade-glow transition-colors underline underline-offset-4"
                >
                  Tambah Game Lain
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="bg-jade-dark border border-jade-mid rounded-3xl p-20 text-center">
                  <div className="w-20 h-20 bg-jade-mid/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <ShoppingCart className="w-10 h-10 text-text-dim" />
                  </div>
                  <h3 className="text-xl font-bold text-text-main mb-2">Keranjang Kosong</h3>
                  <p className="text-text-dim mb-8">Wah, keranjangmu masih kosong nih. Yuk, cek katalog game kami!</p>
                  <button 
                    onClick={handleBackToHome}
                    className="bg-jade-accent text-jade-bg px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all cursor-pointer"
                  >
                    Mulai Belanja
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Select All */}
                  <div className="bg-jade-dark border border-jade-mid rounded-2xl p-4 flex items-center justify-between">
                    <button 
                      onClick={toggleSelectAll}
                      className="flex items-center gap-3 group"
                    >
                      <div className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${
                        selectedCartIds.length === cart.length && cart.length > 0
                          ? 'bg-jade-accent border-jade-accent text-jade-bg' 
                          : 'border-jade-mid bg-jade-bg group-hover:border-jade-accent'
                      }`}>
                        {selectedCartIds.length === cart.length && cart.length > 0 && <Check className="w-3 h-3 font-bold" />}
                      </div>
                      <span className="text-sm font-bold text-text-main">Pilih Semua ({cart.length})</span>
                    </button>
                    {selectedCartIds.length > 0 && (
                      <button 
                        onClick={() => {
                          setCart(prev => prev.filter(item => !selectedCartIds.includes(item.cartId)));
                          setSelectedCartIds([]);
                        }}
                        className="text-xs font-bold text-red-400 hover:text-red-300 transition-colors"
                      >
                        Hapus Terpilih
                      </button>
                    )}
                  </div>

                  {/* Cart Items */}
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <motion.div
                        key={item.cartId}
                        layout
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className={`bg-jade-dark border rounded-2xl p-4 sm:p-6 flex items-center gap-4 group transition-all ${
                          selectedCartIds.includes(item.cartId) ? 'border-jade-accent' : 'border-jade-mid'
                        }`}
                      >
                        <button 
                          onClick={() => toggleSelectCartItem(item.cartId)}
                          className={`w-5 h-5 rounded border flex items-center justify-center transition-all flex-shrink-0 ${
                            selectedCartIds.includes(item.cartId)
                              ? 'bg-jade-accent border-jade-accent text-jade-bg' 
                              : 'border-jade-mid bg-jade-bg group-hover:border-jade-accent'
                          }`}
                        >
                          {selectedCartIds.includes(item.cartId) && <Check className="w-3 h-3 font-bold" />}
                        </button>

                        <div className="w-16 h-20 rounded-xl overflow-hidden border border-jade-mid flex-shrink-0">
                          <img src={item.gameImage} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>

                        <div className="flex-grow min-w-0">
                          <p className="text-[10px] font-black text-jade-accent uppercase tracking-widest truncate">{item.gameName}</p>
                          <h4 className="text-lg font-bold text-text-main leading-tight truncate">{item.productName}</h4>
                          <p className="text-xs text-text-dim font-medium italic mt-1">ID: {item.userId}</p>
                          <div className="sm:hidden mt-2">
                            <span className="text-jade-glow font-black">
                              {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(item.promoPrice || item.price)}
                            </span>
                          </div>
                        </div>

                        <div className="hidden sm:flex flex-col items-end gap-1">
                          <span className="text-xl font-black text-jade-glow">
                            {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(item.promoPrice || item.price)}
                          </span>
                        </div>

                        <button 
                          onClick={() => removeFromCart(item.cartId)}
                          className="p-2 text-text-dim hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </motion.div>
                    ))}
                  </div>

                  {/* Summary Bar */}
                  <div className="sticky bottom-6 mt-12 bg-jade-dark border border-jade-accent/20 rounded-3xl p-6 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="text-center sm:text-left">
                      <p className="text-xs font-black text-text-dim uppercase tracking-widest mb-1">Total ( {selectedCartIds.length} Produk )</p>
                      <p className="text-3xl font-black text-jade-glow">
                        {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(
                          cart.filter(item => selectedCartIds.includes(item.cartId)).reduce((sum, item) => sum + (item.promoPrice || item.price), 0)
                        )}
                      </p>
                    </div>
                    <button 
                      onClick={() => setView('checkout')}
                      disabled={selectedCartIds.length === 0}
                      className={`px-10 py-4 rounded-xl font-black text-sm uppercase tracking-widest transition-all flex items-center gap-3 ${
                        selectedCartIds.length > 0 
                          ? 'bg-jade-accent hover:bg-jade-glow text-jade-bg shadow-xl shadow-jade-accent/20' 
                          : 'bg-jade-mid/20 text-text-dim/30 cursor-not-allowed border border-jade-mid'
                      }`}
                    >
                      Lanjut ke Pembayaran <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          ) : view === 'checkout' ? (
            <motion.div
              key="checkout-page"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto px-4 py-12"
            >
              <button 
                onClick={() => setView('cart')}
                className="mb-8 flex items-center gap-2 text-text-dim hover:text-jade-glow transition-colors group cursor-pointer"
              >
                <div className="w-8 h-8 rounded-lg bg-jade-dark border border-jade-mid flex items-center justify-center group-hover:border-jade-accent transition-all">
                  <ChevronLeft className="w-4 h-4" />
                </div>
                <span className="text-xs font-black uppercase tracking-[2px]">Kembali ke Keranjang</span>
              </button>

              <div className="grid lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7 space-y-8">
                  {/* Step 3: Payment */}
                  <div className="bg-jade-dark rounded-3xl p-8 shadow-sm border border-jade-mid">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-10 h-10 bg-jade-accent text-jade-bg rounded-lg flex items-center justify-center font-black">1</div>
                      <h3 className="text-xl font-extrabold text-text-main tracking-tight font-serif italic uppercase">Pilih Pembayaran</h3>
                    </div>
                    <div className="space-y-6">
                      {Array.from(new Set(PAYMENT_METHODS.map(p => p.group))).map(group => (
                        <div key={group} className="space-y-3">
                          <h4 className="text-xs font-black text-text-dim uppercase tracking-widest">{group}</h4>
                          <div className="grid sm:grid-cols-1 gap-3">
                            {PAYMENT_METHODS.filter(p => p.group === group).map(method => (
                              <button
                                key={method.id}
                                onClick={() => setSelectedPayment(method)}
                                className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                                  selectedPayment?.id === method.id 
                                    ? 'border-jade-glow bg-jade-mid/20' 
                                    : 'border-jade-mid bg-jade-bg hover:border-jade-accent'
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <div className="w-12 h-8 bg-white rounded-md flex items-center justify-center p-1 px-1.5 transition-colors">
                                    <img 
                                      src={method.logo} 
                                      alt={method.name} 
                                      className="w-full h-full object-contain" 
                                      referrerPolicy="no-referrer"
                                    />
                                  </div>
                                  <span className="font-bold text-text-main text-sm">{method.name}</span>
                                </div>
                                <span className="text-xs font-black text-jade-accent">
                                  + Fee {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(method.fee)}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-8">
                  {/* Order Summary */}
                  <div className="bg-jade-dark rounded-3xl p-8 shadow-2xl text-text-main border border-jade-accent/20 sticky top-24">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-10 h-10 bg-jade-accent text-jade-bg rounded-lg flex items-center justify-center font-black">2</div>
                      <h3 className="text-xl font-extrabold tracking-tight font-serif italic uppercase">Ringkasan</h3>
                    </div>
                    
                    <div className="space-y-4 mb-4 max-h-[350px] overflow-y-auto pr-2 scrollbar-hide">
                      {cart.filter(item => selectedCartIds.includes(item.cartId)).map(item => (
                        <div key={item.cartId} className="pb-4 border-b border-jade-mid/50 last:border-0">
                          <p className="text-xs font-black text-jade-accent uppercase tracking-widest mb-1">{item.gameName}</p>
                          <div className="flex justify-between items-start gap-2">
                            <span className="text-xs font-bold text-text-main">{item.productName}</span>
                            <span className="text-xs font-black text-jade-glow whitespace-nowrap">
                              {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(item.promoPrice || item.price)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Promo Input Section */}
                    <div className="mb-8 pt-4 border-t border-jade-mid">
                      <p className="text-[10px] font-black text-text-dim uppercase tracking-widest mb-3">Punya Kode Promo?</p>
                      {!appliedPromo ? (
                        <div className="flex flex-col gap-2">
                          <input
                            type="text"
                            placeholder="Contoh: DISKON20"
                            value={promoCode}
                            onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                            className="w-full bg-jade-bg border border-jade-mid rounded-xl px-4 py-3.5 text-sm font-bold text-text-main focus:outline-none focus:border-jade-glow transition-all placeholder:text-text-dim/30"
                          />
                          <button
                            onClick={handleApplyPromo}
                            className="w-full bg-jade-accent text-jade-bg py-3.5 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-jade-glow hover:shadow-lg hover:shadow-jade-accent/20 transition-all active:scale-[0.98]"
                          >
                            Gunakan Promo
                          </button>
                        </div>
                      ) : (
                        <div className="bg-jade-glow/10 border border-jade-glow rounded-xl p-4 flex items-center justify-between shadow-inner shadow-jade-glow/5">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-jade-glow/20 flex items-center justify-center">
                              <Sparkles className="w-4 h-4 text-jade-glow" />
                            </div>
                            <div>
                              <p className="text-xs font-bold text-text-main">{appliedPromo.kode_promo}</p>
                              <p className="text-[9px] text-jade-glow font-black uppercase tracking-wider">{appliedPromo.syarat_penggunaan}</p>
                            </div>
                          </div>
                          <button 
                            onClick={removePromo} 
                            className="p-2 text-text-dim hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                            title="Hapus Promo"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                      <AnimatePresence>
                        {promoError && (
                          <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="text-[10px] text-red-400 font-bold mt-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {promoError}
                          </motion.p>
                        )}
                        {promoSuccess && (
                          <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="text-[10px] text-jade-glow font-bold mt-2 flex items-center gap-1">
                            <Check className="w-3 h-3" /> {promoSuccess}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="space-y-2 mb-8">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-text-dim font-bold uppercase tracking-widest">Subtotal</span>
                        <span className="text-text-main font-bold">
                          {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(
                            cart.filter(item => selectedCartIds.includes(item.cartId)).reduce((sum, item) => sum + (item.promoPrice || item.price), 0)
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-text-dim font-bold uppercase tracking-widest">Fee Pembayaran</span>
                        <span className="text-text-main font-bold">
                          {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(selectedPayment?.fee || 0)}
                        </span>
                      </div>
                      
                      {appliedPromo && (
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-jade-glow font-bold uppercase tracking-widest">Diskon ({appliedPromo.kode_promo})</span>
                          <span className="text-jade-glow font-bold">
                            -{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(
                              appliedPromo.tipe_potongan === 'persen' 
                                ? (cart.filter(item => selectedCartIds.includes(item.cartId)).reduce((sum, item) => sum + (item.promoPrice || item.price), 0) * appliedPromo.potongan_harga / 100)
                                : appliedPromo.potongan_harga
                            )}
                          </span>
                        </div>
                      )}

                      <div className="pt-4 border-t border-jade-mid flex justify-between items-center">
                        <span className="text-jade-accent text-sm font-black uppercase tracking-widest italic">Total Bayar</span>
                        <span className="text-jade-glow text-3xl font-black italic drop-shadow-[0_0_10px_rgba(118,225,201,0.3)]">
                          {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(
                            (() => {
                              const subtotal = cart.filter(item => selectedCartIds.includes(item.cartId)).reduce((sum, item) => sum + (item.promoPrice || item.price), 0);
                              const fee = selectedPayment?.fee || 0;
                              let discount = 0;
                              if (appliedPromo) {
                                discount = appliedPromo.tipe_potongan === 'persen' 
                                  ? (subtotal * appliedPromo.potongan_harga / 100)
                                  : appliedPromo.potongan_harga;
                              }
                              return Math.max(0, subtotal + fee - discount);
                            })()
                          )}
                        </span>
                      </div>
                    </div>

                    <button 
                      onClick={handlePurchase}
                      disabled={!selectedPayment || isProcessing}
                      className={`w-full py-5 rounded-xl font-black text-lg transition-all flex items-center justify-center gap-2 uppercase tracking-widest ${
                        selectedPayment && !isProcessing
                          ? 'bg-jade-accent hover:bg-jade-glow shadow-xl shadow-jade-accent/20 text-jade-bg' 
                          : 'bg-jade-mid/20 text-text-dim/30 cursor-not-allowed border border-jade-mid'
                      }`}
                    >
                      {isProcessing ? 'Memproses...' : 'Bayar Sekarang'}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : view === 'history' ? (
            <motion.div
              key="history-page"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-7xl mx-auto px-4 py-12"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div>
                  <h2 className="text-3xl font-black text-text-main font-serif italic uppercase tracking-tight">Riwayat Transaksi</h2>
                  <p className="text-text-dim mt-2">Pantau semua pesanan dan total belanja Anda di GiokUp</p>
                </div>
                <div className="bg-jade-dark border border-jade-mid p-6 rounded-2xl flex flex-col items-end shadow-xl">
                  <span className="text-[10px] font-black text-jade-accent uppercase tracking-widest mb-1">Total Pengeluaran</span>
                  <span className="text-3xl font-black text-jade-glow tracking-tighter">
                    {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(
                      userOrders.reduce((sum, order) => sum + order.amount, 0)
                    )}
                  </span>
                </div>
              </div>

              {userOrders.length === 0 ? (
                <div className="bg-jade-dark border border-jade-mid rounded-3xl p-20 text-center">
                  <div className="w-20 h-20 bg-jade-mid/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <ShoppingBag className="w-10 h-10 text-text-dim" />
                  </div>
                  <h3 className="text-xl font-bold text-text-main mb-2">Belum ada transaksi</h3>
                  <p className="text-text-dim mb-8">Anda belum pernah melakukan pembelian. Mulai belanja sekarang!</p>
                  <button 
                    onClick={handleBackToHome}
                    className="bg-jade-accent text-jade-bg px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all cursor-pointer"
                  >
                    Lihat Katalog Game
                  </button>
                </div>
              ) : (
                <div className="grid gap-4">
                  {userOrders.map((order) => (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-jade-dark border border-jade-mid rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 group hover:border-jade-accent transition-all"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-jade-mid/10 rounded-xl flex items-center justify-center text-jade-accent group-hover:bg-jade-accent group-hover:text-jade-bg transition-all">
                          <Zap className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-jade-accent uppercase tracking-widest">{order.id}</p>
                          <h4 className="text-lg font-bold text-text-main leading-tight">{order.gameName}</h4>
                          <p className="text-xs text-text-dim font-medium">{order.productName}</p>
                        </div>
                      </div>
                      <div className="flex flex-col md:items-end gap-1">
                        <span className="text-xl font-black text-jade-glow">
                          {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(order.amount)}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-text-dim font-bold">{order.date}</span>
                          <span className="w-1 h-1 bg-jade-mid rounded-full" />
                          <div className="flex items-center gap-1.5 bg-jade-mid/20 px-2 py-0.5 rounded border border-jade-mid/30">
                            {order.paymentLogo && <img src={order.paymentLogo} className="h-3 w-auto object-contain bg-white rounded-[2px] px-0.5" referrerPolicy="no-referrer" />}
                            <span className="text-[10px] font-black text-jade-accent uppercase tracking-tighter">{order.paymentMethod}</span>
                          </div>
                        </div>
                      </div>
                      <div className="md:border-l md:border-jade-mid md:pl-6">
                        <span className="inline-block px-3 py-1 bg-jade-accent/10 text-jade-accent text-[10px] font-black uppercase rounded-full border border-jade-accent/20">
                          {order.status}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          ) : view === 'user' ? (
            <motion.div
              key={isSuccess ? 'success' : selectedGame ? 'game-detail' : 'home'}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full"
            >
              {isSuccess ? (
                <div className="max-w-xl mx-auto px-4 py-20 text-center">
                  <motion.div
                    initial={{ scale: 0, rotate: -45, opacity: 0 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                    transition={{ type: 'spring', damping: 10, stiffness: 200, delay: 0.1 }}
                    className="w-24 h-24 bg-gradient-to-br from-jade-accent to-jade-glow rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_20px_50px_rgba(118,225,201,0.3)] relative overflow-hidden"
                  >
                    <motion.div
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.5 }}
                      className="w-full h-full"
                    >
                      <img src={APP_LOGO_URL} alt="Success" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </motion.div>
                    <div className="absolute inset-0 rounded-full border-4 border-jade-accent/20 animate-ping" />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <h2 className="text-4xl font-black text-text-main mb-2 font-serif italic uppercase tracking-tight italic">Pembayaran Berhasil</h2>
                    <p className="text-text-dim text-lg mb-12">Transaksi Anda telah diproses oleh sistem kami secara otomatis.</p>
                  </motion.div>
                  
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, type: 'spring', damping: 15 }}
                    className="bg-jade-dark border border-jade-mid rounded-[2.5rem] p-10 mb-12 text-left space-y-8 shadow-2xl relative overflow-hidden group"
                  >
                    <div className="absolute top-0 right-0 w-48 h-48 bg-jade-accent/5 rounded-full -mr-24 -mt-24 blur-3xl group-hover:bg-jade-accent/10 transition-colors duration-1000" />
                    
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 mb-2">
                        <ShoppingBag className="w-4 h-4 text-jade-accent" />
                        <span className="text-[10px] font-black text-text-dim uppercase tracking-[0.2em]">Item Detail</span>
                      </div>
                      {lastPurchaseSummary?.orders.map((order: any) => (
                        <div key={order.id} className="pb-6 border-b border-jade-mid/30 last:border-0 last:pb-0 relative">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <p className="text-[10px] font-black text-jade-accent uppercase tracking-[0.1em] mb-1">{order.gameName}</p>
                              <p className="text-base font-extrabold text-text-main">{order.productName}</p>
                            </div>
                            <div className="flex flex-col items-end">
                              <span className="text-lg font-black text-jade-glow">
                                {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(order.amount)}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] bg-jade-mid/20 text-text-dim/60 px-2 py-0.5 rounded font-mono">ID: {order.id}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-8 mt-4 border-t border-jade-mid/50 space-y-6">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <CreditCard className="w-4 h-4 text-jade-accent" />
                          <span className="text-xs font-black text-text-dim uppercase tracking-widest">Metode Bayar</span>
                        </div>
                        <div className="flex items-center gap-3 bg-jade-bg px-4 py-2 rounded-xl border border-jade-mid shadow-inner">
                          {lastPurchaseSummary?.paymentLogo && (
                            <img src={lastPurchaseSummary.paymentLogo} className="h-4 w-auto object-contain bg-white rounded-sm px-1" referrerPolicy="no-referrer" />
                          )}
                          <span className="text-text-main text-xs font-black uppercase tracking-tighter">{lastPurchaseSummary?.paymentMethod}</span>
                        </div>
                      </div>
                      <div className="pt-6 border-t border-jade-mid flex justify-between items-end">
                        <div>
                          <span className="text-[10px] font-black text-jade-accent uppercase tracking-[0.3em] block mb-1">Grand Total</span>
                          <span className="text-sm font-bold text-text-dim">Pajak & Biaya sudah termasuk</span>
                        </div>
                        <span className="text-3xl font-black text-jade-glow drop-shadow-[0_0_15px_rgba(118,225,201,0.3)]">
                          {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(lastPurchaseSummary?.totalAmount || 0)}
                        </span>
                      </div>
                    </div>
                  </motion.div>

                  <div className="flex flex-col sm:flex-row gap-5">
                    <button 
                      onClick={handleBackToHome}
                      className="flex-1 bg-jade-accent text-jade-bg px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-[0_15px_30px_rgba(118,225,201,0.2)] hover:shadow-[0_20px_40px_rgba(118,225,201,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group"
                    >
                      Kembali ke Beranda <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button 
                      onClick={() => { setView('history'); setIsSuccess(false); }}
                      className="flex-1 bg-jade-dark text-text-main px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest border border-jade-mid hover:border-jade-accent hover:text-jade-accent transition-all flex items-center justify-center gap-3 hover:bg-jade-accent/5"
                    >
                      <History className="w-5 h-5" /> Riwayat Belanja
                    </button>
                  </div>
                </div>
              ) : searchQuery ? (
                <div className="max-w-7xl mx-auto px-4 py-20 min-h-[60vh]">
                  <div className="mb-12 flex items-center justify-between">
                    <div>
                      <h2 className="text-4xl font-black text-text-main font-serif italic uppercase tracking-tight">Hasil Pencarian</h2>
                      <p className="text-jade-accent font-bold mt-1">Ditemukan {filteredGames.length} game untuk "{searchQuery}"</p>
                    </div>
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="text-xs font-black text-text-dim hover:text-jade-glow border-b border-jade-mid pb-1 transition-colors uppercase tracking-widest"
                    >
                      Hapus Pencarian
                    </button>
                  </div>

                  {filteredGames.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-8 font-sans">
                      {filteredGames.map((game, idx) => (
                        <motion.div
                          key={game.id}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: idx * 0.05 }}
                          whileHover={{ y: -10 }}
                          className="group relative cursor-pointer"
                          onClick={() => handleGameClick(game)}
                        >
                          <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl mb-4 border border-jade-mid group-hover:border-jade-glow transition-all ring-offset-4 ring-offset-jade-bg group-hover:ring-2 ring-jade-glow/30 bg-jade-dark/50">
                            <img 
                              src={game.image} 
                              alt={game.name} 
                              className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-700"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-jade-dark/80 via-transparent to-transparent opacity-40 group-hover:opacity-60 transition-opacity"></div>
                          </div>
                          <h3 className="font-black text-text-main text-sm leading-tight text-center group-hover:text-jade-glow transition-colors">{game.name}</h3>
                          <p className="text-jade-accent text-[10px] font-black text-center uppercase tracking-widest mt-1">{game.developer}</p>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-20 text-center bg-jade-dark/50 border border-jade-mid border-dashed rounded-[3rem]">
                      <Search className="w-16 h-16 text-jade-mid/30 mx-auto mb-6" />
                      <h3 className="text-2xl font-bold text-text-dim mb-2 uppercase tracking-widest">Tidak Ada Hasil</h3>
                      <p className="text-text-dim/60">Maaf, kami tidak dapat menemukan game yang Anda cari.</p>
                      <button 
                        onClick={() => setSearchQuery('')}
                        className="mt-8 px-8 py-3 bg-jade-mid/20 text-jade-accent rounded-xl font-black text-xs uppercase tracking-widest hover:bg-jade-mid/40 transition-all"
                      >
                        Lihat Semua Game
                      </button>
                    </div>
                  )}
                </div>
              ) : !selectedGame ? (
                <>
                  {/* Hero Section - Featured Games */}
                  <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-jade-bg pt-20 pb-12">
                    <div className="absolute inset-0 z-0">
                      <img 
                        src={featuredGame.image} 
                        className="w-full h-full object-cover opacity-20 blur-xl scale-110" 
                        alt="bg"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-jade-bg/50 to-jade-bg"></div>
                    </div>
                    
                    <div className="max-w-7xl mx-auto px-4 relative z-10 w-full">
                      <div className="flex flex-col lg:flex-row items-center gap-12">
                        <motion.div 
                          key={`featured-${featuredGame.id}`}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          exit={{ x: 20, opacity: 0 }}
                          className="lg:w-1/2 space-y-6"
                        >
                          <div className="flex flex-wrap items-center gap-4">
                            <span className="px-4 py-2 rounded-xl bg-jade-accent text-jade-bg text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-jade-accent/20 flex items-center gap-2">
                              <Sparkles className="w-3 h-3" /> Recommended
                            </span>
                            {GAME_PRODUCTS[featuredGame.id]?.some(p => p.promoPrice) && (
                              <span className="px-4 py-2 rounded-xl bg-amber-500 text-white text-[10px] font-black uppercase tracking-[0.2em] shadow-lg flex items-center gap-2">
                                <Flame className="w-3 h-3" /> Promo Today
                              </span>
                            )}
                          </div>
                          
                          <div className="h-[120px] md:h-[200px]">
                            <h1 className="text-5xl md:text-8xl font-black text-text-main leading-[0.9] tracking-tighter">
                              {featuredGame.name.split(' ').map((word, i) => (
                                <React.Fragment key={i}>
                                  {word === 'Legends' || word === 'Impact' || word === 'Mobile' || word === 'Valorant' ? <span className="text-jade-glow">{word}</span> : word}{' '}
                                </React.Fragment>
                              ))}
                            </h1>
                          </div>
                          
                          <div className="flex items-center gap-6">
                            <div className="space-y-0.5">
                              <p className="text-[10px] text-text-dim font-black uppercase tracking-widest">Publisher</p>
                              <p className="text-lg font-serif italic text-text-main">{featuredGame.developer}</p>
                            </div>
                            <div className="h-10 w-px bg-jade-mid/50"></div>
                            <div className="space-y-0.5">
                              <p className="text-[10px] text-text-dim font-black uppercase tracking-widest">Starting from</p>
                              <p className="text-lg font-black text-jade-accent">Rp 15.000</p>
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <button 
                              onClick={() => handleGameClick(featuredGame)}
                              className="px-8 py-5 bg-jade-accent hover:bg-jade-glow text-jade-bg rounded-2xl font-black text-sm uppercase tracking-widest transition-all shadow-2xl shadow-jade-accent/20 flex items-center justify-center gap-3 group"
                            >
                              Top Up Now <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                            </button>
                            <div className="relative group flex-grow max-w-sm">
                              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-jade-accent" />
                              <input 
                                type="text" 
                                placeholder="Search game..."
                                className="w-full pl-12 pr-6 py-5 rounded-2xl bg-jade-dark border border-jade-mid text-text-main placeholder-text-dim/50 focus:outline-none focus:ring-2 focus:ring-jade-accent/50 transition-all font-medium"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                              />
                            </div>
                          </div>
                        </motion.div>

                        <motion.div 
                          key={`featured-img-${featuredGame.id}`}
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 1.1, opacity: 0 }}
                          transition={{ delay: 0.2 }}
                          className="lg:w-1/2 relative"
                        >
                          <div className="relative aspect-[4/5] w-full max-w-sm mx-auto group">
                            <div className="absolute -inset-4 bg-jade-accent/20 blur-3xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
                            <div className="relative rounded-[2rem] overflow-hidden border-4 border-jade-mid shadow-[0_0_50px_rgba(62,168,145,0.3)]">
                              <img 
                                src={featuredGame.image} 
                                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
                                alt={featuredGame.name}
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            {/* Floating Card Detail */}
                            <div className="absolute -bottom-6 -right-6 bg-jade-dark/90 backdrop-blur-xl border border-jade-mid p-6 rounded-3xl shadow-2xl hidden md:block">
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-jade-accent flex items-center justify-center text-jade-bg">
                                  <Zap className="w-6 h-6 fill-current" />
                                </div>
                                <div>
                                  <p className="text-[10px] font-black text-jade-accent uppercase tracking-widest">Instant Delivery</p>
                                  <p className="text-sm font-bold text-text-main">Automatic process in 2s</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  </section>

                  {/* Popular Games Section - Horizontal Scroll */}
                  <section className="py-16 bg-jade-bg overflow-hidden">
                    <div className="max-w-7xl mx-auto px-4">
                      <div className="flex items-end justify-between mb-8">
                        <div>
                          <span className="text-jade-accent text-[10px] font-black uppercase tracking-[0.3em] block mb-2">Editor's Choice</span>
                          <h2 className="text-3xl font-black text-text-main font-sans uppercase">Popular Games</h2>
                        </div>
                        <button className="text-xs font-black text-jade-accent hover:text-jade-glow uppercase tracking-widest flex items-center gap-2 group transition-colors">
                          See All <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>

                      <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide px-2 -mx-2">
                        {popularGames.map((game, idx) => (
                          <motion.div
                            key={game.id}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -8, scale: 1.02 }}
                            onClick={() => handleGameClick(game)}
                            className="flex-shrink-0 w-48 group cursor-pointer"
                          >
                            <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-jade-mid group-hover:border-jade-glow shadow-xl transition-all relative">
                              <img 
                                src={game.image} 
                                className="w-full h-full object-cover" 
                                alt={game.name}
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-jade-dark/80 to-transparent flex items-end p-4">
                                <span className="bg-jade-accent/20 backdrop-blur-md text-jade-glow text-[8px] font-black px-2 py-1 rounded uppercase border border-jade-glow/20">
                                  Popular
                                </span>
                              </div>
                            </div>
                            <h3 className="mt-4 font-bold text-text-main text-sm truncate group-hover:text-jade-glow transition-colors">{game.name}</h3>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </section>

                  {/* Promo Hari Ini Section - High Impact */}
                  <section className="py-20 bg-jade-dark relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-jade-glow/5 blur-[120px] rounded-full pointer-events-none"></div>
                    <div className="max-w-7xl mx-auto px-4 relative z-10">
                      <div className="flex items-center gap-4 mb-10">
                        <div className="p-3 bg-jade-glow/10 rounded-2xl border border-jade-glow/20">
                          <Flame className="w-6 h-6 text-jade-glow animate-pulse" />
                        </div>
                        <div>
                          <h2 className="text-3xl font-black text-text-main font-sans uppercase tracking-wider">Promo Hari Ini</h2>
                          <p className="text-text-dim text-xs">Don't miss out on these exclusive limited deals!</p>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-3 gap-8">
                        {promoGames.map((game, idx) => (
                          <motion.div
                            key={game.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ scale: 1.05 }}
                            className="relative group h-full"
                          >
                            <div className="bg-jade-bg border-2 border-jade-glow/30 rounded-3xl overflow-hidden flex flex-col h-full shadow-2xl shadow-jade-glow/5 hover:border-jade-glow transition-all">
                              <div className="h-48 relative overflow-hidden">
                                <img 
                                  src={game.image} 
                                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                                  alt={game.name}
                                  referrerPolicy="no-referrer"
                                />
                                <div className="absolute top-4 right-4 bg-jade-accent text-jade-bg font-black text-xs px-3 py-1.5 rounded-xl shadow-lg ring-4 ring-jade-accent/20">
                                  DISC 20%
                                </div>
                              </div>
                              <div className="p-6 flex-grow flex flex-col justify-between">
                                <div>
                                  <h3 className="text-xl font-black text-text-main mb-2 truncate">{game.name}</h3>
                                  <div className="flex items-center gap-3 mb-6">
                                    <span className="text-lg font-black text-jade-accent">Rp 38.000</span>
                                    <span className="text-xs text-text-dim line-through">Rp 48.000</span>
                                  </div>
                                </div>
                                <button 
                                  onClick={() => handleGameClick(game)}
                                  className="w-full py-4 bg-jade-accent hover:bg-jade-glow text-jade-bg rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-jade-accent/20 transition-all flex items-center justify-center gap-2"
                                >
                                  Top Up <Zap className="w-4 h-4 fill-current" />
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </section>

                  {/* Trending Section - Varied Layout */}
                  <section className="py-24 bg-jade-bg">
                    <div className="max-w-7xl mx-auto px-4">
                      <div className="text-center mb-16">
                        <span className="text-jade-glow text-[10px] font-black uppercase tracking-[0.5em] block mb-4">Hot Buzz</span>
                        <h2 className="text-4xl md:text-6xl font-black text-text-main font-sans uppercase tracking-tighter">Trending Now</h2>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        {trendingGames.map((game, idx) => (
                          <motion.div
                            key={game.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.1 }}
                            onClick={() => handleGameClick(game)}
                            className={`group relative cursor-pointer overflow-hidden rounded-3xl border border-jade-mid hover:border-jade-glow transition-all ${
                              idx === 0 ? 'md:col-span-2 md:row-span-2 aspect-square md:aspect-auto h-full' : 'aspect-[4/3] md:aspect-auto md:h-64'
                            }`}
                          >
                            <img 
                              src={game.image} 
                              className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-100" 
                              alt={game.name}
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-jade-bg via-transparent to-transparent opacity-90"></div>
                            
                            <div className="absolute inset-0 p-8 flex flex-col justify-end">
                              <div className="flex items-center gap-2 mb-3">
                                <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${
                                  idx === 0 ? 'bg-jade-glow text-jade-bg' : 'bg-jade-accent/20 text-jade-glow border border-jade-glow/20'
                                }`}>
                                  {idx === 0 ? 'Best Seller' : idx % 2 === 0 ? 'Trending' : 'Hot'}
                                </span>
                                <span className="text-[10px] font-bold text-text-dim">Instan</span>
                              </div>
                              <h3 className={`${idx === 0 ? 'text-3xl' : 'text-xl'} font-black text-text-main mb-2 tracking-tight group-hover:text-jade-glow transition-colors`}>
                                {game.name}
                              </h3>
                              <p className="text-jade-accent font-black text-sm">Starts from Rp 10.000</p>
                              
                              <div className="mt-4 transform translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                                <button className="w-full py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-xl text-[10px] font-black uppercase tracking-widest">
                                  Select Item
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </section>

                  {/* Standard Catalog Grid - The "Everything Else" section */}
                  <section className="max-w-7xl mx-auto px-4 relative z-20 mb-20">
                    <div className="bg-jade-dark rounded-3xl shadow-2xl p-8 border border-jade-mid">
                      <div className="flex items-center justify-between mb-10">
                        <h2 className="text-2xl font-black text-text-main font-sans uppercase tracking-wider">Katalog Game</h2>
                        <div className="flex gap-4 overflow-x-auto scrollbar-hide">
                          {['All', 'Mobile', 'PC', 'Console', 'Voucher'].map((cat) => (
                            <button
                              key={cat}
                              onClick={() => setCategory(cat as any)}
                              className={`px-5 py-2 rounded-xl font-bold text-xs transition-all whitespace-nowrap ${
                                category === cat 
                                  ? 'bg-jade-accent text-jade-bg shadow-lg shadow-jade-accent/20' 
                                  : 'bg-jade-bg text-text-dim hover:bg-jade-mid'
                              }`}
                            >
                              {cat}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Games Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 font-sans">
                        {filteredGames.slice(0, 12).map((game, idx) => (
                          <motion.div
                            key={game.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            whileHover={{ y: -8 }}
                            className="group relative cursor-pointer"
                            onClick={() => handleGameClick(game)}
                          >
                            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-md mb-3 border border-jade-mid group-hover:border-jade-glow transition-all">
                              <img 
                                src={game.image} 
                                alt={game.name} 
                                className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                                referrerPolicy="no-referrer"
                              />
                              {game.popular && (
                                <div className="absolute top-3 left-3 px-3 py-1 bg-jade-accent text-jade-bg text-[10px] font-black uppercase rounded shadow-lg">
                                  Popular
                                </div>
                              )}
                              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-jade-bg/90 to-transparent h-1/2 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="text-jade-glow text-xs font-bold flex items-center gap-1">
                                  Top Up <ArrowRight className="w-3 h-3" />
                                </span>
                              </div>
                            </div>
                            <h3 className="font-bold text-text-main text-sm leading-tight text-center">{game.name}</h3>
                            <p className="text-jade-accent text-[10px] font-semibold text-center uppercase tracking-wider">{game.developer}</p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </section>
                </>
              ) : (
                <div className="max-w-7xl mx-auto px-4 py-8">
                  {/* Back Button */}
                  <motion.button 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    onClick={handleBackToHome}
                    className="mb-8 flex items-center gap-2 text-text-dim hover:text-jade-glow transition-colors group cursor-pointer"
                  >
                    <div className="w-8 h-8 rounded-lg bg-jade-dark border border-jade-mid flex items-center justify-center group-hover:border-jade-accent transition-all">
                      <ChevronLeft className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-black uppercase tracking-[2px]">Kembali ke Beranda</span>
                  </motion.button>

                  <div className="flex flex-col lg:flex-row gap-8">
                    {/* Game Header Mobile */}
                    <div className="lg:hidden flex items-center gap-4 mb-8">
                      <img src={selectedGame.image} alt={selectedGame.name} className="w-24 h-32 rounded-2xl object-cover shadow-lg" referrerPolicy="no-referrer" />
                      <div>
                        <h2 className="text-2xl font-black text-jade-950">{selectedGame.name}</h2>
                        <p className="text-jade-500 font-bold uppercase text-xs tracking-widest">{selectedGame.developer}</p>
                      </div>
                    </div>

                    {/* Sidebar / Info */}
                    <aside className="lg:w-1/3 space-y-6">
                      <div className="hidden lg:block bg-jade-dark rounded-3xl p-8 shadow-sm border border-jade-mid text-center sticky top-24">
                        <img src={selectedGame.image} alt={selectedGame.name} className="w-48 h-64 rounded-2xl object-cover mx-auto mb-6 shadow-2xl opacity-90" referrerPolicy="no-referrer" />
                        <h2 className="text-3xl font-black text-text-main mb-2 font-serif italic">{selectedGame.name}</h2>
                        <p className="text-jade-accent font-bold uppercase text-xs tracking-widest mb-6">{selectedGame.developer}</p>
                        <div className="text-left space-y-4 text-sm text-text-dim font-medium leading-relaxed">
                          <p className="border-l-2 border-jade-accent pl-3">1. Masukkan User ID & Zone ID Anda.</p>
                          <p className="border-l-2 border-jade-accent pl-3">2. Pilih nominal item yang ingin di top up.</p>
                          <p className="border-l-2 border-jade-accent pl-3">3. Pilih metode pembayaran.</p>
                          <p className="border-l-2 border-jade-accent pl-3">4. Masukkan nomor WhatsApp untuk notifikasi.</p>
                          <p className="border-l-2 border-jade-accent pl-3">5. Klik Beli Sekarang dan selesaikan pembayaran.</p>
                        </div>
                      </div>
                    </aside>

                    {/* Main Selection Area */}
                    <div className="lg:w-2/3 space-y-8">
                      {/* Step 1: Account Info */}
                      <div className="bg-jade-dark rounded-3xl p-8 shadow-sm border border-jade-mid">
                        <div className="flex items-center gap-4 mb-6">
                          <div className="w-10 h-10 bg-jade-accent text-jade-bg rounded-lg flex items-center justify-center font-black">1</div>
                          <div className="w-10 h-10 rounded-xl overflow-hidden border border-jade-mid shadow-md bg-jade-bg">
                            <img src={selectedGame.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                          <h3 className="text-xl font-extrabold text-text-main tracking-tight font-serif italic uppercase">Masukkan Akun</h3>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-xs font-black text-text-dim uppercase tracking-widest flex items-center gap-2">
                              <img src={selectedGame.image} className="w-4 h-4 rounded-full object-cover border border-jade-mid" referrerPolicy="no-referrer" />
                              {selectedGame.id === 'valorant' ? 'Riot ID' : 'User ID'}
                            </label>
                            <input 
                              type="text" 
                              placeholder={selectedGame.id === 'valorant' ? 'username#tagline' : 'Masukkan User ID'} 
                              className="w-full px-4 py-4 rounded-xl bg-jade-bg border border-jade-mid text-text-main focus:outline-none focus:ring-1 focus:ring-jade-glow focus:border-jade-glow transition-all font-bold placeholder:text-text-dim/30"
                              value={userId}
                              onChange={(e) => setUserId(e.target.value)}
                            />
                            {selectedGame.id === 'valorant' && (
                              <p className="text-[10px] text-jade-accent/60 font-medium">*Contoh: GiokUp#ID1</p>
                            )}
                          </div>
                          {selectedGame.id !== 'valorant' && selectedGame.id !== 'codm' && selectedGame.id !== 'genshin' && selectedGame.id !== 'zenless' && selectedGame.id !== 'pubgm' && (
                            <div className="space-y-2">
                              <label className="text-xs font-black text-text-dim uppercase tracking-widest">Zone ID</label>
                              <input 
                                type="text" 
                                placeholder="(Zone ID)" 
                                className="w-full px-4 py-4 rounded-xl bg-jade-bg border border-jade-mid text-text-main focus:outline-none focus:ring-1 focus:ring-jade-glow focus:border-jade-glow transition-all font-bold placeholder:text-text-dim/30"
                              />
                            </div>
                          )}
                          {(selectedGame.id === 'genshin' || selectedGame.id === 'zenless') && (
                            <div className="space-y-2">
                              <label className="text-xs font-black text-text-dim uppercase tracking-widest">Server</label>
                              <select className="w-full px-4 py-4 rounded-xl bg-jade-bg border border-jade-mid text-text-main focus:outline-none focus:ring-1 focus:ring-jade-glow focus:border-jade-glow transition-all font-bold">
                                <option>Asia</option>
                                <option>America</option>
                                <option>Europe</option>
                                <option>TW/HK/MO</option>
                              </select>
                            </div>
                          )}
                          <div className="space-y-2 sm:col-span-2">
                            <label className="text-xs font-black text-text-dim uppercase tracking-widest">Nomor WhatsApp (Untuk Notifikasi)</label>
                            <input 
                              type="text" 
                              placeholder="Contoh: 08123456789" 
                              className="w-full px-4 py-4 rounded-xl bg-jade-bg border border-jade-mid text-text-main focus:outline-none focus:ring-1 focus:ring-jade-glow focus:border-jade-glow transition-all font-bold placeholder:text-text-dim/30"
                              value={whatsapp}
                              onChange={(e) => setWhatsapp(e.target.value)}
                            />
                            <p className="text-[10px] text-jade-accent/60 font-medium">*Bukti pembayaran akan dikirim ke nomor ini.</p>
                          </div>
                        </div>
                      </div>

                      {/* Step 2: Product Item */}
                      <div className="bg-jade-dark rounded-3xl p-8 shadow-sm border border-jade-mid">
                        <div className="flex items-center gap-4 mb-8">
                          <div className="w-10 h-10 bg-jade-accent text-jade-bg rounded-lg flex items-center justify-center font-black">2</div>
                          <h3 className="text-xl font-extrabold text-text-main tracking-tight font-serif italic uppercase">Pilih Nominal</h3>
                        </div>

                        {/* Best Sellers Section */}
                        {((GAME_PRODUCTS[selectedGame.id] || []).some(p => p.isBestSeller)) && (
                          <div className="mb-10">
                            <div className="flex items-center gap-3 mb-6">
                              <span className="p-1.5 bg-amber-500/10 rounded-lg">
                                <Flame className="w-4 h-4 text-amber-500" />
                              </span>
                              <h4 className="text-sm font-black text-text-main uppercase tracking-widest">Best Seller</h4>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                              {(GAME_PRODUCTS[selectedGame.id] || []).filter(p => p.isBestSeller).map((item) => (
                                <ProductCard 
                                  key={`best-${item.id}`} 
                                  item={item} 
                                  selectedGame={selectedGame} 
                                  selectedProduct={selectedProduct} 
                                  onSelect={setSelectedProduct} 
                                />
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Regular Products Section */}
                        <div>
                          <div className="flex items-center gap-3 mb-6">
                            <span className="p-1.5 bg-jade-accent/10 rounded-lg">
                              <ShoppingBag className="w-4 h-4 text-jade-accent" />
                            </span>
                            <h4 className="text-sm font-black text-text-main uppercase tracking-widest">Daftar Produk lainnya</h4>
                          </div>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {(GAME_PRODUCTS[selectedGame.id] || GAME_PRODUCTS['mlbb']).map((item) => (
                              <ProductCard 
                                key={item.id} 
                                item={item} 
                                selectedGame={selectedGame} 
                                selectedProduct={selectedProduct} 
                                onSelect={setSelectedProduct} 
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Cart Action */}
                      <div className="bg-jade-dark rounded-3xl p-8 shadow-2xl text-text-main border border-jade-accent/20">
                        <div className="flex items-center gap-4 mb-8">
                          <div className="w-10 h-10 bg-jade-accent text-jade-bg rounded-lg flex items-center justify-center font-black">3</div>
                          <h3 className="text-xl font-extrabold tracking-tight font-serif italic uppercase">Siap untuk Top Up?</h3>
                        </div>
                        
                        <div className="space-y-4 mb-8 p-6 bg-jade-bg rounded-2xl border border-jade-mid">
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-text-dim font-bold uppercase tracking-widest text-[10px]">Game</span>
                            <div className="flex items-center gap-2">
                              <img src={selectedGame.image} className="w-5 h-5 rounded object-cover" referrerPolicy="no-referrer" />
                              <span className="text-jade-glow font-black">{selectedGame.name}</span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-text-dim font-bold uppercase tracking-widest text-[10px]">Product</span>
                            <span className="text-text-main font-black">{selectedProduct?.name || '-'}</span>
                          </div>
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-text-dim font-bold uppercase tracking-widest text-[10px]">Harga</span>
                            <span className="text-jade-glow font-black">
                              {selectedProduct ? 
                                new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(selectedProduct.promoPrice || selectedProduct.price)
                                : 'Rp 0'
                              }
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-col gap-3">
                          <button 
                            onClick={handleAddToCart}
                            className={`w-full py-5 rounded-xl font-black text-lg transition-all flex items-center justify-center gap-2 uppercase tracking-widest ${
                              selectedProduct && userId && !isProcessing
                                ? 'bg-jade-accent hover:bg-jade-glow shadow-xl shadow-jade-accent/20 text-jade-bg' 
                                : 'bg-jade-mid/20 text-text-dim/30 cursor-not-allowed border border-jade-mid'
                            }`}
                            disabled={!selectedProduct || !userId || isProcessing}
                          >
                            <ShoppingCart className="w-6 h-6" />
                            Tambah ke Keranjang
                          </button>

                          <button 
                            onClick={handleBackToHome}
                            className="w-full py-4 rounded-xl font-bold text-xs uppercase tracking-widest text-text-dim hover:text-jade-accent transition-colors border border-jade-mid hover:border-jade-accent text-center cursor-pointer flex items-center justify-center gap-2"
                          >
                            <ChevronLeft className="w-4 h-4" /> Kembali ke Katalog
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Benefits Section */}
              <section className="max-w-7xl mx-auto px-4 py-24 bg-jade-bg">
                <div className="grid md:grid-cols-3 gap-12">
                  <div className="text-center group">
                    <div className="w-16 h-16 bg-jade-dark border border-jade-mid rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-jade-accent transform transition-all group-hover:rotate-6">
                      <Zap className="w-8 h-8 text-jade-accent group-hover:text-jade-bg transition-colors" />
                    </div>
                    <h4 className="text-xl font-black text-text-main mb-3 font-sans uppercase tracking-tight">Proses Instant</h4>
                    <p className="text-text-dim text-sm">Pesanan diproses secara otomatis dalam hitungan detik setelah pembayaran dikonfirmasi.</p>
                  </div>
                  <div className="text-center group">
                    <div className="w-16 h-16 bg-jade-dark border border-jade-mid rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-jade-accent transform transition-all group-hover:-rotate-6">
                      <ShieldCheck className="w-8 h-8 text-jade-accent group-hover:text-jade-bg transition-colors" />
                    </div>
                    <h4 className="text-xl font-black text-text-main mb-3 font-sans uppercase tracking-tight">100% Aman & Legal</h4>
                    <p className="text-text-dim text-sm">Semua produk yang kami jual legal dan aman untuk akun game Anda. Garansi uang kembali.</p>
                  </div>
                  <div className="text-center group">
                    <div className="w-16 h-16 bg-jade-dark border border-jade-mid rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-jade-accent transform transition-all group-hover:rotate-6">
                      <CreditCard className="w-8 h-8 text-jade-accent group-hover:text-jade-bg transition-colors" />
                    </div>
                    <h4 className="text-xl font-black text-text-main mb-3 font-sans uppercase tracking-tight">Metode Lengkap</h4>
                    <p className="text-text-dim text-sm">Mendukung berbagai macam pilihan metode pembayaran populer di Indonesia.</p>
                  </div>
                </div>
              </section>
            </motion.div>
          ) : (
            <motion.div
              key="admin"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex bg-jade-bg min-h-[calc(100vh-64px)] flex-col lg:flex-row"
            >
              {/* Admin Sidebar */}
              <aside className="w-full lg:w-64 bg-jade-dark border-r border-jade-mid border-b lg:border-b-0">
                <div className="p-4 lg:p-6 overflow-x-auto lg:overflow-x-visible scrollbar-hide">
                  <span className="text-[10px] font-black text-text-dim uppercase tracking-[3px] hidden lg:block mb-6">Menu Dashboard</span>
                  <nav className="flex lg:flex-col gap-2">
                    {[
                      { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
                      { id: 'orders', icon: ShoppingBag, label: 'Order List' },
                      { id: 'games', icon: Gamepad2, label: 'Manage Games' },
                      { id: 'payments', icon: CreditCard, label: 'Payment Config' },
                      { id: 'logs', icon: FileText, label: 'Logs' },
                      { id: 'settings', icon: Settings, label: 'Settings' },
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setAdminActiveSubView(item.id as any)}
                        className={`group flex flex-shrink-0 lg:flex-shrink items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                          adminActiveSubView === item.id 
                            ? 'bg-jade-accent text-jade-bg shadow-lg shadow-jade-accent/20' 
                            : 'text-text-dim hover:bg-jade-mid/20 hover:text-jade-glow border border-transparent lg:border-none'
                        }`}
                      >
                        <item.icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${adminActiveSubView === item.id ? 'text-jade-bg' : 'text-jade-accent'}`} />
                        <span className="whitespace-nowrap">{item.label}</span>
                      </button>
                    ))}
                    
                    <button
                      onClick={handleBackToHome}
                      className="flex flex-shrink-0 lg:flex-shrink items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-text-dim hover:text-jade-glow hover:bg-jade-mid/20 transition-all border border-jade-mid shadow-sm lg:mt-4 group"
                    >
                      <ArrowRight className="w-4 h-4 rotate-180 transition-transform group-hover:-translate-x-1" />
                      <span className="whitespace-nowrap">Back to Store</span>
                    </button>
                  </nav>

                  <div className="hidden lg:block mt-20 pt-10 border-t border-jade-mid">
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-500 bg-red-500/5 hover:bg-red-500/10 transition-all group"
                    >
                      <LogOut className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                      Logout
                    </button>
                  </div>
                </div>
              </aside>

              {/* Admin Content Area */}
              <section className="flex-grow p-4 lg:p-10 lg:overflow-y-auto max-h-[calc(100vh-64px)] scrollbar-hide">
                <div className="max-w-6xl mx-auto">
                  <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                      <button 
                        onClick={handleBackToHome}
                        className="lg:hidden w-10 h-10 rounded-xl bg-jade-dark border border-jade-mid flex items-center justify-center text-text-dim hover:text-jade-glow transition-all"
                        title="Back to Store"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <div className="relative">
                        <div className="absolute -left-4 top-0 bottom-0 w-1 bg-jade-accent rounded-full hidden md:block" />
                        <h2 className="text-3xl font-black text-text-main tracking-tight font-serif italic capitalize">
                          {adminActiveSubView === 'overview' ? 'System Overview' : adminActiveSubView.replace('-', ' ')}
                        </h2>
                        <p className="text-jade-accent font-black uppercase text-[10px] tracking-[3px] mt-1">Management Portal v2.0</p>
                      </div>
                    </div>
                    <div className="flex bg-jade-dark/50 p-1 rounded-2xl border border-jade-mid backdrop-blur-sm self-start md:self-auto">
                      <button className="px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest bg-jade-accent text-jade-bg shadow-lg">Realtime</button>
                      <button className="px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-text-dim hover:text-text-main">Historical</button>
                    </div>
                  </header>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={adminActiveSubView}
                      initial={{ opacity: 0, scale: 0.98, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98, y: -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      {adminActiveSubView === 'overview' && <AdminDashboard orders={allOrders} />}
                      {adminActiveSubView === 'orders' && <AdminOrders orders={allOrders} />}
                      {adminActiveSubView === 'games' && <AdminGames />}
                      {adminActiveSubView === 'payments' && <AdminPayments />}
                      {adminActiveSubView === 'logs' && <AdminLogs />}
                      {adminActiveSubView === 'settings' && <AdminSettings />}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-jade-dark text-text-main pt-20 pb-10 border-t border-jade-mid">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6 cursor-pointer" onClick={handleBackToHome}>
                <div className="w-10 h-10 bg-jade-accent rounded-lg flex items-center justify-center overflow-hidden shadow-lg">
                  <img src={APP_LOGO_URL} alt="GiokUp" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <span className="text-xl font-extrabold tracking-tighter">
                  Giok<span className="text-jade-glow">Up</span>
                </span>
              </div>
              <p className="text-text-dim text-sm leading-relaxed">
                GiokUp adalah platform penyedia layanan top up game dan voucher digital termurah, tercepat dan terpercaya di Indonesia.
              </p>
            </div>
            <div>
              <h5 className="font-bold mb-6 text-jade-glow uppercase text-xs tracking-widest font-serif italic">Pilihan Populer</h5>
              <ul className="space-y-3 text-sm text-text-dim font-medium">
                <li className="hover:text-jade-accent cursor-pointer transition-colors">Mobile Legends</li>
                <li className="hover:text-jade-accent cursor-pointer transition-colors">Genshin Impact</li>
                <li className="hover:text-jade-accent cursor-pointer transition-colors">Free Fire</li>
                <li className="hover:text-jade-accent cursor-pointer transition-colors">PUBG Mobile</li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6 text-jade-glow uppercase text-xs tracking-widest font-serif italic">Bantuan</h5>
              <ul className="space-y-3 text-sm text-text-dim font-medium">
                <li className="hover:text-jade-accent cursor-pointer transition-colors">Syarat & Ketentuan</li>
                <li className="hover:text-jade-accent cursor-pointer transition-colors">Kebijakan Privasi</li>
                <li className="hover:text-jade-accent cursor-pointer transition-colors">Hubungi Kami</li>
                <li className="hover:text-jade-accent cursor-pointer transition-colors">Metode Pembayaran</li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6 text-jade-glow uppercase text-xs tracking-widest font-serif italic">Follow Us</h5>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-jade-bg border border-jade-mid flex items-center justify-center hover:bg-jade-accent hover:text-jade-bg transition-all cursor-pointer group">
                  <span className="text-xs font-black">IG</span>
                </div>
                <div className="w-10 h-10 rounded-xl bg-jade-bg border border-jade-mid flex items-center justify-center hover:bg-jade-accent hover:text-jade-bg transition-all cursor-pointer group">
                  <span className="text-xs font-black">TIK</span>
                </div>
                <div className="w-10 h-10 rounded-xl bg-jade-bg border border-jade-mid flex items-center justify-center hover:bg-jade-accent hover:text-jade-bg transition-all cursor-pointer group">
                  <span className="text-xs font-black">FB</span>
                </div>
              </div>
            </div>
          </div>
          <div className="pt-10 border-t border-jade-mid text-center">
            <p className="text-text-dim text-[10px] font-bold uppercase tracking-widest">
              © 2026 GiokUp. Premium Game Credits Platform.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

