import React, { useState } from 'react';
import { 
  VILLAGE_CULTIVATION_ITEMS, 
  VillageCultivationItem 
} from '../data/villageCultivation';
import { useStore } from '../context/StoreContext';
import { 
  Sprout, 
  Leaf, 
  Sparkles, 
  MapPin, 
  Info, 
  CheckCircle2, 
  ShieldAlert, 
  ArrowRight, 
  X, 
  PackageCheck, 
  Sun, 
  Droplets, 
  Clock, 
  ShoppingBag,
  ExternalLink,
  Layers,
  ThermometerSnowflake,
  HeartHandshake
} from 'lucide-react';

export const VillageCultivationShowcase: React.FC = () => {
  const { openProductDetails, addToCart, showToast, setActivePage } = useStore();
  const [activeFilter, setActiveFilter] = useState<'all' | 'medical_herbs_planting' | 'ungettable_plants' | 'cultivation_technique'>('all');
  const [selectedItem, setSelectedItem] = useState<VillageCultivationItem | null>(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number>(0);

  const filteredItems = activeFilter === 'all'
    ? VILLAGE_CULTIVATION_ITEMS
    : VILLAGE_CULTIVATION_ITEMS.filter((item) => item.category === activeFilter);

  const handleOpenModal = (item: VillageCultivationItem) => {
    setSelectedItem(item);
    setActiveGalleryIndex(0);
  };

  const handleShopProduct = (item: VillageCultivationItem) => {
    if (item.relatedProductId) {
      openProductDetails(item.relatedProductId);
    } else {
      setActivePage('shop');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section className="space-y-10 py-6">
      {/* Header with Village Vibe */}
      <div className="space-y-4 max-w-4xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eef3ef] text-[#1c382b] text-xs font-semibold border border-[#d6e2d8]">
          <Sprout className="w-4 h-4 text-[#436e4f] animate-pulse" />
          <span>Living Village Soil &amp; Rare Flora Sanctuary</span>
        </div>
        <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-[#1c382b] leading-tight">
          Village Medicinal Herb Cultivation &amp; <span className="text-[#bf563b] italic">“Ungettable”</span> Native Plants
        </h2>
        <p className="text-sm sm:text-base text-[#526f58] leading-relaxed">
          Witness authentic village cultivation: hands planting sacred herbal seedlings into red loam, ancient climbers clambering along dry-stone fences, and elusive heritage plants you cannot find in city supermarkets—cultivated naturally and delivered while their vitality is alive.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3 border-b border-[#e4dcce] pb-4">
        <button
          onClick={() => setActiveFilter('all')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
            activeFilter === 'all'
              ? 'bg-[#1c382b] text-[#fbf9f4] shadow-md shadow-[#1c382b]/20 scale-102'
              : 'bg-[#fffdfa] text-[#526f58] border border-[#e4dcce] hover:border-[#8aa18e] hover:text-[#1c382b]'
          }`}
        >
          All Cultivations ({VILLAGE_CULTIVATION_ITEMS.length})
        </button>
        <button
          onClick={() => setActiveFilter('ungettable_plants')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
            activeFilter === 'ungettable_plants'
              ? 'bg-[#bf563b] text-white shadow-md shadow-[#bf563b]/20 scale-102'
              : 'bg-[#fffdfa] text-[#526f58] border border-[#e4dcce] hover:border-[#bf563b] hover:text-[#bf563b]'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>“Ungettable” Rare Plants (5)</span>
        </button>
        <button
          onClick={() => setActiveFilter('medical_herbs_planting')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
            activeFilter === 'medical_herbs_planting'
              ? 'bg-[#29543b] text-white shadow-md shadow-[#29543b]/20 scale-102'
              : 'bg-[#fffdfa] text-[#526f58] border border-[#e4dcce] hover:border-[#8aa18e] hover:text-[#1c382b]'
          }`}
        >
          <Sprout className="w-3.5 h-3.5 text-emerald-300" />
          <span>Medical Herbs Planting (4)</span>
        </button>
        <button
          onClick={() => setActiveFilter('cultivation_technique')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
            activeFilter === 'cultivation_technique'
              ? 'bg-[#645037] text-white shadow-md scale-102'
              : 'bg-[#fffdfa] text-[#526f58] border border-[#e4dcce] hover:border-[#8aa18e] hover:text-[#1c382b]'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Living Soil Techniques (1)</span>
        </button>
      </div>

      {/* Grid of Cultivation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="group rounded-3xl bg-[#fffdfa] border border-[#e4dcce] hover:border-[#4a7757] hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
          >
            {/* Image with Badges */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#eef3ef]">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

              {/* Top Badges */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold shadow-sm backdrop-blur-md ${
                  item.category === 'ungettable_plants'
                    ? 'bg-[#bf563b]/90 text-white border border-white/20'
                    : 'bg-[#1c382b]/90 text-white border border-white/20'
                }`}>
                  {item.badge}
                </span>

                {item.isLiveSaplingAvailable && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500 text-white flex items-center gap-1 shadow-sm">
                    <Sprout className="w-3 h-3" />
                    Living Sapling
                  </span>
                )}
              </div>

              {/* Bottom Image Overlay: Botanical names */}
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <p className="text-[11px] text-emerald-200 font-mono italic">
                  {item.scientificName}
                </p>
                <p className="text-xs font-semibold text-white/90">
                  {item.localNames.tamil} &bull; {item.localNames.hindi}
                </p>
              </div>
            </div>

            {/* Card Body */}
            <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-1.5 text-xs text-[#526f58]">
                  <MapPin className="w-3.5 h-3.5 text-[#bf563b] shrink-0" />
                  <span className="truncate">{item.villageLocation}</span>
                </div>

                <h3 className="font-serif font-bold text-xl text-[#1c382b] group-hover:text-[#255237] transition-colors leading-snug">
                  {item.title}
                </h3>

                {/* "Why You Can't Get It In City Stores" Callout */}
                <div className="p-3 rounded-xl bg-[#faeee9] border border-[#f0cfc5] text-xs text-[#8f3620] space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-[#a7452d]">
                    <Sparkles className="w-3.5 h-3.5 text-[#bf563b]" />
                    <span>Why it's ungettable in cities:</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-[#7a2b16]">
                    {item.rarityReason}
                  </p>
                </div>

                {/* Cultivation Snippet */}
                <div className="text-xs text-[#3b4c40] space-y-1">
                  <span className="font-semibold text-[#1c382b] block">Village Soil &amp; Cultivation:</span>
                  <p className="text-[11px] text-[#526f58] line-clamp-2 leading-relaxed">
                    {item.cultivationDetails}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-[#f0ece3] space-y-2">
                <button
                  onClick={() => handleOpenModal(item)}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-[#eef3ef] text-[#1c382b] hover:bg-[#dce7de] transition-colors flex items-center justify-center gap-1.5"
                >
                  <Info className="w-3.5 h-3.5 text-[#436e4f]" />
                  <span>Inspect Cultivation &amp; Planting Guide</span>
                </button>

                {item.relatedProductId && (
                  <button
                    onClick={() => handleShopProduct(item)}
                    className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-[#1c382b] text-[#fbf9f4] hover:bg-[#284f3d] transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 text-emerald-300" />
                    <span>View Fresh Harvest / Sapling in Shop</span>
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Express Cold-Chain Delivery Guarantee Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#173023] via-[#1c382b] to-[#12241b] text-white p-6 sm:p-8 border border-[#2b543d] relative overflow-hidden shadow-lg">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 bg-[radial-gradient(#8aa18e_2px,transparent_2px)] [background-size:16px_16px] pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/60 text-emerald-300 text-xs font-semibold border border-emerald-700/50">
              <ThermometerSnowflake className="w-3.5 h-3.5" />
              <span>Village-to-City Freshness Guarantee</span>
            </div>
            <h3 className="font-serif font-bold text-2xl sm:text-3xl leading-snug">
              How We Deliver Fragile Village Herbs to City &amp; Foreign Homes
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed max-w-2xl">
              Unlike industrial supermarkets that gas or irradiate vegetables, our village growers harvest wild Pirandai, Mudakathan, and living Gotu Kola at 5:00 AM. They are gently wrapped in aerated damp leaf wraps with non-toxic chill pads, ensuring they arrive on your doorstep vibrant, aromatic, and alive.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center gap-3">
              <PackageCheck className="w-6 h-6 text-emerald-300 shrink-0" />
              <div className="text-xs">
                <span className="font-semibold block text-white">Banana-Leaf Aerated Wraps</span>
                <span className="text-white/70 text-[11px]">Locks natural humidity without plastic rot</span>
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center gap-3">
              <Clock className="w-6 h-6 text-amber-300 shrink-0" />
              <div className="text-xs">
                <span className="font-semibold block text-white">48-Hr Direct Farm Dispatch</span>
                <span className="text-white/70 text-[11px]">From rural soils directly to metropolitan kitchens</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Modal for Planting Guide & Botanical Lore */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div 
            className="bg-[#fffdfa] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-[#e4dcce] shadow-2xl relative flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-20 bg-[#fffdfa]/95 backdrop-blur-md px-6 py-4 border-b border-[#e4dcce] flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#bf563b]">
                  {selectedItem.categoryLabel} &bull; {selectedItem.villageLocation}
                </span>
                <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#1c382b]">
                  {selectedItem.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                className="p-2 rounded-full hover:bg-[#eef3ef] text-[#526f58] transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              {/* Photo Showcase */}
              <div className="space-y-3">
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#eef3ef] border border-[#e4dcce]">
                  <img
                    src={selectedItem.gallery[activeGalleryIndex] || selectedItem.image}
                    alt={selectedItem.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs text-white">
                    Photo {activeGalleryIndex + 1} of {selectedItem.gallery.length} &bull; Village Cultivation
                  </div>
                </div>

                {/* Thumbnails */}
                {selectedItem.gallery.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {selectedItem.gallery.map((imgUrl, gIdx) => (
                      <button
                        key={gIdx}
                        onClick={() => setActiveGalleryIndex(gIdx)}
                        className={`relative w-20 h-14 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                          activeGalleryIndex === gIdx
                            ? 'border-[#1c382b] scale-102 shadow-sm'
                            : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Vernacular Names & Quick Facts */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-[#f6f1e7] border border-[#e4dcce] text-xs">
                <div>
                  <span className="text-[#8a988d] block font-semibold">Tamil &amp; Hindi Lore</span>
                  <span className="font-bold text-[#1c382b]">{selectedItem.localNames.tamil}</span>
                  <span className="block text-[#526f58]">{selectedItem.localNames.hindi}</span>
                </div>
                <div>
                  <span className="text-[#8a988d] block font-semibold">Preferred Soil Bed</span>
                  <span className="font-bold text-[#1c382b]">{selectedItem.soilType}</span>
                </div>
                <div>
                  <span className="text-[#8a988d] block font-semibold">Planting Window</span>
                  <span className="font-bold text-[#1c382b]">{selectedItem.plantingSeason}</span>
                </div>
              </div>

              {/* Why It's Ungettable */}
              <div className="p-4 rounded-2xl bg-[#faeee9] border border-[#f0cfc5] text-xs text-[#8f3620] space-y-1.5">
                <div className="flex items-center gap-2 font-bold text-[#a7452d] text-sm">
                  <Sparkles className="w-4 h-4 text-[#bf563b]" />
                  <span>Why You Cannot Find This In City Supermarkets</span>
                </div>
                <p className="leading-relaxed">
                  {selectedItem.rarityReason}
                </p>
              </div>

              {/* Step-by-Step Planting Guide */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Sprout className="w-4 h-4 text-[#436e4f]" />
                  <h4 className="font-serif font-bold text-lg text-[#1c382b]">
                    Village Step-by-Step Planting Guide
                  </h4>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedItem.plantingGuide.map((step, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-[#fffdfa] border border-[#e4dcce] space-y-1">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#1c382b]">
                        <span className="w-5 h-5 rounded-full bg-[#1c382b] text-white flex items-center justify-center text-[10px]">
                          {idx + 1}
                        </span>
                        <span>{step.step}</span>
                      </div>
                      <p className="text-xs text-[#526f58] leading-relaxed pl-7">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Traditional Culinary & Kitchen Lore */}
              <div className="p-4 rounded-2xl bg-[#eef3ef] border border-[#d6e2d8] space-y-1.5 text-xs text-[#254d35]">
                <h4 className="font-serif font-bold text-sm text-[#1c382b] flex items-center gap-2">
                  <HeartHandshake className="w-4 h-4 text-[#436e4f]" />
                  <span>Grandmother's Kitchen Lore &amp; Preparation</span>
                </h4>
                <p className="leading-relaxed text-[#3b5d47]">
                  {selectedItem.traditionalUsage}
                </p>
              </div>

              {/* Disclaimer */}
              <div className="p-3 rounded-xl bg-gray-50 border border-gray-200 text-[11px] text-gray-600 flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
                <p>{selectedItem.disclaimer}</p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-[#fffdfa] px-6 py-4 border-t border-[#e4dcce] flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-[#526f58]">
                {selectedItem.isLiveSaplingAvailable 
                  ? '🌱 Living rooted saplings dispatched in coir pots' 
                  : '🌿 Fresh seasonal wild harvest'}
              </span>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold border border-[#e4dcce] hover:bg-[#f6f1e7] text-[#1c382b]"
                >
                  Close
                </button>
                {selectedItem.relatedProductId && (
                  <button
                    onClick={() => {
                      const prodId = selectedItem.relatedProductId;
                      setSelectedItem(null);
                      if (prodId) openProductDetails(prodId);
                    }}
                    className="flex-1 sm:flex-initial px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#1c382b] text-[#fbf9f4] hover:bg-[#284f3d] flex items-center justify-center gap-2 shadow-md"
                  >
                    <ShoppingBag className="w-4 h-4 text-emerald-300" />
                    <span>View Product &amp; Order</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

