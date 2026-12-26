import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Collections', to: '/collections' },
  { label: 'Our Story', to: '/story' },
  { label: 'Craftsmanship', to: '/craftsmanship' },
  { label: 'Contact', to: '/contact' },
];

export const Header: React.FC = () => {
  const { pathname } = useLocation();
  const { cartCount, setIsCartOpen, setIsSearchOpen, user } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const headerBg =
    !isHome || scrolled || mobileOpen
      ? 'bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#C6A66B]/25 shadow-[0_4px_24px_rgba(41,41,41,0.04)]'
      : 'bg-transparent border-b border-transparent';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${headerBg}`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex h-20 items-center justify-between">
          {/* Mobile menu toggle */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="p-2 -ml-2 text-[#292929] hover:text-[#C6A66B] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
            </button>
          </div>

          {/* Left: AURELLE Logo */}
          <Link to="/" aria-label="AURELLE Home" className="shrink-0">
            <BrandLogo size="sm" />
          </Link>

          {/* Centre: Navigation */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-9">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative text-[12px] uppercase tracking-[0.2em] transition-colors duration-300 py-1 ${
                    active ? 'text-[#292929] font-medium' : 'text-[#292929]/75 hover:text-[#292929]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[#C6A66B] transition-transform duration-300 origin-left ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right: Icons */}
          <div className="flex items-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search AURELLE"
              className="p-1.5 text-[#292929] hover:text-[#C6A66B] transition-colors"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </button>

            <Link
              to="/account"
              aria-label={user ? `Account (${user.name})` : 'Sign in or register'}
              className="p-1.5 text-[#292929] hover:text-[#C6A66B] transition-colors relative"
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.5} />
              {user && (
                <span
                  className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#C6A66B]"
                  title={`Signed in as ${user.name}`}
                />
              )}
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Shopping Bag"
              className="p-1.5 text-[#292929] hover:text-[#C6A66B] transition-colors relative"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#292929] text-[#FFFFFF] text-[10px] font-medium flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 bg-[#F7F5F0] border-b border-[#E9E1D5] ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav aria-label="Mobile Navigation" className="px-6 py-6 flex flex-col gap-4">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`text-xs uppercase tracking-[0.22em] py-1.5 border-b border-[#E9E1D5]/70 ${
                  active ? 'text-[#292929] font-medium' : 'text-[#292929]/75'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            to="/account"
            className="text-xs uppercase tracking-[0.22em] py-1.5 text-[#C6A66B]"
          >
            {user ? `My Account (${user.name})` : 'Client Account & Wishlist'}
          </Link>
        </nav>
      </div>
    </header>
  );
};
