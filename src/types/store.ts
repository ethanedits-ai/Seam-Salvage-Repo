export type AvailabilityStatus = '1 of 1' | 'Made to Order' | 'Archive / Sold';

export type SvgPresetId =
  | 'waistband_dark_denim'
  | 'waistband_detail'
  | 'carryall_camo_cargo'
  | 'carryall_detail'
  | 'holster_vintage_denim'
  | 'holster_detail'
  | 'bolster_buffalo_plaid'
  | 'bolster_detail'
  | 'tote_knit_upcycled'
  | 'tote_detail';

export interface ProductPhoto {
  id: string;
  dataUrl?: string;
  svgPreset?: SvgPresetId;
  caption: string;
}

export interface Product {
  id: string;
  title: string;
  price: number;
  availability: AvailabilityStatus;
  category: string;
  materialVibe: string;
  hardwareNotes: string;
  dimensions: string;
  description: string;
  photos: ProductPhoto[];
  createdAt: string;
}

export interface SellerConfig {
  sellerEmail: string;
  paypalUrl: string;
  shopTagline: string;
}

export interface WorkbenchTask {
  id: string;
  label: string;
  done: boolean;
}

export interface GuestbookEntry {
  id: string;
  name: string;
  handle: string;
  message: string;
  createdAt: string;
}

export interface BlogWidgetsState {
  mood: string;
  moodEmoji: string;
  listeningTo: string;
  workbench: WorkbenchTask[];
  guestbook: GuestbookEntry[];
}

export type CommissionStyleId =
  | 'waistband-bag'
  | 'zippered-carryall'
  | 'custom-sleeve'
  | 'bolster-pillow'
  | 'custom-mod';

export type CommissionVibeId =
  | 'dark-denim'
  | 'vintage-denim'
  | 'camo-cargo'
  | 'buffalo-plaid'
  | 'knit-upcycled';

export type CommissionAddonId =
  | 'chain-strap'
  | 'carabiner'
  | 'magnetic-snap'
  | 'exterior-tag'
  | 'cord-toggle';

export interface OrderDraft {
  source: 'catalog' | 'commission';
  itemTitle: string;
  unitPrice: number;
  maxQuantity: number;
  detailsSummary: string;
}

export interface StoreBackupPayload {
  version: number;
  exportedAt: string;
  sellerConfig: SellerConfig;
  products: Product[];
  widgets: BlogWidgetsState;
}
