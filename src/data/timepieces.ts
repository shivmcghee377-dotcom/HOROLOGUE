export type CollectionCategory = 'Classic' | 'Modern' | 'Heritage';

export interface WatchVariation {
  id: string;
  name: string;
  strapAndClasp: string;
  price: number;
  formattedPrice: string;
}

export interface WatchGalleryImage {
  url: string;
  alt: string;
  label: string;
}

export interface TechnicalSpec {
  label: string;
  value: string;
}

export interface Timepiece {
  ref: string;
  name: string;
  category: CollectionCategory;
  collectionTitle: string;
  summary: string;
  description: string;
  price: number;
  formattedPrice: string;
  order: number;
  featuredOnHome: boolean;
  primaryImage: string;
  primaryImageAlt: string;
  gallery: WatchGalleryImage[];
  variations: WatchVariation[];
  specs: TechnicalSpec[];
}

export interface CollectionChapter {
  chapter: string;
  category: CollectionCategory;
  title: string;
  description: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
}

export interface CraftPillar {
  index: string;
  kicker: string;
  title: string;
  description: string;
}

export interface EnquiryRecord {
  id: string;
  createdAt: string;
  fullName: string;
  email: string;
  timepieceRef: string;
  timepieceName: string;
  variationName?: string;
  indicativePrice?: string;
  notes?: string;
  source: 'homepage' | 'detail';
}

export const STITCH_IMAGES = {
  heroTimepiece:
    'https://lh3.googleusercontent.com/aida/ALJJyrAuwriHzQYdg7HVmC2cAcVjxamAPE-X60vc69eNq6RdhKoLlxBWjBShMFR_y7sPIOqiT6YbIksOsjR-J27fzepIVfXQl0jprHaE9-RAZHsUoUTG7f_5d2JrJXD-NrpqHPOytHOrTOLu2zP4eL73rbx_eofbUPfZUekFAR1PtemQ2RAmvQiR5z4rS4kqxX3cCNl4Y10P5s51EYtWVLHDWTR2GoyTog3xi7P4LyXNcgJvZNx9YILRhKCa',
  collectionClassic:
    'https://lh3.googleusercontent.com/aida/ALJJyrBp6JLw6qmqCkg09s3FuajAEhcrg-WF7sHnwlf86niILCNTEPtOchJ8EY0XjgL-4oa4-soJm6QYvc1uQxrviom9tw0pb82O3m2gPfTShtiAQapWPWnMzfP8FsppSIasJ7sER0g1GpSz5d7vB2k5AYWlivB1r9e5LiClnRvOfh0yDqQoFXMFRjXJINOFk1wKNc3yr-KBFfRJ333yIf7xnav6YIv8W7dJ81gi6B2jFS9OJYfG3TawxY-wbW59gQ',
  collectionModern:
    'https://lh3.googleusercontent.com/aida/ALJJyrA9182YPsoWLxtcdeP1V-wgXP2B8jXGnd8NWYcREpfelxo8Lcx2nngpCWTKmFZ3gRKUCWoI3yK1BFtbIW9vdJyiKc3RRNpmwTnaf4qRy-QwPISNTr_xg7KmlXWiBhxrYrDaqvcCGBhzD_j4qQ6IOCJLGvSr-eHk3xU8LsNDDqv2Thak6INkq0lEZNqfWlYDM2R2Mz_vReKFPkpYk-Cd_4gJltDR4M_PtMkzwDLpXl8uQ-xEFu3yNLq1AEWW',
  collectionHeritage:
    'https://lh3.googleusercontent.com/aida/ALJJyrCvb8Ljq37OvH8N9Zw4gQpUgE94uyxC_EElNQPPQWIGs__DBVOpuGMoxI3KHRRhHRnHVuXSwSsPELMoTCGrc0E4M71xQx4VL_EMsRZa9jHPgIJLdk2l-o58lm3LK8kE6Oan0bHatWr1gCNToUiwIYIrzgcAnz-L1yA7Cmjqlyog3h96VoHM8bPMBsfCJc0DcmzEPF21F98Cy-k3kxrnOcJSSs7i_Ec1ffEfy-CYgrJ0n2xHw4idFX8a21NHKRw',
  watchSouverain:
    'https://lh3.googleusercontent.com/aida/ALJJyrCnonKbC9pyuynXeLxX7UXUf-JVZtOUPg4OE_A3yusgEeemFJFlP_XXLWf90QoApGPbbyaqNeODZKuJMXVu733sEMw0MI1VkAocb_lIqbqKGm5tWhdE97kbjOxVF1xH7M2m17BSjYtPxggK276SHTW8kp4gLklFffvp2jorbJ7hR5Pik0UHHI5ZxFL7fOJcN_lOFprSz2GpgZ-2fTTFb7o4MrvrdeJmjmioADuTI-M481wMWAlIpsPJ_g',
  watchRegulateur:
    'https://lh3.googleusercontent.com/aida/ALJJyrAfweyHGYaw4b5bcbX7rl4cffJgeQ29gKq2elDFK0vdDfkRMjnljU_21tUg-tJaixFQcmzo8fQYat4pZKDcmp0U9_zFM5UUb1sMV3ZYpSiBKcLLXgUa5g39SEgMb62ZhmCWjC3UeWWhz72spQR-Bj6pTpYUCoGn9MwYgpCYd-Ytv-KZ7mTsH2ggifZHc9InrCpbyCmNtPN78D21hPS9lmGmFyPKbdjMFPMmn5xHpOLneIiennARq0U9FJo',
  watchTourbillon:
    'https://lh3.googleusercontent.com/aida/ALJJyrA39eP5eJ5SPZ_0Lkd2ivJFQuumMe72KU-jl3bGvcFIL_s5DiMguyZ4wJheboukXZtldKBTRFIXCfSiAFHaM12pHzczPI3nFqWJfo3N4DgXrq9Io_bKAJ_y-6TYCJ2ffFHZaKmUx8mfu8YJiBFV_otRhMFzjrPjrAFjR8gsYPegzg3NXqrugOqgVTgGvskb0Z13jBor5aAnZHNOfkniwboDpbBZEqZ8vNz-EQTKfxIpl2OmJWr6vi-sIfg',
  watchPerpetuel:
    'https://lh3.googleusercontent.com/aida/ALJJyrA7DtXhif45a1QKFuKoswGbNFAEMH4-TEMh1NF2Z040LG4gI0AcueKwxkdqOAgUpFAD0stXlCvkgmHm88mhy3c_cI2fcWT7eWmtlAK7d5x7NxxXFomo5ia4x3U1SPsEveMMsaRmvN77dsoz-ydF2tdGe0Azvh3OiEix8r-1iao9yb67L37vrIDLmKvblaM7i9Ud_6MoJGl7Y1OasUp4LftvlBqczPxrWj0CN54ejMKP4k_qPGP2fpyYqA',
  craftMovement:
    'https://lh3.googleusercontent.com/aida/ALJJyrCSxnOv81MLxRdXEXlf6jbJXRok-qtv_7RuF9HqIZfszoW1SIImUAVO7qhz-hX4nfzNu7D90AF1qnqiZPNWcedVrwtVqKCCr7oZNYEXvSFYWijAJLSmtOXP3nUm49L9knx7vMwpfGTX3KF6viEt_SYdCZT2_EP7OgQRnaHgs1u1KoXFx_Cay9eXr09OoItx5UQkZ0Qm4kuUXyG-5AGZKwEOjloeKgFCg0DreRiug0ybRYDMnjlX2kY',
  watchChronographe:
    'https://lh3.googleusercontent.com/aida/ALJJyrCpGsyhA9dN_CsHwBillWqSagnG-tYN1zDnObUC3IsjusM_6pc2_PXahkvU4N4SY9-WFoZ2Yit1-74zv3oOabmjzTKLu3vueHfxJjnn8PhjqXiGbEvgtkyRZz2NotJtbIiezZptV_kcFYj-UvDrpOaaFerzLjDSbKyWsxq6fQiR2IA1hlV9u-CHJcH39Yd6bxo0rvO_OZoa2NiIiT3q-Xpr9MgmbbeJZ8_fwDrSMaTHrIe-h_mzY3rR2d-FWw',
  watchGmt:
    'https://lh3.googleusercontent.com/aida/ALJJyrAynMxS5hrNJw6nKPIa6b_Tl8yMgJG_K6BsglgbKhkBJX2c2IFEpvuFECM9DQqZwffu-_6B9QZkYQNuY6cv_DNAcOZ4LfPnXRjbG-kXrp8K8FDSb9vwXQ9X5MNvDI0Y9Rnsindn-0r6yrHvULrCvwD5sD9c1EQIjZoQPvLWXM5x98H7VZv_mU3zkdRZ00_IGHyrDVR9HKz_L5N5dnyaKWg3BjNvQx326vMIdaeIeNGvZMs',
} as const;

export const COLLECTION_CHAPTERS: CollectionChapter[] = [
  {
    chapter: 'Chapter I',
    category: 'Classic',
    title: 'The Classic Collection',
    description:
      'Ultra-thin manual calibres, pure baton indices, and understated platinum proportions for quiet permanence.',
    ctaLabel: 'Explore Classic',
    image: STITCH_IMAGES.collectionClassic,
    imageAlt: 'The Classic Collection platinum dress watch',
  },
  {
    chapter: 'Chapter II',
    category: 'Modern',
    title: 'The Modern Collection',
    description:
      'Openworked architectural bridges, grade-5 brushed titanium, and high-frequency mechanical clarity.',
    ctaLabel: 'Explore Modern',
    image: STITCH_IMAGES.collectionModern,
    imageAlt: 'The Modern Collection architectural skeletonized titanium timepiece',
  },
  {
    chapter: 'Chapter III',
    category: 'Heritage',
    title: 'The Heritage Collection',
    description:
      "Monopusher chronographs and perpetual calendars honoring Geneva's nineteenth-century observatory trials.",
    ctaLabel: 'Explore Heritage',
    image: STITCH_IMAGES.collectionHeritage,
    imageAlt: 'The Heritage Collection Swiss mechanical chronograph',
  },
];

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    index: '01',
    kicker: '01 · Movements',
    title: 'In-House Calibres',
    description:
      'Free-sprung balance wheels and twin-barrel architectures regulated to -1/+2 seconds per day.',
  },
  {
    index: '02',
    kicker: '02 · Materials',
    title: 'Precious Metallurgy',
    description:
      'Cases milled from solid Platinum 950, grade-5 titanium, and satin-brushed 18k rose gold.',
  },
  {
    index: '03',
    kicker: '03 · Finishing',
    title: 'Hand Anglage',
    description:
      'Every German-silver bridge receives hand-beveled chamfers, black polish, and Côtes de Genève.',
  },
  {
    index: '04',
    kicker: '04 · Dials',
    title: 'Engine-Turned Guilloché',
    description:
      'Solid gold dial plates engraved on century-old rose engines and finished in deep obsidian lacquer.',
  },
];

export const TIMEPIECES: Timepiece[] = [
  {
    ref: 'HR-104',
    name: 'Chronomètre Souverain',
    category: 'Classic',
    collectionTitle: 'The Classic Collection',
    summary: '39mm Platinum 950 · Calibre HR-01 Manual · Obsidian Guilloché',
    description:
      'An emblem of Geneva restraint. The Chronomètre Souverain pairs a slim 39mm hand-turned case with an obsidian guilloché dial and our twin-barrel manual-winding Calibre HR-01.',
    price: 38500,
    formattedPrice: 'CHF 38,500',
    order: 1,
    featuredOnHome: true,
    primaryImage: STITCH_IMAGES.watchSouverain,
    primaryImageAlt: 'Chronomètre Souverain REF. HR-104 front studio photograph',
    gallery: [
      {
        url: STITCH_IMAGES.watchSouverain,
        alt: 'Chronomètre Souverain front dial view',
        label: 'Dial view',
      },
      {
        url: STITCH_IMAGES.craftMovement,
        alt: 'Calibre HR-01 exhibition caseback movement',
        label: 'Movement view',
      },
      {
        url: STITCH_IMAGES.heroTimepiece,
        alt: 'Chronomètre Souverain oblique case profile',
        label: 'Case profile',
      },
    ],
    variations: [
      {
        id: 'hr-104-pt',
        name: 'Platinum 950 / Obsidian Dial',
        strapAndClasp: 'Matte black alligator strap · Platinum pin buckle',
        price: 38500,
        formattedPrice: 'CHF 38,500',
      },
      {
        id: 'hr-104-rg',
        name: '18k Rose Gold / Porcelain Dial',
        strapAndClasp: 'Dark espresso alligator strap · 18k rose gold buckle',
        price: 34200,
        formattedPrice: 'CHF 34,200',
      },
      {
        id: 'hr-104-ti',
        name: 'Brushed Titanium / Slate Dial',
        strapAndClasp: 'Anthracite calfskin strap · Titanium folding clasp',
        price: 29800,
        formattedPrice: 'CHF 29,800',
      },
    ],
    specs: [
      { label: 'Calibre', value: 'HR-01 In-House Manual-Winding' },
      { label: 'Power Reserve', value: '72 Hours (Twin Barrel)' },
      { label: 'Frequency', value: '21,600 vph (3 Hz)' },
      { label: 'Case Dimensions', value: '39.0 mm × 8.4 mm' },
      { label: 'Water Resistance', value: '30 Meters (3 ATM)' },
      { label: 'Crystal', value: 'Domed Sapphire, Anti-Reflective' },
      { label: 'Movement Finish', value: 'German Silver, Hand-Beveled Anglage' },
      { label: 'Certification', value: 'Poinçon de Genève' },
    ],
  },
  {
    ref: 'HR-208',
    name: 'Régulateur Squelette',
    category: 'Modern',
    collectionTitle: 'The Modern Collection',
    summary: '40mm Brushed Titanium · Calibre HR-04 Openworked · Rhodium Bridges',
    description:
      'Architectural transparency executed at sub-millimeter tolerances. Separated hours, minutes, and running seconds float across openworked rhodium bridges inside a featherweight grade-5 titanium case.',
    price: 54000,
    formattedPrice: 'CHF 54,000',
    order: 2,
    featuredOnHome: true,
    primaryImage: STITCH_IMAGES.watchRegulateur,
    primaryImageAlt: 'Régulateur Squelette REF. HR-208 front studio photograph',
    gallery: [
      {
        url: STITCH_IMAGES.watchRegulateur,
        alt: 'Régulateur Squelette openworked dial view',
        label: 'Dial view',
      },
      {
        url: STITCH_IMAGES.craftMovement,
        alt: 'Calibre HR-04 openworked movement architecture',
        label: 'Movement view',
      },
      {
        url: STITCH_IMAGES.collectionModern,
        alt: 'Régulateur Squelette architectural profile',
        label: 'Case profile',
      },
    ],
    variations: [
      {
        id: 'hr-208-ti',
        name: 'Brushed Titanium / Rhodium Bridges',
        strapAndClasp: 'Graphite sailcloth strap · Titanium deployant clasp',
        price: 54000,
        formattedPrice: 'CHF 54,000',
      },
      {
        id: 'hr-208-pt',
        name: 'Platinum 950 / Ruthenium Bridges',
        strapAndClasp: 'Matte obsidian alligator strap · Platinum clasp',
        price: 63500,
        formattedPrice: 'CHF 63,500',
      },
      {
        id: 'hr-208-dlc',
        name: 'Micro-Blasted Titanium / Obsidian Bridges',
        strapAndClasp: 'Black nubuck strap · Blackened titanium buckle',
        price: 56200,
        formattedPrice: 'CHF 56,200',
      },
    ],
    specs: [
      { label: 'Calibre', value: 'HR-04 Openworked Manual-Winding' },
      { label: 'Power Reserve', value: '68 Hours (Single Fast Barrel)' },
      { label: 'Frequency', value: '28,800 vph (4 Hz)' },
      { label: 'Case Dimensions', value: '40.0 mm × 9.6 mm' },
      { label: 'Water Resistance', value: '50 Meters (5 ATM)' },
      { label: 'Crystal', value: 'Box Sapphire Front & Exhibition Back' },
      { label: 'Movement Finish', value: 'Frosted Bridges, 112 Internal Angles' },
      { label: 'Certification', value: 'Chronometer Observatory Tested' },
    ],
  },
  {
    ref: 'HR-312',
    name: 'Tourbillon Céleste',
    category: 'Modern',
    collectionTitle: 'The Modern Collection',
    summary: '41mm Platinum 950 · Calibre HR-09 Flying Tourbillon · Obsidian Dial',
    description:
      'Suspended without an upper bridge, the one-minute flying tourbillon cage weighs just 0.29 grams in titanium. Framed by a grand feu obsidian lacquer dial, it represents the apex of the manufacture.',
    price: 92000,
    formattedPrice: 'CHF 92,000',
    order: 3,
    featuredOnHome: true,
    primaryImage: STITCH_IMAGES.watchTourbillon,
    primaryImageAlt: 'Tourbillon Céleste REF. HR-312 front studio photograph',
    gallery: [
      {
        url: STITCH_IMAGES.watchTourbillon,
        alt: 'Tourbillon Céleste dial and flying tourbillon cage',
        label: 'Dial view',
      },
      {
        url: STITCH_IMAGES.craftMovement,
        alt: 'Calibre HR-09 exhibition movement view',
        label: 'Movement view',
      },
      {
        url: STITCH_IMAGES.heroTimepiece,
        alt: 'Tourbillon Céleste case flank profile',
        label: 'Case profile',
      },
    ],
    variations: [
      {
        id: 'hr-312-pt',
        name: 'Platinum 950 / Grand Feu Obsidian',
        strapAndClasp: 'Hand-stitched black alligator · Platinum folding clasp',
        price: 92000,
        formattedPrice: 'CHF 92,000',
      },
      {
        id: 'hr-312-wg',
        name: '18k White Gold / Slate Sunburst',
        strapAndClasp: 'Charcoal alligator strap · 18k white gold clasp',
        price: 88500,
        formattedPrice: 'CHF 88,500',
      },
      {
        id: 'hr-312-rg',
        name: '18k Rose Gold / Smoked Anthracite',
        strapAndClasp: 'Dark brown alligator strap · 18k rose gold clasp',
        price: 89800,
        formattedPrice: 'CHF 89,800',
      },
    ],
    specs: [
      { label: 'Calibre', value: 'HR-09 Flying Tourbillon Automatic' },
      { label: 'Power Reserve', value: '96 Hours (Series Twin Barrels)' },
      { label: 'Frequency', value: '21,600 vph (3 Hz)' },
      { label: 'Case Dimensions', value: '41.0 mm × 10.4 mm' },
      { label: 'Water Resistance', value: '30 Meters (3 ATM)' },
      { label: 'Crystal', value: 'Anti-Reflective Domed Sapphire' },
      { label: 'Movement Finish', value: 'Black-Polished Tourbillon Bridge' },
      { label: 'Certification', value: 'Poinçon de Genève · Numbered Edition' },
    ],
  },
  {
    ref: 'HR-401',
    name: 'Quantième Perpétuel',
    category: 'Heritage',
    collectionTitle: 'The Heritage Collection',
    summary: '39.5mm Platinum 950 · Calibre HR-12 Perpetual Moonphase · Porcelain Dial',
    description:
      'Mechanically programmed until the year 2100, the Quantième Perpétuel displays day, date, month, leap year, and an astronomical moonphase accurate to one day in 122 years over a luminous porcelain dial.',
    price: 68500,
    formattedPrice: 'CHF 68,500',
    order: 4,
    featuredOnHome: true,
    primaryImage: STITCH_IMAGES.watchPerpetuel,
    primaryImageAlt: 'Quantième Perpétuel REF. HR-401 front studio photograph',
    gallery: [
      {
        url: STITCH_IMAGES.watchPerpetuel,
        alt: 'Quantième Perpétuel calendar dial view',
        label: 'Dial view',
      },
      {
        url: STITCH_IMAGES.craftMovement,
        alt: 'Calibre HR-12 perpetual calendar movement',
        label: 'Movement view',
      },
      {
        url: STITCH_IMAGES.collectionHeritage,
        alt: 'Quantième Perpétuel heritage silhouette',
        label: 'Case profile',
      },
    ],
    variations: [
      {
        id: 'hr-401-pt',
        name: 'Platinum 950 / Porcelain Dial',
        strapAndClasp: 'Midnight matte alligator · Platinum pin buckle',
        price: 68500,
        formattedPrice: 'CHF 68,500',
      },
      {
        id: 'hr-401-rg',
        name: '18k Rose Gold / Obsidian Dial',
        strapAndClasp: 'Espresso alligator strap · 18k rose gold buckle',
        price: 64200,
        formattedPrice: 'CHF 64,200',
      },
      {
        id: 'hr-401-wg',
        name: '18k White Gold / Silvered Guilloché',
        strapAndClasp: 'Slate grey alligator strap · White gold buckle',
        price: 65800,
        formattedPrice: 'CHF 65,800',
      },
    ],
    specs: [
      { label: 'Calibre', value: 'HR-12 Micro-Rotor Perpetual Calendar' },
      { label: 'Power Reserve', value: '65 Hours (22k Gold Micro-Rotor)' },
      { label: 'Frequency', value: '21,600 vph (3 Hz)' },
      { label: 'Case Dimensions', value: '39.5 mm × 9.2 mm' },
      { label: 'Water Resistance', value: '30 Meters (3 ATM)' },
      { label: 'Crystal', value: 'Sapphire Front & Display Caseback' },
      { label: 'Movement Finish', value: 'Côtes de Genève & Circular Graining' },
      { label: 'Certification', value: 'Poinçon de Genève' },
    ],
  },
  {
    ref: 'HR-502',
    name: 'Chronographe Monopoussoir',
    category: 'Heritage',
    collectionTitle: 'The Heritage Collection',
    summary: '40mm Brushed Steel · Calibre HR-07 Column-Wheel · Anthracite Tachymeter',
    description:
      'Inspired by 1938 Geneva observatory timing instruments, the Monopoussoir consolidates start, stop, and zero-reset inside a single coaxial crown pusher driving a horizontal-clutch column-wheel calibre.',
    price: 46800,
    formattedPrice: 'CHF 46,800',
    order: 5,
    featuredOnHome: false,
    primaryImage: STITCH_IMAGES.watchChronographe,
    primaryImageAlt: 'Chronographe Monopoussoir REF. HR-502 front studio photograph',
    gallery: [
      {
        url: STITCH_IMAGES.watchChronographe,
        alt: 'Chronographe Monopoussoir tachymeter dial view',
        label: 'Dial view',
      },
      {
        url: STITCH_IMAGES.craftMovement,
        alt: 'Calibre HR-07 column-wheel chronograph movement',
        label: 'Movement view',
      },
      {
        url: STITCH_IMAGES.collectionHeritage,
        alt: 'Chronographe Monopoussoir coaxial crown profile',
        label: 'Case profile',
      },
    ],
    variations: [
      {
        id: 'hr-502-ss',
        name: 'Brushed Steel / Anthracite Tachymeter',
        strapAndClasp: 'Graphite calfskin strap · Steel pin buckle',
        price: 46800,
        formattedPrice: 'CHF 46,800',
      },
      {
        id: 'hr-502-pt',
        name: 'Platinum 950 / Slate Sector Dial',
        strapAndClasp: 'Matte black alligator strap · Platinum buckle',
        price: 58900,
        formattedPrice: 'CHF 58,900',
      },
      {
        id: 'hr-502-rg',
        name: '18k Rose Gold / Obsidian Telemeter',
        strapAndClasp: 'Dark brown alligator strap · Rose gold buckle',
        price: 54500,
        formattedPrice: 'CHF 54,500',
      },
    ],
    specs: [
      { label: 'Calibre', value: 'HR-07 Column-Wheel Monopusher' },
      { label: 'Power Reserve', value: '60 Hours (Manual-Winding)' },
      { label: 'Frequency', value: '18,000 vph (2.5 Hz Traditional)' },
      { label: 'Case Dimensions', value: '40.0 mm × 11.2 mm' },
      { label: 'Water Resistance', value: '30 Meters (3 ATM)' },
      { label: 'Crystal', value: 'Box-Profile Domed Sapphire' },
      { label: 'Movement Finish', value: 'Black-Polished Levers & Swan-Neck' },
      { label: 'Certification', value: 'Observatory Precision Certificate' },
    ],
  },
  {
    ref: 'HR-605',
    name: 'Heure Universelle',
    category: 'Classic',
    collectionTitle: 'The Classic Collection',
    summary: '40mm Brushed Titanium · Calibre HR-03 Dual Time · Platinum Bezel',
    description:
      'Engineered for effortless intercontinental passage, the Heure Universelle displays home and local time across 24 reference cities with a single-crown jumping hour mechanism and discrete day/night horizon.',
    price: 32400,
    formattedPrice: 'CHF 32,400',
    order: 6,
    featuredOnHome: false,
    primaryImage: STITCH_IMAGES.watchGmt,
    primaryImageAlt: 'Heure Universelle REF. HR-605 front studio photograph',
    gallery: [
      {
        url: STITCH_IMAGES.watchGmt,
        alt: 'Heure Universelle dual-time dial view',
        label: 'Dial view',
      },
      {
        url: STITCH_IMAGES.craftMovement,
        alt: 'Calibre HR-03 dual-time movement view',
        label: 'Movement view',
      },
      {
        url: STITCH_IMAGES.collectionClassic,
        alt: 'Heure Universelle slim bezel profile',
        label: 'Case profile',
      },
    ],
    variations: [
      {
        id: 'hr-605-ti',
        name: 'Brushed Titanium / Platinum Bezel',
        strapAndClasp: 'Anthracite alligator strap · Titanium deployant clasp',
        price: 32400,
        formattedPrice: 'CHF 32,400',
      },
      {
        id: 'hr-605-wg',
        name: '18k White Gold / Obsidian City Ring',
        strapAndClasp: 'Matte black alligator strap · White gold buckle',
        price: 39600,
        formattedPrice: 'CHF 39,600',
      },
      {
        id: 'hr-605-pt',
        name: 'Platinum 950 / Porcelain City Ring',
        strapAndClasp: 'Slate grey alligator strap · Platinum buckle',
        price: 44800,
        formattedPrice: 'CHF 44,800',
      },
    ],
    specs: [
      { label: 'Calibre', value: 'HR-03 Automatic Dual-Time' },
      { label: 'Power Reserve', value: '70 Hours (Ceramic Ball Bearings)' },
      { label: 'Frequency', value: '28,800 vph (4 Hz)' },
      { label: 'Case Dimensions', value: '40.0 mm × 9.8 mm' },
      { label: 'Water Resistance', value: '50 Meters (5 ATM)' },
      { label: 'Crystal', value: 'Domed Sapphire, Dual AR Coating' },
      { label: 'Movement Finish', value: 'Sunray Rotor, Hand-Beveled Edges' },
      { label: 'Certification', value: 'Poinçon de Genève' },
    ],
  },
];

export function getTimepieceByRef(ref: string | null): Timepiece {
  if (!ref) return TIMEPIECES[0];
  return (
    TIMEPIECES.find((w) => w.ref.toLowerCase() === ref.toLowerCase()) ||
    TIMEPIECES[0]
  );
}

export function getCompanionTimepieces(currentRef: string): Timepiece[] {
  const others = TIMEPIECES.filter((w) => w.ref !== currentRef);
  return others.slice(0, 3);
}
