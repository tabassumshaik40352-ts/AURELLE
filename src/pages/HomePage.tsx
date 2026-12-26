import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Diamond,
  Gem,
  Lock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  COLLECTION_FILTERS,
  CollectionCategory,
  PRODUCTS,
  SOCIAL_PROOF_PLACEHOLDERS,
} from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { ScrollReveal } from '../components/ScrollReveal';

export const HomePage: React.FC = () => {
  const [activeCollection, setActiveCollection] = useState<CollectionCategory>('All');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredProducts =
    activeCollection === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.categories.includes(activeCollection));

  const parallaxOffset = Math.min(scrollY * 0.08, 32);

  return (
    <div className="bg-[#F7F5F0] text-[#292929]">
      {/* 1. HERO SECTION – SIGNATURE AQUAMARINE RING */}
      <section className="relative min-h-[92vh] lg:min-h-screen flex items-center pt-24 pb-16 lg:py-24 overflow-hidden bg-[#F7F5F0]">
        {/* Subtle ambient radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 w-[620px] h-[620px] rounded-full bg-[#A9D9E8]/18 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-24 w-[480px] h-[480px] rounded-full bg-[#E9E1D5]/60 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Editorial Copy */}
            <div className="lg:col-span-6 space-y-7 text-center lg:text-left order-2 lg:order-1">
              <div className="animate-fade-up inline-flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#C6A66B] hidden sm:inline-block" />
                <span className="text-[11px] uppercase tracking-[0.32em] text-[#C6A66B] font-medium">
                  THE AQUAMARINE COLLECTION
                </span>
              </div>

              <h1 className="animate-fade-up-delay-1 font-serif-editorial text-4xl sm:text-5xl lg:text-[4.25rem] font-normal leading-[1.08] tracking-tight text-[#292929]">
                Elegance, Captured in Every Detail.
              </h1>

              <p className="animate-fade-up-delay-2 text-base sm:text-lg text-[#292929]/75 leading-relaxed max-w-xl mx-auto lg:mx-0 font-light">
                Discover timeless fine jewellery where extraordinary gemstones meet exceptional design. AURELLE celebrates beauty that lasts beyond time.
              </p>

              <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <a
                  href="#signature-collection"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#292929] text-[#FFFFFF] px-8 py-4 text-[11px] uppercase tracking-[0.24em] hover:bg-[#C6A66B] transition-colors duration-300"
                >
                  EXPLORE THE COLLECTION
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <Link
                  to="/story"
                  className="w-full sm:w-auto inline-flex items-center justify-center border border-[#292929]/30 px-8 py-4 text-[11px] uppercase tracking-[0.24em] text-[#292929] hover:border-[#C6A66B] hover:text-[#C6A66B] transition-colors duration-300"
                >
                  DISCOVER OUR STORY
                </Link>
              </div>
            </div>

            {/* Hero Product Image — Exact Uploaded Aquamarine Halo Ring */}
            <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center">
              <div
                style={{ transform: `translateY(${parallaxOffset}px)` }}
                className="relative w-full max-w-lg lg:max-w-xl transition-transform duration-150 ease-out"
              >
                <div className="relative p-3 sm:p-4 bg-[#FFFFFF] border border-[#E9E1D5] shadow-[0_24px_60px_rgba(41,41,41,0.08)]">
                  <div className="overflow-hidden aspect-square">
                    <img
                      src={`${import.meta.env.BASE_URL}images/aquamarine-halo-ring.jpg`}
                      alt="AURELLE Signature Aquamarine Cushion-Cut Diamond Halo Ring"
                      className="w-full h-full object-cover animate-image-reveal"
                    />
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-[#E9E1D5]/80 flex items-center justify-between px-1">
                    <span className="font-serif-editorial text-lg text-[#292929]">
                      Aquamarine Halo Ring
                    </span>
                    <Link
                      to="/product/aquamarine-halo-ring"
                      className="text-[10px] uppercase tracking-[0.22em] text-[#C6A66B] hover:text-[#292929] transition-colors inline-flex items-center gap-1.5"
                    >
                      View Piece <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SOCIAL PROOF SECTION */}
      <section className="py-20 lg:py-28 bg-[#FFFFFF] border-y border-[#E9E1D5]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A66B] mb-3">
                Client Trust &amp; Assurance
              </p>
              <h2 className="font-serif-editorial text-3xl sm:text-5xl text-[#292929]">
                Beauty That Speaks for Itself.
              </h2>
              <p className="mt-4 text-sm text-[#292929]/65 leading-relaxed">
                Every AURELLE creation is presented with transparent documentation. Below are reserved placeholders for verified client testimonials upon collection release.
              </p>
            </div>
          </ScrollReveal>

          {/* Clearly Labelled Testimonial Placeholders */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-14">
            {SOCIAL_PROOF_PLACEHOLDERS.map((item, idx) => (
              <ScrollReveal key={item.id} delayMs={idx * 100}>
                <div className="h-full bg-[#F7F5F0] border border-[#E9E1D5] p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 bg-[#FFFFFF] border border-[#C6A66B]/40 text-[#C6A66B]">
                        {item.status}
                      </span>
                      <Sparkles className="w-4 h-4 text-[#C6A66B]" strokeWidth={1.3} />
                    </div>
                    <p className="font-serif-editorial italic text-xl text-[#292929]/85 leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#E9E1D5]">
                    <p className="text-xs font-medium text-[#292929]">{item.author}</p>
                    <p className="text-[11px] text-[#292929]/60 mt-0.5">{item.piece}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Quality, Authenticity & Secure Shopping Indicators */}
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-[#E9E1D5]">
              <div className="flex items-start gap-4 p-4">
                <Gem className="w-5 h-5 text-[#C6A66B] shrink-0 mt-0.5" strokeWidth={1.4} />
                <div>
                  <h3 className="text-xs uppercase tracking-[0.2em] font-medium text-[#292929]">
                    Jewellery Quality Information
                  </h3>
                  <p className="text-sm text-[#292929]/70 mt-1.5 leading-relaxed">
                    Each piece is inspected for proportion, setting security, and finish. Detailed material specifications are provided per creation.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4">
                <ShieldCheck className="w-5 h-5 text-[#C6A66B] shrink-0 mt-0.5" strokeWidth={1.4} />
                <div>
                  <h3 className="text-xs uppercase tracking-[0.2em] font-medium text-[#292929]">
                    Authenticity Assurance
                  </h3>
                  <p className="text-sm text-[#292929]/70 mt-1.5 leading-relaxed">
                    Delivered with an official AURELLE authenticity dossier. Independent certification details are listed where applicable.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4">
                <Lock className="w-5 h-5 text-[#C6A66B] shrink-0 mt-0.5" strokeWidth={1.4} />
                <div>
                  <h3 className="text-xs uppercase tracking-[0.2em] font-medium text-[#292929]">
                    Secure Shopping &amp; Insured Delivery
                  </h3>
                  <p className="text-sm text-[#292929]/70 mt-1.5 leading-relaxed">
                    Encrypted checkout, private client concierge support, and insured courier delivery in signature AURELLE packaging.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. BENEFITS SECTION */}
      <section className="py-20 lg:py-28 bg-[#F7F5F0]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A66B] mb-3">
                The Maison Standard
              </p>
              <h2 className="font-serif-editorial text-3xl sm:text-5xl text-[#292929]">
                The Art of Timeless Elegance.
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {[
              {
                num: '01',
                title: 'EXCEPTIONAL GEMSTONES',
                desc: 'We celebrate the natural character, clarity, and serene brilliance of carefully selected gemstones, chosen for how they capture and reflect light.',
                img: `${import.meta.env.BASE_URL}images/gemstones-macro.jpg`,
                alt: 'Macro study of faceted aquamarine and diamond gemstones',
              },
              {
                num: '02',
                title: 'REFINED DESIGN',
                desc: 'Every silhouette is guided by balanced proportions, graceful lines, and an understated femininity that feels effortless across generations.',
                img: `${import.meta.env.BASE_URL}images/oval-solitaire-ring.jpg`,
                alt: 'Refined oval solitaire ring silhouette',
              },
              {
                num: '03',
                title: 'DETAILED CRAFTSMANSHIP',
                desc: 'From micro-pavé settings to mirror-finished bands, each creation is shaped with meticulous attention to detail and enduring structural poise.',
                img: `${import.meta.env.BASE_URL}images/craftsmanship-macro.jpg`,
                alt: 'Master jeweller inspecting fine diamond ring setting',
              },
              {
                num: '04',
                title: 'TIMELESS BEAUTY',
                desc: 'Designed not for fleeting seasons, but to become a cherished heirloom woven into your life’s most meaningful chapters.',
                img: `${import.meta.env.BASE_URL}images/aquamarine-halo-ring.jpg`,
                alt: 'Timeless Aquamarine Halo Ring',
              },
            ].map((feat, idx) => (
              <ScrollReveal key={feat.num} delayMs={idx * 90}>
                <div className="group bg-[#FFFFFF] border border-[#E9E1D5] overflow-hidden flex flex-col sm:flex-row h-full">
                  <div className="sm:w-2/5 aspect-[4/3] sm:aspect-auto overflow-hidden bg-[#E9E1D5]/40 shrink-0">
                    <img
                      src={feat.img}
                      alt={feat.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-7 sm:p-8 flex flex-col justify-center">
                    <span className="text-[11px] tracking-[0.26em] text-[#C6A66B] font-medium mb-2">
                      FEATURE {feat.num}
                    </span>
                    <h3 className="font-serif-editorial text-2xl text-[#292929] tracking-wide mb-3">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-[#292929]/75 leading-relaxed">{feat.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. USE CASES AND PERSONAS */}
      <section className="py-20 lg:py-28 bg-[#E9E1D5]/45 border-y border-[#E9E1D5]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A66B] mb-3">
                Occasions &amp; Milestones
              </p>
              <h2 className="font-serif-editorial text-3xl sm:text-5xl text-[#292929]">
                Made for Your Most Precious Moments.
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'LOVE & ENGAGEMENT',
                desc: 'Elegant jewellery for meaningful commitments and unforgettable moments.',
                img: `${import.meta.env.BASE_URL}images/aquamarine-halo-ring.jpg`,
                to: '/collections?category=Elegant%20Rings',
              },
              {
                title: 'ANNIVERSARIES & CELEBRATIONS',
                desc: 'Celebrate special milestones with timeless fine jewellery.',
                img: `${import.meta.env.BASE_URL}images/pave-tennis-bracelet.jpg`,
                to: '/collections?category=Diamond%20Collection',
              },
              {
                title: 'THOUGHTFUL GIFTING',
                desc: 'Discover beautiful pieces that make meaningful gifts.',
                img: `${import.meta.env.BASE_URL}images/aquamarine-pendant.jpg`,
                to: '/collections?category=Timeless%20Necklaces',
              },
            ].map((card, idx) => (
              <ScrollReveal key={card.title} delayMs={idx * 100}>
                <div className="group bg-[#FFFFFF] border border-[#E9E1D5] flex flex-col h-full overflow-hidden">
                  <div className="aspect-[4/3] overflow-hidden bg-[#F7F5F0]">
                    <img
                      src={card.img}
                      alt={card.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-8 flex-1 flex flex-col text-center">
                    <h3 className="font-serif-editorial text-2xl text-[#292929] tracking-wide mb-3">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#292929]/75 leading-relaxed mb-6 flex-1">
                      {card.desc}
                    </p>
                    <div>
                      <Link
                        to={card.to}
                        className="inline-flex items-center gap-2 border border-[#292929] px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-[#292929] hover:bg-[#292929] hover:text-[#FFFFFF] transition-colors"
                      >
                        Explore Collection
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section className="py-20 lg:py-28 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A66B] mb-3">
                The AURELLE Experience
              </p>
              <h2 className="font-serif-editorial text-3xl sm:text-5xl text-[#292929]">
                Your Journey to Something Extraordinary.
              </h2>
            </div>
          </ScrollReveal>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {/* Thin connecting line on desktop */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-10 left-[18%] right-[18%] h-[1px] bg-[#C6A66B]/40"
            />

            {[
              {
                step: 'STEP 1',
                title: 'DISCOVER',
                desc: 'Explore the AURELLE jewellery collections and discover your favourite pieces.',
                Icon: Compass,
              },
              {
                step: 'STEP 2',
                title: 'SELECT',
                desc: 'Choose your preferred jewellery, available size and product options.',
                Icon: Diamond,
              },
              {
                step: 'STEP 3',
                title: 'EXPERIENCE',
                desc: 'Complete your purchase through a secure checkout and enjoy your AURELLE experience.',
                Icon: Sparkles,
              },
            ].map(({ step, title, desc, Icon }, idx) => (
              <ScrollReveal key={step} delayMs={idx * 110}>
                <div className="relative flex flex-col items-center text-center px-4">
                  <div className="relative z-10 w-20 h-20 rounded-full bg-[#F7F5F0] border border-[#C6A66B]/60 flex items-center justify-center mb-6 shadow-sm">
                    <Icon className="w-7 h-7 text-[#C6A66B]" strokeWidth={1.3} />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.28em] text-[#C6A66B] font-medium mb-2">
                    {step}
                  </span>
                  <h3 className="font-serif-editorial text-2xl text-[#292929] tracking-wide mb-3">
                    {title}
                  </h3>
                  <p className="text-sm text-[#292929]/75 leading-relaxed max-w-xs">{desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SIGNATURE COLLECTION */}
      <section id="signature-collection" className="py-20 lg:py-28 bg-[#F7F5F0] border-t border-[#E9E1D5]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A66B] mb-3">
                  Curated Fine Jewellery
                </p>
                <h2 className="font-serif-editorial text-3xl sm:text-5xl text-[#292929]">
                  The Signature Collection
                </h2>
              </div>
              <Link
                to="/collections"
                className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#292929] hover:text-[#C6A66B] transition-colors"
              >
                View Full Catalogue <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </ScrollReveal>

          {/* Collection Filter Pills */}
          <div className="flex flex-wrap gap-2.5 mb-10">
            {COLLECTION_FILTERS.map((category) => {
              const active = activeCollection === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCollection(category)}
                  className={`px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors border ${
                    active
                      ? 'bg-[#292929] text-[#FFFFFF] border-[#292929]'
                      : 'bg-[#FFFFFF] text-[#292929]/80 border-[#E9E1D5] hover:border-[#C6A66B]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. FINAL CALL TO ACTION */}
      <section className="py-20 lg:py-28 bg-[#F7F5F0] border-t border-[#E9E1D5]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="bg-[#FFFFFF] border border-[#C6A66B]/35 p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden border border-[#E9E1D5] bg-[#F7F5F0]">
                <img
                  src={`${import.meta.env.BASE_URL}images/aquamarine-halo-ring.jpg`}
                  alt="AURELLE Aquamarine Halo Ring Editorial Composition"
                  className="w-full h-full object-cover aspect-square"
                />
              </div>
            </div>
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#C6A66B]">
                Elegance, Beyond Time.
              </p>
              <h2 className="font-serif-editorial text-3xl sm:text-5xl text-[#292929] leading-[1.12]">
                Some Things Are Forever. So Is Elegance.
              </h2>
              <p className="text-base text-[#292929]/75 leading-relaxed max-w-lg mx-auto lg:mx-0">
                Discover jewellery that captures your most beautiful moments and keeps their brilliance alive.
              </p>
              <div className="pt-2">
                <Link
                  to="/collections"
                  className="inline-flex items-center gap-3 bg-[#292929] text-[#FFFFFF] px-9 py-4 text-[11px] uppercase tracking-[0.24em] hover:bg-[#C6A66B] transition-colors duration-300"
                >
                  EXPLORE AURELLE
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
