import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const StoryPage: React.FC = () => (
  <div className="bg-[#F7F5F0] pt-28 pb-24">
    <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-12 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A66B]">Our Story</p>
        <h1 className="font-serif-editorial text-4xl sm:text-6xl text-[#292929]">
          Elegance, Beyond Time.
        </h1>
        <p className="text-base sm:text-lg text-[#292929]/75 leading-relaxed">
          AURELLE was conceived with a singular devotion: to create fine jewellery where serene gemstone character meets architectural poise.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center bg-[#FFFFFF] border border-[#E9E1D5] p-8 sm:p-12">
        <img
          src={`${import.meta.env.BASE_URL}images/aquamarine-halo-ring.jpg`}
          alt="AURELLE Signature Aquamarine Halo Ring"
          className="w-full aspect-square object-cover border border-[#E9E1D5]"
        />
        <div className="space-y-5">
          <h2 className="font-serif-editorial text-3xl text-[#292929]">
            A Philosophy of Enduring Grace
          </h2>
          <p className="text-sm sm:text-base text-[#292929]/75 leading-relaxed">
            Every AURELLE piece is guided by restraint, proportion, and light. Rather than chasing fleeting trends, we focus on timeless silhouettes—led by our signature Aquamarine Halo Ring—that honour life&apos;s most meaningful commitments and celebrations.
          </p>
          <Link
            to="/collections"
            className="inline-flex items-center gap-2 bg-[#292929] text-[#FFFFFF] px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] hover:bg-[#C6A66B] transition-colors"
          >
            Explore the Collection <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  </div>
);

export const CraftsmanshipPage: React.FC = () => (
  <div className="bg-[#F7F5F0] pt-28 pb-24">
    <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A66B]">Atelier &amp; Savoir-Faire</p>
        <h1 className="font-serif-editorial text-4xl sm:text-6xl text-[#292929]">
          Craftsmanship in Every Detail.
        </h1>
        <p className="text-base text-[#292929]/75 leading-relaxed">
          From gemstone selection to final hand-polishing, each AURELLE creation is shaped with patience and precision.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-[#FFFFFF] border border-[#E9E1D5] overflow-hidden">
          <img
            src={`${import.meta.env.BASE_URL}images/gemstones-macro.jpg`}
            alt="Gemstone Selection"
            className="w-full aspect-[4/3] object-cover"
          />
          <div className="p-8 space-y-3">
            <h2 className="font-serif-editorial text-2xl text-[#292929]">
              Gemstone Selection
            </h2>
            <p className="text-sm text-[#292929]/75 leading-relaxed">
              Stones are evaluated individually for optical harmony, cut symmetry, and serene natural colour before entering the atelier.
            </p>
          </div>
        </div>
        <div className="bg-[#FFFFFF] border border-[#E9E1D5] overflow-hidden">
          <img
            src={`${import.meta.env.BASE_URL}images/craftsmanship-macro.jpg`}
            alt="Fine Setting & Finishing"
            className="w-full aspect-[4/3] object-cover"
          />
          <div className="p-8 space-y-3">
            <h2 className="font-serif-editorial text-2xl text-[#292929]">
              Precision Setting &amp; Finishing
            </h2>
            <p className="text-sm text-[#292929]/75 leading-relaxed">
              Delicate halos, split pavé bands, and balanced galleries are inspected under magnification so every facet rests securely and catches the light.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const ContactPage: React.FC = () => {
  const { showToast } = useStore();
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    showToast('Your message has been received by the AURELLE Concierge.');
  };

  return (
    <div className="bg-[#F7F5F0] pt-28 pb-24">
      <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A66B] mb-2">
            Private Concierge
          </p>
          <h1 className="font-serif-editorial text-4xl sm:text-5xl text-[#292929]">
            Contact AURELLE
          </h1>
          <p className="mt-3 text-sm text-[#292929]/75">
            Inquire about sizing, gemstone availability, or private appointments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 bg-[#FFFFFF] border border-[#E9E1D5] p-8 space-y-6">
            <h2 className="font-serif-editorial text-2xl text-[#292929]">Client Services</h2>
            <div className="space-y-4 text-sm text-[#292929]/80">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#C6A66B] mt-1" />
                <div>
                  <p className="font-medium text-[#292929]">Concierge Email</p>
                  <p>concierge@aurelle-jewellery.example</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#C6A66B] mt-1" />
                <div>
                  <p className="font-medium text-[#292929]">Private Line</p>
                  <p>[Telephone Placeholder]</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C6A66B] mt-1" />
                <div>
                  <p className="font-medium text-[#292929]">Maison Salon</p>
                  <p>[Boutique Address Placeholder]</p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 bg-[#FFFFFF] border border-[#E9E1D5] p-8">
            {sent ? (
              <div className="text-center py-12 space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[#C6A66B] mx-auto" strokeWidth={1.4} />
                <h2 className="font-serif-editorial text-3xl text-[#292929]">Thank You</h2>
                <p className="text-sm text-[#292929]/75">
                  An AURELLE specialist will respond to your inquiry shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#292929]/75 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full border border-[#E9E1D5] px-4 py-3 text-sm focus:outline-none focus:border-[#C6A66B]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#292929]/75 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full border border-[#E9E1D5] px-4 py-3 text-sm focus:outline-none focus:border-[#C6A66B]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#292929]/75 mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    className="w-full border border-[#E9E1D5] px-4 py-3 text-sm focus:outline-none focus:border-[#C6A66B]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#292929] text-[#FFFFFF] py-3.5 text-[11px] uppercase tracking-[0.22em] hover:bg-[#C6A66B] transition-colors"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const CarePage: React.FC = () => (
  <div className="bg-[#F7F5F0] pt-28 pb-24">
    <div className="mx-auto max-w-4xl px-6 sm:px-8 space-y-12">
      <div className="text-center">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A66B] mb-2">
          Customer Care
        </p>
        <h1 className="font-serif-editorial text-4xl sm:text-5xl text-[#292929]">
          Policies &amp; Jewellery Care
        </h1>
      </div>

      {[
        {
          id: 'shipping',
          title: 'Shipping Information',
          body: 'All AURELLE creations are dispatched via insured courier in signature presentation packaging. [Exact transit times and regional coverage placeholder.]',
        },
        {
          id: 'returns',
          title: 'Returns & Exchanges',
          body: 'Unworn pieces in original condition with all accompanying documentation may be returned or exchanged. [Exact return window and terms placeholder.]',
        },
        {
          id: 'jewellery-care',
          title: 'Jewellery Care',
          body: 'Store each piece individually in its lined AURELLE box. Clean gently with lukewarm water and a soft cloth; avoid ultrasonic cleaners for delicate gemstone settings unless advised by a specialist.',
        },
        {
          id: 'faqs',
          title: 'Frequently Asked Questions',
          body: 'For ring sizing guidance, custom inquiries, or authenticity documentation, please contact our Private Concierge.',
        },
        {
          id: 'privacy',
          title: 'Privacy Policy',
          body: 'AURELLE respects client confidentiality. Personal details provided during account creation or checkout are used strictly to fulfil your concierge experience. [Full legal policy placeholder.]',
        },
        {
          id: 'terms',
          title: 'Terms & Conditions',
          body: 'All product specifications, pricing placeholders, and availability are subject to final confirmation upon order review. [Full terms placeholder.]',
        },
      ].map((sec) => (
        <section
          key={sec.id}
          id={sec.id}
          className="bg-[#FFFFFF] border border-[#E9E1D5] p-8 space-y-3 scroll-mt-28"
        >
          <h2 className="font-serif-editorial text-2xl text-[#292929]">{sec.title}</h2>
          <p className="text-sm text-[#292929]/75 leading-relaxed">{sec.body}</p>
        </section>
      ))}
    </div>
  </div>
);
