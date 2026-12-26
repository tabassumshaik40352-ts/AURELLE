import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, LogOut, Package, ShoppingBag, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';

export const AccountPage: React.FC = () => {
  const {
    user,
    loginUser,
    registerUser,
    logoutUser,
    orders,
    wishlist,
    toggleWishlist,
    addToCart,
  } = useStore();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const wishlistedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res =
      mode === 'login'
        ? loginUser(email, password)
        : registerUser(name, email, password);
    if (!res.ok && res.error) {
      setError(res.error);
    }
  };

  return (
    <div className="bg-[#F7F5F0] pt-28 pb-24 min-h-screen">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <div className="mb-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A66B] mb-2">
            Private Client Portal
          </p>
          <h1 className="font-serif-editorial text-4xl sm:text-5xl text-[#292929]">
            {user ? `Welcome, ${user.name}` : 'Your AURELLE Account'}
          </h1>
        </div>

        {!user ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#E9E1D5] p-8 sm:p-10">
              <div className="flex gap-6 border-b border-[#E9E1D5] mb-7">
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setError(null);
                  }}
                  className={`pb-3 text-xs uppercase tracking-[0.22em] border-b-2 transition-colors ${
                    mode === 'login'
                      ? 'border-[#C6A66B] text-[#292929] font-medium'
                      : 'border-transparent text-[#292929]/55'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('register');
                    setError(null);
                  }}
                  className={`pb-3 text-xs uppercase tracking-[0.22em] border-b-2 transition-colors ${
                    mode === 'register'
                      ? 'border-[#C6A66B] text-[#292929] font-medium'
                      : 'border-transparent text-[#292929]/55'
                  }`}
                >
                  Create Account
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {mode === 'register' && (
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#292929]/75 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border border-[#E9E1D5] px-4 py-3 text-sm focus:outline-none focus:border-[#C6A66B]"
                    />
                  </div>
                )}
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#292929]/75 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-[#E9E1D5] px-4 py-3 text-sm focus:outline-none focus:border-[#C6A66B]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#292929]/75 mb-2">
                    Password (min 6 characters)
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border border-[#E9E1D5] px-4 py-3 text-sm focus:outline-none focus:border-[#C6A66B]"
                  />
                </div>
                {error && <p className="text-xs text-red-700 bg-red-50 p-3">{error}</p>}
                <button
                  type="submit"
                  className="w-full bg-[#292929] text-[#FFFFFF] py-3.5 text-[11px] uppercase tracking-[0.22em] hover:bg-[#C6A66B] transition-colors"
                >
                  {mode === 'login' ? 'Sign In to AURELLE' : 'Create AURELLE Account'}
                </button>
              </form>
            </div>

            {/* Wishlist preview even before signing in */}
            <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#E9E1D5] p-8 sm:p-10">
              <div className="flex items-center gap-2.5 mb-6">
                <Heart className="w-4 h-4 text-[#C6A66B]" strokeWidth={1.5} />
                <h2 className="font-serif-editorial text-2xl text-[#292929]">
                  Saved Wishlist ({wishlistedProducts.length})
                </h2>
              </div>
              {wishlistedProducts.length === 0 ? (
                <p className="text-sm text-[#292929]/70 leading-relaxed">
                  Save your favourite AURELLE pieces while browsing to revisit them here anytime.
                </p>
              ) : (
                <div className="space-y-4">
                  {wishlistedProducts.map((p) => (
                    <div key={p.id} className="flex items-center gap-4 border-b border-[#E9E1D5] pb-4">
                      <img src={p.image} alt={p.name} className="w-16 h-16 object-cover" />
                      <div className="flex-1 min-w-0">
                        <Link
                          to={`/product/${p.slug}`}
                          className="font-serif-editorial text-lg text-[#292929] hover:text-[#C6A66B]"
                        >
                          {p.name}
                        </Link>
                        <p className="text-xs text-[#C6A66B]">{p.priceDisplay}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => addToCart(p.id)}
                        className="px-3 py-2 bg-[#292929] text-[#FFFFFF] text-[10px] uppercase tracking-[0.16em]"
                      >
                        Add
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Profile Bar */}
            <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#F7F5F0] border border-[#C6A66B] flex items-center justify-center">
                  <User className="w-5 h-5 text-[#C6A66B]" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="font-serif-editorial text-2xl text-[#292929]">{user.name}</p>
                  <p className="text-xs text-[#292929]/65">{user.email}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={logoutUser}
                className="inline-flex items-center gap-2 border border-[#292929]/25 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] hover:border-[#292929]"
              >
                <LogOut className="w-3.5 h-3.5" /> Sign Out
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Order History */}
              <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E9E1D5] p-7 sm:p-8">
                <div className="flex items-center gap-2.5 mb-6">
                  <Package className="w-4 h-4 text-[#C6A66B]" strokeWidth={1.5} />
                  <h2 className="font-serif-editorial text-2xl text-[#292929]">
                    Order History ({orders.length})
                  </h2>
                </div>
                {orders.length === 0 ? (
                  <p className="text-sm text-[#292929]/70">
                    You have not placed any orders yet. Explore our Signature Collection to begin.
                  </p>
                ) : (
                  <div className="space-y-6">
                    {orders.map((order) => (
                      <div key={order.id} className="border border-[#E9E1D5] p-5 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-medium text-[#292929]">{order.id}</span>
                          <span className="text-[#292929]/60">{order.date}</span>
                          <span className="px-2.5 py-1 bg-[#F7F5F0] text-[#C6A66B] text-[10px] uppercase tracking-[0.16em]">
                            {order.status}
                          </span>
                        </div>
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-3 text-sm pt-2 border-t border-[#E9E1D5]/60">
                            <img src={item.image} alt={item.name} className="w-12 h-12 object-cover" />
                            <div className="flex-1">
                              <p className="font-serif-editorial text-base">{item.name}</p>
                              <p className="text-xs text-[#292929]/60">
                                {item.size} &middot; Qty {item.quantity}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Wishlist */}
              <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E9E1D5] p-7 sm:p-8">
                <div className="flex items-center gap-2.5 mb-6">
                  <Heart className="w-4 h-4 text-[#C6A66B]" strokeWidth={1.5} />
                  <h2 className="font-serif-editorial text-2xl text-[#292929]">
                    Wishlist ({wishlistedProducts.length})
                  </h2>
                </div>
                {wishlistedProducts.length === 0 ? (
                  <p className="text-sm text-[#292929]/70">
                    Your wishlist is currently empty.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {wishlistedProducts.map((p) => (
                      <div key={p.id} className="flex items-center gap-4 border-b border-[#E9E1D5] pb-4">
                        <img src={p.image} alt={p.name} className="w-16 h-16 object-cover" />
                        <div className="flex-1 min-w-0">
                          <Link
                            to={`/product/${p.slug}`}
                            className="font-serif-editorial text-lg text-[#292929] hover:text-[#C6A66B]"
                          >
                            {p.name}
                          </Link>
                          <p className="text-xs text-[#C6A66B]">{p.priceDisplay}</p>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(p.id)}
                            className="text-[11px] text-[#292929]/55 hover:text-[#292929] mt-1"
                          >
                            Remove
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => addToCart(p.id)}
                          aria-label={`Add ${p.name} to bag`}
                          className="p-2.5 bg-[#292929] text-[#FFFFFF] hover:bg-[#C6A66B] transition-colors"
                        >
                          <ShoppingBag className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
