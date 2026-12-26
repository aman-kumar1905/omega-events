import { buildWhatsAppUrl } from '@/lib/utils'

/**
 * Contact & Brand Details
 * Note: Phone, office address, hours, and testimonial names carry [CLIENT_TO_CONFIRM]
 * in SPEC.md and should be replaced with verified client data before final production launch.
 */
export const BRAND = {
  name: 'Omega Event Management Company',
  shortName: 'Omega Events',
  tagline: 'Crafting landmark weddings, corporate galas, and live entertainment in Asansol since 2013.',
  foundedYear: 2013,
  rating: '4.7',
  reviewCount: '195+',
  phoneDisplay: '+91 96417 83404',
  phoneHref: 'tel:+919641783404',
  whatsappDigits: '919641783404',
  addressLine1: 'Mother Teresa Road, Hill View North / Chelidanga',
  addressLine2: 'Asansol, West Bengal 713304',
  hours: 'Mon – Sun: 10:00 AM – 8:30 PM IST',
  serviceAreas: ['Asansol', 'Durgapur', 'Raniganj', 'Burnpur', 'Dhanbad', 'Kolkata'],
  defaultWhatsAppMessage:
    'Hi Omega Events team, I would like to plan an event in Asansol/Durgapur. Please share availability and next steps.',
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
  eyebrow: 'ASANSOL • DURGAPUR • WEST BENGAL — SINCE 2013',
  headline: 'Bespoke Weddings, Corporate Galas & Live Shows — Produced Without Compromise.',
  subheadline:
    'From open-ground wedding transformations to full-scale celebrity concerts and corporate conferences, Omega Event Management handles design, sound, artists, and show-day logistics under one roof.',
  primaryCta: 'Estimate Your Event Budget',
  secondaryCta: 'WhatsApp Our Planners',
  trustStrip: '13+ Years in Asansol  •  4.7★ Rated (195+ Reviews)  •  Weddings, Corporate & Celebrity Production',
  ctaTrustLine: 'Est. 2013 • 4.7★ (195+ Reviews) • Transparent Itemized Quotes • Direct Senior Producer Call',
  heroImage:
    'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&fm=webp&w=1920&h=1080&q=78',
  heroImageAlt: 'Grand illuminated banquet hall prepared for a luxury evening gala and wedding reception',
} as const

export const PROOF_BAR_ITEMS = [
  { label: 'Est. 2013', detail: '13+ Years in Production' },
  { label: '4.7★ Rated', detail: '195+ Client Reviews' },
  { label: 'Asansol & Durgapur', detail: 'Serving All West Bengal' },
  { label: 'End-to-End Execution', detail: 'Design, AV, Artists & Logistics' },
] as const

export type ServiceId = 'weddings' | 'corporate' | 'concerts' | 'celebrity'

export interface ServiceVertical {
  id: ServiceId
  index: string
  categoryTag: 'Weddings' | 'Corporate' | 'Live & DJ' | 'Celebrity Shows'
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
    categoryTag: 'Weddings',
    title: 'Luxury Weddings & Venue Design',
    shortDescription:
      'Complete architectural mandaps, open-ground venue transformations, sangeet staging, floral styling, hospitality desks, and end-to-end guest flow across Asansol and Durgapur.',
    detailedOverview:
      'We architect complete wedding environments from bare grounds, banquet lawns, and heritage bungalows. One production desk coordinates structural mandap fabrication, candlelit dining layouts, sangeet sound, bridal entries, and multi-day guest hospitality.',
    deliverables: [
      'Custom architectural mandaps & reception stages',
      'Open-ground waterproofing, flooring & ambient facade lighting',
      'Sangeet choreography staging, LED backdrop & DJ console',
      'Fresh floral styling, table curation & welcome lounges',
      'Hospitality desks, RSVP check-in & vendor timeline control',
    ],
    idealFor: 'Multi-day weddings, open-ground receptions & destination celebrations',
    leadTime: '3 – 6 months recommended for Nov–Feb peak dates',
    shortLeadTime: '3–6 mo lead time',
    image:
      'https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?auto=format&fit=crop&fm=webp&w=1600&h=1200&q=78',
    imageAlt: 'Grand Indian luxury wedding mandap and warm illuminated floral venue design',
    estimatorDefaultType: 'wedding',
  },
  {
    id: 'corporate',
    index: '02',
    categoryTag: 'Corporate',
    title: 'Corporate Events & Conferences',
    shortDescription:
      'Annual galas, product launches, dealer meets, award nights, and townhalls with precision AV setups, LED walls, stage branding, and tight run-of-show management.',
    detailedOverview:
      'Built for industrial houses, PSU teams, corporate HR heads, and regional enterprises across the Asansol–Durgapur belt. We manage technical CAD stage plans, P2/P3 LED walls, clear voice acoustics, branded registration zones, and punctual show calling.',
    deliverables: [
      'High-resolution LED video walls & stage branding fascia',
      'Keynote audio engineering, lapel mics & backup redundancy',
      'Delegate registration desks, badges & VIP holding lounges',
      'Award-night lighting cues, trophy desks & emcee scripts',
      'Full run-of-show floor command & post-event documentation',
    ],
    idealFor: 'Annual galas, dealer meets, PSU townhalls & product launches',
    leadTime: '3 – 4 weeks typical turnaround',
    shortLeadTime: '3–4 wk lead time',
    image:
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&fm=webp&w=1600&h=1200&q=78',
    imageAlt: 'Dark moody corporate keynote gala stage illuminated by precision spotlights',
    estimatorDefaultType: 'corporate',
  },
  {
    id: 'concerts',
    index: '03',
    categoryTag: 'Live & DJ',
    title: 'Live Concerts, Musical Nights & DJ',
    shortDescription:
      'Concert-grade line-array sound, truss lighting rigs, kinetic stage effects, and high-energy DJ or live band production built for large crowds and seamless acoustics.',
    detailedOverview:
      'When crowd energy and sound clarity cannot fail, our technical crew deploys balanced line-array PA systems, motorized truss rigs, intelligent moving-head beams, CO2/sparkular effects, and barricade layout planning tailored for stadium grounds and club lawns.',
    deliverables: [
      'Concert-grade line-array sound & digital mixing console',
      'Full box-truss rigging, intelligent beams & wash lighting',
      'Kinetic LED wings, visual Jockey (VJ) syncing & stage effects',
      'Crowd barricading, power-generator sync & acoustic checks',
      'Dedicated DJ / live-band stage plot & monitor engineering',
    ],
    idealFor: 'Cultural fests, club nights, college concerts & festive open-air shows',
    leadTime: '4 – 8 weeks recommended for large truss builds',
    shortLeadTime: '4–8 wk lead time',
    image:
      'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&fm=webp&w=1600&h=1200&q=78',
    imageAlt: 'Massive open-air concert stage lighting beams over a cheering night crowd',
    estimatorDefaultType: 'concert',
  },
  {
    id: 'celebrity',
    index: '04',
    categoryTag: 'Celebrity Shows',
    title: 'Celebrity, Artist & PR Management',
    shortDescription:
      'Direct artist booking, technical riders, travel hospitality, green-room security, and event PR for Bollywood performers, playback singers, anchors, and regional headliners.',
    detailedOverview:
      'Our artist desk handles contract negotiation, flight and transit coordination, 5-star green rooms, sound-check riders, bouncer deployment, and press relations—removing every backstage bottleneck for organizers and corporate hosts.',
    deliverables: [
      'Direct booking for playback singers, Bollywood artists & anchors',
      'Complete contract handling, payment schedules & rider compliance',
      'Airport transfers, green-room hospitality & VIP entourage desks',
      'Stage-side security coordination & backstage access control',
      'Media coverage coordination, teaser assets & event PR',
    ],
    idealFor: 'Headliner nights, wedding sangeet appearances & flagship brand launches',
    leadTime: '2 – 6 months based on artist calendar availability',
    shortLeadTime: '2–6 mo lead time',
    image:
      'https://images.unsplash.com/photo-1453090927415-5f45085b65c0?auto=format&fit=crop&fm=webp&w=1600&h=1200&q=78',
    imageAlt: 'Stage microphone illuminated by a dramatic spotlight during a live headliner show',
    estimatorDefaultType: 'celebrity',
  },
]

/* ──────────────────────────────────────────────────────────
 * 60-Second Event Budget Estimator (Deterministic Matrix)
 * ────────────────────────────────────────────────────────── */
export type EstimatorEventType = 'wedding' | 'corporate' | 'concert' | 'celebrity'
export type EstimatorGuestBand = 'u150' | '150_400' | '400_800' | '800plus'
export type EstimatorTier = 'signature' | 'grand' | 'bespoke'
export type EstimatorCity = 'Asansol' | 'Durgapur' | 'Raniganj / Burnpur' | 'Other West Bengal'

export const ESTIMATOR_EVENT_TYPES: {
  id: EstimatorEventType
  label: string
  subtitle: string
  baseMin: number
  baseMax: number
}[] = [
  {
    id: 'wedding',
    label: 'Luxury Wedding',
    subtitle: 'Mandap, reception, sangeet & hospitality',
    baseMin: 3.0,
    baseMax: 5.2,
  },
  {
    id: 'corporate',
    label: 'Corporate Event',
    subtitle: 'Conference, annual gala & LED stage',
    baseMin: 2.2,
    baseMax: 3.8,
  },
  {
    id: 'concert',
    label: 'Live Concert / DJ Night',
    subtitle: 'Line-array sound, truss lighting & effects',
    baseMin: 2.8,
    baseMax: 4.8,
  },
  {
    id: 'celebrity',
    label: 'Celebrity / Private Gala',
    subtitle: 'Artist booking, riders & bespoke venue build',
    baseMin: 5.5,
    baseMax: 9.0,
  },
]

export const ESTIMATOR_GUEST_BANDS: {
  id: EstimatorGuestBand
  label: string
  note: string
  multiplier: number
}[] = [
  { id: 'u150', label: 'Up to 150', note: 'Intimate gala or private showcase', multiplier: 0.85 },
  { id: '150_400', label: '150 – 400', note: 'Mid-scale reception or corporate summit', multiplier: 1.15 },
  { id: '400_800', label: '400 – 800', note: 'Grand open-ground or cultural night', multiplier: 1.55 },
  { id: '800plus', label: '800+ Guests', note: 'Full-scale concert or landmark wedding', multiplier: 2.1 },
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
    highlights: ['Full open-ground venue build', 'Concert line-array + kinetic visuals', 'Artist & VIP hospitality desk'],
  },
]

export const ESTIMATOR_CITIES: { id: EstimatorCity; travelFactor: number }[] = [
  { id: 'Asansol', travelFactor: 1.0 },
  { id: 'Durgapur', travelFactor: 1.05 },
  { id: 'Raniganj / Burnpur', travelFactor: 1.02 },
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
 * Portfolio Showcase Items (Demo Unsplash Assets Tagged for Client Swap)
 * ────────────────────────────────────────────────────────── */
export type PortfolioCategory = 'All' | 'Weddings' | 'Corporate' | 'Live & DJ' | 'Celebrity Shows'

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Weddings',
  'Corporate',
  'Live & DJ',
  'Celebrity Shows',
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
  aspect: 'landscape' | 'portrait'
  demoAssetNote: string
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'open-ground-royal-mandap',
    title: 'Open-Ground Wedding Reception & Pavilion',
    category: 'Weddings',
    location: 'Asansol',
    year: '2025',
    scale: '750 Guests',
    summary:
      'Bare-ground evening transformation featuring an architectural floral canopy, warm chandelier rigging, candlelit banquet tables, and synchronized bridal entry cues.',
    scope: ['Architectural Mandap', 'Ambient Facade Lighting', 'Hospitality Desk'],
    image:
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&fm=webp&w=1600&h=1200&q=78',
    imageAlt: 'Candlelit wedding banquet reception under warm architectural chandeliers',
    aspect: 'landscape',
    demoAssetNote: 'Demo imagery — replace with verified Asansol wedding photo on launch.',
  },
  {
    id: 'durgapur-annual-summit',
    title: 'Annual Leadership Gala & Award Night',
    category: 'Corporate',
    location: 'Durgapur',
    year: '2025',
    scale: '450 Delegates',
    summary:
      'Precision keynote auditorium setup with wide LED fascia, dual backup mic channels, stage wash choreography, and delegate registration desk.',
    scope: ['LED Video Wall', 'Keynote Audio Rig', 'Run-of-Show Command'],
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&fm=webp&w=1600&h=1200&q=78',
    imageAlt: 'Packed corporate conference auditorium illuminated by dark blue stage lights',
    aspect: 'landscape',
    demoAssetNote: 'Demo imagery — replace with verified Durgapur corporate event photo on launch.',
  },
  {
    id: 'burnpur-winter-music-fest',
    title: 'Winter Musical Night & Line-Array Arena',
    category: 'Live & DJ',
    location: 'Burnpur',
    year: '2024',
    scale: '1,200+ Crowd',
    summary:
      'Open-air concert rig with full box-truss beam lighting, balanced acoustic throw across the lawn, live band backline, and crowd safety barricading.',
    scope: ['Line-Array Sound', 'Box-Truss Lighting', 'Barricade & Power Grid'],
    image:
      'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&fm=webp&w=1600&h=1200&q=78',
    imageAlt: 'High-energy concert stage with dramatic spotlight beams and night crowd',
    aspect: 'landscape',
    demoAssetNote: 'Demo imagery — replace with verified Burnpur concert photo on launch.',
  },
  {
    id: 'celebrity-playback-evening',
    title: 'Headliner Playback Vocal Night',
    category: 'Celebrity Shows',
    location: 'Asansol',
    year: '2024',
    scale: '950 Guests',
    summary:
      'Full artist booking and rider fulfillment including airport hospitality, dedicated green-room security, monitor engineering, and press coordination.',
    scope: ['Artist Desk & Contract', 'Technical Rider Execution', 'VIP Backstage Security'],
    image:
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&fm=webp&w=1600&h=1200&q=78',
    imageAlt: 'Live vocalist performing under golden overhead concert spotlights',
    aspect: 'portrait',
    demoAssetNote: 'Demo imagery — replace with verified headliner night photo on launch.',
  },
  {
    id: 'golden-sangeet-showcase',
    title: 'Sangeet Courtyard & Illuminated Dining',
    category: 'Weddings',
    location: 'Durgapur',
    year: '2025',
    scale: '500 Guests',
    summary:
      'Multi-zone wedding evening blending an intimate draped dining gallery with a concert-grade sangeet dance floor and intelligent uplighting.',
    scope: ['Custom Sangeet Stage', 'Dining Curation', 'DJ & Lighting Rig'],
    image:
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&fm=webp&w=1600&h=1200&q=78',
    imageAlt: 'Golden evening wedding dinner courtyard decorated with warm string lights',
    aspect: 'landscape',
    demoAssetNote: 'Demo imagery — replace with verified sangeet event photo on launch.',
  },
  {
    id: 'club-dj-spotlight-set',
    title: 'Late-Night DJ Console & Kinetic Lights',
    category: 'Live & DJ',
    location: 'Raniganj',
    year: '2024',
    scale: '600 Guests',
    summary:
      'Custom elevated DJ booth, synchronized haze and beam programming, low-end subwoofer array, and seamless transition from dinner to peak dance hours.',
    scope: ['Custom DJ Booth', 'Kinetic Beam FX', 'Audio Technician Desk'],
    image:
      'https://images.unsplash.com/photo-1574155376612-bfa4ed8aabfd?auto=format&fit=crop&fm=webp&w=1600&h=1200&q=78',
    imageAlt: 'DJ console and crowd immersed in dramatic nocturnal club stage lighting',
    aspect: 'portrait',
    demoAssetNote: 'Demo imagery — replace with verified DJ night photo on launch.',
  },
  {
    id: 'heritage-wedding-stage',
    title: 'Intimate Bridal Suite & Floral Mandap',
    category: 'Weddings',
    location: 'Asansol',
    year: '2024',
    scale: '300 Guests',
    summary:
      'Layered ivory florals, brass accents, and warm architectural wash lights tailored for a refined family-first ceremony with seamless photography angles.',
    scope: ['Bespoke Floral Styling', 'Stage Lighting Design', 'Guest Seating Flow'],
    image:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&fm=webp&w=1600&h=1200&q=78',
    imageAlt: 'Refined bridal wedding ceremony styled with warm evening lights and florals',
    aspect: 'landscape',
    demoAssetNote: 'Demo imagery — replace with verified wedding ceremony photo on launch.',
  },
  {
    id: 'acoustic-stage-spotlight',
    title: 'Acoustic Showcase & VIP Gala Performance',
    category: 'Celebrity Shows',
    location: 'Durgapur',
    year: '2025',
    scale: '350 Guests',
    summary:
      'Curated live artist evening built for a private industrial family gala, prioritizing warm acoustic balance, tight cueing, and discreet green-room hospitality.',
    scope: ['Artist Booking', 'Warm Acoustic Mixing', 'Discreet VIP Security'],
    image:
      'https://images.unsplash.com/photo-1561264974-153c4dacddd2?auto=format&fit=crop&fm=webp&w=1600&h=1200&q=78',
    imageAlt: 'Live stage microphone and warm concert spotlights illuminating a dark hall',
    aspect: 'landscape',
    demoAssetNote: 'Demo imagery — replace with verified private gala photo on launch.',
  },
  {
    id: 'industrial-townhall-stage',
    title: 'Industrial Dealers Meet & Gala Dinner',
    category: 'Corporate',
    location: 'Asansol',
    year: '2024',
    scale: '550 Attendees',
    summary:
      'Turnkey evening uniting product unveilings, executive keynotes, and seated gala dining under a single synchronized production timetable.',
    scope: ['Product Reveal Cueing', 'Wide Stage Fabrication', 'Hospitality Coordination'],
    image:
      'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&fm=webp&w=1600&h=1200&q=78',
    imageAlt: 'Moody luxury gala hall and stage illumination for a corporate evening',
    aspect: 'landscape',
    demoAssetNote: 'Demo imagery — replace with verified dealers meet photo on launch.',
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
      'Yes. While our headquarters is on Mother Teresa Road in Asansol, we regularly produce weddings, corporate galas, and concerts across Durgapur, Raniganj, Burnpur, Dhanbad, and Kolkata.',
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
  'Luxury Wedding',
  'Corporate Event',
  'Live Concert / DJ Night',
  'Celebrity / Artist Booking',
  'Private Celebration',
] as const

export const INQUIRY_BUDGET_OPTIONS = [
  '₹1L – ₹3L',
  '₹3L – ₹7L',
  '₹7L – ₹15L',
  '₹15L+',
  'Not Decided Yet',
] as const
