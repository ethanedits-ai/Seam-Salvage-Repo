import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, Minus, Plus, X } from 'lucide-react';
import { OrderDraft, SellerConfig } from '../types/store';
import {
  buildMailtoLink,
  buildPayPalCheckoutUrl,
  formatOrderSummaryText,
} from '../utils/paypalAndMail';

interface OrderModalProps {
  draft: OrderDraft;
  sellerConfig: SellerConfig;
  onClose: () => void;
}

export const OrderModal: React.FC<OrderModalProps> = ({
  draft,
  sellerConfig,
  onClose,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [buyerName, setBuyerName] = useState('');
  const [buyerShipping, setBuyerShipping] = useState('');
  const [buyerNotes, setBuyerNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const totalAmount = draft.unitPrice * quantity;

  const orderParams = {
    sellerEmail: sellerConfig.sellerEmail,
    itemTitle: draft.itemTitle,
    unitPrice: draft.unitPrice,
    quantity,
    detailsSummary: draft.detailsSummary,
    buyerName,
    buyerShipping,
    buyerNotes,
  };

  const mailtoHref = buildMailtoLink(orderParams);
  const summaryPreview = formatOrderSummaryText(orderParams);
  const paypalHref = buildPayPalCheckoutUrl(sellerConfig.paypalUrl, totalAmount);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryPreview);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const el = document.createElement('textarea');
      el.value = summaryPreview;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#05070b]/80 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
    >
      <div className="forum-panel w-full max-w-lg max-h-[92vh] overflow-y-auto p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#2b3852]">
          <div>
            <p className="font-mono-retro text-[11px] uppercase tracking-wider text-[#38bdf8] font-bold">
              {draft.source === 'commission' ? 'Custom Commission Slip' : 'Order Request Slip'}
            </p>
            <h2 id="order-modal-title" className="font-display text-xl font-bold text-[#f1f5f9] mt-0.5">
              {draft.itemTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order modal"
            className="w-9 h-9 rounded border border-[#354769] bg-[#161f30] text-[#eef2f9] flex items-center justify-center hover:bg-[#1f2b42] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quantity + Price */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 bg-[#0c111b] p-3 rounded border border-[#2b3852]">
          <div>
            <span className="text-xs text-[#9fb0c7] block">Quantity</span>
            <div className="flex items-center gap-2 mt-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
                className="w-8 h-8 rounded bg-[#161f30] border border-[#354769] text-[#eef2f9] flex items-center justify-center disabled:opacity-40 cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono-retro text-sm font-bold w-6 text-center text-[#f1f5f9]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(draft.maxQuantity, q + 1))}
                disabled={quantity >= draft.maxQuantity}
                aria-label="Increase quantity"
                className="w-8 h-8 rounded bg-[#161f30] border border-[#354769] text-[#eef2f9] flex items-center justify-center disabled:opacity-40 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
              {draft.maxQuantity === 1 && (
                <span className="text-[11px] font-mono-retro text-[#ff70a6]">(1-of-1 piece)</span>
              )}
            </div>
          </div>

          <div className="text-right">
            <span className="text-xs text-[#9fb0c7] block">Total</span>
            <span className="font-mono-retro text-xl font-bold text-[#b8ff3c]">
              ${totalAmount.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Buyer Fields */}
        <div className="mt-4 space-y-3">
          <div>
            <label htmlFor="order-buyer-name" className="block text-xs font-bold text-[#e2e8f0] mb-1">
              Your Name or Handle
            </label>
            <input
              id="order-buyer-name"
              type="text"
              value={buyerName}
              onChange={(e) => setBuyerName(e.target.value)}
              placeholder="e.g. Alex / @alex_bbs"
              className="w-full px-3 py-2 text-sm rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9] placeholder:text-[#64748b] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
            />
          </div>

          <div>
            <label htmlFor="order-buyer-shipping" className="block text-xs font-bold text-[#e2e8f0] mb-1">
              Shipping Address
            </label>
            <textarea
              id="order-buyer-shipping"
              rows={2}
              value={buyerShipping}
              onChange={(e) => setBuyerShipping(e.target.value)}
              placeholder="Street, Apt, City, State, ZIP / Postal Code"
              className="w-full px-3 py-2 text-sm rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9] placeholder:text-[#64748b] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
            />
          </div>

          <div>
            <label htmlFor="order-buyer-notes" className="block text-xs font-bold text-[#e2e8f0] mb-1">
              Hardware / Color / Fit Notes
            </label>
            <textarea
              id="order-buyer-notes"
              rows={2}
              value={buyerNotes}
              onChange={(e) => setBuyerNotes(e.target.value)}
              placeholder="Any strap length tweaks, hardware swap, or fit questions..."
              className="w-full px-3 py-2 text-sm rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9] placeholder:text-[#64748b] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
            />
          </div>
        </div>

        {/* Formatted Email Preview */}
        <div className="mt-4">
          <p className="text-xs font-bold text-[#9fb0c7] mb-1">
            Pre-filled Order Summary Preview (to {sellerConfig.sellerEmail})
          </p>
          <pre className="font-mono-retro text-[11px] leading-relaxed bg-[#090c12] border border-[#2b3852] rounded p-3 overflow-x-auto whitespace-pre-wrap text-[#cbd5e1] max-h-40">
            {summaryPreview}
          </pre>
        </div>

        {/* Actions */}
        <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
          <a
            href={mailtoHref}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded text-sm font-bold bg-[#b8ff3c] text-[#090c12] hover:bg-[#a3e635] whitespace-nowrap transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Open Email App</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded text-sm font-bold bg-[#161f30] text-[#38bdf8] border border-[#354769] hover:bg-[#1e293b] whitespace-nowrap transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#b8ff3c]" />
                <span>Copied Order Summary!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Order Summary</span>
              </>
            )}
          </button>
        </div>

        {paypalHref && (
          <a
            href={paypalHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2.5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded text-sm font-bold bg-[#142038] text-[#7dd3fc] border border-[#0284c7] hover:bg-[#1b2b4a] whitespace-nowrap transition-colors"
          >
            <span>Pay via PayPal (${totalAmount.toFixed(2)})</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>
    </div>
  );
};
