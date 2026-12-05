import {
  DEFAULT_SELLER_CONFIG,
  INITIAL_PRODUCTS,
  INITIAL_WIDGETS,
} from '../data/seedData';
import { BlogWidgetsState, Product, SellerConfig } from '../types/store';

const DB_NAME = 'ethans_seam_salvage_db';
const DB_VERSION = 1;
const STORE_NAME = 'store_data';

export const LEGACY_LS_KEYS = {
  PRODUCTS: 'ess_products_v1',
  SELLER_CONFIG: 'ess_seller_config_v1',
  WIDGETS: 'ess_widgets_v1',
  VISITOR_COUNT: 'ess_visitor_count_v1',
  SESSION_VISITED: 'ess_session_visited_v1',
} as const;

export type StoreDataKey =
  | 'products'
  | 'sellerConfig'
  | 'widgets'
  | 'visitorCount'
  | 'ownerPinCustom';

export interface HydratedStoreState {
  products: Product[];
  sellerConfig: SellerConfig;
  widgets: BlogWidgetsState;
  visitorCount: number;
  ownerPin: string | null;
  usingIndexedDB: boolean;
  migratedFromLocalStorage: boolean;
}

function readLegacyLocalStorage<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function clearLegacyLocalStorageKeys(): void {
  try {
    localStorage.removeItem(LEGACY_LS_KEYS.PRODUCTS);
    localStorage.removeItem(LEGACY_LS_KEYS.SELLER_CONFIG);
    localStorage.removeItem(LEGACY_LS_KEYS.WIDGETS);
    localStorage.removeItem(LEGACY_LS_KEYS.VISITOR_COUNT);
  } catch {
    // Ignore storage removal errors
  }
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error('Failed to open IndexedDB'));
  });
}

async function idbGet<T>(db: IDBDatabase, key: StoreDataKey): Promise<T | undefined> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const req = store.get(key);
    req.onsuccess = () => resolve(req.result as T | undefined);
    req.onerror = () => reject(req.error ?? new Error(`Failed reading ${key}`));
  });
}

async function idbSetMany(
  db: IDBDatabase,
  entries: Partial<Record<StoreDataKey, unknown>>
): Promise<void> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);

    (Object.entries(entries) as [StoreDataKey, unknown][]).forEach(
      ([key, value]) => {
        if (value !== undefined) {
          store.put(value, key);
        }
      }
    );

    tx.oncomplete = () => resolve();
    tx.onerror = () =>
      reject(tx.error ?? new Error('Failed writing batch to IndexedDB'));
  });
}

export async function saveStoreKey<T>(
  key: StoreDataKey,
  value: T
): Promise<boolean> {
  try {
    const db = await openDatabase();
    await idbSetMany(db, { [key]: value });
    db.close();
    return true;
  } catch {
    return false;
  }
}

export async function deleteStoreKey(key: StoreDataKey): Promise<boolean> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error(`Failed deleting ${key}`));
    });
    db.close();
    return true;
  } catch {
    return false;
  }
}

export async function initAndMigrateStore(): Promise<HydratedStoreState> {
  try {
    const db = await openDatabase();

    const [idbProducts, idbConfig, idbWidgets, idbVisitorCount, idbCustomPin] =
      await Promise.all([
        idbGet<Product[]>(db, 'products'),
        idbGet<SellerConfig>(db, 'sellerConfig'),
        idbGet<BlogWidgetsState>(db, 'widgets'),
        idbGet<number>(db, 'visitorCount'),
        idbGet<string>(db, 'ownerPinCustom'),
      ]);

    const lsProducts = readLegacyLocalStorage<Product[]>(LEGACY_LS_KEYS.PRODUCTS);
    const lsConfig = readLegacyLocalStorage<SellerConfig>(
      LEGACY_LS_KEYS.SELLER_CONFIG
    );
    const lsWidgets = readLegacyLocalStorage<BlogWidgetsState>(
      LEGACY_LS_KEYS.WIDGETS
    );
    const lsVisitorCount = readLegacyLocalStorage<number>(
      LEGACY_LS_KEYS.VISITOR_COUNT
    );

    const hasLegacyData = Boolean(
      lsProducts || lsConfig || lsWidgets || lsVisitorCount
    );

    const resolvedProducts = Array.isArray(idbProducts)
      ? idbProducts
      : Array.isArray(lsProducts)
        ? lsProducts
        : INITIAL_PRODUCTS;

    const resolvedConfig = idbConfig ?? lsConfig ?? DEFAULT_SELLER_CONFIG;
    const resolvedWidgets = idbWidgets ?? lsWidgets ?? INITIAL_WIDGETS;
    const resolvedVisitorCount =
      typeof idbVisitorCount === 'number' && idbVisitorCount > 0
        ? idbVisitorCount
        : typeof lsVisitorCount === 'number' && lsVisitorCount > 0
          ? lsVisitorCount
          : 1428;

    const resolvedOwnerPin =
      typeof idbCustomPin === 'string' && idbCustomPin.trim().length > 0
        ? idbCustomPin.trim()
        : null;

    const toPersist: Partial<Record<StoreDataKey, unknown>> = {};
    if (!idbProducts) toPersist.products = resolvedProducts;
    if (!idbConfig) toPersist.sellerConfig = resolvedConfig;
    if (!idbWidgets) toPersist.widgets = resolvedWidgets;
    if (typeof idbVisitorCount !== 'number') {
      toPersist.visitorCount = resolvedVisitorCount;
    }

    if (Object.keys(toPersist).length > 0) {
      await idbSetMany(db, toPersist);
    }

    db.close();

    if (hasLegacyData) {
      clearLegacyLocalStorageKeys();
    }

    return {
      products: resolvedProducts,
      sellerConfig: resolvedConfig,
      widgets: resolvedWidgets,
      visitorCount: resolvedVisitorCount,
      ownerPin: resolvedOwnerPin,
      usingIndexedDB: true,
      migratedFromLocalStorage:
        hasLegacyData && (!idbProducts || !idbConfig || !idbWidgets),
    };
  } catch {
    const lsProducts = readLegacyLocalStorage<Product[]>(LEGACY_LS_KEYS.PRODUCTS);
    const lsConfig = readLegacyLocalStorage<SellerConfig>(
      LEGACY_LS_KEYS.SELLER_CONFIG
    );
    const lsWidgets = readLegacyLocalStorage<BlogWidgetsState>(
      LEGACY_LS_KEYS.WIDGETS
    );
    const lsVisitorCount = readLegacyLocalStorage<number>(
      LEGACY_LS_KEYS.VISITOR_COUNT
    );

    return {
      products: Array.isArray(lsProducts) ? lsProducts : INITIAL_PRODUCTS,
      sellerConfig: lsConfig ?? DEFAULT_SELLER_CONFIG,
      widgets: lsWidgets ?? INITIAL_WIDGETS,
      visitorCount:
        typeof lsVisitorCount === 'number' && lsVisitorCount > 0
          ? lsVisitorCount
          : 1428,
      ownerPin: null,
      usingIndexedDB: false,
      migratedFromLocalStorage: false,
    };
  }
}
