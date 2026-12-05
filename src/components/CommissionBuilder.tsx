import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Mail } from 'lucide-react';
import {
  COMMISSION_ADDONS,
  COMMISSION_STYLES,
  COMMISSION_VIBES,
} from '../data/seedData';
import {
  CommissionAddonId,
  CommissionStyleId,
  CommissionVibeId,
  OrderDraft,
  SellerConfig,
} from '../types/store';
import { buildPayPalCheckoutUrl, formatOrderSummaryText } from '../utils/paypalAndMail';
import { CommissionBlueprintSvg } from './InlineProductSvg';
import { PixelScissors } from './PixelAccents';

interface CommissionBuilderProps {
  sellerConfig: SellerConfig;
  onOpenCommissionOrder: (draft: OrderDraft) => void;
}

export const CommissionBuilder: React.FC<CommissionBuilderProps> = ({
  sellerConfig,
  onOpenCommissionOrder,
}) => {
  const [styleId, setStyleId] = useState<CommissionStyleId>('waistband-bag');
  const [vibeId, setVibeId] = useState<CommissionVibeId>('dark-denim');
  const [addons, setAddons] = useState<CommissionAddonId[]>([
    'carabiner',
    'exterior-tag',
  ]);
  const [customNotes, setCustomNotes] = useState('');
  const [copiedNote, setCopiedNote] = useState(false);

  const selectedStyle =
    COMMISSION_STYLES.find((s) => s.id === styleId) ?? COMMISSION_STYLES[0];
  const selectedVibe =
    COMMISSION_VIBES.find((v) => v.id === vibeId) ?? COMMISSION_VIBES[0];
  const selectedAddons = COMMISSION_ADDONS.filter((a) => addons.includes(a.id));

  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.priceDelta, 0);
  const estimatedPrice =
    selectedStyle.priceDelta + selectedVibe.priceDelta + addonsTotal;

  const toggleAddon = (id: CommissionAddonId) => {
    setAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addonNames =
    selectedAddons.length > 0
      ? selectedAddons.map((a) => a.label).join(', ')
      : 'None (clean stitch)';

  const detailsSummary = `Style: ${selectedStyle.label} | Vibe: ${selectedVibe.label} | Hardware Mods: ${addonNames}${
    customNotes.trim() ? ` | Custom Notes: ${customNotes.trim()}` : ''
  }`;

  const commissionTitle = `Custom ${selectedStyle.label} (${selectedVibe.label})`;

  const handleOpenEmailOrder = () => {
    onOpenCommissionOrder({
      source: 'commission',
      itemTitle: commissionTitle,
      unitPrice: estimatedPrice,
      maxQuantity: 5,
      detailsSummary,
    });
  };

  const handleCopyCommissionNote = async () => {
    const text = formatOrderSummaryText({
      sellerEmail: sellerConfig.sellerEmail,
      itemTitle: commissionTitle,
      unitPrice: estimatedPrice,
      quantity: 1,
      detailsSummary,
      buyerName: '',
      buyerShipping: '',
      buyerNotes: customNotes,
    });
    try {
      await navigator.clipboard.writeText(text);
      setCopiedNote(true);
      window.setTimeout(() => setCopiedNote(false), 2000);
    } catch {
      handleOpenEmailOrder();
    }
  };

  const paypalHref = buildPayPalCheckoutUrl(sellerConfig.paypalUrl, estimatedPrice);

  return (
    <section
      id="custom-builder"
      className="forum-panel-denim p-5 sm:p-6 scroll-mt-6"
      aria-labelledby="commission-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#354769]">
        <div className="flex items-center gap-2.5">
          <PixelScissors className="w-6 h-6 shrink-0" />
          <div>
            <h2
              id="commission-heading"
              className="font-display text-2xl font-bold text-[#f1f5f9] leading-tight"
            >
              Custom Commission Builder
            </h2>
            <p className="text-xs text-[#9fb0c7]">
              Configure build style, salvaged textile vibe &amp; hardware mods for an instant quote.
            </p>
          </div>
        </div>
        <div className="bg-[#090c12] border border-[#b8ff3c] rounded px-3 py-1.5 text-right">
          <span className="text-[11px] font-mono-retro font-bold text-[#9fb0c7] block">
            Estimated Total
          </span>
          <span className="font-mono-retro text-xl font-bold text-[#b8ff3c]">
            ${estimatedPrice}
          </span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive Configurator Controls */}
        <div className="lg:col-span-7 space-y-5">
          {/* Step 1: Build Style */}
          <fieldset>
            <legend className="font-display text-sm font-bold text-[#38bdf8] mb-2">
              1. Choose Build Style
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {COMMISSION_STYLES.map((style) => {
                const active = style.id === styleId;
                return (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => setStyleId(style.id)}
                    aria-pressed={active}
                    className={`text-left p-2.5 rounded border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#b8ff3c] ${
                      active
                        ? 'bg-[#1c2a1a] border-[#b8ff3c]'
                        : 'bg-[#0c111b] border-[#2b3852] hover:border-[#4b628f]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#f1f5f9]">{style.label}</span>
                      <span className="font-mono-retro text-xs font-bold text-[#b8ff3c]">
                        ${style.priceDelta}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#9fb0c7] mt-0.5 leading-snug">{style.note}</p>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Step 2: Fabric or Material Vibe */}
          <fieldset>
            <legend className="font-display text-sm font-bold text-[#38bdf8] mb-2">
              2. Choose Fabric / Material Vibe
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {COMMISSION_VIBES.map((vibe) => {
                const active = vibe.id === vibeId;
                return (
                  <button
                    key={vibe.id}
                    type="button"
                    onClick={() => setVibeId(vibe.id)}
                    aria-pressed={active}
                    className={`text-left p-2.5 rounded border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#38bdf8] ${
                      active
                        ? 'bg-[#132638] border-[#38bdf8]'
                        : 'bg-[#0c111b] border-[#2b3852] hover:border-[#4b628f]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#f1f5f9]">{vibe.label}</span>
                      <span className="font-mono-retro text-xs font-bold text-[#38bdf8]">
                        +${vibe.priceDelta}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#9fb0c7] mt-0.5 leading-snug">{vibe.note}</p>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Step 3: Hardware & Mod Add-ons */}
          <fieldset>
            <legend className="font-display text-sm font-bold text-[#38bdf8] mb-2">
              3. Hardware &amp; Mod Add-ons (optional)
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {COMMISSION_ADDONS.map((addon) => {
                const checked = addons.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    className={`flex items-start gap-2.5 p-2.5 rounded border cursor-pointer transition-colors ${
                      checked
                        ? 'bg-[#281224] border-[#f43f8e]'
                        : 'bg-[#0c111b] border-[#2b3852] hover:border-[#4b628f]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleAddon(addon.id)}
                      className="mt-0.5 h-4 w-4 accent-[#f43f8e] rounded cursor-pointer"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold text-[#f1f5f9]">{addon.label}</span>
                        <span className="font-mono-retro text-xs font-bold text-[#ff70a6]">
                          +${addon.priceDelta}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#9fb0c7] leading-snug mt-0.5">{addon.note}</p>
                    </div>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Custom Notes */}
          <div>
            <label
              htmlFor="commission-notes"
              className="font-display text-sm font-bold text-[#38bdf8] block mb-1"
            >
              4. Measurements or Special Requests
            </label>
            <textarea
              id="commission-notes"
              rows={2}
              value={customNotes}
              onChange={(e) => setCustomNotes(e.target.value)}
              placeholder="e.g. Fit a Ricoh GR III, neon lime bartacks, 42-inch strap drop..."
              className="w-full px-3 py-2 text-sm rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9] placeholder:text-[#64748b] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
            />
          </div>
        </div>

        {/* Right: Live Blueprint & Price Receipt */}
        <div className="lg:col-span-5 bg-[#0c111b] border border-[#354769] rounded p-4 space-y-4">
          <div className="aspect-[16/11] w-full rounded overflow-hidden border border-[#2b3852]">
            <CommissionBlueprintSvg
              styleId={styleId}
              vibeId={vibeId}
              addons={addons}
            />
          </div>

          {/* Itemized Estimate Receipt */}
          <div className="bg-[#111724] rounded border border-[#2b3852] p-3 text-xs space-y-1.5">
            <div className="flex justify-between text-[#e2e8f0]">
              <span>Base: {selectedStyle.label}</span>
              <span className="font-mono-retro font-bold">${selectedStyle.priceDelta}</span>
            </div>
            <div className="flex justify-between text-[#e2e8f0]">
              <span>Material: {selectedVibe.label}</span>
              <span className="font-mono-retro font-bold">+${selectedVibe.priceDelta}</span>
            </div>
            {selectedAddons.map((addon) => (
              <div key={addon.id} className="flex justify-between text-[#9fb0c7]">
                <span>+ {addon.label}</span>
                <span className="font-mono-retro">+${addon.priceDelta}</span>
              </div>
            ))}
            <div className="pt-2 border-t border-[#2b3852] flex justify-between items-baseline">
              <span className="font-bold text-sm text-[#f1f5f9]">Estimated Build Total</span>
              <span className="font-mono-retro text-lg font-bold text-[#b8ff3c]">
                ${estimatedPrice}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <button
              type="button"
              onClick={handleOpenEmailOrder}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded text-sm font-bold bg-[#b8ff3c] text-[#090c12] hover:bg-[#a3e635] transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Order Commission via Email</span>
            </button>

            <button
              type="button"
              onClick={handleCopyCommissionNote}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded text-xs font-bold bg-[#161f30] text-[#38bdf8] border border-[#354769] hover:bg-[#1e293b] transition-colors cursor-pointer"
            >
              {copiedNote ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#b8ff3c]" />
                  <span>Copied Commission Note!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Commission Order Note</span>
                </>
              )}
            </button>

            {paypalHref && (
              <a
                href={paypalHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded text-xs font-bold bg-[#142038] text-[#7dd3fc] border border-[#0284c7] hover:bg-[#1b2b4a] transition-colors"
              >
                <span>Pay Estimate via PayPal (${estimatedPrice})</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
