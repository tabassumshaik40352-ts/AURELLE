import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { showToast } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    showToast('Thank you for joining the AURELLE private circle.');
  };

  return (
    <footer className="bg-[#F7F5F0] border-t border-[#E9E1D5] text-[#292929]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo showTagline size="md" />
            <p className="text-sm text-[#292929]/75 leading-relaxed max-w-sm">
              AURELLE — Fine Jewellery. Timeless creations where extraordinary gemstones meet exceptional design.
            </p>
            {/* Social Media Icons */}
            <div className="flex items-center gap-4 pt-2">
              <a
                href="#instagram"
                onClick={(e) => {
                  e.preventDefault();
                  showToast('AURELLE Instagram — Official channel link placeholder');
                }}
                aria-label="AURELLE on Instagram"
                className="w-9 h-9 rounded-full border border-[#C6A66B]/50 flex items-center justify-center text-[#292929]/80 hover:bg-[#C6A66B] hover:text-[#FFFFFF] hover:border-[#C6A66B] transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>
              <a
                href="#pinterest"
                onClick={(e) => {
                  e.preventDefault();
                  showToast('AURELLE Pinterest — Official channel link placeholder');
                }}
                aria-label="AURELLE on Pinterest"
                className="w-9 h-9 rounded-full border border-[#C6A66B]/50 flex items-center justify-center text-[#292929]/80 hover:bg-[#C6A66B] hover:text-[#FFFFFF] hover:border-[#C6A66B] transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9.5 19l1.5-6.5M10 12.5c-.5-2 1-4.5 3.5-4.5 2 0 3 1.5 2.5 3.5-.5 2-2 3-3.5 2.5" />
                </svg>
              </a>
              <a
                href="#facebook"
                onClick={(e) => {
                  e.preventDefault();
                  showToast('AURELLE Facebook — Official channel link placeholder');
                }}
                aria-label="AURELLE on Facebook"
                className="w-9 h-9 rounded-full border border-[#C6A66B]/50 flex items-center justify-center text-[#292929]/80 hover:bg-[#C6A66B] hover:text-[#FFFFFF] hover:border-[#C6A66B] transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3V3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#C6A66B] font-medium">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#292929]/80">
              <li>
                <Link to="/story" className="hover:text-[#C6A66B] transition-colors">
                  About AURELLE
                </Link>
              </li>
              <li>
                <Link to="/collections" className="hover:text-[#C6A66B] transition-colors">
                  Collections
                </Link>
              </li>
              <li>
                <Link to="/craftsmanship" className="hover:text-[#C6A66B] transition-colors">
                  Our Craftsmanship
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#C6A66B] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/care#faqs" className="hover:text-[#C6A66B] transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#C6A66B] font-medium">
              Customer Care
            </h3>
            <ul className="space-y-2.5 text-sm text-[#292929]/80">
              <li>
                <Link to="/care#shipping" className="hover:text-[#C6A66B] transition-colors">
                  Shipping Information
                </Link>
              </li>
              <li>
                <Link to="/care#returns" className="hover:text-[#C6A66B] transition-colors">
                  Returns &amp; Exchanges
                </Link>
              </li>
              <li>
                <Link to="/care#jewellery-care" className="hover:text-[#C6A66B] transition-colors">
                  Jewellery Care
                </Link>
              </li>
              <li>
                <Link to="/care#privacy" className="hover:text-[#C6A66B] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/care#terms" className="hover:text-[#C6A66B] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#C6A66B] font-medium">
              Private Circle
            </h3>
            <p className="text-sm text-[#292929]/75 leading-relaxed">
              Receive invitations to private viewings, new collection releases, and editorial stories.
            </p>
            <form onSubmit={handleSubscribe} className="flex border-b border-[#292929]/30 pb-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                aria-label="Email address for newsletter"
                className="w-full bg-transparent text-sm text-[#292929] placeholder:text-[#292929]/45 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="pl-3 text-[#292929] hover:text-[#C6A66B] transition-colors"
              >
                {subscribed ? <Check className="w-4 h-4 text-[#C6A66B]" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#E9E1D5] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#292929]/60">
          <p>&copy; {new Date().getFullYear()} AURELLE Fine Jewellery. All rights reserved.</p>
          <p className="tracking-[0.2em] uppercase text-[10px]">Elegance, Beyond Time.</p>
        </div>
      </div>
    </footer>
  );
};
