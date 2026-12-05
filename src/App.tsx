import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Code2,
  Download,
  Eye,
  KeyRound,
  Lock,
  Plus,
  RotateCcw,
  Settings,
  Upload,
  Wrench,
} from 'lucide-react';
import { CommissionBuilder } from './components/CommissionBuilder';
import { OrderModal } from './components/OrderModal';
import {
  PixelHeart,
  PixelScissors,
  PixelSparkle,
  PixelSpool,
} from './components/PixelAccents';
import { OwnerPinModal } from './components/OwnerPinModal';
import { ProductCard } from './components/ProductCard';
import { ProductEditorModal } from './components/ProductEditorModal';
import { RetroSynthBarControl } from './components/RetroSynthPlayer';
import { SellerLinksModal } from './components/SellerLinksModal';
import { SidebarWidgets } from './components/SidebarWidgets';
import { TerminalSplashOverlay } from './components/TerminalSplashOverlay';
import { SynthProvider } from './context/SynthContext';
import {
  DEFAULT_SELLER_CONFIG,
  INITIAL_PRODUCTS,
  INITIAL_WIDGETS,
} from './data/seedData';
import {
  LEGACY_LS_KEYS,
  deleteStoreKey,
  initAndMigrateStore,
  saveStoreKey,
} from './utils/indexedDbStore';
import {
  AvailabilityStatus,
  BlogWidgetsState,
  OrderDraft,
  Product,
  SellerConfig,
  StoreBackupPayload,
} from './types/store';

export default function App() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [sellerConfig, setSellerConfig] = useState<SellerConfig>(
    DEFAULT_SELLER_CONFIG
  );
  const [widgets, setWidgets] = useState<BlogWidgetsState>(INITIAL_WIDGETS);
  const [visitorCount, setVisitorCount] = useState<number>(1428);
  const [ownerPin, setOwnerPin] = useState<string | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const [usingIndexedDB, setUsingIndexedDB] = useState(true);

  const [sellerUnlocked, setSellerUnlocked] = useState(false);
  const [sellerMode, setSellerMode] = useState(false);
  const [pendingPinTarget, setPendingPinTarget] = useState<
    'seller-mode' | 'seller-links' | null
  >(null);
  const [showChangePinModal, setShowChangePinModal] = useState(false);
  const [copiedCatalogCode, setCopiedCatalogCode] = useState(false);

  const [availabilityFilter, setAvailabilityFilter] = useState<
    'All' | AvailabilityStatus
  >('All');

  const [orderDraft, setOrderDraft] = useState<OrderDraft | null>(null);
  const [showSellerLinksModal, setShowSellerLinksModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [creatingProduct, setCreatingProduct] = useState(false);
  const [statusBanner, setStatusBanner] = useState<string>('');
  const [showSplash, setShowSplash] = useState(true);

  const importInputRef = useRef<HTMLInputElement | null>(null);

  // Hydrate from IndexedDB & migrate any legacy localStorage data on startup
  useEffect(() => {
    let active = true;
    void (async () => {
      const hydrated = await initAndMigrateStore();
      if (!active) return;

      let nextVisitorCount = hydrated.visitorCount;
      try {
        const alreadyCounted = sessionStorage.getItem(
          LEGACY_LS_KEYS.SESSION_VISITED
        );
        if (!alreadyCounted) {
          nextVisitorCount = hydrated.visitorCount + 1;
          sessionStorage.setItem(LEGACY_LS_KEYS.SESSION_VISITED, '1');
          if (hydrated.usingIndexedDB) {
            void saveStoreKey('visitorCount', nextVisitorCount);
          } else {
            localStorage.setItem(
              LEGACY_LS_KEYS.VISITOR_COUNT,
              JSON.stringify(nextVisitorCount)
            );
          }
        }
      } catch {
        // Ignore sessionStorage restrictions
      }

      setProducts(hydrated.products);
      setSellerConfig(hydrated.sellerConfig);
      setWidgets(hydrated.widgets);
      setVisitorCount(nextVisitorCount);
      setOwnerPin(hydrated.ownerPin);
      setUsingIndexedDB(hydrated.usingIndexedDB);
      setIsHydrated(true);

      if (hydrated.migratedFromLocalStorage) {
        setStatusBanner(
          'Migrated your existing catalog & photos into IndexedDB for expanded mobile photo storage.'
        );
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  // Persist product catalog & multi-photo galleries to IndexedDB after hydration
  useEffect(() => {
    if (!isHydrated) return;
    if (usingIndexedDB) {
      void saveStoreKey('products', products);
      return;
    }
    try {
      localStorage.setItem(LEGACY_LS_KEYS.PRODUCTS, JSON.stringify(products));
    } catch {
      // Fallback only when IndexedDB is unavailable
    }
  }, [products, isHydrated, usingIndexedDB]);

  // Persist seller settings to IndexedDB after hydration
  useEffect(() => {
    if (!isHydrated) return;
    if (usingIndexedDB) {
      void saveStoreKey('sellerConfig', sellerConfig);
      return;
    }
    try {
      localStorage.setItem(
        LEGACY_LS_KEYS.SELLER_CONFIG,
        JSON.stringify(sellerConfig)
      );
    } catch {
      // Ignore
    }
  }, [sellerConfig, isHydrated, usingIndexedDB]);

  // Persist workshop checklist, status widgets, and shoutbox entries to IndexedDB
  useEffect(() => {
    if (!isHydrated) return;
    if (usingIndexedDB) {
      void saveStoreKey('widgets', widgets);
      return;
    }
    try {
      localStorage.setItem(LEGACY_LS_KEYS.WIDGETS, JSON.stringify(widgets));
    } catch {
      // Ignore
    }
  }, [widgets, isHydrated, usingIndexedDB]);

  const showToast = (msg: string) => {
    setStatusBanner(msg);
    window.setTimeout(() => {
      setStatusBanner((cur) => (cur === msg ? '' : cur));
    }, 3500);
  };

  const handleSaveProduct = (next: Product) => {
    setProducts((prev) => {
      const exists = prev.some((p) => p.id === next.id);
      if (exists) {
        return prev.map((p) => (p.id === next.id ? next : p));
      }
      return [next, ...prev];
    });
    setEditingProduct(null);
    setCreatingProduct(false);
    showToast(`Saved "${next.title}" to catalog.`);
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    showToast('Removed item from catalog.');
  };

  const handleCycleAvailability = (productId: string) => {
    const order: AvailabilityStatus[] = [
      '1 of 1',
      'Made to Order',
      'Archive / Sold',
    ];
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        const idx = order.indexOf(p.availability);
        const nextStatus = order[(idx + 1) % order.length];
        return { ...p, availability: nextStatus };
      })
    );
  };

  const handleExportJson = () => {
    const payload: StoreBackupPayload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      sellerConfig,
      products,
      widgets,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ethans-seam-salvage-backup-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Exported full JSON catalog & forum backup.');
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<StoreBackupPayload>;
      if (!Array.isArray(parsed.products)) {
        showToast('Invalid backup file: missing products array.');
        return;
      }
      setProducts(parsed.products);
      if (parsed.sellerConfig) {
        setSellerConfig(parsed.sellerConfig);
      }
      if (parsed.widgets) {
        setWidgets(parsed.widgets);
      }
      showToast(`Imported ${parsed.products.length} items from JSON backup.`);
    } catch {
      showToast('Could not parse JSON backup file.');
    } finally {
      e.target.value = '';
    }
  };

  const handleResetSampleCatalog = () => {
    setProducts(INITIAL_PRODUCTS);
    setWidgets(INITIAL_WIDGETS);
    setSellerConfig(DEFAULT_SELLER_CONFIG);
    showToast('Restored sample craft catalog & default forum widgets.');
  };

  const requestSellerMode = () => {
    if (sellerUnlocked) {
      setSellerMode(true);
    } else {
      setPendingPinTarget('seller-mode');
    }
  };

  const requestSellerLinks = () => {
    if (sellerUnlocked) {
      setShowSellerLinksModal(true);
    } else {
      setPendingPinTarget('seller-links');
    }
  };

  const handleUnlockSuccess = () => {
    setSellerUnlocked(true);
    if (pendingPinTarget === 'seller-mode') {
      setSellerMode(true);
    } else if (pendingPinTarget === 'seller-links') {
      setShowSellerLinksModal(true);
    }
    setPendingPinTarget(null);
  };

  const handleLockSellerMode = () => {
    setSellerMode(false);
    setSellerUnlocked(false);
    setShowSellerLinksModal(false);
    setCreatingProduct(false);
    setEditingProduct(null);
    setShowChangePinModal(false);
    showToast('Seller Mode locked. Switched back to Buyer View.');
  };

  const handleCreatePin = (newPin: string) => {
    setOwnerPin(newPin);
    if (usingIndexedDB) {
      void saveStoreKey('ownerPinCustom', newPin);
    }
    setSellerUnlocked(true);
    if (pendingPinTarget === 'seller-mode') {
      setSellerMode(true);
    } else if (pendingPinTarget === 'seller-links') {
      setShowSellerLinksModal(true);
    }
    setPendingPinTarget(null);
    showToast('Owner PIN saved! Seller tools unlocked.');
  };

  const handleChangePin = (nextPin: string) => {
    setOwnerPin(nextPin);
    if (usingIndexedDB) {
      void saveStoreKey('ownerPinCustom', nextPin);
    }
    setShowChangePinModal(false);
    showToast('Updated owner PIN passcode.');
  };

  const handleResetPin = () => {
    setOwnerPin(null);
    if (usingIndexedDB) {
      void deleteStoreKey('ownerPinCustom');
    }
    setSellerMode(false);
    setSellerUnlocked(false);
    setShowSellerLinksModal(false);
    setCreatingProduct(false);
    setEditingProduct(null);
    setShowChangePinModal(false);
    showToast('Owner PIN cleared. Next unlock will prompt to create a new PIN.');
  };

  const handleCopyBuiltInCatalogCode = async () => {
    const codeSnippet = [
      `export const DEFAULT_SELLER_CONFIG = ${JSON.stringify(
        sellerConfig,
        null,
        2
      )};`,
      ``,
      `export const INITIAL_PRODUCTS = ${JSON.stringify(products, null, 2)};`,
      ``,
      `export const INITIAL_WIDGETS = ${JSON.stringify(widgets, null, 2)};`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(codeSnippet);
    } catch {
      const el = document.createElement('textarea');
      el.value = codeSnippet;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopiedCatalogCode(true);
    window.setTimeout(() => setCopiedCatalogCode(false), 2200);
    showToast(
      'Copied built-in catalog & Seller Links code to clipboard! Ready to paste into seedData.ts.'
    );
  };

  const filteredProducts =
    availabilityFilter === 'All'
      ? products
      : products.filter((p) => p.availability === availabilityFilter);

  return (
    <SynthProvider>
      <div className="min-h-screen flex flex-col relative">
        {/* Subtle CRT scanline overlay */}
        <div className="crt-scanlines" aria-hidden="true" />

        <div className="w-full max-w-[1160px] mx-auto px-3 sm:px-6 pb-6 pt-2 sm:pt-4 flex-1 relative z-10">
          {/* Sticky Top Navigation Bar + Mobile Nav Tabs so Synth Control & Seller Links stay reachable */}
          <div className="sticky top-0 z-30 pt-1 pb-2 bg-[#090c12]/90 backdrop-blur-sm">
            <header className="forum-panel px-3.5 sm:px-5 py-2.5 flex items-center justify-between gap-3 sm:gap-6">
              {/* Zone 1: Brand Wordmark */}
              <a
                href="#storefront"
                className="font-display text-base sm:text-xl font-bold text-[#f1f5f9] glitch-title whitespace-nowrap shrink-0 hover:text-[#b8ff3c] transition-colors"
              >
                Ethan&apos;s Seam Salvage
              </a>

              {/* Zone 2: Concise single-line nav links */}
              <nav
                aria-label="Primary navigation"
                className="hidden md:flex items-center gap-5 text-sm font-bold text-[#9fb0c7]"
              >
                <a
                  href="#storefront"
                  className="hover:text-[#b8ff3c] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  Shop Catalog
                </a>
                <a
                  href="#custom-builder"
                  className="hover:text-[#38bdf8] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  Custom Builder
                </a>
                <a
                  href="#shoutbox"
                  className="hover:text-[#ff70a6] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  Shoutbox
                </a>
              </nav>

              {/* Zone 3: Synth Music Control + Seller Links (only visible when unlocked) */}
              <div className="flex items-center gap-2 shrink-0">
                <div className="hidden sm:flex">
                  <RetroSynthBarControl />
                </div>
                {sellerUnlocked && (
                  <button
                    type="button"
                    onClick={requestSellerLinks}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded text-xs font-bold bg-[#b8ff3c] text-[#090c12] hover:bg-[#a3e635] whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8ff3c]"
                  >
                    <Settings className="w-3.5 h-3.5" />
                    <span>Seller Links</span>
                  </button>
                )}
              </div>
            </header>

            {/* Mobile Nav Tabs + Always-Visible Synth Control */}
            <nav
              aria-label="Mobile navigation and audio controls"
              className="md:hidden mt-1.5 forum-panel px-2.5 py-1.5 flex items-center justify-between gap-2 text-[11px] font-bold text-[#9fb0c7]"
            >
              <div className="flex items-center gap-2 overflow-x-auto">
                <a href="#storefront" className="hover:text-[#b8ff3c] whitespace-nowrap py-0.5">
                  Catalog
                </a>
                <span aria-hidden="true" className="text-[#354769]">·</span>
                <a href="#custom-builder" className="hover:text-[#38bdf8] whitespace-nowrap py-0.5">
                  Builder
                </a>
                <span aria-hidden="true" className="text-[#354769]">·</span>
                <a href="#shoutbox" className="hover:text-[#ff70a6] whitespace-nowrap py-0.5">
                  Shoutbox
                </a>
              </div>
              <div className="sm:hidden shrink-0">
                <RetroSynthBarControl compact />
              </div>
            </nav>
          </div>

        {/* Scrolling Marquee Status Bar */}
        <div
          className="mt-3 marquee-wrapper overflow-hidden bg-[#0c111b] border border-[#2b3852] rounded py-2 px-3"
          aria-label="Workshop status marquee"
        >
          <div className="marquee-track font-mono-retro text-xs font-bold text-[#38bdf8] gap-8">
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <PixelSparkle className="w-3.5 h-3.5" />
              <span>ETHAN&apos;S SEAM SALVAGE WORKSHOP</span>
              <PixelHeart className="w-3.5 h-3.5" />
              <span>1-OF-1 RECLAIMED DENIM &amp; CARGO BUILDS</span>
              <PixelScissors className="w-4 h-4" />
              <span>CUSTOM HARDWARE COMMISSIONS OPEN</span>
              <PixelSpool className="w-4 h-4" />
              <span>EMAIL ORDER SLIPS OR PAYPAL CHECKOUT ACTIVE</span>
            </span>
            <span
              className="inline-flex items-center gap-2 whitespace-nowrap"
              aria-hidden="true"
            >
              <PixelSparkle className="w-3.5 h-3.5" />
              <span>ETHAN&apos;S SEAM SALVAGE WORKSHOP</span>
              <PixelHeart className="w-3.5 h-3.5" />
              <span>1-OF-1 RECLAIMED DENIM &amp; CARGO BUILDS</span>
              <PixelScissors className="w-4 h-4" />
              <span>CUSTOM HARDWARE COMMISSIONS OPEN</span>
              <PixelSpool className="w-4 h-4" />
              <span>EMAIL ORDER SLIPS OR PAYPAL CHECKOUT ACTIVE</span>
            </span>
          </div>
        </div>

        {/* Status Toast Banner */}
        {statusBanner && (
          <div
            role="status"
            className="mt-3 bg-[#11261a] border border-[#65a30d] text-[#b8ff3c] rounded px-4 py-2.5 text-xs font-bold flex items-center justify-between gap-2"
          >
            <span>{statusBanner}</span>
            <button
              type="button"
              onClick={() => setStatusBanner('')}
              className="underline text-[#eef2f9] cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Forum Masthead + Buyer / Seller Mode Switcher */}
        <section className="mt-4 forum-panel-denim p-5 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-mono-retro font-bold text-[#b8ff3c]">
                <PixelSpool className="w-4 h-4" />
                <span>SALVAGE ARCHIVE &amp; WORKSHOP BOARD · SMALL-BATCH HARDWARE</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#f8fafc] glitch-title mt-1.5 leading-tight text-balance">
                Salvaged Seams, Heavy Hardware &amp; Custom Soft Goods
              </h1>
              <p className="mt-2 text-sm text-[#cbd5e1] leading-relaxed">
                {sellerConfig.shopTagline}
              </p>
            </div>

            {/* Mode Switcher Toolbar */}
            <div className="shrink-0 flex flex-col items-stretch sm:items-end gap-2">
              <div
                className="inline-flex p-1 rounded bg-[#090c12] border border-[#354769]"
                role="group"
                aria-label="View mode toggle"
              >
                <button
                  type="button"
                  onClick={() => setSellerMode(false)}
                  aria-pressed={!sellerMode}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    !sellerMode
                      ? 'bg-[#b8ff3c] text-[#090c12]'
                      : 'text-[#9fb0c7] hover:text-[#f1f5f9]'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Buyer View</span>
                </button>
                <button
                  type="button"
                  onClick={requestSellerMode}
                  aria-pressed={sellerMode}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    sellerMode
                      ? 'bg-[#38bdf8] text-[#090c12]'
                      : 'text-[#9fb0c7] hover:text-[#f1f5f9]'
                  }`}
                >
                  {sellerUnlocked ? (
                    <Wrench className="w-3.5 h-3.5" />
                  ) : (
                    <Lock className="w-3.5 h-3.5" />
                  )}
                  <span>Seller Mode</span>
                </button>
              </div>
              <span className="text-[11px] font-mono-retro text-[#9fb0c7] text-center sm:text-right">
                {sellerMode
                  ? usingIndexedDB
                    ? 'Seller Mode unlocked · Auto-saved to IndexedDB'
                    : 'Seller Mode unlocked · Auto-saved locally'
                  : ownerPin
                    ? 'PIN-protected · Enter PIN to unlock Seller Mode'
                    : 'Setup required · Click Seller Mode to create owner PIN'}
              </span>
            </div>
          </div>

          {/* Seller Mode Action Bar */}
          {sellerMode && (
            <div className="mt-4 pt-4 border-t border-[#354769] flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setCreatingProduct(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-bold bg-[#b8ff3c] text-[#090c12] hover:bg-[#a3e635] whitespace-nowrap cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Item</span>
              </button>

              <button
                type="button"
                onClick={handleCopyBuiltInCatalogCode}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-bold bg-[#132638] text-[#b8ff3c] border border-[#4d7c0f] hover:bg-[#19334a] whitespace-nowrap cursor-pointer"
              >
                {copiedCatalogCode ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied JS Code!</span>
                  </>
                ) : (
                  <>
                    <Code2 className="w-3.5 h-3.5" />
                    <span>Copy Built-In Catalog Code</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-bold bg-[#0c111b] text-[#38bdf8] border border-[#354769] hover:bg-[#161f30] whitespace-nowrap cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export JSON Backup</span>
              </button>

              <button
                type="button"
                onClick={() => importInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-bold bg-[#0c111b] text-[#38bdf8] border border-[#354769] hover:bg-[#161f30] whitespace-nowrap cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Import JSON Backup</span>
              </button>
              <input
                ref={importInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportJson}
                className="sr-only"
              />

              <button
                type="button"
                onClick={() => setShowChangePinModal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded text-xs font-bold bg-[#0c111b] text-[#e2e8f0] border border-[#354769] hover:bg-[#161f30] whitespace-nowrap cursor-pointer"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>Change / Reset PIN</span>
              </button>

              <button
                type="button"
                onClick={handleResetSampleCatalog}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded text-xs font-bold bg-[#281224] text-[#ff70a6] border border-[#be123c] hover:bg-[#381832] whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Sample Shop</span>
              </button>

              <button
                type="button"
                onClick={handleLockSellerMode}
                className="sm:ml-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-bold bg-[#1e293b] text-[#f8fafc] border border-[#64748b] hover:bg-[#334155] whitespace-nowrap cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Lock Seller Mode</span>
              </button>
            </div>
          )}
        </section>

        {/* Two-Column Forum Feed & Sidebar Layout */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Feed Column */}
          <main className="lg:col-span-8 space-y-6">
            <section id="storefront" className="scroll-mt-6" aria-labelledby="catalog-heading">
              <div className="forum-panel p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2
                      id="catalog-heading"
                      className="font-display text-2xl font-bold text-[#f1f5f9]"
                    >
                      Salvage Catalog &amp; Archive
                    </h2>
                    <p className="text-xs font-mono-retro text-[#9fb0c7]">
                      Showing {filteredProducts.length} of {products.length} builds
                    </p>
                  </div>

                  {/* Interactive Filter Tabs */}
                  <div
                    className="flex flex-wrap items-center gap-1.5 bg-[#090c12] p-1 rounded border border-[#2b3852]"
                    role="group"
                    aria-label="Filter items by availability"
                  >
                    {(['All', '1 of 1', 'Made to Order', 'Archive / Sold'] as const).map(
                      (tab) => {
                        const active = availabilityFilter === tab;
                        return (
                          <button
                            key={tab}
                            type="button"
                            onClick={() => setAvailabilityFilter(tab)}
                            className={`px-2.5 py-1.5 rounded text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#b8ff3c] text-[#090c12]'
                                : 'text-[#9fb0c7] hover:text-[#f1f5f9]'
                            }`}
                          >
                            {tab}
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-5">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      sellerConfig={sellerConfig}
                      sellerMode={sellerMode}
                      onOpenOrder={(item) =>
                        setOrderDraft({
                          source: 'catalog',
                          itemTitle: item.title,
                          unitPrice: item.price,
                          maxQuantity: item.availability === '1 of 1' ? 1 : 10,
                          detailsSummary: `${item.category} · ${item.materialVibe}${
                            item.hardwareNotes ? ` · ${item.hardwareNotes}` : ''
                          }`,
                        })
                      }
                      onEditProduct={(item) => setEditingProduct(item)}
                      onDeleteProduct={handleDeleteProduct}
                      onCycleAvailability={handleCycleAvailability}
                      onOpenSellerLinks={requestSellerLinks}
                    />
                  ))}
                </div>
              ) : (
                <div className="mt-4 forum-panel p-8 text-center">
                  <p className="font-display text-lg font-bold text-[#f1f5f9]">
                    No builds match &ldquo;{availabilityFilter}&rdquo; right now.
                  </p>
                  <p className="text-xs text-[#9fb0c7] mt-1">
                    Switch filters or configure your own piece in the Custom Commission Builder below.
                  </p>
                  <button
                    type="button"
                    onClick={() => setAvailabilityFilter('All')}
                    className="mt-3 px-4 py-2 rounded text-xs font-bold bg-[#b8ff3c] text-[#090c12] cursor-pointer"
                  >
                    Show All Builds
                  </button>
                </div>
              )}
            </section>

            {/* Interactive Custom Commission Builder */}
            <CommissionBuilder
              sellerConfig={sellerConfig}
              onOpenCommissionOrder={(draft) => setOrderDraft(draft)}
            />
          </main>

          {/* Right Forum & Hacker-Zine Sidebar */}
          <div className="lg:col-span-4">
            <SidebarWidgets
              widgets={widgets}
              visitorCount={visitorCount}
              sellerMode={sellerMode}
              onUpdateWidgets={setWidgets}
            />
          </div>
        </div>

        {/* Quiet Forum Footer */}
        <footer className="mt-8 forum-panel px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#9fb0c7]">
          <p className="font-mono-retro text-center sm:text-left">
            Ethan&apos;s Seam Salvage · Hand-stitched upcycled goods &amp; custom hardware
          </p>
          <div className="flex items-center gap-3 font-mono-retro text-[11px]">
            {sellerUnlocked && (
              <>
                <button
                  type="button"
                  onClick={requestSellerLinks}
                  className="underline hover:text-[#b8ff3c] cursor-pointer"
                >
                  Seller Links
                </button>
                <span aria-hidden="true">·</span>
              </>
            )}
            <a href="#storefront" className="underline hover:text-[#38bdf8]">
              Top of Board
            </a>
          </div>
        </footer>
      </div>

      {/* Modals */}
      {orderDraft && (
        <OrderModal
          draft={orderDraft}
          sellerConfig={sellerConfig}
          onClose={() => setOrderDraft(null)}
        />
      )}

      {showSellerLinksModal && (
        <SellerLinksModal
          config={sellerConfig}
          onSave={(next) => {
            setSellerConfig(next);
            if (usingIndexedDB) {
              void saveStoreKey('sellerConfig', next);
            } else {
              try {
                localStorage.setItem(
                  LEGACY_LS_KEYS.SELLER_CONFIG,
                  JSON.stringify(next)
                );
              } catch {
                // Ignore
              }
            }
            showToast('Saved Seller Links & Contact settings to IndexedDB.');
          }}
          onClose={() => setShowSellerLinksModal(false)}
        />
      )}

      {(creatingProduct || editingProduct) && (
        <ProductEditorModal
          initialProduct={editingProduct}
          onSave={handleSaveProduct}
          onClose={() => {
            setCreatingProduct(false);
            setEditingProduct(null);
          }}
        />
      )}

      {pendingPinTarget && !ownerPin && (
        <OwnerPinModal
          mode="create"
          targetLabel={
            pendingPinTarget === 'seller-mode' ? 'Seller Mode' : 'Seller Links'
          }
          onCreatePin={handleCreatePin}
          onClose={() => setPendingPinTarget(null)}
        />
      )}

      {pendingPinTarget && ownerPin && (
        <OwnerPinModal
          mode="unlock"
          expectedPin={ownerPin}
          targetLabel={
            pendingPinTarget === 'seller-mode' ? 'Seller Mode' : 'Seller Links'
          }
          onUnlockSuccess={handleUnlockSuccess}
          onClose={() => setPendingPinTarget(null)}
        />
      )}

      {showChangePinModal && ownerPin && (
        <OwnerPinModal
          mode="manage"
          expectedPin={ownerPin}
          onChangePin={handleChangePin}
          onResetPin={handleResetPin}
          onClose={() => setShowChangePinModal(false)}
        />
      )}

      {showSplash && (
        <TerminalSplashOverlay onDismiss={() => setShowSplash(false)} />
      )}
    </div>
    </SynthProvider>
  );
}
