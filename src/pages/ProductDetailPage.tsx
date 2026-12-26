import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ChevronDown,
  ChevronRight,
  Heart,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'Standard');
  const [openSection, setOpenSection] = useState<'specs' | 'care' | 'delivery' | 'returns'>('specs');

  useEffect(() => {
    setSelectedImageIdx(0);
    setSelectedSize(product.sizes[0] || 'Standard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  const wishlisted = isInWishlist(product.id);
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const handleBuyNow = () => {
    addToCart(product.id, selectedSize, 1);
    navigate('/checkout');
  };

  return (
    <div className="bg-[#F7F5F0] pt-28 pb-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#292929]/60 mb-10">
          <Link to="/" className="hover:text-[#292929] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/collections" className="hover:text-[#292929] transition-colors">
            Collections
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#292929]">{product.name}</span>
        </nav>

        {/* Main PDP Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Product Image Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-[#FFFFFF] border border-[#E9E1D5] p-3 sm:p-5">
              <div className="aspect-square overflow-hidden bg-[#F7F5F0]">
                <img
                  key={product.gallery[selectedImageIdx]?.src}
                  src={product.gallery[selectedImageIdx]?.src || product.image}
                  alt={product.gallery[selectedImageIdx]?.caption || product.name}
                  className="w-full h-full object-cover animate-image-reveal"
                />
              </div>
            </div>

            {product.gallery.length > 1 && (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {product.gallery.map((img, idx) => (
                  <button
                    key={img.src + idx}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`aspect-square overflow-hidden border bg-[#FFFFFF] p-1 transition-all ${
                      selectedImageIdx === idx
                        ? 'border-[#C6A66B] ring-1 ring-[#C6A66B]/40'
                        : 'border-[#E9E1D5] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={img.src} alt={img.caption} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Info & Actions */}
          <div className="lg:col-span-5 space-y-7">
            <div className="border-b border-[#E9E1D5] pb-6">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A66B] mb-2">
                {product.subtitle}
              </p>
              <h1 className="font-serif-editorial text-4xl sm:text-5xl text-[#292929] leading-tight">
                {product.name}
              </h1>
              <p className="mt-3 text-sm uppercase tracking-[0.16em] text-[#C6A66B] font-medium">
                {product.priceDisplay}
              </p>
            </div>

            <p className="text-base text-[#292929]/80 leading-relaxed">
              {product.fullDescription}
            </p>

            {/* Size / Option Selector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#292929] font-medium">
                  Available Sizes / Options
                </span>
                <span className="text-xs text-[#292929]/60">Selected: {selectedSize}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`py-2.5 px-3 text-xs border transition-colors ${
                        active
                          ? 'bg-[#292929] text-[#FFFFFF] border-[#292929]'
                          : 'bg-[#FFFFFF] text-[#292929] border-[#E9E1D5] hover:border-[#C6A66B]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => addToCart(product.id, selectedSize, 1)}
                  className="flex-1 inline-flex items-center justify-center gap-2.5 bg-[#292929] text-[#FFFFFF] py-4 px-6 text-[11px] uppercase tracking-[0.22em] hover:bg-[#C6A66B] transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" strokeWidth={1.5} />
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Save to Wishlist"
                  className="w-14 border border-[#292929]/25 bg-[#FFFFFF] flex items-center justify-center hover:border-[#C6A66B] transition-colors"
                >
                  <Heart
                    className={`w-5 h-5 ${wishlisted ? 'fill-[#C6A66B] text-[#C6A66B]' : 'text-[#292929]'}`}
                    strokeWidth={1.5}
                  />
                </button>
              </div>
              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full border border-[#292929] bg-transparent text-[#292929] py-4 px-6 text-[11px] uppercase tracking-[0.22em] hover:bg-[#E9E1D5]/50 transition-colors"
              >
                Buy Now
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#E9E1D5] text-xs text-[#292929]/75">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#C6A66B] shrink-0" strokeWidth={1.5} />
                <span>Authenticity Dossier Included</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Truck className="w-4 h-4 text-[#C6A66B] shrink-0" strokeWidth={1.5} />
                <span>Insured Signature Delivery</span>
              </div>
            </div>

            {/* Accordion: Specifications, Care, Delivery, Returns */}
            <div className="divide-y divide-[#E9E1D5] border-b border-[#E9E1D5]">
              {/* Metal & Gemstone Specifications */}
              <div>
                <button
                  type="button"
                  onClick={() => setOpenSection(openSection === 'specs' ? 'care' : 'specs')}
                  className="w-full py-4 flex items-center justify-between text-left"
                >
                  <span className="text-xs uppercase tracking-[0.2em] font-medium text-[#292929]">
                    Metal &amp; Gemstone Specifications
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#C6A66B] transition-transform ${
                      openSection === 'specs' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openSection === 'specs' && (
                  <dl className="pb-5 space-y-2.5 text-sm">
                    {product.specifications.map((spec) => (
                      <div key={spec.label} className="flex justify-between gap-4">
                        <dt className="text-[#292929]/65">{spec.label}</dt>
                        <dd className="text-[#292929] text-right">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>

              {/* Product Care Information */}
              <div>
                <button
                  type="button"
                  onClick={() => setOpenSection(openSection === 'care' ? 'specs' : 'care')}
                  className="w-full py-4 flex items-center justify-between text-left"
                >
                  <span className="text-xs uppercase tracking-[0.2em] font-medium text-[#292929]">
                    Product Care Information
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#C6A66B] transition-transform ${
                      openSection === 'care' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openSection === 'care' && (
                  <ul className="pb-5 space-y-2 text-sm text-[#292929]/75 list-disc pl-5">
                    {product.careInfo.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Delivery Information */}
              <div>
                <button
                  type="button"
                  onClick={() => setOpenSection(openSection === 'delivery' ? 'specs' : 'delivery')}
                  className="w-full py-4 flex items-center justify-between text-left"
                >
                  <span className="text-xs uppercase tracking-[0.2em] font-medium text-[#292929]">
                    Delivery Information
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#C6A66B] transition-transform ${
                      openSection === 'delivery' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openSection === 'delivery' && (
                  <p className="pb-5 text-sm text-[#292929]/75 leading-relaxed">
                    {product.deliveryInfo}
                  </p>
                )}
              </div>

              {/* Return Policy */}
              <div>
                <button
                  type="button"
                  onClick={() => setOpenSection(openSection === 'returns' ? 'specs' : 'returns')}
                  className="w-full py-4 flex items-center justify-between text-left"
                >
                  <span className="text-xs uppercase tracking-[0.2em] font-medium text-[#292929]">
                    Return Policy
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#C6A66B] transition-transform ${
                      openSection === 'returns' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openSection === 'returns' && (
                  <p className="pb-5 text-sm text-[#292929]/75 leading-relaxed">
                    {product.returnPolicy}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-24 pt-16 border-t border-[#E9E1D5]">
          <div className="text-center mb-12">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A66B] mb-2">
              Complementary Creations
            </p>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl text-[#292929]">
              You May Also Adore
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
