import React, { useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Edit3,
  ExternalLink,
  Mail,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { AvailabilityStatus, Product, SellerConfig } from '../types/store';
import { buildPayPalCheckoutUrl, formatOrderSummaryText } from '../utils/paypalAndMail';
import { InlineProductSvg } from './InlineProductSvg';

interface ProductCardProps {
  product: Product;
  sellerConfig: SellerConfig;
  sellerMode: boolean;
  onOpenOrder: (product: Product) => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onCycleAvailability: (productId: string) => void;
  onOpenSellerLinks: () => void;
}

const AVAILABILITY_STYLES: Record<
  AvailabilityStatus,
  { bg: string; text: string; border: string; marker: string }
> = {
  '1 of 1': {
    bg: 'bg-[#281224]',
    text: 'text-[#ff70a6]',
    border: 'border-[#f43f8e]',
    marker: '★',
  },
  'Made to Order': {
    bg: 'bg-[#11261a]',
    text: 'text-[#b8ff3c]',
    border: 'border-[#65a30d]',
    marker: '✦',
  },
  'Archive / Sold': {
    bg: 'bg-[#1a2234]',
    text: 'text-[#94a3b8]',
    border: 'border-[#475569]',
    marker: '◇',
  },
};

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  sellerConfig,
  sellerMode,
  onOpenOrder,
  onEditProduct,
  onDeleteProduct,
  onCycleAvailability,
  onOpenSellerLinks,
}) => {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [copiedQuick, setCopiedQuick] = useState(false);

  const safePhotos = product.photos.length > 0 ? product.photos : [];
  const activeIdx = photoIdx < safePhotos.length ? photoIdx : 0;
  const activePhoto = safePhotos[activeIdx];
  const isSold = product.availability === 'Archive / Sold';

  const statusStyle = AVAILABILITY_STYLES[product.availability];
  const paypalHref = buildPayPalCheckoutUrl(sellerConfig.paypalUrl, product.price);

  const handleQuickCopy = async () => {
    const text = formatOrderSummaryText({
      sellerEmail: sellerConfig.sellerEmail,
      itemTitle: product.title,
      unitPrice: product.price,
      quantity: 1,
      detailsSummary: `${product.materialVibe} · ${product.hardwareNotes}`,
      buyerName: '',
      buyerShipping: '',
      buyerNotes: '',
    });
    try {
      await navigator.clipboard.writeText(text);
      setCopiedQuick(true);
      window.setTimeout(() => setCopiedQuick(false), 1800);
    } catch {
      onOpenOrder(product);
    }
  };

  return (
    <article className="forum-panel p-4 flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5">
      <div>
        {/* Media Gallery Frame */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[#354769] bg-[#0c111b]">
          {activePhoto?.dataUrl ? (
            <img
              src={activePhoto.dataUrl}
              alt={`${product.title} — ${activePhoto.caption}`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : activePhoto?.svgPreset ? (
            <InlineProductSvg preset={activePhoto.svgPreset} title={product.title} />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-center p-4 bg-[#0c111b] text-[#9fb0c7]">
              <span className="font-mono-retro text-xs">No photo attached</span>
              <span className="text-sm font-semibold mt-1">{product.title}</span>
            </div>
          )}

          {/* Sold veil */}
          {isSold && (
            <div className="absolute inset-0 bg-[#090c12]/65 flex items-center justify-center pointer-events-none">
              <span className="bg-[#090c12] text-[#e2e8f0] font-mono-retro text-xs font-bold px-3 py-1.5 rounded border border-[#64748b] shadow-sm">
                ARCHIVED / SOLD
              </span>
            </div>
          )}

          {/* Price Stamp */}
          <div
            className="absolute top-2.5 right-2.5 bg-[#b8ff3c] text-[#090c12] font-mono-retro text-sm font-bold px-2.5 py-1 rounded border border-[#090c12] shadow-sm"
            aria-label={`Price $${product.price}`}
          >
            ${product.price}
          </div>

          {/* Multi-photo controls */}
          {safePhotos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setPhotoIdx((prev) => (prev - 1 + safePhotos.length) % safePhotos.length)
                }
                aria-label="Previous photo"
                className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded bg-[#090c12]/85 border border-[#38bdf8] text-[#eef2f9] flex items-center justify-center hover:bg-[#161f30] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#b8ff3c]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setPhotoIdx((prev) => (prev + 1) % safePhotos.length)}
                aria-label="Next photo"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded bg-[#090c12]/85 border border-[#38bdf8] text-[#eef2f9] flex items-center justify-center hover:bg-[#161f30] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#b8ff3c]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <div className="absolute bottom-2 left-2 bg-[#090c12]/90 border border-[#354769] rounded px-2 py-0.5 font-mono-retro text-[11px] text-[#38bdf8]">
                {activeIdx + 1}/{safePhotos.length}
              </div>
            </>
          )}
        </div>

        {/* Thumbnail Switcher if multi-photo */}
        {safePhotos.length > 1 && (
          <div className="flex items-center gap-1.5 mt-2 overflow-x-auto pb-0.5">
            {safePhotos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setPhotoIdx(idx)}
                aria-label={`View photo ${idx + 1}: ${photo.caption}`}
                className={`w-11 h-9 rounded overflow-hidden border shrink-0 transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-[#b8ff3c] ${
                  idx === activeIdx
                    ? 'border-[#b8ff3c] scale-[1.03]'
                    : 'border-[#2b3852] opacity-70 hover:opacity-100'
                }`}
              >
                {photo.dataUrl ? (
                  <img
                    src={photo.dataUrl}
                    alt={photo.caption}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : photo.svgPreset ? (
                  <InlineProductSvg preset={photo.svgPreset} title={photo.caption} />
                ) : null}
              </button>
            ))}
            <span className="text-[11px] font-mono-retro text-[#9fb0c7] truncate ml-1">
              {activePhoto?.caption}
            </span>
          </div>
        )}

        {/* Title & Availability Row */}
        <div className="mt-3 flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-bold text-[#f1f5f9] leading-snug">
            {product.title}
          </h3>
          <span
            className={`shrink-0 whitespace-nowrap font-mono-retro text-[11px] font-bold px-2 py-0.5 rounded border ${statusStyle.bg} ${statusStyle.text} ${statusStyle.border}`}
          >
            {statusStyle.marker} {product.availability}
          </span>
        </div>

        {/* Clean Unboxed Metadata */}
        <p className="mt-1 text-xs font-semibold text-[#9fb0c7]">
          <span>{product.category}</span>
          <span aria-hidden="true"> · </span>
          <span>{product.materialVibe}</span>
          {product.dimensions && (
            <>
              <span aria-hidden="true"> · </span>
              <span className="font-mono-retro text-[#38bdf8]">{product.dimensions}</span>
            </>
          )}
        </p>

        {/* Hardware & Description */}
        {product.hardwareNotes && (
          <p className="mt-2 text-xs font-mono-retro text-[#b8ff3c] bg-[#0c111b] px-2.5 py-1.5 rounded border border-[#2b3852]">
            Hardware: {product.hardwareNotes}
          </p>
        )}

        <p className="mt-2 text-sm text-[#cbd5e1] leading-relaxed">{product.description}</p>
      </div>

      {/* Action Buttons */}
      <div className="mt-4 pt-3 border-t border-[#2b3852] flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isSold}
            onClick={() => onOpenOrder(product)}
            className={`flex-1 min-w-[132px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8ff3c] ${
              isSold
                ? 'bg-[#1e293b] text-[#64748b] cursor-not-allowed'
                : 'bg-[#b8ff3c] text-[#090c12] hover:bg-[#a3e635]'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>{isSold ? 'Sold Out' : 'Order via Email'}</span>
          </button>

          {!isSold && (
            <button
              type="button"
              onClick={handleQuickCopy}
              title="Copy pre-filled order summary to clipboard"
              className="inline-flex items-center justify-center gap-1 px-2.5 py-2.5 rounded text-xs font-bold bg-[#161f30] text-[#38bdf8] border border-[#354769] hover:bg-[#1e293b] whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#38bdf8]"
            >
              {copiedQuick ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#b8ff3c]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Note</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* PayPal Button */}
        {!isSold &&
          (paypalHref ? (
            <a
              href={paypalHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded text-xs font-bold bg-[#142038] text-[#7dd3fc] border border-[#0284c7] hover:bg-[#1b2b4a] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[#38bdf8]"
            >
              <span>Pay via PayPal (${product.price})</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : (
            sellerMode && (
              <button
                type="button"
                onClick={onOpenSellerLinks}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded text-xs font-bold bg-[#281b0c] text-[#fcd34d] border border-[#d97706] hover:bg-[#382510] whitespace-nowrap cursor-pointer"
              >
                <span>Configure PayPal Link in Header</span>
              </button>
            )
          ))}

        {/* Seller Mode Controls */}
        {sellerMode && (
          <div className="mt-1 pt-2 border-t border-[#354769] flex flex-wrap items-center gap-1.5 bg-[#0c111b] p-2 rounded">
            <button
              type="button"
              onClick={() => onEditProduct(product)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded text-xs font-bold bg-[#161f30] text-[#f1f5f9] border border-[#354769] hover:bg-[#1f2b42] whitespace-nowrap cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit</span>
            </button>

            <button
              type="button"
              onClick={() => onCycleAvailability(product.id)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded text-xs font-bold bg-[#161f30] text-[#38bdf8] border border-[#354769] hover:bg-[#1f2b42] whitespace-nowrap cursor-pointer"
              title="Cycle availability tag"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Status</span>
            </button>

            {!confirmDelete ? (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="ml-auto inline-flex items-center gap-1 px-2.5 py-1.5 rounded text-xs font-bold bg-[#2b121e] text-[#fda4af] border border-[#be123c] hover:bg-[#3d1829] whitespace-nowrap cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
            ) : (
              <div className="ml-auto flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onDeleteProduct(product.id)}
                  className="px-2 py-1 rounded text-xs font-bold bg-[#e11d48] text-white cursor-pointer"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="px-2 py-1 rounded text-xs font-bold bg-[#1e293b] border border-[#475569] text-[#e2e8f0] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
};
