import { buildWhatsAppUrl } from '@/lib/utils'

/**
 * Contact & Brand Details
 * Note: Phone, office address, hours, and testimonial names carry [CLIENT_TO_CONFIRM]
 * in SPEC.md and should be replaced with verified client data before final production launch.
 */
export const BRAND = {
  name: 'Omega Event Management Company',
  shortName: 'Omega Events',
  tagline:
    'Crafting landmark weddings, private nights, corporate galas, and live entertainment across Asansol, Durgapur, and Kolkata since 2013.',
  foundedYear: 2013,
  rating: '4.7',
  reviewCount: '195+',
  phoneDisplay: '+91 96417 83404',
  phoneHref: 'tel:+919641783404',
  whatsappDigits: '919641783404',
  addressLine1: 'Mother Teresa Road, Hill View North / Chelidanga',
  addressLine2: 'Asansol, West Bengal 713304',
  hours: 'Mon – Sun: 10:00 AM – 8:30 PM IST',
  serviceAreas: ['Asansol', 'Durgapur', 'Kolkata', 'Raniganj', 'Burnpur', 'Dhanbad'],
  defaultWhatsAppMessage:
    'Hi Omega Events team, I would like to plan an event in Asansol/Durgapur/Kolkata. Please share availability and next steps.',
} as const

export const DEFAULT_WHATSAPP_URL = buildWhatsAppUrl(
  BRAND.whatsappDigits,
  BRAND.defaultWhatsAppMessage,
)

export const PAGE_META = {
  home: {
    title: 'Omega Events Asansol | Weddings, Corporate & Live Shows',
    description:
      "Asansol's trusted event management company since 2013. Custom weddings, corporate galas, celebrity nights & DJ setups across Asansol-Durgapur. Get a quote.",
  },
  services: {
    title: 'Event Services in Asansol | Weddings, Concerts & Corporate',
    description:
      "Explore Omega Events' full-service planning in Asansol: wedding decor, corporate conferences, artist booking, and live sound setups. Book your date today.",
  },
  portfolio: {
    title: 'Event Portfolio & Gallery | Omega Events Company Asansol',
    description:
      'Browse weddings, open-ground decor transformations, musical nights, and celebrity shows produced by Omega Events in Asansol and Durgapur since 2013.',
  },
  contact: {
    title: 'Book Your Event | Omega Events Management Company Asansol',
    description:
      'Plan your wedding, corporate gala, or live show with Omega Events Asansol. Use our 60-second budget estimator or WhatsApp our planners for instant dates.',
  },
} as const

export const HERO_CONTENT = {
  eyebrow: 'ASANSOL • DURGAPUR • KOLKATA — SINCE 2013',
  headline: 'Bespoke Weddings, Corporate Galas & Live Shows — Produced Without Compromise.',
  subheadline:
    'From open-ground wedding transformations to DJ nights, dealer meets, destination builds, and celebrity concerts, Omega Event Management handles design, sound, artists, and show-day logistics under one roof.',
  primaryCta: 'Estimate Your Event Budget',
  secondaryCta: 'WhatsApp Our Planners',
  trustStrip: '13+ Years in Asansol  •  4.7★ Rated (195+ Reviews)  •  Weddings, Corporate & Celebrity Production',
  ctaTrustLine: 'Est. 2013 • 4.7★ (195+ Reviews) • Transparent Itemized Quotes • Direct Senior Producer Call',
  // Verified HTTP 200 image/webp, 206.4 kB — soaring warm golden chandelier & floral gala hall
  heroImage:
    'https://images.unsplash.com/photo-1712314947761-a8d718bd8c32?auto=format&fit=crop&fm=webp&w=1600&h=900&q=40',
  heroImageAlt: 'Grand golden chandelier banquet hall with floral arches prepared for a luxury Indian wedding gala',
} as const

export const PROOF_BAR_ITEMS = [
  { label: 'Est. 2013', detail: '13+ Years in Production' },
  { label: '4.7★ Rated', detail: '195+ Client Reviews' },
  { label: 'Asansol & Durgapur', detail: 'Serving Kolkata & West Bengal' },
  { label: 'End-to-End Execution', detail: 'Design, AV, Artists & Logistics' },
] as const

export type ServiceId =
  | 'weddings'
  | 'dj-parties'
  | 'corporate'
  | 'concerts'
  | 'celebrity'
  | 'destination'

export type PortfolioCategory =
  | 'All'
  | 'Weddings & Sangeet'
  | 'DJ & Private Parties'
  | 'Corporate & Launches'
  | 'Concerts & Celebrity'

export interface ServiceVertical {
  id: ServiceId
  index: string
  categoryTag: Exclude<PortfolioCategory, 'All'> | 'Destination & Brands'
  title: string
  shortDescription: string
  detailedOverview: string
  deliverables: string[]
  idealFor: string
  leadTime: string
  shortLeadTime: string
  image: string
  imageAlt: string
  estimatorDefaultType: EstimatorEventType
}

export const SERVICE_VERTICALS: ServiceVertical[] = [
  {
    id: 'weddings',
    index: '01',
    categoryTag: 'Weddings & Sangeet',
    title: 'Luxury Weddings & Multi-Day Celebrations',
    shortDescription:
      'Haldi, Mehendi, Sangeet, architectural mandaps, receptions, and open-ground builds with floral styling, hospitality desks, and clockwork guest flow.',
    detailedOverview:
      'We architect complete multi-day wedding worlds from bare grounds, banquet lawns, and heritage bungalows across Asansol, Durgapur, and Kolkata. One production desk runs Haldi, Mehendi, Sangeet staging, mandap fabrication, dining layouts, and guest hospitality.',
    deliverables: [
      'Custom architectural mandaps & grand reception stages',
      'Haldi & Mehendi daytime courtyards, cabanas & floral styling',
      'Sangeet choreography stage, LED backdrop & entry FX',
      'Open-ground waterproofing, flooring & ambient facade lighting',
      'Hospitality desks, RSVP check-in & family timeline control',
    ],
    idealFor: 'Multi-day weddings, open-ground receptions & sangeet showcases',
    leadTime: '3 – 6 months recommended for Nov–Feb peak dates',
    shortLeadTime: '3–6 mo lead time',
    // Verified HTTP 200 image/webp, 233.6 kB
    image:
      'https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?auto=format&fit=crop&fm=webp&w=1200&h=900&q=54',
    imageAlt: 'Grand Indian luxury wedding mandap and warm illuminated floral venue design',
    estimatorDefaultType: 'wedding',
  },
  {
    id: 'dj-parties',
    index: '02',
    categoryTag: 'DJ & Private Parties',
    title: 'DJ Nights, Cocktail & Private Parties',
    shortDescription:
      'Sangeet after-parties, club and NYE nights, milestone birthdays, and anniversary soirees with custom DJ consoles, lounge bars, and kinetic lighting.',
    detailedOverview:
      'Designed for high-energy evenings where lighting atmosphere and low-end punch carry the night. We fabricate sleek dark-luxury DJ booths, cocktail lounge islands, synchronized moving beams, haze programming, and tight sound checks for private venues and clubs.',
    deliverables: [
      'Custom elevated DJ console & LED fascia styling',
      'Club-grade subwoofer array & acoustic tuning',
      'Intelligent beam lighting, warm cocktail uplights & haze FX',
      'Curated lounge seating, bar frontage & VIP zones',
      'Dedicated DJ booking, emcee cues & late-night sound management',
    ],
    idealFor: 'Sangeet after-parties, NYE club nights, 25th/50th birthdays & anniversaries',
    leadTime: '2 – 4 weeks typical turnaround',
    shortLeadTime: '2–4 wk lead time',
    // Verified HTTP 200 image/webp, 119.7 kB — warm amber/gold beams over celebrating crowd
    image:
      'https://images.unsplash.com/photo-1598387993281-cecf8b71a8f8?auto=format&fit=crop&fm=webp&w=1200&h=900&q=74',
    imageAlt: 'Upscale DJ console and cheering night crowd under warm golden stage beams',
    estimatorDefaultType: 'dj_party',
  },
  {
    id: 'corporate',
    index: '03',
    categoryTag: 'Corporate & Launches',
    title: 'Corporate Galas & Dealer Meets',
    shortDescription:
      'Annual award nights, conferences, product launches, and townhalls with precision P2/P3 LED walls, crisp AV rigs, stage branding, and tight run-of-show control.',
    detailedOverview:
      'Built for industrial houses, PSU teams, corporate HR heads, and regional enterprises across Asansol, Durgapur, and Kolkata. We manage technical stage plots, high-res LED walls, redundant keynote microphones, branded registration desks, and punctual show calling.',
    deliverables: [
      'High-resolution LED video walls & stage branding fascia',
      'Keynote audio engineering, lapel mics & backup redundancy',
      'Delegate registration desks, badges & VIP holding lounges',
      'Award-night lighting cues, reveal automation & emcee scripts',
      'Full run-of-show floor command & post-event documentation',
    ],
    idealFor: 'Annual award nights, dealer meets, conferences & product launches',
    leadTime: '3 – 4 weeks typical turnaround',
    shortLeadTime: '3–4 wk lead time',
    // Verified HTTP 200 image/webp, 149.5 kB — clean architectural wooden conference ballroom
    image:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&fm=webp&w=1200&h=900&q=74',
    imageAlt: 'Architectural corporate conference ballroom with wide presentation screens and round banquet seating',
    estimatorDefaultType: 'corporate',
  },
  {
    id: 'concerts',
    index: '04',
    categoryTag: 'Concerts & Celebrity',
    title: 'Live Concerts, College Fests & Cultural Shows',
    shortDescription:
      'Durga and Kali Puja mega nights, college fests, and open-air musical evenings with line-array sound, box-truss lighting rigs, and crowd-safe layouts.',
    detailedOverview:
      'When crowd energy and sound clarity cannot fail, our technical crew deploys balanced line-array PA systems, motorized truss rigs, kinetic lighting beams, sparkular effects, power synchronization, and crowd barricading tailored for grounds and auditoriums.',
    deliverables: [
      'Concert-grade line-array sound & digital mixing console',
      'Full box-truss rigging, moving-head beams & wash lighting',
      'Stage fabrication, LED side wings & special effects',
      'Crowd barricading, silent DG power sync & acoustic checks',
      'Live-band backline plot & dedicated monitor engineering',
    ],
    idealFor: 'Durga/Kali Puja mega nights, college fests & open-air concerts',
    leadTime: '4 – 8 weeks recommended for large truss builds',
    shortLeadTime: '4–8 wk lead time',
    // Verified HTTP 200 image/webp, 118.6 kB
    image:
      'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&fm=webp&w=1200&h=900&q=74',
    imageAlt: 'Massive open-air concert stage lighting beams over a cheering night crowd',
    estimatorDefaultType: 'concert',
  },
  {
    id: 'celebrity',
    index: '05',
    categoryTag: 'Concerts & Celebrity',
    title: 'Celebrity, Artist & Band Management',
    shortDescription:
      'Direct booking, technical riders, travel hospitality, green-room security, and PR for playback singers, live bands, anchors, and Bollywood headliners.',
    detailedOverview:
      'Our artist desk handles contract negotiation, flight and transit coordination, 5-star green rooms, technical sound-check riders, bouncer deployment, and press relations—removing every backstage bottleneck for organizers, families, and corporate hosts.',
    deliverables: [
      'Direct booking for playback singers, live bands, Bollywood talent & anchors',
      'Contract handling, payment schedules & technical rider compliance',
      'Airport transfers, green-room hospitality & VIP entourage desks',
      'Stage-side security coordination & backstage access control',
      'Media coverage coordination, teaser assets & event PR',
    ],
    idealFor: 'Headliner nights, celebrity sangeet appearances & flagship brand reveals',
    leadTime: '2 – 6 months based on artist calendar availability',
    shortLeadTime: '2–6 mo lead time',
    // Verified HTTP 200 image/webp, 76.3 kB — live vocalist under golden concert spotlight
    image:
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&fm=webp&w=1200&h=900&q=74',
    imageAlt: 'Live vocalist performing passionately under a golden concert spotlight with atmospheric haze',
    estimatorDefaultType: 'celebrity',
  },
  {
    id: 'destination',
    index: '06',
    categoryTag: 'Destination & Brands',
    title: 'Destination Events & Brand Activations',
    shortDescription:
      'Shantiniketan, Kolkata, and resort destination weddings alongside high-footfall exhibitions, mall activations, and experiential brand pavilions.',
    detailedOverview:
      'Whether transporting a 250-guest wedding weekend to Shantiniketan or fabricating a sharp experiential booth in Kolkata, our logistics desk manages outstation vendor routing, travel desks, custom booth carpentry, and multi-day show supervision.',
    deliverables: [
      'Resort & heritage property scouting across Shantiniketan & Kolkata',
      'Outstation logistics, fleet transfers & welcome hospitality kits',
      'Custom exhibition stalls, retail pop-ups & mall activations',
      'Interactive brand engagement setups, AV loops & promoter staffing',
      'End-to-end site production & teardown on strict venue clocks',
    ],
    idealFor: 'Resort weddings, Shantiniketan weekends, exhibitions & mall activations',
    leadTime: '4 – 12 weeks depending on venue & fabrication scope',
    shortLeadTime: '4–12 wk lead time',
    // Verified HTTP 200 image/webp, 204.6 kB — soaring warm string-lit destination pavilion hall
    image:
      'https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&fm=webp&w=1200&h=900&q=72',
    imageAlt: 'Warm golden destination pavilion draped with fairy lights and grand chandelier for a luxury weekend wedding',
    estimatorDefaultType: 'destination',
  },
]

/* ──────────────────────────────────────────────────────────
 * 60-Second Event Budget Estimator (Deterministic Matrix)
 * ────────────────────────────────────────────────────────── */
export type EstimatorEventType =
  | 'wedding'
  | 'dj_party'
  | 'corporate'
  | 'concert'
  | 'celebrity'
  | 'destination'

export type EstimatorGuestBand = 'u150' | '150_400' | '400_800' | '800plus'
export type EstimatorTier = 'signature' | 'grand' | 'bespoke'
export type EstimatorCity =
  | 'Asansol'
  | 'Durgapur'
  | 'Kolkata'
  | 'Raniganj / Burnpur'
  | 'Dhanbad'
  | 'Other West Bengal'

export const ESTIMATOR_EVENT_TYPES: {
  id: EstimatorEventType
  label: string
  subtitle: string
  typicallyCovers: string
  baseMin: number
  baseMax: number
  inquiryOption: string
}[] = [
  {
    id: 'wedding',
    label: 'Luxury Wedding / Sangeet',
    subtitle: 'Haldi, mehendi, mandap, reception & open-ground build',
    typicallyCovers: 'Architectural mandap, Haldi/Mehendi florals, Sangeet AV & show-day hospitality desks',
    baseMin: 3.2,
    baseMax: 5.5,
    inquiryOption: 'Luxury Wedding / Multi-Day Celebration',
  },
  {
    id: 'dj_party',
    label: 'DJ Night / Private Party',
    subtitle: 'After-party, cocktail night, birthday or anniversary',
    typicallyCovers: 'Custom DJ console, club-grade subwoofer rig, warm kinetic beams & lounge bar styling',
    baseMin: 1.5,
    baseMax: 2.8,
    inquiryOption: 'DJ Night / Cocktail / Private Party',
  },
  {
    id: 'corporate',
    label: 'Corporate Gala / Dealer Meet',
    subtitle: 'Award night, conference, launch & P2/P3 LED wall',
    typicallyCovers: 'Wide LED backdrop, redundant keynote audio, branded registration & stage show-calling',
    baseMin: 2.4,
    baseMax: 4.2,
    inquiryOption: 'Corporate Gala / Dealer Meet',
  },
  {
    id: 'concert',
    label: 'Live Concert / College Fest',
    subtitle: 'Puja mega night, line-array sound & truss rig',
    typicallyCovers: 'Line-array PA, full box-truss beam rig, silent DG sync, barricades & monitor desk',
    baseMin: 3.0,
    baseMax: 5.0,
    inquiryOption: 'Live Concert / College Fest / Cultural Show',
  },
  {
    id: 'celebrity',
    label: 'Celebrity / Artist Show',
    subtitle: 'Playback singers, live bands, riders & VIP security',
    typicallyCovers: 'Direct artist contract, tech rider execution, green-room security & VIP transit desk',
    baseMin: 5.5,
    baseMax: 9.2,
    inquiryOption: 'Celebrity / Artist & Band Management',
  },
  {
    id: 'destination',
    label: 'Destination / Brand Event',
    subtitle: 'Shantiniketan/Kolkata resorts, expos & mall activations',
    typicallyCovers: 'Outstation vendor routing, custom pavilion/stall build, guest kits & on-site supervision',
    baseMin: 4.0,
    baseMax: 7.0,
    inquiryOption: 'Destination Event / Brand Activation',
  },
]

export const ESTIMATOR_GUEST_BANDS: {
  id: EstimatorGuestBand
  label: string
  note: string
  multiplier: number
}[] = [
  { id: 'u150', label: 'Up to 150', note: 'Intimate gala, cocktail or brand showcase', multiplier: 0.85 },
  { id: '150_400', label: '150 – 400', note: 'Mid-scale reception, sangeet or summit', multiplier: 1.15 },
  { id: '400_800', label: '400 – 800', note: 'Grand open-ground or cultural night', multiplier: 1.55 },
  { id: '800plus', label: '800+ Guests', note: 'Mega Puja night, fest or landmark wedding', multiplier: 2.1 },
]

export const ESTIMATOR_TIERS: {
  id: EstimatorTier
  label: string
  description: string
  multiplier: number
  highlights: string[]
}[] = [
  {
    id: 'signature',
    label: 'Signature (Clean & Modern)',
    description: 'Refined architectural styling, dependable pro sound, crisp lighting.',
    multiplier: 1.0,
    highlights: ['Curated stage & focal decor', 'Standard pro PA & warm wash lights', 'Show-day floor manager'],
  },
  {
    id: 'grand',
    label: 'Grand (Custom Decor + Pro AV)',
    description: 'Custom fabricated sets, wide LED walls, truss beams, guest flow desks.',
    multiplier: 1.65,
    highlights: ['Custom structural stage / mandap', 'LED wall + truss beam lighting rig', 'Dedicated multi-desk crew'],
  },
  {
    id: 'bespoke',
    label: 'Bespoke Luxury (Full Venue Build + Artists)',
    description: 'Complete bare-ground transformation, concert acoustics, headliner desk.',
    multiplier: 2.5,
    highlights: ['Full open-ground / resort build', 'Concert line-array + kinetic visuals', 'Artist & VIP hospitality desk'],
  },
]

export const ESTIMATOR_CITIES: { id: EstimatorCity; travelFactor: number }[] = [
  { id: 'Asansol', travelFactor: 1.0 },
  { id: 'Durgapur', travelFactor: 1.04 },
  { id: 'Kolkata', travelFactor: 1.18 },
  { id: 'Raniganj / Burnpur', travelFactor: 1.02 },
  { id: 'Dhanbad', travelFactor: 1.08 },
  { id: 'Other West Bengal', travelFactor: 1.15 },
]

export interface EstimatorBreakdownItem {
  label: string
  percent: number
}

const ALLOCATION_BY_TYPE: Record<EstimatorEventType, EstimatorBreakdownItem[]> = {
  wedding: [
    { label: 'Venue Design, Mandap & Florals', percent: 48 },
    { label: 'Lighting, Sound & Sangeet AV', percent: 24 },
    { label: 'Hospitality, Entries & Guest Flow', percent: 16 },
    { label: 'Show-Day Command & Logistics', percent: 12 },
  ],
  dj_party: [
    { label: 'Club Sound, Subwoofers & DJ Desk', percent: 36 },
    { label: 'Beam Lighting, Haze & FX', percent: 28 },
    { label: 'Custom Console, Bar & Lounge Decor', percent: 24 },
    { label: 'Floor Command & Acoustics Check', percent: 12 },
  ],
  corporate: [
    { label: 'Stage Fascia, LED Wall & Branding', percent: 38 },
    { label: 'Conference Audio & Lighting Tech', percent: 32 },
    { label: 'Registration & VIP Lounges', percent: 16 },
    { label: 'Show Calling & Crew Operations', percent: 14 },
  ],
  concert: [
    { label: 'Line-Array Sound & Backline', percent: 36 },
    { label: 'Truss Rig, Beams & Stage FX', percent: 32 },
    { label: 'Stage Fabrication & Barricades', percent: 18 },
    { label: 'Power, Safety & Show Command', percent: 14 },
  ],
  celebrity: [
    { label: 'Artist / Headliner Fee & Riders', percent: 46 },
    { label: 'Custom Stage, LED & Concert AV', percent: 28 },
    { label: 'Travel, Green-Room & Security', percent: 16 },
    { label: 'PR, Permissions & Show Direction', percent: 10 },
  ],
  destination: [
    { label: 'Venue Build / Stall Fabrication', percent: 38 },
    { label: 'Outstation Logistics & Hospitality', percent: 28 },
    { label: 'AV, Lighting & Experiential Tech', percent: 20 },
    { label: 'On-Site Supervision & Permitting', percent: 14 },
  ],
}

export interface EstimatorResult {
  minLakhs: number
  maxLakhs: number
  displayRange: string
  isPlusRange: boolean
  allocations: EstimatorBreakdownItem[]
}

export function calculateEventEstimate(
  eventType: EstimatorEventType,
  guests: EstimatorGuestBand,
  tier: EstimatorTier,
  city: EstimatorCity,
): EstimatorResult {
  const typeObj =
    ESTIMATOR_EVENT_TYPES.find((item) => item.id === eventType) ?? ESTIMATOR_EVENT_TYPES[0]
  const guestObj =
    ESTIMATOR_GUEST_BANDS.find((item) => item.id === guests) ?? ESTIMATOR_GUEST_BANDS[1]
  const tierObj =
    ESTIMATOR_TIERS.find((item) => item.id === tier) ?? ESTIMATOR_TIERS[0]
  const cityObj =
    ESTIMATOR_CITIES.find((item) => item.id === city) ?? ESTIMATOR_CITIES[0]

  const factor = guestObj.multiplier * tierObj.multiplier * cityObj.travelFactor
  const rawMin = typeObj.baseMin * factor
  const rawMax = typeObj.baseMax * factor

  // Safe floor guarantees we never emit ₹0 or NaN
  const safeMin = Math.max(1.5, Math.round(rawMin * 2) / 2)
  const safeMax = Math.max(safeMin + 1.0, Math.round(rawMax * 2) / 2)

  const formatVal = (val: number) => (Number.isInteger(val) ? `₹${val}L` : `₹${val.toFixed(1)}L`)

  if (safeMin >= 18) {
    return {
      minLakhs: safeMin,
      maxLakhs: safeMax,
      displayRange: `${formatVal(safeMin)}+`,
      isPlusRange: true,
      allocations: ALLOCATION_BY_TYPE[eventType],
    }
  }

  return {
    minLakhs: safeMin,
    maxLakhs: safeMax,
    displayRange: `${formatVal(safeMin)} – ${formatVal(safeMax)}`,
    isPlusRange: false,
    allocations: ALLOCATION_BY_TYPE[eventType],
  }
}

/* ──────────────────────────────────────────────────────────
 * Portfolio Showcase Items (12 Verified HTTP 200 WebP Assets)
 * Exactly 3 items per category filter tab
 * ────────────────────────────────────────────────────────── */
export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Weddings & Sangeet',
  'DJ & Private Parties',
  'Corporate & Launches',
  'Concerts & Celebrity',
]

export interface PortfolioItem {
  id: string
  title: string
  category: Exclude<PortfolioCategory, 'All'>
  location: string
  year: string
  scale: string
  summary: string
  scope: string[]
  image: string
  imageAlt: string
  demoAssetNote: string
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  // ── Weddings & Sangeet (3) ───────────────────────────────
  {
    id: 'open-ground-royal-mandap',
    title: 'Open-Ground Wedding Reception & Pavilion',
    category: 'Weddings & Sangeet',
    location: 'Asansol',
    year: '2025',
    scale: '750 Guests',
    summary:
      'Bare-ground evening transformation featuring an architectural floral canopy, warm chandelier rigging, candlelit banquet tables, and synchronized bridal entry cues.',
    scope: ['Architectural Mandap', 'Ambient Facade Lighting', 'Hospitality Desk'],
    image:
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&fm=webp&w=1200&h=900&q=74',
    imageAlt: 'Candlelit wedding banquet reception under warm architectural chandeliers',
    demoAssetNote: 'Demo imagery — replace with verified Asansol wedding photo on launch.',
  },
  {
    id: 'royal-indian-mandap-suite',
    title: 'Grand Indian Mandap & Haldi-Mehendi Suite',
    category: 'Weddings & Sangeet',
    location: 'Durgapur',
    year: '2025',
    scale: '600 Guests',
    summary:
      'Multi-day wedding production spanning a sunlit floral courtyard, carved brass mandap build, chandelier canopy, and warm evening pheras lighting.',
    scope: ['Multi-Day Design', 'Carved Mandap Build', 'Guest Flow Control'],
    image:
      'https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?auto=format&fit=crop&fm=webp&w=1200&h=900&q=54',
    imageAlt: 'Grand Indian luxury wedding mandap and warm illuminated floral canopy',
    demoAssetNote: 'Demo imagery — replace with verified Durgapur mandap photo on launch.',
  },
  {
    id: 'shantiniketan-destination-wedding',
    title: 'Destination Resort Wedding Weekend',
    category: 'Weddings & Sangeet',
    location: 'Shantiniketan',
    year: '2024',
    scale: '280 Guests',
    summary:
      'Full outstation production with resort welcome hampers, draped evening dining gallery, acoustic lawn ceremony, and dedicated family hospitality desk.',
    scope: ['Outstation Logistics', 'Dining Curation', 'Acoustic Ceremony Rig'],
    image:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&fm=webp&w=1200&h=900&q=74',
    imageAlt: 'Refined destination wedding reception dining table dressed with florals and candles',
    demoAssetNote: 'Demo imagery — replace with verified destination wedding photo on launch.',
  },

  // ── DJ & Private Parties (3) ─────────────────────────────
  {
    id: 'club-dj-spotlight-set',
    title: 'Late-Night DJ Console & Golden Beams',
    category: 'DJ & Private Parties',
    location: 'Raniganj',
    year: '2025',
    scale: '600 Guests',
    summary:
      'Custom elevated DJ booth, synchronized amber beam choreography, low-end subwoofer array, and seamless transition from dinner to peak dance hours.',
    scope: ['Custom DJ Booth', 'Golden Beam FX', 'Audio Technician Desk'],
    image:
      'https://images.unsplash.com/photo-1598387993281-cecf8b71a8f8?auto=format&fit=crop&fm=webp&w=1200&h=900&q=74',
    imageAlt: 'Elevated DJ console and celebrating crowd under warm golden stage beams',
    demoAssetNote: 'Demo imagery — replace with verified DJ night photo on launch.',
  },
  {
    id: 'golden-sangeet-afterparty',
    title: 'Sangeet Courtyard & Cocktail After-Party',
    category: 'DJ & Private Parties',
    location: 'Kolkata',
    year: '2025',
    scale: '420 Guests',
    summary:
      'Soaring warm pavilion cocktail lounge paired with sculpted chandelier lighting, curated DJ showcase, and custom bar frontage built for late-night celebration.',
    scope: ['Cocktail Pavilion Decor', 'Warm Lighting Design', 'DJ & Sound Rig'],
    image:
      'https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&fm=webp&w=1200&h=900&q=72',
    imageAlt: 'Warm golden fairy-lit pavilion hall dressed for a luxury cocktail after-party',
    demoAssetNote: 'Demo imagery — replace with verified sangeet after-party photo on launch.',
  },
  {
    id: 'nye-club-showcase',
    title: 'NYE Countdown Night & Club Production',
    category: 'DJ & Private Parties',
    location: 'Asansol',
    year: '2024',
    scale: '500 Guests',
    summary:
      'Full club-night sound takeover featuring headliner DJ set, warm amber spotlight washes, midnight FX cues, and structured VIP entry flow.',
    scope: ['Headliner DJ Desk', 'VIP Table Zones', 'Midnight Show FX'],
    image:
      'https://images.unsplash.com/photo-1577648884063-1d3d1477b8a7?auto=format&fit=crop&fm=webp&w=1200&h=900&q=74',
    imageAlt: 'Nightclub crowd dancing under atmospheric amber and gold spotlights',
    demoAssetNote: 'Demo imagery — replace with verified NYE event photo on launch.',
  },

  // ── Corporate & Launches (3) ─────────────────────────────
  {
    id: 'durgapur-annual-summit',
    title: 'Annual Leadership Gala & Award Night',
    category: 'Corporate & Launches',
    location: 'Durgapur',
    year: '2025',
    scale: '450 Delegates',
    summary:
      'Precision keynote auditorium setup with wide LED fascia, dual backup mic channels, stage wash choreography, and delegate registration desk.',
    scope: ['LED Video Wall', 'Keynote Audio Rig', 'Run-of-Show Command'],
    image:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&fm=webp&w=1200&h=900&q=74',
    imageAlt: 'Architectural corporate conference ballroom with dual wide screens and round gala tables',
    demoAssetNote: 'Demo imagery — replace with verified Durgapur corporate event photo on launch.',
  },
  {
    id: 'industrial-dealer-keynote',
    title: 'Industrial Dealer Meet & Product Launch',
    category: 'Corporate & Launches',
    location: 'Asansol',
    year: '2025',
    scale: '550 Attendees',
    summary:
      'Turnkey launch stage uniting dramatic overhead lighting, crisp keynote audio engineering, executive stage cueing, and seated gala dining.',
    scope: ['Product Reveal Cueing', 'Conference Audio Tech', 'Hospitality Coordination'],
    image:
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&fm=webp&w=1200&h=900&q=74',
    imageAlt: 'Close-up keynote microphone overlooking a warmly lit corporate audience hall',
    demoAssetNote: 'Demo imagery — replace with verified dealer meet photo on launch.',
  },
  {
    id: 'kolkata-brand-activation',
    title: 'Executive Townhall & Brand Summit',
    category: 'Corporate & Launches',
    location: 'Kolkata',
    year: '2024',
    scale: '380 Attendees',
    summary:
      'High-impact auditorium summit and panel evening engineered for sharp audio clarity, branded stage geometry, and rapid single-day turnaround.',
    scope: ['Stage Branding Build', 'Panel Audio Tech', 'Rapid Load-In Crew'],
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&fm=webp&w=1200&h=900&q=74',
    imageAlt: 'Corporate summit auditorium filled with delegates under architectural spotlighting',
    demoAssetNote: 'Demo imagery — replace with verified Kolkata corporate photo on launch.',
  },

  // ── Concerts & Celebrity (3) ─────────────────────────────
  {
    id: 'burnpur-winter-music-fest',
    title: 'Mega Puja Night & Line-Array Arena',
    category: 'Concerts & Celebrity',
    location: 'Burnpur',
    year: '2024',
    scale: '1,500+ Crowd',
    summary:
      'Open-air concert rig with full box-truss beam lighting, balanced acoustic throw across the lawn, live band backline, and crowd safety barricading.',
    scope: ['Line-Array Sound', 'Box-Truss Lighting', 'Barricade & Power Grid'],
    image:
      'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&fm=webp&w=1200&h=900&q=74',
    imageAlt: 'High-energy concert stage glowing with golden beams above a packed open-air crowd',
    demoAssetNote: 'Demo imagery — replace with verified concert photo on launch.',
  },
  {
    id: 'celebrity-playback-evening',
    title: 'Headliner Playback Vocal Night',
    category: 'Concerts & Celebrity',
    location: 'Asansol',
    year: '2025',
    scale: '950 Guests',
    summary:
      'Full artist booking and rider fulfillment including airport hospitality, dedicated green-room security, monitor engineering, and press coordination.',
    scope: ['Artist Desk & Contract', 'Technical Rider Execution', 'VIP Backstage Security'],
    image:
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&fm=webp&w=1200&h=900&q=74',
    imageAlt: 'Live vocalist performing under a golden spotlight with celebratory stage haze',
    demoAssetNote: 'Demo imagery — replace with verified headliner night photo on launch.',
  },
  {
    id: 'college-fest-band-stage',
    title: 'College Fest Live Band & Truss Show',
    category: 'Concerts & Celebrity',
    location: 'Durgapur',
    year: '2024',
    scale: '1,200+ Students',
    summary:
      'High-output open-ground festival production pairing concert beam arrays, dual digital consoles, artist green rooms, and rapid band changeovers.',
    scope: ['Live Band Backline', 'Concert Beam Array', 'Stage Command Desk'],
    image:
      'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&fm=webp&w=1200&h=900&q=74',
    imageAlt: 'Live festival crowd silhouetted against fiery golden-red concert stage lights',
    demoAssetNote: 'Demo imagery — replace with verified college fest photo on launch.',
  },
]

/* ──────────────────────────────────────────────────────────
 * Process Section (01 – 04 Sequential Production Ledger)
 * ────────────────────────────────────────────────────────── */
export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Venue Walkthrough',
    description:
      'We inspect your venue dimensions, power load, guest entry points, and timeline before quoting a single rupee.',
  },
  {
    step: '02',
    title: 'Concept & Production Blueprint',
    description:
      'You get a clear moodboard, stage and seating layout, AV spec sheet, and itemized budget with zero hidden add-ons.',
  },
  {
    step: '03',
    title: 'Fabrication & Artist Lock',
    description:
      'In-house decor builds, vetted lighting/sound rigs, and locked artist riders managed on one master schedule.',
  },
  {
    step: '04',
    title: 'Show-Day Command',
    description:
      'Dedicated floor managers run every cue, vendor check-in, and contingency so you stay a guest at your own event.',
  },
] as const

/* ──────────────────────────────────────────────────────────
 * Testimonials
 * ────────────────────────────────────────────────────────── */
export const TESTIMONIALS = [
  {
    quote:
      'They turned an empty open ground into a wedding venue our entire family still talks about. Every lighting cue and guest entry ran on clockwork.',
    author: 'S. Chatterjee',
    role: 'Wedding Client, Asansol',
    eventType: 'Luxury Wedding',
  },
  {
    quote:
      "Our annual corporate gala for 450 attendees needed zero audio glitches and strict schedule control. Omega's production team delivered ahead of time.",
    author: 'R. Mukherjee',
    role: 'Regional Operations Lead, Durgapur',
    eventType: 'Corporate Gala',
  },
  {
    quote:
      'From artist coordination to crowd sound balance, the musical night felt like a metro-city concert right here in Asansol.',
    author: 'A. Banerjee',
    role: 'Cultural Committee Head, Burnpur',
    eventType: 'Live Concert',
  },
] as const

/* ──────────────────────────────────────────────────────────
 * FAQs (5 Real Local Buyer Objections)
 * ────────────────────────────────────────────────────────── */
export const FAQS = [
  {
    id: 'booking-window',
    question: 'How early should we book Omega Events for a wedding or major show?',
    answer:
      "For peak winter wedding dates (November–February) and celebrity concerts, we recommend locking dates 3 to 6 months ahead. For corporate events, we can execute with 3 to 4 weeks' notice.",
  },
  {
    id: 'service-area',
    question: 'Do you work outside Asansol?',
    answer:
      'Yes. While our headquarters is on Mother Teresa Road in Asansol, we regularly produce weddings, corporate galas, destination events, and concerts across Durgapur, Raniganj, Burnpur, Dhanbad, Shantiniketan, and Kolkata.',
  },
  {
    id: 'modular-booking',
    question: 'Can we book only decor, AV/DJ, or artist management separately?',
    answer:
      'Yes. You can hire us for full turnkey production or book specific verticals such as venue decor, concert sound and lighting, or celebrity/artist booking.',
  },
  {
    id: 'pricing-structure',
    question: 'How does pricing work — do you have fixed packages?',
    answer:
      'Every venue and guest count changes the technical setup. Use our 60-second estimator above for a ballpark range, and we provide a line-by-line transparent quote after a quick venue and brief review.',
  },
  {
    id: 'celebrity-logistics',
    question: 'Do you handle celebrity riders, permissions, and backstage logistics?',
    answer:
      'Yes. Our artist management desk handles booking contracts, technical sound riders, hospitality, stage security coordination, and show-day cueing.',
  },
] as const

export const INQUIRY_EVENT_OPTIONS = [
  'Luxury Wedding / Multi-Day Celebration',
  'DJ Night / Cocktail / Private Party',
  'Corporate Gala / Dealer Meet',
  'Live Concert / College Fest / Cultural Show',
  'Celebrity / Artist & Band Management',
  'Destination Event / Brand Activation',
  'Private Celebration',
] as const

export const INQUIRY_BUDGET_OPTIONS = [
  '₹1L – ₹3L',
  '₹3L – ₹7L',
  '₹7L – ₹15L',
  '₹15L+',
  'Not Decided Yet',
] as const
