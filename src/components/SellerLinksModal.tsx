import React, { useState } from 'react';
import { Check, ExternalLink, Save, X } from 'lucide-react';
import { SellerConfig } from '../types/store';
import {
  buildPayPalCheckoutUrl,
  normalizePayPalBaseUrl,
} from '../utils/paypalAndMail';

interface SellerLinksModalProps {
  config: SellerConfig;
  onSave: (next: SellerConfig) => void;
  onClose: () => void;
}

export const SellerLinksModal: React.FC<SellerLinksModalProps> = ({
  config,
  onSave,
  onClose,
}) => {
  const [sellerEmail, setSellerEmail] = useState(config.sellerEmail);
  const [paypalUrl, setPaypalUrl] = useState(config.paypalUrl);
  const [shopTagline, setShopTagline] = useState(config.shopTagline);
  const [savedToast, setSavedToast] = useState(false);

  const normalizedPreview = normalizePayPalBaseUrl(paypalUrl);
  const sample45Url = buildPayPalCheckoutUrl(paypalUrl, 45);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      sellerEmail: sellerEmail.trim() || config.sellerEmail,
      paypalUrl: normalizedPreview || paypalUrl.trim(),
      shopTagline: shopTagline.trim() || config.shopTagline,
    });
    setSavedToast(true);
    window.setTimeout(() => {
      onClose();
    }, 500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#05070b]/80 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="seller-links-title"
    >
      <div className="forum-panel w-full max-w-md p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#2b3852]">
          <div>
            <p className="font-mono-retro text-[11px] uppercase tracking-wider text-[#38bdf8] font-bold">
              Shop Checkout Config
            </p>
            <h2
              id="seller-links-title"
              className="font-display text-xl font-bold text-[#f1f5f9] mt-0.5"
            >
              Seller Links &amp; Contact
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close seller links modal"
            className="w-9 h-9 rounded border border-[#354769] bg-[#161f30] text-[#eef2f9] flex items-center justify-center hover:bg-[#1f2b42] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="seller-email-input"
              className="block text-xs font-bold text-[#e2e8f0] mb-1"
            >
              Order Contact Email (for mailto: links)
            </label>
            <input
              id="seller-email-input"
              type="email"
              required
              value={sellerEmail}
              onChange={(e) => setSellerEmail(e.target.value)}
              placeholder="orders@ethansseamsalvage.com"
              className="w-full px-3 py-2 text-sm rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
            />
          </div>

          <div>
            <label
              htmlFor="seller-paypal-input"
              className="block text-xs font-bold text-[#e2e8f0] mb-1"
            >
              PayPal Link (supports paypal.me &amp; paypal.biz)
            </label>
            <input
              id="seller-paypal-input"
              type="text"
              value={paypalUrl}
              onChange={(e) => setPaypalUrl(e.target.value)}
              placeholder="https://paypal.me/yourname or https://paypal.biz/yourshop"
              className="w-full px-3 py-2 text-sm rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
            />
            <p className="text-[11px] text-[#9fb0c7] mt-1">
              Accepts full URLs (<code className="font-mono-retro text-[#38bdf8]">paypal.me/...</code>,{' '}
              <code className="font-mono-retro text-[#38bdf8]">paypal.biz/...</code>) or your handle.
            </p>

            <div className="mt-2 bg-[#0c111b] border border-[#2b3852] rounded p-2.5 text-[11px]">
              <span className="font-bold text-[#9fb0c7] block">
                Live $45 Checkout Link Preview:
              </span>
              {sample45Url ? (
                <a
                  href={sample45Url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-retro text-[#38bdf8] underline break-all inline-flex items-center gap-1 mt-0.5"
                >
                  <span>{sample45Url}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              ) : (
                <span className="text-[#fda4af] font-semibold">
                  Enter a valid PayPal URL or handle to enable PayPal buttons.
                </span>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="seller-tagline-input"
              className="block text-xs font-bold text-[#e2e8f0] mb-1"
            >
              Workshop Masthead Tagline
            </label>
            <textarea
              id="seller-tagline-input"
              rows={2}
              value={shopTagline}
              onChange={(e) => setShopTagline(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
            />
          </div>

          <div className="pt-2 flex items-center gap-2.5">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded text-sm font-bold bg-[#b8ff3c] text-[#090c12] hover:bg-[#a3e635] transition-colors cursor-pointer"
            >
              {savedToast ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Saved to Browser!</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Save Seller Links</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded text-sm font-bold bg-[#161f30] border border-[#354769] text-[#e2e8f0] hover:bg-[#1f2b42] cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
