import React, { useState } from 'react';
import { 
  Sparkles, 
  MapPin, 
  ZoomIn, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Leaf, 
  Sun, 
  Tractor,
  Layers,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface CultivationPhoto {
  id: string;
  title: string;
  tamilTitle: string;
  category: 'paddy' | 'soil' | 'mooligai' | 'orchard';
  district: string;
  image: string;
  caption: string;
  facts: string;
  tag: string;
  relatedCategory?: string;
}

export const TAMIL_CULTIVATION_PHOTOS: CultivationPhoto[] = [
  {
    id: 'photo-paddy-transplant',
    title: 'Cauvery Delta Paddy Transplantation',
    tamilTitle: 'காவிரி டெல்டா பாரம்பரிய நெல் நடவு',
    category: 'paddy',
    district: 'Thiruvaiyaru & Kumbakonam, Thanjavur',
    image: '/images/tamil-cultivation/tn-paddy-water-transplanting.jpg',
    caption: 'Farmers and village women transplanting young Mappillai Samba and Karuppu Kavuni saplings into water-flooded Cauvery delta silt beds framed by lush banana groves.',
    facts: 'Delta silt deposited by river Cauvery provides naturally high silica and phosphorus, producing sturdy paddy stalks without synthetic chemical fertilizers.',
    tag: 'Cauvery Delta Nel',
    relatedCategory: 'grains',
  },
  {
    id: 'photo-bullock-plowing',
    title: 'Traditional Bullock Plowing & Living Soil',
    tamilTitle: 'நாட்டு மாட்டு ஏர் உழவு & மண் வளம்',
    category: 'soil',
    district: 'Kangeyam & Pollachi, Kongu Region',
    image: '/images/tamil-cultivation/tn-bullock-plowing-soil.jpg',
    caption: 'A pair of magnificent white and red Kangeyam bullocks drawing the traditional wooden plow (கலப்பை) to aerate the rich earth before monsoon sowing.',
    facts: 'Wooden plowing leaves soil microbiology undisturbed and prevents subsoil hardpans created by heavy diesel tractor wheels, keeping native earthworms alive.',
    tag: '5 Facts About TN Agriculture',
    relatedCategory: 'oils',
  },
  {
    id: 'photo-women-paddy-planting',
    title: 'Sacred Sungudi Women Paddy Planters',
    tamilTitle: 'பாரம்பரிய சுங்குடி சேலை நெல் நடவுப் பெண்கள்',
    category: 'paddy',
    district: 'Tiruvarur & Thanjavur Basin',
    image: '/images/tamil-cultivation/tn-women-paddy-planting.jpg',
    caption: 'Group of experienced village women planting native seed lines in neat geometric rows, chanting traditional Tamil harvest songs (ஏலேலோ ஐலசா).',
    facts: 'Traditional row spacing allows air to circulate between plants, naturally warding off fungal pests and maximizing panicle grain weight.',
    tag: 'Ancient Sangam Nel',
    relatedCategory: 'grains',
  },
  {
    id: 'photo-red-soil-hoeing',
    title: 'Kongu Red Loam Banana & Crop Tending',
    tamilTitle: 'செம்மண் நிலத்தில் பாரம்பரிய மண்வெட்டி உழவு',
    category: 'soil',
    district: 'Therampalayam & Bhavani Valley, Coimbatore',
    image: '/images/tamil-cultivation/tn-red-soil-hoe-farming.jpg',
    caption: 'Farmers with traditional headwraps (தலப்பாகை) loosening red porous loam around native banana and inter-cropped vegetable beds with hand-forged hoes.',
    facts: 'Red loam soil of the Western Ghats foothills is rich in natural iron oxides and minerals, lending intense flavor and aroma to Tamil vegetables and turmeric.',
    tag: 'Kongu Red Earth',
    relatedCategory: 'vegetables',
  },
  {
    id: 'photo-papaya-orchards',
    title: 'High-Yield Organic Papaya & Fruit Orchards',
    tamilTitle: 'இயற்கை பப்பாளி & பழத்தோட்ட சாகுபடி',
    category: 'orchard',
    district: 'Kinathukadavu & Oddanchatram, Dindigul',
    image: '/images/tamil-cultivation/tn-papaya-orchard-farmers.jpg',
    caption: 'Farmers standing beside dwarf papaya trees laden with lush green fruits, nourished with precision drip lines and fermented cow-manure Jeevamrutha wash.',
    facts: 'Inter-cropping papayas with leguminous ground covers fixes atmospheric nitrogen into the soil, keeping the orchard naturally pest-free.',
    tag: 'Organic Horticulture',
    relatedCategory: 'vegetables',
  },
  {
    id: 'photo-western-ghats-crops',
    title: 'Western Ghats Foothill Cholam & Corn Fields',
    tamilTitle: 'மேற்குத் தொடர்ச்சி மலை அடிவார சோளக்காடு',
    category: 'orchard',
    district: 'Sirumugai & Anaimalai Foothills',
    image: '/images/tamil-cultivation/tn-western-ghats-cornfield.jpg',
    caption: 'Tall golden-tasseled crops flourishing under the misty blue silhouette of the Western Ghats mountains, thriving on virgin mountain breezes and rainfall.',
    facts: 'The micro-climate created by the Nilgiri and Anaimalai rain shadows ensures low humidity and high natural sugars in country grains and millets.',
    tag: 'Western Ghats Terraces',
    relatedCategory: 'grains',
  },
  {
    id: 'photo-golden-nel-kathir',
    title: 'Golden Nel Kathir (நெல் கதிர் - Ripe Panicles)',
    tamilTitle: 'பொன் போன்ற பாரம்பரிய நெற்கதிர்',
    category: 'paddy',
    district: 'Thanjavur Granary (நெற்களஞ்சியம்)',
    image: '/images/tamil-cultivation/tn-golden-nel-kathir-paddy.jpg',
    caption: 'Bountiful golden rice panicles drooping heavily with mature grain, awaiting traditional sickle harvesting in the heart of Tamil Nadu’s rice bowl.',
    facts: 'Native Tamil rice varieties like Mappillai Samba and Karuppu Kavuni take 140–160 days to ripen, slowly absorbing minerals that short-duration hybrid grains miss.',
    tag: 'Heritage Grain Bounty',
    relatedCategory: 'grains',
  },
  {
    id: 'photo-rare-mooligai-collage',
    title: 'Rare Tamil Mooligai & Wild Botanical Herbarium',
    tamilTitle: 'அரிய நாட்டு மூலிகைகள் & வனக்கீரைகள் தொகுப்பு',
    category: 'mooligai',
    district: 'Western Ghats Foothills & Kovai Thottam',
    image: '/images/tamil-cultivation/tn-rare-mooligai-medicinal-plants.jpg',
    caption: 'Field herbarium of elusive village botanicals: Manathakkali (nightshade greens & berries), Puliyarai (wood sorrel), wild edible ferns, Keelanelli, and medicinal root tubers.',
    facts: 'These wild botanicals grow in untamed hedgerows and living soil; impossible to cultivate industrially, they are hand-gathered by village elders at dawn.',
    tag: '“Ungettable” Wild Plants',
    relatedCategory: 'herbs',
  },
  {
    id: 'photo-polyhouse-nursery',
    title: 'Eco Polyhouse Living Herbal Nursery',
    tamilTitle: 'நவீன இயற்கை மூலிகைப் பண்ணை நாற்றுப்பண்ணை',
    category: 'mooligai',
    district: 'Therampalayam Sanctuary, Coimbatore',
    image: '/images/tamil-cultivation/tn-polyhouse-organic-nursery.jpg',
    caption: 'High-tech arched eco-tunnel nursery nurturing hundreds of rooted medicinal saplings (Krishna Tulsi, Pirandai, Mudakathan, Karunochhi) in biodegradable coir cups.',
    facts: 'Protected under temperature-regulating screens, these living saplings develop robust root balls that allow them to be shipped safely to city balconies across India.',
    tag: 'Balcony Sanctuary Nursery',
    relatedCategory: 'herbs',
  },
];

export const TamilNaduCultivationGallery: React.FC = () => {
  const { setActivePage, setSelectedCategoryFilter } = useStore();
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<'all' | 'paddy' | 'soil' | 'mooligai' | 'orchard'>('all');

  const filteredPhotos = activeCategoryFilter === 'all'
    ? TAMIL_CULTIVATION_PHOTOS
    : TAMIL_CULTIVATION_PHOTOS.filter((p) => p.category === activeCategoryFilter);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((selectedPhotoIndex - 1 + TAMIL_CULTIVATION_PHOTOS.length) % TAMIL_CULTIVATION_PHOTOS.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((selectedPhotoIndex + 1) % TAMIL_CULTIVATION_PHOTOS.length);
  };

  const handleNavigateToShop = (category?: string) => {
    if (category) {
      setSelectedCategoryFilter(category);
    } else {
      setSelectedCategoryFilter('all');
    }
    setActivePage('shop');
    setSelectedPhotoIndex(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activePhoto = selectedPhotoIndex !== null ? TAMIL_CULTIVATION_PHOTOS[selectedPhotoIndex] : null;

  return (
    <section className="space-y-8 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#faeee9] text-[#a7452d] text-xs font-semibold border border-[#f0cfc5]">
            <Sparkles className="w-3.5 h-3.5 text-[#bf563b]" />
            <span>உழவே தலை &bull; 100% Authentic Tamil Nadu Farmland Chronicles</span>
          </div>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#1c382b] leading-tight">
            Real Tamil Nadu Cultivation: <span className="text-[#bf563b] italic">From Red Earth to Delta Waters</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#526f58] leading-relaxed">
            Witness the living soul of Tamil agriculture: ancient Kangeyam bullocks plowing fertile soils, Cauvery delta rice transplantation, ungettable wild medicinal herbs, and high-tech organic nurseries.
          </p>
        </div>

        {/* Traditional Proverbs Pill */}
        <div className="p-4 rounded-2xl bg-[#eef3ef] border border-[#c9d6cb] text-xs text-[#1c382b] space-y-1 max-w-xs shrink-0 shadow-xs">
          <div className="flex items-center gap-1.5 font-bold text-[#2e6844]">
            <Leaf className="w-3.5 h-3.5" />
            <span>திருக்குறள் உழவுச் சிறப்பு:</span>
          </div>
          <p className="italic text-[#526f58] text-[11px] leading-relaxed">
            &ldquo;உழுதுண்டு வாழ்வாரே வாழ்வார்மற் றெல்லாம் தொழுதுண்டு பின்செல் பவர்.&rdquo;
          </p>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#e4dcce] pb-4">
        <button
          onClick={() => setActiveCategoryFilter('all')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
            activeCategoryFilter === 'all'
              ? 'bg-[#1c382b] text-white shadow-md'
              : 'bg-[#fffdfa] text-[#526f58] border border-[#e4dcce] hover:text-[#1c382b]'
          }`}
        >
          All Cultivations ({TAMIL_CULTIVATION_PHOTOS.length})
        </button>
        <button
          onClick={() => setActiveCategoryFilter('paddy')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeCategoryFilter === 'paddy'
              ? 'bg-[#29543b] text-white shadow-md'
              : 'bg-[#fffdfa] text-[#526f58] border border-[#e4dcce] hover:text-[#1c382b]'
          }`}
        >
          <span>🌾 Cauvery Delta Paddy (3)</span>
        </button>
        <button
          onClick={() => setActiveCategoryFilter('soil')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeCategoryFilter === 'soil'
              ? 'bg-[#bf563b] text-white shadow-md'
              : 'bg-[#fffdfa] text-[#526f58] border border-[#e4dcce] hover:text-[#1c382b]'
          }`}
        >
          <span>🐂 Bullock Plowing &amp; Red Soil (2)</span>
        </button>
        <button
          onClick={() => setActiveCategoryFilter('mooligai')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeCategoryFilter === 'mooligai'
              ? 'bg-[#645037] text-white shadow-md'
              : 'bg-[#fffdfa] text-[#526f58] border border-[#e4dcce] hover:text-[#1c382b]'
          }`}
        >
          <span>🪴 Rare Mooligai &amp; Nurseries (2)</span>
        </button>
        <button
          onClick={() => setActiveCategoryFilter('orchard')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeCategoryFilter === 'orchard'
              ? 'bg-[#3b5d47] text-white shadow-md'
              : 'bg-[#fffdfa] text-[#526f58] border border-[#e4dcce] hover:text-[#1c382b]'
          }`}
        >
          <span>☀️ Orchards &amp; Mountain Crops (2)</span>
        </button>
      </div>

      {/* Grid of Cultivation Photos with Rich Overlays */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPhotos.map((photo, pIdx) => {
          const globalIdx = TAMIL_CULTIVATION_PHOTOS.findIndex(p => p.id === photo.id);
          return (
            <div
              key={photo.id}
              onClick={() => setSelectedPhotoIndex(globalIdx)}
              className="group rounded-3xl overflow-hidden bg-[#fffdfa] border border-[#e4dcce] shadow-sm hover:shadow-xl hover:border-[#436e4f] transition-all duration-300 flex flex-col cursor-pointer"
            >
              {/* Image Container with Badges */}
              <div className="relative aspect-4/3 overflow-hidden bg-[#eef3ef]">
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-600 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                {/* Top District Tag */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#1c382b]/90 text-white backdrop-blur-md border border-white/20 shadow-xs flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-emerald-300" />
                    <span className="truncate max-w-[170px]">{photo.district}</span>
                  </span>

                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#bf563b] text-white shadow-xs">
                    {photo.tag}
                  </span>
                </div>

                {/* Bottom Title on Image */}
                <div className="absolute bottom-3 left-3 right-3 text-white space-y-0.5">
                  <p className="text-[11px] font-medium text-emerald-200">
                    {photo.tamilTitle}
                  </p>
                  <h3 className="font-serif font-bold text-base sm:text-lg leading-snug text-white group-hover:text-amber-100 transition-colors">
                    {photo.title}
                  </h3>
                </div>

                {/* Hover Zoom Icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/25">
                  <span className="p-3 rounded-full bg-white/90 text-[#1c382b] shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                    <ZoomIn className="w-5 h-5" />
                  </span>
                </div>
              </div>

              {/* Card Footer: Short Caption & Details */}
              <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                <p className="text-xs text-[#526f58] leading-relaxed line-clamp-2">
                  {photo.caption}
                </p>

                <div className="pt-2 border-t border-[#f0ece3] flex items-center justify-between text-xs font-semibold text-[#1c382b]">
                  <span className="text-[11px] text-[#bf563b] group-hover:underline">
                    View Cultivation Facts &rarr;
                  </span>
                  <span className="text-[10px] text-[#8aa18e] font-mono">
                    Tamil Nadu Farmlands
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox Modal for Detailed Inspection */}
      {activePhoto && selectedPhotoIndex !== null && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedPhotoIndex(null)}
        >
          <div 
            className="bg-[#fffdfa] rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto border border-[#e4dcce] shadow-2xl relative flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="sticky top-0 z-20 bg-[#fffdfa]/95 backdrop-blur-md px-6 py-4 border-b border-[#e4dcce] flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#bf563b] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {activePhoto.district}
                </span>
                <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#1c382b]">
                  {activePhoto.title}
                </h3>
                <p className="text-xs font-medium text-[#2e6844]">
                  {activePhoto.tamilTitle}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="p-2 rounded-full border border-[#e4dcce] hover:bg-[#eef3ef] text-[#1c382b] transition-colors"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2 rounded-full border border-[#e4dcce] hover:bg-[#eef3ef] text-[#1c382b] transition-colors"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setSelectedPhotoIndex(null)}
                  className="p-2 rounded-full hover:bg-[#faeee9] text-[#8f3620] transition-colors ml-2"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              {/* Big High-Res Image Display */}
              <div className="relative aspect-16/10 rounded-2xl overflow-hidden bg-[#eef3ef] border border-[#e4dcce] shadow-inner">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-xs text-white text-[11px] px-3 py-1 rounded-full font-mono">
                  {selectedPhotoIndex + 1} of {TAMIL_CULTIVATION_PHOTOS.length}
                </div>
              </div>

              {/* Photo Caption & Agricultural Insight */}
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-[#f6f1e7] border border-[#e4dcce] space-y-1.5">
                  <h4 className="font-serif font-bold text-sm text-[#1c382b] flex items-center gap-2">
                    <Leaf className="w-4 h-4 text-[#436e4f]" />
                    <span>Cultivation Method &amp; Field Reality</span>
                  </h4>
                  <p className="text-xs text-[#243028] leading-relaxed">
                    {activePhoto.caption}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#eef3ef] border border-[#c9d6cb] space-y-1.5 text-xs">
                  <h4 className="font-serif font-bold text-sm text-[#1c382b] flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#bf563b]" />
                    <span>Why Tamil Nadu Agricultural Soil Excels</span>
                  </h4>
                  <p className="text-[#3b5d47] leading-relaxed">
                    {activePhoto.facts}
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Footer with Action */}
            <div className="sticky bottom-0 bg-[#fffdfa] px-6 py-4 border-t border-[#e4dcce] flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-[#526f58]">
                🌾 Sourced directly from local farmer cooperatives in Tamil Nadu.
              </span>

              <button
                onClick={() => handleNavigateToShop(activePhoto.relatedCategory)}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#1c382b] text-white text-xs font-semibold hover:bg-[#284f3d] flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <span>Shop Related Tamil Nadu Harvest</span>
                <ArrowRight className="w-4 h-4 text-emerald-300" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

