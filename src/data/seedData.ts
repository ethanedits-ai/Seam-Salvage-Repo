import {
  BlogWidgetsState,
  CommissionAddonId,
  CommissionStyleId,
  CommissionVibeId,
  Product,
  SellerConfig,
} from '../types/store';

export const DEFAULT_SELLER_CONFIG: SellerConfig = {
  sellerEmail: 'ethan.seamsalvage@example.com',
  paypalUrl: 'https://paypal.me/ethanseamsalvage',
  shopTagline:
    '1-of-1 upcycled denim, salvaged cargo pockets & custom hardware stitched in small batches.',
};

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-waistband-01',
    title: 'Selvedge Waistband Crossbody Bag',
    price: 58,
    availability: '1 of 1',
    category: 'Bags',
    materialVibe: 'Dark Denim',
    hardwareNotes: 'Steel carabiner · Detachable chain strap · Woven ESS tag',
    dimensions: '10.5" W × 7" H × 2.5" D',
    description:
      'Constructed from a salvaged heavy-weight indigo jean waistband with intact belt loops, contrast marigold topstitching, lined interior zip pocket, and a chunky silver carabiner + curb chain strap.',
    photos: [
      {
        id: 'ph-wb-1',
        svgPreset: 'waistband_dark_denim',
        caption: 'Front waistband & chain silhouette',
      },
      {
        id: 'ph-wb-2',
        svgPreset: 'waistband_detail',
        caption: 'Carabiner, chain links & 1-of-1 tag closeup',
      },
    ],
    createdAt: '2026-11-12T10:00:00Z',
  },
  {
    id: 'prod-carryall-02',
    title: 'Woodland Camo Cargo Zip Carryall',
    price: 64,
    availability: 'Made to Order',
    category: 'Carryalls',
    materialVibe: 'Camo Cargo',
    hardwareNotes: 'YKK chunky zipper · Paracord toggle pull · Gusset pockets',
    dimensions: '13" W × 9.5" H × 4" D',
    description:
      'Double-gusseted BDU cargo leg pockets repurposed into an everyday zippered carryall. Features reinforced cotton webbing straps, pink paracord toggle zipper pull, and two snap-flap front pouches.',
    photos: [
      {
        id: 'ph-ca-1',
        svgPreset: 'carryall_camo_cargo',
        caption: 'Dual cargo pocket front layout',
      },
      {
        id: 'ph-ca-2',
        svgPreset: 'carryall_detail',
        caption: 'Ripstop weave & paracord toggle detail',
      },
    ],
    createdAt: '2026-11-14T15:30:00Z',
  },
  {
    id: 'prod-holster-03',
    title: '90s Wash Denim Gadget Holster',
    price: 38,
    availability: '1 of 1',
    category: 'Sleeves & Holsters',
    materialVibe: 'Vintage Denim',
    hardwareNotes: 'Magnetic snap closure · Copper rivets · Exterior tag flex',
    dimensions: '5.5" W × 8.25" H',
    description:
      'Soft sun-faded vintage denim sleeve sized for point-and-shoot cameras, handheld consoles, or large phones. Lined in quilted cotton batting with copper corner rivets and a hidden magnetic snap.',
    photos: [
      {
        id: 'ph-ho-1',
        svgPreset: 'holster_vintage_denim',
        caption: 'Vintage wash holster with flap & rivets',
      },
      {
        id: 'ph-ho-2',
        svgPreset: 'holster_detail',
        caption: 'Magnetic snap & rivet hardware macro',
      },
    ],
    createdAt: '2026-11-15T12:20:00Z',
  },
  {
    id: 'prod-bolster-04',
    title: 'Buffalo Plaid & Denim Bolster Pillow',
    price: 46,
    availability: 'Made to Order',
    category: 'Home & Soft Goods',
    materialVibe: 'Buffalo Plaid',
    hardwareNotes: 'Cord & toggle end-cinch · Salvaged denim end caps',
    dimensions: '18" L × 7.5" Diameter',
    description:
      'Cozy lumberjack flannel body paired with salvaged slate denim end-caps, contrast cream piping along the center seam, and an adjustable pink cord-lock cinch. Stuffed firm with recycled poly-fill.',
    photos: [
      {
        id: 'ph-bo-1',
        svgPreset: 'bolster_buffalo_plaid',
        caption: 'Bolster profile with denim end caps',
      },
      {
        id: 'ph-bo-2',
        svgPreset: 'bolster_detail',
        caption: 'Flannel weave & piped seam joinery',
      },
    ],
    createdAt: '2026-11-16T09:10:00Z',
  },
  {
    id: 'prod-tote-05',
    title: 'Cable-Knit & Sage Twill Patchwork Tote',
    price: 52,
    availability: 'Archive / Sold',
    category: 'Bags',
    materialVibe: 'Knit & Upcycled',
    hardwareNotes: 'Zigzag basting · Clip ring · Heavyweight pink webbing',
    dimensions: '14" W × 15" H × 3" D',
    description:
      'Felted cream cable-knit sweater panel backed with canvas stabilizer and fitted with a salvaged sage utility pocket. Finished with bubblegum zigzag bar-tacks and a clip-ready D-ring.',
    photos: [
      {
        id: 'ph-to-1',
        svgPreset: 'tote_knit_upcycled',
        caption: 'Patchwork knit tote front view',
      },
      {
        id: 'ph-to-2',
        svgPreset: 'tote_detail',
        caption: 'Reinforced pink zigzag stitching detail',
      },
    ],
    createdAt: '2026-11-10T18:00:00Z',
  },
];

export const INITIAL_WIDGETS: BlogWidgetsState = {
  mood: 'Running heavy #69 bonded nylon thread & sorting steel hardware',
  moodEmoji: '⚡',
  listeningTo: 'Atari Teenage Riot / 2002 Jungle & Breakcore Bootleg Tape',
  workbench: [
    {
      id: 'wb-1',
      label: 'Deconstruct 3 pairs of thrifted carpenter jeans for pocket stock',
      done: true,
    },
    {
      id: 'wb-2',
      label: 'Press 12mm antique brass magnetic snaps into camo sleeves',
      done: true,
    },
    {
      id: 'wb-3',
      label: 'Pattern test mini waistband coin pouch w/ steel carabiner',
      done: false,
    },
    {
      id: 'wb-4',
      label: 'Restock 2mm neon paracord + matte black cord locks',
      done: false,
    },
    {
      id: 'wb-5',
      label: 'Batch-sew exterior woven seam tags for November drop',
      done: false,
    },
  ],
  guestbook: [
    {
      id: 'gb-1',
      name: 'Mina',
      handle: 'minascrap.net',
      message:
        'grabbed the selvedge waistband bag last drop — chain hardware and bartack stitching are bulletproof.',
      createdAt: '2026-11-17',
    },
    {
      id: 'gb-2',
      name: 'Devon',
      handle: '@devon_mods',
      message:
        'still carrying my camo cargo sleeve daily, zero loose threads after 6 months on the bike.',
      createdAt: '2026-11-18',
    },
    {
      id: 'gb-3',
      name: 'Sora',
      handle: 'NYC / BBS',
      message:
        'this forum feed + synth deck takes me right back to 2003 gear boards. queuing a custom carryall soon.',
      createdAt: '2026-11-19',
    },
  ],
};

export interface CommissionOption<T extends string> {
  id: T;
  label: string;
  priceDelta: number;
  note: string;
}

export const COMMISSION_STYLES: CommissionOption<CommissionStyleId>[] = [
  {
    id: 'waistband-bag',
    label: 'Waistband Bag',
    priceDelta: 48,
    note: 'Salvaged pant waistband + belt loops + lined zip pouch',
  },
  {
    id: 'zippered-carryall',
    label: 'Zippered Carryall',
    priceDelta: 56,
    note: 'Boxed gusset everyday tote w/ top zipper',
  },
  {
    id: 'custom-sleeve',
    label: 'Custom Sleeve / Holster',
    priceDelta: 34,
    note: 'Padded camera, handheld, or tablet sleeve',
  },
  {
    id: 'bolster-pillow',
    label: 'Bolster / Pillow',
    priceDelta: 42,
    note: 'Piped cylindrical bolster or patchwork cushion',
  },
  {
    id: 'custom-mod',
    label: 'Custom Mod / Repair',
    priceDelta: 30,
    note: 'Send-in garment pocket graft, gusset, or hardware mod',
  },
];

export const COMMISSION_VIBES: CommissionOption<CommissionVibeId>[] = [
  {
    id: 'dark-denim',
    label: 'Dark Denim',
    priceDelta: 4,
    note: 'Heavy 13oz+ indigo w/ contrast gold or pink thread',
  },
  {
    id: 'vintage-denim',
    label: 'Vintage Denim',
    priceDelta: 6,
    note: 'Sun-faded 90s wash, soft drape & whiskering',
  },
  {
    id: 'camo-cargo',
    label: 'Camo Cargo',
    priceDelta: 8,
    note: 'Ripstop BDU surplus w/ intact utility pockets',
  },
  {
    id: 'buffalo-plaid',
    label: 'Buffalo Plaid',
    priceDelta: 4,
    note: 'Heavy brushed flannel backed w/ cotton canvas',
  },
  {
    id: 'knit-upcycled',
    label: 'Knit & Upcycled',
    priceDelta: 10,
    note: 'Stabilized sweater knit + contrast twill patchwork',
  },
];

export const COMMISSION_ADDONS: CommissionOption<CommissionAddonId>[] = [
  {
    id: 'chain-strap',
    label: 'Chain Strap',
    priceDelta: 12,
    note: 'Heavy nickel curb chain w/ swivel clasps',
  },
  {
    id: 'carabiner',
    label: 'Carabiner Clip',
    priceDelta: 5,
    note: 'Anodized or brushed steel utility carabiner',
  },
  {
    id: 'magnetic-snap',
    label: 'Magnetic Snap',
    priceDelta: 4,
    note: 'Concealed or rivet-cap magnetic flap closure',
  },
  {
    id: 'exterior-tag',
    label: 'Exterior Tag Flex',
    priceDelta: 3,
    note: 'Signature pink/cream woven Seam Salvage label',
  },
  {
    id: 'cord-toggle',
    label: 'Cord & Toggle',
    priceDelta: 4,
    note: 'Neon/pastel paracord pull + spring cord lock',
  },
];
