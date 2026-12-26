import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Lock, ShieldCheck } from 'lucide-react';
import { OrderRecord, useStore } from '../context/StoreContext';

export const CheckoutPage: React.FC = () => {
  const { cart, getProductById, user, placeOrder } = useStore();

  const [shippingName, setShippingName] = useState(user?.name || '');
  const [shippingEmail, setShippingEmail] = useState(user?.email || '');
  const [shippingAddress, setShippingAddress] = useState('');
  const [shippingCity, setShippingCity] = useState('');
  const [shippingCountry, setShippingCountry] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const order = placeOrder({
      shippingName,
      shippingEmail,
      shippingAddress,
      shippingCity,
      shippingCountry,
      notes,
    });
    setConfirmedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <div className="bg-[#F7F5F0] pt-32 pb-24 min-h-screen">
        <div className="mx-auto max-w-2xl px-6">
          <div className="bg-[#FFFFFF] border border-[#C6A66B]/45 p-8 sm:p-12 text-center space-y-6">
            <div className="w-14 h-14 rounded-full bg-[#F7F5F0] border border-[#C6A66B] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7 text-[#C6A66B]" strokeWidth={1.4} />
            </div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A66B]">
              Order Confirmation
            </p>
            <h1 className="font-serif-editorial text-4xl text-[#292929]">
              Thank You, {confirmedOrder.shippingName}.
            </h1>
            <p className="text-sm text-[#292929]/75 leading-relaxed">
              Your AURELLE order request <span className="font-medium text-[#292929]">{confirmedOrder.id}</span> has been recorded. Our private concierge will confirm final pricing, sizing, and insured dispatch details via <span className="font-medium">{confirmedOrder.shippingEmail}</span>.
            </p>

            <div className="text-left border-t border-b border-[#E9E1D5] py-5 space-y-4">
              {confirmedOrder.items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 object-cover border border-[#E9E1D5]"
                  />
                  <div className="flex-1">
                    <p className="font-serif-editorial text-lg text-[#292929]">{item.name}</p>
                    <p className="text-xs text-[#292929]/60">
                      {item.size} &middot; Qty {item.quantity}
                    </p>
                  </div>
                  <span className="text-xs text-[#C6A66B]">{item.priceDisplay}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
              <Link
                to="/account"
                className="bg-[#292929] text-[#FFFFFF] px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] hover:bg-[#C6A66B] transition-colors"
              >
                View Order History
              </Link>
              <Link
                to="/collections"
                className="border border-[#292929]/30 px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#292929] hover:border-[#C6A66B]"
              >
                Continue Exploring
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F7F5F0] pt-28 pb-24 min-h-screen">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <div className="mb-10">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A66B] mb-2">
            Private Concierge Checkout
          </p>
          <h1 className="font-serif-editorial text-4xl sm:text-5xl text-[#292929]">
            Complete Your Order
          </h1>
        </div>

        {cart.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-12 text-center">
            <p className="font-serif-editorial text-2xl text-[#292929] mb-4">
              Your shopping bag is empty
            </p>
            <Link
              to="/collections"
              className="inline-block bg-[#292929] text-[#FFFFFF] px-8 py-3.5 text-[11px] uppercase tracking-[0.22em]"
            >
              Explore Collections
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7 bg-[#FFFFFF] border border-[#E9E1D5] p-7 sm:p-10 space-y-6"
            >
              <h2 className="font-serif-editorial text-2xl text-[#292929] border-b border-[#E9E1D5] pb-3">
                Delivery &amp; Contact Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#292929]/75 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingName}
                    onChange={(e) => setShippingName(e.target.value)}
                    className="w-full border border-[#E9E1D5] bg-[#F7F5F0]/40 px-4 py-3 text-sm focus:outline-none focus:border-[#C6A66B]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#292929]/75 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={shippingEmail}
                    onChange={(e) => setShippingEmail(e.target.value)}
                    className="w-full border border-[#E9E1D5] bg-[#F7F5F0]/40 px-4 py-3 text-sm focus:outline-none focus:border-[#C6A66B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] text-[#292929]/75 mb-2">
                  Delivery Address *
                </label>
                <input
                  type="text"
                  required
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  className="w-full border border-[#E9E1D5] bg-[#F7F5F0]/40 px-4 py-3 text-sm focus:outline-none focus:border-[#C6A66B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#292929]/75 mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingCity}
                    onChange={(e) => setShippingCity(e.target.value)}
                    className="w-full border border-[#E9E1D5] bg-[#F7F5F0]/40 px-4 py-3 text-sm focus:outline-none focus:border-[#C6A66B]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#292929]/75 mb-2">
                    Country *
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingCountry}
                    onChange={(e) => setShippingCountry(e.target.value)}
                    className="w-full border border-[#E9E1D5] bg-[#F7F5F0]/40 px-4 py-3 text-sm focus:outline-none focus:border-[#C6A66B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] text-[#292929]/75 mb-2">
                  Gift Note or Engraving Request (Optional)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Complimentary AURELLE gift card message..."
                  className="w-full border border-[#E9E1D5] bg-[#F7F5F0]/40 px-4 py-3 text-sm focus:outline-none focus:border-[#C6A66B]"
                />
              </div>

              <div className="flex items-center gap-2.5 text-xs text-[#292929]/65 pt-2">
                <Lock className="w-4 h-4 text-[#C6A66B]" />
                <span>Encrypted checkout. No payment is charged until final pricing &amp; availability are confirmed.</span>
              </div>

              <button
                type="submit"
                className="w-full bg-[#292929] text-[#FFFFFF] py-4 text-[11px] uppercase tracking-[0.24em] hover:bg-[#C6A66B] transition-colors"
              >
                Confirm AURELLE Order
              </button>
            </form>

            {/* Order Summary */}
            <aside className="lg:col-span-5 bg-[#FFFFFF] border border-[#E9E1D5] p-7 sm:p-8 h-fit space-y-6">
              <h2 className="font-serif-editorial text-2xl text-[#292929] border-b border-[#E9E1D5] pb-3">
                Order Summary
              </h2>
              <ul className="space-y-4">
                {cart.map((item) => {
                  const p = getProductById(item.productId);
                  if (!p) return null;
                  return (
                    <li key={`${item.productId}-${item.size}`} className="flex gap-4">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-16 h-16 object-cover border border-[#E9E1D5]"
                      />
                      <div className="flex-1">
                        <p className="font-serif-editorial text-lg text-[#292929]">{p.name}</p>
                        <p className="text-xs text-[#292929]/60">
                          {item.size} &middot; Qty {item.quantity}
                        </p>
                        <p className="text-xs text-[#C6A66B] mt-1">{p.priceDisplay}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <div className="border-t border-[#E9E1D5] pt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#292929]/70">Insured Delivery</span>
                  <span>Complimentary</span>
                </div>
                <div className="flex justify-between font-medium pt-2 border-t border-[#E9E1D5]">
                  <span>Total</span>
                  <span className="text-xs uppercase tracking-[0.15em] text-[#C6A66B]">
                    Placeholder — Confirmed on Order
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-[#F7F5F0] p-4 text-xs text-[#292929]/75">
                <ShieldCheck className="w-4 h-4 text-[#C6A66B] shrink-0 mt-0.5" />
                <span>Includes signature AURELLE presentation box and authenticity dossier.</span>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
