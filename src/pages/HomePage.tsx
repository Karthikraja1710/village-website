import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { GROWER_SPOTLIGHTS } from '../data/growers';
import { CATEGORIES } from '../data/products';
import { 
  ArrowRight, 
  Sparkles, 
  MapPin, 
  Leaf, 
  Truck, 
  CheckCircle2, 
  PhoneCall, 
  ShieldCheck, 
  Heart, 
  Tag, 
  Users, 
  Star, 
  ShoppingBag,
  Building2,
  ChevronRight,
  Sprout
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { 
    products, 
    setActivePage, 
    setSelectedCategoryFilter, 
    setIsAiAssistantOpen, 
    setIsCouponsOpen,
    showToast,
    prototypeSettings
  } = useStore();

  const [activeTab, setActiveTab] = useState<string>('all');
  const [newsletterEmail, setNewsletterEmail] = useState('');

  // Count products for category
  const getCategoryCount = (catId: string) => {
    if (catId === 'all') return products.length;
    return products.filter((p) => p.category === catId).length;
  };

  const handleCategorySelect = (catId: string) => {
    setSelectedCategoryFilter(catId);
    setActivePage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      showToast(
        'Harvest Dispatch Subscribed',
        `Thank you! Seasonal harvest updates will be sent to ${newsletterEmail}.`,
        'success'
      );
      setNewsletterEmail('');
    }
  };

  // Filtered products for homepage showcase
  const displayedProducts = activeTab === 'all'
    ? products.slice(0, 8)
    : products.filter(p => p.category === activeTab).slice(0, 8);

  return (
    <div className="space-y-12 sm:space-y-16 pb-20">
      {/* ========================================================= */}
      {/* 1. CLEAN, WARM, FRIENDLY HERO SECTION                     */}
      {/* (Easy to read, welcoming, not overwhelming)               */}
      {/* ========================================================= */}
      <section className="bg-[#f7f4ed] border-b border-[#e8e2d5] pt-8 pb-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#eef3ef] border border-[#c9d6cb] text-xs font-semibold text-[#1c382b]">
                <span className="w-2 h-2 rounded-full bg-[#2e6844]" />
                <span>Goodness grown close to the earth</span>
              </div>

              <h1 className="font-serif font-extrabold text-3xl sm:text-5xl lg:text-6xl text-[#1c382b] tracking-tight leading-[1.15]">
                Pure Village Harvests,
                <span className="block text-[#bf563b] font-normal italic font-serif mt-1">
                  Delivered Fresh to City Homes.
                </span>
              </h1>

              <p className="text-sm sm:text-base text-[#526f58] leading-relaxed max-w-xl">
                We connect honest smallholder farmers directly with city kitchens. Single-origin turmeric, wood-pressed oils, unheated forest honey, and ancient heritage grains — chemical-free and packed with traditional nutrition.
              </p>

              {/* Simple CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategoryFilter('all');
                    setActivePage('shop');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-6 py-3.5 rounded-xl bg-[#1c382b] hover:bg-[#284c3b] text-white font-serif font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#a3bfa9]" />
                  <span>Shop All Harvest</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActivePage('story');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-5 py-3.5 rounded-xl bg-white hover:bg-[#faf8f4] text-[#1c382b] font-semibold text-sm border border-[#c9d6cb] transition-all cursor-pointer shadow-2xs"
                >
                  Our Village Story
                </button>

                <button
                  type="button"
                  onClick={() => setIsCouponsOpen(true)}
                  className="px-4 py-3.5 rounded-xl bg-[#faeee9] hover:bg-[#f6dfb2] text-[#bf563b] font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-all border border-[#f0cfc5]"
                >
                  <Tag className="w-3.5 h-3.5" />
                  <span>Get ₹100 Off Voucher</span>
                </button>
              </div>

              {/* Simple 3 Key Points */}
              <div className="pt-4 border-t border-[#e2dcce] grid grid-cols-3 gap-3 text-xs text-[#526f58]">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2e6844] shrink-0" />
                  <span>100% Chemical-Free</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-[#2e6844] shrink-0" />
                  <span>24-72h City Delivery</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#2e6844] shrink-0" />
                  <span>78% Direct to Farmers</span>
                </div>
              </div>
            </div>

            {/* Right Clean Visual Showcase */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-md rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-white group">
                <img
                  src="https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80"
                  alt="Traditional Village Harvest"
                  className="w-full aspect-4/3 sm:aspect-square object-cover group-hover:scale-105 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                {/* Simple Bottom Floating Card */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-[#e4dcce] flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#bf563b] block">
                      Single-Origin Meghalaya
                    </span>
                    <h4 className="font-serif font-bold text-sm text-[#1c382b]">
                      Lakadong Turmeric Powder
                    </h4>
                    <span className="text-xs text-[#2e6844] font-bold">
                      ₹320 / 250g
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategoryFilter('spices');
                      setActivePage('shop');
                    }}
                    className="px-3.5 py-2 bg-[#1c382b] text-white text-xs font-semibold rounded-xl hover:bg-[#284c3b] transition-colors cursor-pointer"
                  >
                    View &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. EASY CATEGORY BUBBLES (1-Click Fast Navigation)         */}
      {/* ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto space-y-1 mb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#bf563b]">
            Browse By Harvest
          </span>
          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#1c382b]">
            Explore Village Categories
          </h2>
          <p className="text-xs text-[#526f58]">
            Click any category to view fresh small-batch produce from our partner farms.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {CATEGORIES.filter(c => c.id !== 'all').map((cat) => {
            const count = getCategoryCount(cat.id);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategorySelect(cat.id)}
                className="p-4 sm:p-5 rounded-2xl bg-white border border-[#e4dcce] hover:border-[#2e6844] hover:shadow-md transition-all text-center space-y-2 group cursor-pointer"
              >
                <div className="w-14 h-14 mx-auto rounded-full bg-[#f6f2ea] flex items-center justify-center text-3xl group-hover:scale-110 group-hover:bg-[#eef3ef] transition-all">
                  <span>{cat.icon}</span>
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xs sm:text-sm text-[#1c382b] group-hover:text-[#2e6844] transition-colors line-clamp-1">
                    {cat.label.split('&')[0]}
                  </h3>
                  <span className="text-[11px] text-[#738a78] font-medium block">
                    {count} Products
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. FEATURED PRODUCTS (Easy Browsing & 1-Click Buy)         */}
      {/* ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#e4dcce] pb-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#bf563b]">
              Handpicked Essentials
            </span>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#1c382b] mt-0.5">
              Customer Favorites
            </h2>
          </div>

          {/* Clean Quick Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-[#1c382b] text-white shadow-xs'
                  : 'bg-white text-[#526f58] border border-[#e4dcce] hover:border-[#1c382b]'
              }`}
            >
              All Harvest
            </button>
            <button
              onClick={() => setActiveTab('oils')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'oils'
                  ? 'bg-[#1c382b] text-white shadow-xs'
                  : 'bg-white text-[#526f58] border border-[#e4dcce] hover:border-[#1c382b]'
              }`}
            >
              Cold-Pressed Oils
            </button>
            <button
              onClick={() => setActiveTab('spices')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'spices'
                  ? 'bg-[#1c382b] text-white shadow-xs'
                  : 'bg-white text-[#526f58] border border-[#e4dcce] hover:border-[#1c382b]'
              }`}
            >
              Turmeric &amp; Spices
            </button>
            <button
              onClick={() => setActiveTab('honey')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'honey'
                  ? 'bg-[#1c382b] text-white shadow-xs'
                  : 'bg-white text-[#526f58] border border-[#e4dcce] hover:border-[#1c382b]'
              }`}
            >
              Wild Honey
            </button>
            <button
              onClick={() => setActiveTab('grains')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'grains'
                  ? 'bg-[#1c382b] text-white shadow-xs'
                  : 'bg-white text-[#526f58] border border-[#e4dcce] hover:border-[#1c382b]'
              }`}
            >
              Heritage Rice
            </button>
          </div>
        </div>

        {/* Clean, spacious product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Big Clean "View Full Catalog" button */}
        <div className="text-center pt-4">
          <button
            type="button"
            onClick={() => {
              setSelectedCategoryFilter('all');
              setActivePage('shop');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#1c382b] hover:bg-[#284c3b] text-white font-serif font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            <span>View All {products.length} Products in Shop</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. WHY CHOOSE ROOT & RIVER? (Simple, Honest 3 Pillars)    */}
      {/* ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#f2efe9] rounded-3xl p-8 sm:p-12 border border-[#e2dcce] space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#bf563b]">
              Why Village Food Matters
            </span>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#1c382b]">
              Pure Village Goodness Without Supermarket Compromise
            </h2>
            <p className="text-xs sm:text-sm text-[#526f58]">
              Most city food is bleached, chemically extracted, and sitting in warehouses for months. Here is why our farm-direct model is different:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-[#e4dcce] space-y-3 shadow-2xs">
              <div className="w-12 h-12 rounded-xl bg-[#eef3ef] flex items-center justify-center text-2xl">
                🌱
              </div>
              <h3 className="font-serif font-bold text-base text-[#1c382b]">
                1. 100% Traditional Growing
              </h3>
              <p className="text-xs text-[#526f58] leading-relaxed">
                Ancestral open-pollinated seeds grown with organic compost, spring water, and virgin rain. Zero chemical sprays or artificial wax coatings.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#e4dcce] space-y-3 shadow-2xs">
              <div className="w-12 h-12 rounded-xl bg-[#faeee9] flex items-center justify-center text-2xl">
                🚚
              </div>
              <h3 className="font-serif font-bold text-base text-[#1c382b]">
                2. Direct 24-72h City Delivery
              </h3>
              <p className="text-xs text-[#526f58] leading-relaxed">
                Dispatched straight from rural collection sheds in eco-friendly packaging. Reaches your apartment in Mumbai, Bengaluru, Delhi, or Pune fresh.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#e4dcce] space-y-3 shadow-2xs">
              <div className="w-12 h-12 rounded-xl bg-[#eef3ef] flex items-center justify-center text-2xl">
                🤝
              </div>
              <h3 className="font-serif font-bold text-base text-[#1c382b]">
                3. 78% Fair Pay to Farmers
              </h3>
              <p className="text-xs text-[#526f58] leading-relaxed">
                By bypassing multi-tier wholesale mandis and brokers, smallholder farming families receive fair remuneration that keeps heritage farming alive.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. MEET OUR VILLAGE GROWERS (Simple, Heartwarming)        */}
      {/* ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#e4dcce] pb-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#bf563b]">
              The Hands Behind The Harvest
            </span>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#1c382b] mt-0.5">
              Meet the Village Farmers
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setActivePage('story');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-xs font-bold text-[#1c382b] hover:text-[#bf563b] flex items-center gap-1 cursor-pointer"
          >
            <span>Read All Farmer Stories</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {GROWER_SPOTLIGHTS.map((grower) => (
            <div
              key={grower.id}
              className="bg-white rounded-2xl border border-[#e4dcce] overflow-hidden hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="aspect-4/3 overflow-hidden bg-[#f6f2ea]">
                  <img
                    src={grower.image}
                    alt={grower.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 space-y-1.5">
                  <span className="text-[10px] font-semibold text-[#bf563b] uppercase tracking-wider block">
                    {grower.village}, {grower.state}
                  </span>
                  <h3 className="font-serif font-bold text-base text-[#1c382b]">
                    {grower.name}
                  </h3>
                  <p className="text-xs text-[#526f58]">
                    {grower.specialty}
                  </p>
                  <p className="text-xs text-[#738a78] italic pt-2 border-t border-[#f0ece3] line-clamp-2">
                    &ldquo;{grower.quote}&rdquo;
                  </p>
                </div>
              </div>

              <div className="p-4 pt-0">
                <button
                  type="button"
                  onClick={() => {
                    setActivePage('story');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full py-2 bg-[#f7f5f0] hover:bg-[#eef3ef] text-xs font-semibold text-[#1c382b] rounded-xl transition-colors cursor-pointer text-center"
                >
                  Learn Sourcing Journey
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================= */}
      {/* 6. VERIFIED CITY KITCHEN REVIEWS (Clear & Real)            */}
      {/* ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#bf563b]">
            Loved by City Families
          </span>
          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#1c382b]">
            From Village Farms to Metro Tables
          </h2>
          <p className="text-xs text-[#526f58]">
            See why families across Indian cities love cooking with pure village harvests.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-[#e4dcce] shadow-2xs space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-[#526f58]">
                <span className="font-bold text-[#1c382b]">Bengaluru, Karnataka</span>
                <span className="text-[#bf563b] font-medium">Verified Customer</span>
              </div>
              <p className="text-xs text-[#334237] leading-relaxed italic">
                &ldquo;Getting authentic wood-pressed coconut oil in Bengaluru was impossible. Store oils are chemically processed. Root &amp; River brought true village freshness right into our apartment.&rdquo;
              </p>
            </div>
            <div className="pt-3 border-t border-[#f0ece3] flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#1c382b] text-white flex items-center justify-center font-bold text-xs">
                M
              </div>
              <div>
                <span className="font-bold text-xs text-[#1c382b] block">Meera S.</span>
                <span className="text-[10px] text-[#738a78]">Indiranagar &bull; 5 Orders</span>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#e4dcce] shadow-2xs space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-[#526f58]">
                <span className="font-bold text-[#1c382b]">Mumbai, Maharashtra</span>
                <span className="text-[#bf563b] font-medium">Verified Customer</span>
              </div>
              <p className="text-xs text-[#334237] leading-relaxed italic">
                &ldquo;My mother immediately recognized the golden color and earthy aroma of the Lakadong turmeric. It tastes exactly like the turmeric we used to get from our ancestral village.&rdquo;
              </p>
            </div>
            <div className="pt-3 border-t border-[#f0ece3] flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#bf563b] text-white flex items-center justify-center font-bold text-xs">
                P
              </div>
              <div>
                <span className="font-bold text-xs text-[#1c382b] block">Priya Kulkarni</span>
                <span className="text-[10px] text-[#738a78]">Bandra West &bull; Regular Buyer</span>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#e4dcce] shadow-2xs space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-[#526f58]">
                <span className="font-bold text-[#1c382b]">Delhi NCR</span>
                <span className="text-[#bf563b] font-medium">Verified Customer</span>
              </div>
              <p className="text-xs text-[#334237] leading-relaxed italic">
                &ldquo;We wanted clean unpolished rice and real raw honey for our children. The Gobindobhog rice fragrant aroma filled the whole house. Highly recommended for city homes.&rdquo;
              </p>
            </div>
            <div className="pt-3 border-t border-[#f0ece3] flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#2e6844] text-white flex items-center justify-center font-bold text-xs">
                K
              </div>
              <div>
                <span className="font-bold text-xs text-[#1c382b] block">Kabir Mehta</span>
                <span className="text-[10px] text-[#738a78]">Vasant Kunj &bull; 3 Orders</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 7. NEED HELP ORDERING? (Simple, Friendly Support)         */}
      {/* ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#1c382b] text-white p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1.5 text-center sm:text-left">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#a3bfa9] block">
              Easy Ordering Assistance
            </span>
            <h3 className="font-serif font-bold text-xl sm:text-2xl text-white">
              Prefer to order over phone or have questions?
            </h3>
            <p className="text-xs text-[#c9d6cb] max-w-lg">
              Our village team is available to assist you with order placements, delivery schedules, and recipe tips.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`tel:${prototypeSettings.phone}`}
              className="px-5 py-3 rounded-xl bg-white text-[#1c382b] font-serif font-bold text-xs flex items-center gap-2 hover:bg-[#ece3d3] transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-[#2e6844]" />
              <span>Call: {prototypeSettings.phone}</span>
            </a>

            <button
              type="button"
              onClick={() => setIsAiAssistantOpen(true)}
              className="px-4 py-3 rounded-xl bg-[#264a39] hover:bg-[#335d48] text-white text-xs font-semibold border border-[#3d7054] flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#bf563b]" />
              <span>Ask AI Guide</span>
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 8. SIMPLE NEWSLETTER DISPATCH                             */}
      {/* ========================================================= */}
      <section className="max-w-xl mx-auto px-4 text-center space-y-3">
        <h3 className="font-serif font-bold text-xl text-[#1c382b]">
          Receive the Seasonal Harvest Dispatch
        </h3>
        <p className="text-xs text-[#526f58]">
          Get notified when fresh turmeric is milled, raw honey is gathered, or fragrant rice is ready for dispatch.
        </p>

        <form onSubmit={handleNewsletterSubmit} className="flex gap-2 pt-1">
          <input
            type="email"
            required
            placeholder="Enter your email address"
            value={newsletterEmail}
            onChange={(e) => setNewsletterEmail(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-xl border border-[#c9d6cb] bg-white text-xs text-[#1c382b] focus:outline-none focus:ring-2 focus:ring-[#1c382b]"
          />
          <button
            type="submit"
            className="px-5 py-2.5 bg-[#1c382b] text-white text-xs font-semibold rounded-xl hover:bg-[#284c3b] transition-colors cursor-pointer shrink-0"
          >
            Subscribe
          </button>
        </form>
        <span className="text-[11px] text-[#8aa18e] block">
          No spam. Pure seasonal harvest updates only.
        </span>
      </section>
    </div>
  );
};
