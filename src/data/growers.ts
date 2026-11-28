export interface GrowerProfile {
  id: string;
  name: string;
  village: string;
  district: string;
  state: string;
  specialty: string;
  experience: string;
  harvestMethod: string;
  image: string;
  quote: string;
  description: string;
}

export const GROWER_SPOTLIGHTS: GrowerProfile[] = [
  {
    id: 'grower-rangaswami',
    name: 'P.R. Rangaswami & Clan',
    village: 'Therampalayam (Kovai Thottam)',
    district: 'Coimbatore',
    state: 'Tamil Nadu',
    specialty: '60 Years of Organic Soil Stewardship & Rare Herbs',
    experience: '60+ years of traditional organic farming',
    harvestMethod: 'Hand-tended with Jeevamrutha, neem-cake and native ant-hill earth',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
    quote: 'Farming is not a business — it’s a way of giving back to the Earth that feeds us. In Tamil soil, every seed remembers our ancestors.',
    description: 'P.R. Rangaswami founded the Kovai Thottam organic collective in 1964, helping over 150 Kongu-region smallholder farmers preserve native Tamil seeds and medicinal climbers.'
  },
  {
    id: 'grower-sivakami',
    name: 'Sivakami Ammal & Bhavani River Women Collective',
    village: 'Kodumudi & Modakkurichi',
    district: 'Erode',
    state: 'Tamil Nadu',
    specialty: 'Single-Origin Erode GI Golden Turmeric',
    experience: '38 years of riverbank spice curing',
    harvestMethod: 'Hand-dug rhizomes boiled in copper vats, slow sun-cured on clean bamboo mats',
    image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=800&q=80',
    quote: 'Erode yellow turmeric is the golden pride of Tamil Nadu. We never apply synthetic polish; our turmeric glows with pure earth vitality.',
    description: 'Leading a cooperative of 42 village women along the Bhavani riverbank, Sivakami ensures that authentic high-curcumin Erode turmeric reaches city families unadulterated.'
  },
  {
    id: 'grower-selvaraj',
    name: 'Selvaraj & Vellingiri',
    village: 'Negamam & Kinathukadavu',
    district: 'Pollachi (Coimbatore)',
    state: 'Tamil Nadu',
    specialty: 'Vaagai Wood-Pressed Coconut & Gingelly Oils (Mara Chekku)',
    experience: '48 years of heirloom wooden oil milling',
    harvestMethod: 'Vaagai (Lebbeck) tree wooden mortars churning under 38°C without steam',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    quote: 'True cold-pressed oil needs time, not heat. The Vaagai wooden pestle preserves the living nutrients of Pollachi coconuts.',
    description: 'Operating an open-air yard where fallen Pollachi coconuts sun-dry naturally before slow extraction in heirloom wooden mortars, retaining celestial aroma.'
  },
  {
    id: 'grower-marimuthu',
    name: 'Marimuthu & Sengottaiyan',
    village: 'Thiruvaiyaru & Kumbakonam',
    district: 'Thanjavur (Cauvery Delta)',
    state: 'Tamil Nadu',
    specialty: 'Ancient Tamil Heritage Paddy (Karuppu Kavuni & Mappillai Samba)',
    experience: '3rd generation Cauvery Delta paddy stewards',
    harvestMethod: 'Traditional sickle harvest, courtyard sun-drying, single-milled bran intact',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
    quote: 'Cauvery water and delta silt give our heritage grains the stamina that built the Chola empire. Karuppu Kavuni and Mappillai Samba are royal gifts of our soil.',
    description: 'Stewarding 35 acres of ancestral delta silt fields, Marimuthu revived ancient Tamil paddy varieties that have 3x the minerals and fiber of hybrid polished rice.'
  },
  {
    id: 'grower-arumugam',
    name: 'Arumugam Nadar & Family',
    village: 'Udangudi & Sathankulam',
    district: 'Thoothukudi',
    state: 'Tamil Nadu',
    specialty: 'Pure Traditional Palmyra Palm Jaggery (Udangudi Karupatti - GI)',
    experience: '50 years of palmyra palm stewardship',
    harvestMethod: 'Dawn tapping of wild palmyra trees, slow reduction in open wood-fired cauldrons',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80',
    quote: 'The Palmyra is Tamil Nadu’s sacred state tree. Karupatti tapped before sunrise and set in coconut shells is nature’s purest, iron-rich nectar.',
    description: 'Arumugam climbs wild palmyra trees every morning at 4:30 AM to collect fresh sweet neera, boiling it into rock-hard, mineral-dense dark Karupatti.'
  },
  {
    id: 'grower-bomman',
    name: 'Bomman & Nilgiri Irula Stewards',
    village: 'Thengumarahada & Moyar Gorge',
    district: 'The Nilgiris',
    state: 'Tamil Nadu',
    specialty: 'Wild Rock-Bee Multi-Flora Forest Honey',
    experience: 'Generational tribal forest gatherers',
    harvestMethod: 'Ethical night harvesting using smoke torches; preserving queen bees and hive cores',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
    quote: 'We never harm the wild honeybee or destroy a living hive. We take only what the mountain forest generously shares with us.',
    description: 'Living in harmony with Western Ghats wildlife, Bomman leads an Irula tribal cooperative that sustainably gathers raw forest honey infused with rare wild medicinal blooms.'
  }
];

export const SOURCING_STEPS = [
  {
    step: '01',
    title: 'Tamil Nadu Soil Stewardship',
    subtitle: 'Nourishing Living Red Earth & Delta Silt',
    description: 'We partner directly with smallholder Tamil farmers in Kongu Nadu, Cauvery Delta, and Western Ghats foothill villages who practice Jeevamrutha enrichment and native seed conservation.',
    icon: '🌱'
  },
  {
    step: '02',
    title: 'Seasonal Dawn Harvesting',
    subtitle: 'Picked at Peak Earth Vitality',
    description: 'Crops are harvested at sunrise — tender Pirandai stems plucked with dew, Erode turmeric rhizomes cured in brass vats, and wild palmyra neera tapped before the morning sun heats the tree.',
    icon: '🌾'
  },
  {
    step: '03',
    title: 'Artisanal Vaagai Wood & Stone Milling',
    subtitle: 'Traditional Mara Chekku & Bilona Churning',
    description: 'No chemical solvent extractions, no artificial sulfur bleaches. We extract oils in traditional Pollachi Vaagai wood expellers and stone-grind grains to keep all natural enzymes and heat below 38°C.',
    icon: '🏺'
  },
  {
    step: '04',
    title: 'Village-to-City Cold-Chain Dispatch',
    subtitle: 'Aerated Eco-Packs Delivered Fresh',
    description: 'Packed in breathable banana-leaf and aerated paper wraps with recyclable cooling packs, arriving at metropolitan and international doorsteps with farm freshness intact.',
    icon: '📦'
  }
];
