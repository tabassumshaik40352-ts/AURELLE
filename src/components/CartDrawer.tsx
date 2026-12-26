import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    getProductById,
    updateCartQuantity,
    removeFromCart,
  } = useStore();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#292929]/40 backdrop-blur-[2px] transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F7F5F0] shadow-2xl border-l border-[#E9E1D5]">
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#E9E1D5]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#C6A66B]" strokeWidth={1.5} />
            <h2 className="font-serif-editorial text-2xl tracking-wide text-[#292929]">
              Your Shopping Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close shopping bag"
            className="p-1.5 text-[#292929]/70 hover:text-[#292929] transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center h-full py-12">
              <div className="w-14 h-14 rounded-full bg-[#E9E1D5]/60 flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-[#C6A66B]" strokeWidth={1.3} />
              </div>
              <p className="font-serif-editorial text-2xl text-[#292929] mb-2">
                Your bag is currently empty
              </p>
              <p className="text-sm text-[#292929]/70 max-w-xs mb-6 leading-relaxed">
                Explore the AURELLE collections to discover timeless fine jewellery crafted for life&apos;s most meaningful moments.
              </p>
              <Link
                to="/collections"
                onClick={() => setIsCartOpen(false)}
                className="inline-block border border-[#292929] px-7 py-3 text-[11px] uppercase tracking-[0.22em] text-[#292929] hover:bg-[#292929] hover:text-[#FFFFFF] transition-colors"
              >
                Explore the Collection
              </Link>
            </div>
          ) : (
            <ul className="space-y-6">
              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <li
                    key={`${item.productId}-${item.size}`}
                    className="flex gap-4 pb-6 border-b border-[#E9E1D5]"
                  >
                    <Link
                      to={`/product/${product.slug}`}
                      onClick={() => setIsCartOpen(false)}
                      className="w-24 h-24 shrink-0 bg-[#FFFFFF] overflow-hidden border border-[#E9E1D5]"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/product/${product.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="font-serif-editorial text-lg text-[#292929] hover:text-[#C6A66B] transition-colors leading-snug"
                        >
                          {product.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.size)}
                          aria-label={`Remove ${product.name}`}
                          className="text-[#292929]/50 hover:text-[#292929] p-1 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                      </div>
                      <p className="text-xs text-[#292929]/65 mt-0.5">Option: {item.size}</p>
                      <p className="text-xs text-[#C6A66B] mt-1 font-medium">{product.priceDisplay}</p>

                      <div className="flex items-center gap-3 mt-3">
                        <div className="inline-flex items-center border border-[#E9E1D5] bg-[#FFFFFF]">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.productId, item.size, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="px-2.5 py-1 text-[#292929]/70 hover:text-[#292929]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-medium text-[#292929]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.productId, item.size, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="px-2.5 py-1 text-[#292929]/70 hover:text-[#292929]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-[#E9E1D5] bg-[#FFFFFF] px-6 py-5 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#292929]/75">Estimated Total</span>
              <span className="text-xs uppercase tracking-[0.15em] text-[#C6A66B] font-medium">
                Placeholder — Confirmed on Order
              </span>
            </div>
            <p className="text-[11px] text-[#292929]/60 leading-relaxed">
              Complimentary insured delivery &amp; signature AURELLE presentation packaging included with every order.
            </p>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full bg-[#292929] text-[#FFFFFF] py-3.5 text-[11px] uppercase tracking-[0.24em] hover:bg-[#C6A66B] transition-colors duration-300"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
