export interface VillageCultivationItem {
  id: string;
  title: string;
  scientificName: string;
  localNames: {
    tamil: string;
    hindi: string;
    english: string;
  };
  category: 'medical_herbs_planting' | 'ungettable_plants' | 'cultivation_technique';
  categoryLabel: string;
  badge: string;
  image: string;
  gallery: string[];
  villageLocation: string;
  soilType: string;
  plantingSeason: string;
  rarityReason: string;
  cultivationDetails: string;
  plantingGuide: {
    step: string;
    description: string;
  }[];
  traditionalUsage: string;
  disclaimer: string;
  relatedProductId?: string;
  isLiveSaplingAvailable: boolean;
}

export const VILLAGE_CULTIVATION_ITEMS: VillageCultivationItem[] = [
  {
    id: 'cult-pirandai',
    title: 'Wild Pirandai (Veldt Grape / Hadjod)',
    scientificName: 'Cissus quadrangularis',
    localNames: {
      tamil: 'பிரண்டை (Pirandai)',
      hindi: 'हड़जोड़ (Hadjod)',
      english: 'Veldt Grape / Bone Setter Vine',
    },
    category: 'ungettable_plants',
    categoryLabel: 'Ungettable Rare Plant',
    badge: 'Wild Hedgerow Creeper',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1509783236416-c9ad59bae472?auto=format&fit=crop&w=800&q=80',
    ],
    villageLocation: 'Therampalayam Village, Western Ghats Foothills, Coimbatore',
    soilType: 'Dry red rocky loam and well-aerated granite fence lines',
    plantingSeason: 'Pre-monsoon (June to August) & Post-monsoon cuttings',
    rarityReason:
      'Grows strictly along dry stone village boundaries and thorny hedges. City supermarkets cannot stock it because the tender node stems turn stringy and perish within 48 hours without natural humidity, and hand-picking requires wearing gloves to avoid natural calcium oxalate tingling.',
    cultivationDetails:
      'Village elders propagate Pirandai using mature 3-node cuttings tucked directly into red earth at the base of living moringa or neem trees. It requires zero synthetic irrigation—surviving purely on dew and seasonal rains while absorbing rich minerals from granite stones.',
    plantingGuide: [
      {
        step: 'Stem Node Selection',
        description: 'Take a mature green cutting with at least 3 distinct joint segments and intact nodes.',
      },
      {
        step: 'Rooting Medium',
        description: 'Prepare a 50:50 mixture of coarse red sand and leaf compost in a clay pot or garden corner.',
      },
      {
        step: 'Planting Depth',
        description: 'Bury the bottom node 2 inches into damp soil; keep in partial morning sunlight.',
      },
      {
        step: 'Trellis Support',
        description: 'Provide a wooden twig or wire fence; vigorous green climbers will shoot out within 14 days.',
      },
    ],
    traditionalUsage:
      'Traditionally slow-roasted in cold-pressed sesame oil with tamarind, urad dal, dried red chillies, and asafoetida to create "Pirandai Thogayal"—a revered country culinary digestive companion.',
    disclaimer:
      'Botanical educational information. Traditional culinary greens. Not medical advice and not evaluated by drug authorities.',
    relatedProductId: 'prod-herb-pirandai',
    isLiveSaplingAvailable: true,
  },
  {
    id: 'cult-mudakathan',
    title: 'Mudakathan Keerai (Wild Balloon Vine)',
    scientificName: 'Cardiospermum halicacabum',
    localNames: {
      tamil: 'முடக்கத்தான் கீரை (Mudakathan)',
      hindi: 'कनफूटी (Kanphuti)',
      english: 'Balloon Vine / Love in a Puff',
    },
    category: 'ungettable_plants',
    categoryLabel: 'Ungettable Rare Plant',
    badge: 'Cauvery Riverbank Wild Greens',
    image: 'https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80',
    ],
    villageLocation: 'Cauvery River canal bunds, Bhavani & Erode rural plains',
    soilType: 'Moist alluvial clay silt and organic humus',
    plantingSeason: 'Southwest & Northeast monsoon months (July to November)',
    rarityReason:
      'Wild balloon vine has delicate heart-shaped seeds and papery inflated pods that wilt rapidly under supermarket refrigeration. Industrial supply chains refuse to harvest it because it must be picked leaf-by-leaf by hand along rural waterways.',
    cultivationDetails:
      'Cultivated by broadcasting heirloom heart-marked black seeds along boundary fences. Village farmers irrigate using furrow water enriched with fermented cow-dung wash (Jeevamrutha), allowing tender tendrils to climb natural bamboo stakes.',
    plantingGuide: [
      {
        step: 'Seed Soaking',
        description: 'Soak native heart-marked black seeds in warm water or diluted buttermilk for 6 hours.',
      },
      {
        step: 'Sowing Depth',
        description: 'Sow 1/2 inch deep in moist fertile garden loam. Seeds germinate in 7 to 10 days.',
      },
      {
        step: 'Moisture Care',
        description: 'Keep soil gently damp; never waterlog. Loves dappled sunlight and warm breezes.',
      },
      {
        step: 'Tender Leaf Harvest',
        description: 'Pinch young leaf shoots and balloon pods every 4 days to stimulate bushy new growth.',
      },
    ],
    traditionalUsage:
      'Stone-ground directly into fermented parboiled rice and urad dal batter to prepare famous deep-green "Mudakathan Dosai", traditionally served with roasted garlic chutney.',
    disclaimer:
      'Traditional wild botanical food information. Not intended to diagnose, treat, or replace medical therapies.',
    relatedProductId: 'prod-herb-mudakathan',
    isLiveSaplingAvailable: true,
  },
  {
    id: 'cult-vallarai',
    title: 'Spring-Fed Vallarai (Gotu Kola / Brahmi)',
    scientificName: 'Centella asiatica',
    localNames: {
      tamil: 'வல்லாரை (Vallarai)',
      hindi: 'मंडूकपर्णी (Mandukaparni)',
      english: 'Gotu Kola / Indian Pennywort',
    },
    category: 'ungettable_plants',
    categoryLabel: 'Ungettable Rare Plant',
    badge: 'Clean Mountain Stream Cultivation',
    image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80',
    ],
    villageLocation: 'Sirumugai freshwater wetland terraces, Bhavanisagar watershed',
    soilType: 'Unpolluted boggy wetland silt rich in organic peat',
    plantingSeason: 'Year-round cultivation with continuous fresh spring water flow',
    rarityReason:
      'Most city versions come from roadside stagnant drains polluted with heavy metals. Our village Vallarai is grown strictly in mountain spring waters. City stores cannot keep fresh Gotu Kola crisp for more than 24 hours without chemical sprays.',
    cultivationDetails:
      'Root runners are hand-transplanted into shallow mud beds through which fresh gravity-fed mountain water gently trickles. Village growers use organic vermicompost and hand-weed daily to ensure spotless purity.',
    plantingGuide: [
      {
        step: 'Root Runner Division',
        description: 'Select healthy runners with 2 or 3 kidney-shaped fan leaves and white root nodes.',
      },
      {
        step: 'Tray or Pot Setup',
        description: 'Use a wide shallow terracotta bowl filled with river sand, vermicompost, and silt.',
      },
      {
        step: 'Water Level',
        description: 'Keep the soil constantly muddy with a 1/4 inch film of clean standing water.',
      },
      {
        step: 'Gentle Sunlight',
        description: 'Place in partial shade under taller garden trees or shaded balcony corners.',
      },
    ],
    traditionalUsage:
      'Gently tossed with grated coconut, shallots, and crushed cumin into "Vallarai Keerai Poriyal" or ground into morning memory-ritual herbal buttermilk.',
    disclaimer:
      'Botanical appreciation and dietary culinary use only. Not evaluated as a drug or medical treatment.',
    relatedProductId: 'prod-herb-vallarai',
    isLiveSaplingAvailable: true,
  },
  {
    id: 'cult-siriyanangai',
    title: 'Siriyanangai (King of Bitters / Nilavembu)',
    scientificName: 'Andrographis paniculata',
    localNames: {
      tamil: 'சிறியாநங்கை / நிலவேம்பு (Siriyanangai)',
      hindi: 'कालमेघ (Kalmegh)',
      english: 'Green Chiretta / King of Bitters',
    },
    category: 'ungettable_plants',
    categoryLabel: 'Ungettable Rare Plant',
    badge: 'Shaded Grove Heirloom Herb',
    image: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&w=800&q=80',
    ],
    villageLocation: 'Palani foothills & Dindigul organic herbal forest farms',
    soilType: 'Shaded porous red soil under tree canopies',
    plantingSeason: 'Early monsoon (July to September)',
    rarityReason:
      'Its intense natural bitter profile makes commercial cultivation uncommon. Commercial Ayurvedic medicine manufacturers buy dried powders, but living fresh plants and pure whole-leaf cuts are virtually impossible to buy in metropolitan areas.',
    cultivationDetails:
      'Grown as an understory companion crop beneath coconut and guava orchards. The small pink-speckled white flowers appear in late autumn, signaling the peak concentration of active andrographolides.',
    plantingGuide: [
      {
        step: 'Seed Scarification',
        description: 'Rub small yellow seeds gently between fine sand to break seed-coat dormancy.',
      },
      {
        step: 'Nursery Bed',
        description: 'Sow in seedling trays with coconut coir peat and compost; mist twice daily.',
      },
      {
        step: 'Transplanting',
        description: 'Move 4-week-old saplings to shaded raised garden beds spaced 1 foot apart.',
      },
      {
        step: 'Harvest Stage',
        description: 'Harvest whole aerial stems right before flower buds burst open for peak natural quality.',
      },
    ],
    traditionalUsage:
      'Key botanical in traditional seasonal "Nilavembu Kudineer" decoction, boiled with dry ginger and pepper during the damp rainy season.',
    disclaimer:
      'Traditional herbal lore for cultural education. Not intended for self-diagnosis or medical treatment.',
    relatedProductId: 'prod-herb-siriyanangai',
    isLiveSaplingAvailable: true,
  },
  {
    id: 'cult-vetiver',
    title: 'Fragrant Riverbank Vetiver (Khus Root)',
    scientificName: 'Chrysopogon zizanioides',
    localNames: {
      tamil: 'வெட்டிவேர் (Vettiver)',
      hindi: 'खस (Khus)',
      english: 'Vetiver / Aromatic Earth Root',
    },
    category: 'medical_herbs_planting',
    categoryLabel: 'Medicinal Herb Planting',
    badge: '18-Month Aged Earth Roots',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1592417817098-8f3d69109853?auto=format&fit=crop&w=800&q=80',
    ],
    villageLocation: 'Kollidam & Cauvery river silt banks, Thanjavur delta',
    soilType: 'Deep porous river sand and alluvial silt trenches',
    plantingSeason: 'Summer onset to catch full seasonal sunshine',
    rarityReason:
      'Vetiver roots require 18 to 24 months of undisturbed underground growth to develop their complex balsamic-woody scent. Modern industrial farms rarely wait this long, relying instead on synthetic fragrance extracts.',
    cultivationDetails:
      'Planted as root slips along deep sandy trenches. Its massive fibrous root network penetrates 10 feet deep into the riverbed, preventing soil erosion while concentrating subterranean minerals into fragrant golden cords.',
    plantingGuide: [
      {
        step: 'Root Slip Selection',
        description: 'Separate mature root clumps into 8-inch rooted slips with 2 green shoot blades.',
      },
      {
        step: 'Trench Digging',
        description: 'Dig trenches 2 feet deep filled with equal parts river sand and weathered farm manure.',
      },
      {
        step: 'Slip Planting',
        description: 'Plant slips 15 inches apart; tamp down soil firmly to remove air pockets.',
      },
      {
        step: 'Watering & Sunlight',
        description: 'Requires full tropical sunlight and moderate deep watering twice a week.',
      },
    ],
    traditionalUsage:
      'Woven into cooling mats, tied into drinking-water clay pot carafes (Manka பானை) for natural summer cooling, and distilled into sacred village floral waters.',
    disclaimer:
      'Natural aromatic botanical. For cooling water carafes and aromatherapy use only.',
    relatedProductId: 'prod-herb-vetiver',
    isLiveSaplingAvailable: true,
  },
  {
    id: 'cult-nannari',
    title: 'Sun-Dried Wild Nannari (Indian Sarsaparilla)',
    scientificName: 'Hemidesmus indicus',
    localNames: {
      tamil: 'நன்னாரி வேர் (Nannari)',
      hindi: 'अनंतमूल (Anantamul)',
      english: 'Indian Sarsaparilla / Eternal Root',
    },
    category: 'ungettable_plants',
    categoryLabel: 'Ungettable Rare Plant',
    badge: 'Wild Forest Fringe Taproot',
    image: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80',
    ],
    villageLocation: 'Javadi Hills & Western Ghats deciduous dry scrub forests',
    soilType: 'Stony gravel soil and dry red clay hillsides',
    plantingSeason: 'Wild-harvested sustainably after winter rains',
    rarityReason:
      'Commercial Nannari syrups in cities use synthetic vanilla essence and caramel color with 0% real root. Authentic wild Nannari taproots must be individually dug by hand from stony hills without damaging the parent vine crown.',
    cultivationDetails:
      'Our village tribal partners practice rotational wild stewardship: only roots older than 3 years are harvested, and the upper root stock is replanted into the soil to ensure the wild mother plant thrives perpetually.',
    plantingGuide: [
      {
        step: 'Seed & Root Runner',
        description: 'Propagated from semi-hardwood root cuttings treated with wood ash and cow dung.',
      },
      {
        step: 'Deep Planting Box',
        description: 'Plant in deep containers (at least 24 inches) to allow the long central taproot to descend.',
      },
      {
        step: 'Arid Environment',
        description: 'Thrives in warm, dry weather. Avoid overwatering; allow topsoil to dry between watering.',
      },
      {
        step: 'Root Harvest Cycle',
        description: 'Roots reach peak aroma after 3 full growing seasons, when bark develops a vanilla-like scent.',
      },
    ],
    traditionalUsage:
      'Crushed roots steeped in hot water overnight, mixed with lime juice and raw country jaggery to produce authentic village "Nannari Sarbath" to beat tropical summer heat.',
    disclaimer:
      'Natural botanical beverage ingredient. Traditional cooling food lore.',
    relatedProductId: 'prod-herb-nannari',
    isLiveSaplingAvailable: false,
  },
  {
    id: 'cult-tulsi-nursery',
    title: 'Sacred Krishna & Rama Tulsi Nursery Beds',
    scientificName: 'Ocimum sanctum / Ocimum tenuiflorum',
    localNames: {
      tamil: 'கிருஷ்ண துளசி (Krishna Tulsi)',
      hindi: 'श्याम तुलसी (Shyama Tulsi)',
      english: 'Sacred Holy Basil Nursery',
    },
    category: 'medical_herbs_planting',
    categoryLabel: 'Medicinal Herb Planting',
    badge: 'Organic Cow-Dung Pot Propagation',
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80',
    ],
    villageLocation: 'Bhavani Riverbed & Kovai Thottam Organic Herbal Nurseries, Erode & Coimbatore, Tamil Nadu',
    soilType: 'Rich aerated compost, red soil, and aged cow-dung manure (1:1:1)',
    plantingSeason: 'Spring and monsoon onset (March - August)',
    rarityReason:
      'Pure single-origin Krishna Tulsi (purple-tinged leaves with peppery eugenol aroma) is rarely found unadulterated in commercial tea bags, which often blend stale dust with filler mint.',
    cultivationDetails:
      'Village women herb stewards hand-collect native heirloom seeds from sacred courtyard plants. Seedlings are sprouted in biodegradable cow-dung cups, eliminating root shock when transplanted into open farm beds.',
    plantingGuide: [
      {
        step: 'Seed Sprinkling',
        description: 'Scatter tiny black seeds evenly over a moist potting mix; press gently without burying deep.',
      },
      {
        step: 'Germination Care',
        description: 'Keep in bright indirect warmth; delicate green cotyledons emerge within 5 to 7 days.',
      },
      {
        step: 'Pruning for Bushiness',
        description: 'Pinch the center growing tip when plant has 6 leaf pairs to trigger dozens of fragrant side branches.',
      },
      {
        step: 'Flower Head Removal',
        description: 'Regularly nip off seed heads (Manjari) to maintain lush medicinal leaf vigor all season long.',
      },
    ],
    traditionalUsage:
      'Fresh morning leaves chewed on empty stomach or infused with fresh ginger and raw honey for traditional respiratory comfort.',
    disclaimer:
      'Traditional Ayurvedic botanical info. General wellness food appreciation only.',
    relatedProductId: 'prod-herbs-tulsi-blend',
    isLiveSaplingAvailable: true,
  },
  {
    id: 'cult-ashwagandha-fields',
    title: 'Village Ashwagandha Winter Cultivation',
    scientificName: 'Withania somnifera',
    localNames: {
      tamil: 'அமுக்கராங்கிழங்கு (Amukkara)',
      hindi: 'अश्वगंधा (Ashwagandha)',
      english: 'Indian Winter Cherry / Vitality Root',
    },
    category: 'medical_herbs_planting',
    categoryLabel: 'Medicinal Herb Planting',
    badge: 'Rainfed Loam Cultivation',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1592417817098-8f3d69109853?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80',
    ],
    villageLocation: 'Chettinad & Palani Foothills rainfed village belts, Dindigul & Sivaganga, Tamil Nadu',
    soilType: 'Well-drained sandy loam with pH 7.5 to 8.0',
    plantingSeason: 'Late monsoon sowing (August - September)',
    rarityReason:
      'City buyers receive heavily processed powders often diluted with synthetic maltodextrin. True single-origin village Ashwagandha roots are air-cured slowly in shaded farm barns to preserve the fragile withanolides.',
    cultivationDetails:
      'Grown in marginal dryland soils where few other crops survive. After 160 days, when leaves turn yellow and small red berry calyxes dry to paper, farmers dig the fleshy roots by hand to prevent bruising.',
    plantingGuide: [
      {
        step: 'Direct Field Sowing',
        description: 'Sow seeds in shallow furrows 1 inch deep in warm, well-draining garden soil.',
      },
      {
        step: 'Thinning',
        description: 'Thin seedlings to 10 inches apart after 3 weeks to give room for deep root expansion.',
      },
      {
        step: 'Low Water Requirement',
        description: 'Very drought tolerant; watering once every 10 days produces higher active alkaloid potency.',
      },
      {
        step: 'Root Harvesting',
        description: 'Dig roots carefully in dry winter weather; wash in clean water and section into 3-inch batons.',
      },
    ],
    traditionalUsage:
      'Slowly simmered with whole A2 country cow milk and crushed cardamom for traditional evening bedtime nourishment.',
    disclaimer:
      'General nutritional botanical overview. Not intended as medical treatment or pharmaceutical replacement.',
    relatedProductId: 'prod-herbs-ashwagandha',
    isLiveSaplingAvailable: false,
  },
  {
    id: 'cult-jeevamrutha-technique',
    title: 'Jeevamrutha & Panchagavya Living Soil Microbiome',
    scientificName: 'Indigenous Vedic Bio-Fertilizer',
    localNames: {
      tamil: 'ஜீவாமிர்தம் & பஞ்சகவ்யா (Jeevamrutham)',
      hindi: 'जीवामृत (Jeevamrit)',
      english: 'Fermented Living Soil Inoculant',
    },
    category: 'cultivation_technique',
    categoryLabel: 'Village Cultivation Technique',
    badge: 'Zero-Chemical Bio-Ferment',
    image: 'https://images.unsplash.com/photo-1584473457406-6240486418e9?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1584473457406-6240486418e9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1515549832467-8783363e19b6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1592417817098-8f3d69109853?auto=format&fit=crop&w=800&q=80',
    ],
    villageLocation: 'Kovai Thottam Farm & Rangaswami Heritage Orchards',
    soilType: 'Applied across all farm soil beds to activate native earthworms',
    plantingSeason: 'Prepared fresh every 14 days throughout the farming year',
    rarityReason:
      'Chemical factory farming stripped soils of native microbial flora. Jeevamrutha cannot be packaged in plastic bottles on store shelves because it is a living, breathing culture that continues to ferment.',
    cultivationDetails:
      'Prepared in 200-liter clay or wooden barrels: 10kg fresh native cow dung, 10L cow urine, 2kg organic jaggery, 2kg pulse flour (besan), and a handful of living virgin ant-hill soil. Fermented for 48 hours in the shade, stirring clockwise twice a day.',
    plantingGuide: [
      {
        step: 'Living Soil Microbes',
        description: 'Contains billions of beneficial nitrogen-fixing and phosphorus-solubilizing bacteria.',
      },
      {
        step: 'Application',
        description: 'Dilute 1:10 with water and apply directly around the root zone of rare medicinal herbs.',
      },
      {
        step: 'Earthworm Awakening',
        description: 'Within 7 days, native deep-burrowing earthworms return to aerate the soil naturally.',
      },
      {
        step: 'Plant Immunity',
        description: 'Herbs develop thick, waxy cuticle leaf layers that resist pests naturally without chemical pesticides.',
      },
    ],
    traditionalUsage:
      'The foundational lifeblood of Subhash Palekar Natural Farming (SPNF) and traditional Tamil natural agriculture for thriving medicinal crops.',
    disclaimer:
      'Agricultural cultivation technique documentation. Sustainable soil stewardship.',
    isLiveSaplingAvailable: false,
  },
  {
    id: 'cult-heirloom-planting-kit',
    title: "Village Healer's Balcony Live Planting Kit",
    scientificName: 'Living Rare Herbal Sapling Collection',
    localNames: {
      tamil: 'மூலிகைத் தோட்டம் (Mooligai Thottam)',
      hindi: 'आरोग्य वाटिका (Arogya Vatika)',
      english: 'Living Balcony Herbal Sanctuary Kit',
    },
    category: 'medical_herbs_planting',
    categoryLabel: 'Medicinal Herb Planting',
    badge: 'Shipped Alive in Coir Pots',
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80',
    ],
    villageLocation: 'Village Herbal Nursery, Therampalayam & Pollachi',
    soilType: 'Rooted in organic coir pith, neem cake, and bio-enriched vermicompost',
    plantingSeason: 'Year-round dispatch via temperature-controlled live courier',
    rarityReason:
      'City dwellers and diaspora families want to grow authentic village herbs in their apartments but cannot find rooted saplings of Pirandai, Mudakathan, Krishna Tulsi, or Karunochhi in city plant nurseries.',
    cultivationDetails:
      'Includes 4 rooted medicinal plants grown in biodegradable coconut-coir cups that can be planted directly into pots or terrace beds without disturbing tender roots, plus a pouch of dry Jeevamrutha starter compost.',
    plantingGuide: [
      {
        step: 'Unbox & Hydrate',
        description: 'Unpack the ventilated box; spray living leaves with clean water and let rest in shade for 2 hours.',
      },
      {
        step: 'Plant Coir Pot Directly',
        description: 'Place the entire biodegradable coir cup into an 8-inch pot filled with potting soil.',
      },
      {
        step: 'Balcony Placement',
        description: 'Place on a sunny balcony receiving at least 3 hours of direct morning sunlight.',
      },
      {
        step: 'Harvest Living Fresh Herbs',
        description: 'Snip fresh leaves directly into your morning teas and family cooking every week.',
      },
    ],
    traditionalUsage:
      'Empowers city households to maintain a living home pharmacy of traditional herbs, just like traditional village grandmothers kept by their kitchen backdoors.',
    disclaimer:
      'Living botanical saplings for gardening education. Check local quarantine guidelines for live agricultural shipments.',
    relatedProductId: 'prod-plant-herbal-kit',
    isLiveSaplingAvailable: true,
  },
];

