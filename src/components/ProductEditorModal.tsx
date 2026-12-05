import React, { useState } from 'react';
import { ArrowUp, Camera, ImagePlus, Save, Trash2, X } from 'lucide-react';
import {
  AvailabilityStatus,
  Product,
  ProductPhoto,
  SvgPresetId,
} from '../types/store';
import { compressImageFile } from '../utils/paypalAndMail';
import { InlineProductSvg } from './InlineProductSvg';

interface ProductEditorModalProps {
  initialProduct?: Product | null;
  onSave: (product: Product) => void;
  onClose: () => void;
}

const AVAILABILITY_OPTIONS: AvailabilityStatus[] = [
  '1 of 1',
  'Made to Order',
  'Archive / Sold',
];

const SVG_PRESET_OPTIONS: { id: SvgPresetId; label: string }[] = [
  { id: 'waistband_dark_denim', label: 'Waistband Bag (Dark Denim)' },
  { id: 'carryall_camo_cargo', label: 'Zip Carryall (Camo Cargo)' },
  { id: 'holster_vintage_denim', label: 'Gadget Holster (Vintage Denim)' },
  { id: 'bolster_buffalo_plaid', label: 'Bolster Pillow (Buffalo Plaid)' },
  { id: 'tote_knit_upcycled', label: 'Patchwork Tote (Knit & Twill)' },
];

export const ProductEditorModal: React.FC<ProductEditorModalProps> = ({
  initialProduct,
  onSave,
  onClose,
}) => {
  const isEditing = Boolean(initialProduct);

  const [title, setTitle] = useState(initialProduct?.title ?? '');
  const [price, setPrice] = useState(String(initialProduct?.price ?? 48));
  const [availability, setAvailability] = useState<AvailabilityStatus>(
    initialProduct?.availability ?? '1 of 1'
  );
  const [category, setCategory] = useState(initialProduct?.category ?? 'Bags');
  const [materialVibe, setMaterialVibe] = useState(
    initialProduct?.materialVibe ?? 'Dark Denim'
  );
  const [hardwareNotes, setHardwareNotes] = useState(
    initialProduct?.hardwareNotes ?? 'Carabiner · Exterior woven tag'
  );
  const [dimensions, setDimensions] = useState(
    initialProduct?.dimensions ?? '10" W × 7" H'
  );
  const [description, setDescription] = useState(
    initialProduct?.description ?? ''
  );
  const [photos, setPhotos] = useState<ProductPhoto[]>(
    initialProduct?.photos ?? [
      {
        id: `ph-${Date.now()}`,
        svgPreset: 'waistband_dark_denim',
        caption: 'Sample illustration (swap with real photo)',
      },
    ]
  );

  const [compressing, setCompressing] = useState(false);
  const [compressionNotice, setCompressionNotice] = useState('');
  const [selectedSvgPreset, setSelectedSvgPreset] =
    useState<SvgPresetId>('waistband_dark_denim');

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setCompressing(true);
    setCompressionNotice('');
    let totalOriginal = 0;
    let totalCompressed = 0;
    const addedPhotos: ProductPhoto[] = [];

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const result = await compressImageFile(file, 920, 0.78);
        totalOriginal += result.originalKB;
        totalCompressed += result.compressedKB;
        addedPhotos.push({
          id: `ph-${Date.now()}-${i}`,
          dataUrl: result.dataUrl,
          caption: file.name.replace(/\.[^.]+$/, '') || `Photo ${photos.length + i + 1}`,
        });
      }

      setPhotos((prev) => {
        const onlyDefaultSvg =
          !isEditing && prev.length === 1 && !prev[0].dataUrl && prev[0].svgPreset;
        return onlyDefaultSvg ? addedPhotos : [...prev, ...addedPhotos];
      });

      setCompressionNotice(
        `Compressed ${addedPhotos.length} photo(s): ${totalOriginal}KB -> ${totalCompressed}KB for fast IndexedDB storage.`
      );
    } catch {
      setCompressionNotice('Could not process one of the selected images. Try JPEG or PNG.');
    } finally {
      setCompressing(false);
      e.target.value = '';
    }
  };

  const handleAddSvgPlaceholder = () => {
    setPhotos((prev) => [
      ...prev,
      {
        id: `ph-svg-${Date.now()}`,
        svgPreset: selectedSvgPreset,
        caption:
          SVG_PRESET_OPTIONS.find((o) => o.id === selectedSvgPreset)?.label ??
          'Sample SVG',
      },
    ]);
  };

  const handleMakePrimary = (idx: number) => {
    if (idx === 0) return;
    setPhotos((prev) => {
      const copy = [...prev];
      const [picked] = copy.splice(idx, 1);
      return [picked, ...copy];
    });
  };

  const handleRemovePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
  };

  const handleCaptionChange = (id: string, caption: string) => {
    setPhotos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, caption } : p))
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Math.max(1, Number(price) || 0);
    const nextProduct: Product = {
      id: initialProduct?.id ?? `prod-${Date.now()}`,
      title: title.trim() || 'Untitled Salvage Build',
      price: Math.round(numericPrice * 100) / 100,
      availability,
      category: category.trim() || 'Bags',
      materialVibe: materialVibe.trim() || 'Upcycled Mix',
      hardwareNotes: hardwareNotes.trim(),
      dimensions: dimensions.trim(),
      description:
        description.trim() ||
        'Handmade small-batch upcycled build stitched at the Seam Salvage workbench.',
      photos:
        photos.length > 0
          ? photos
          : [
              {
                id: `ph-fallback-${Date.now()}`,
                svgPreset: 'waistband_dark_denim',
                caption: 'Build preview',
              },
            ],
      createdAt: initialProduct?.createdAt ?? new Date().toISOString(),
    };

    onSave(nextProduct);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#05070b]/80 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-editor-title"
    >
      <div className="forum-panel w-full max-w-2xl max-h-[92vh] overflow-y-auto p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#2b3852]">
          <div>
            <p className="font-mono-retro text-[11px] uppercase tracking-wider text-[#b8ff3c] font-bold">
              Seller Mode Catalog Editor
            </p>
            <h2
              id="product-editor-title"
              className="font-display text-xl font-bold text-[#f1f5f9] mt-0.5"
            >
              {isEditing ? `Edit: ${initialProduct?.title}` : 'Add New Salvage Build'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product editor"
            className="w-9 h-9 rounded border border-[#354769] bg-[#161f30] text-[#eef2f9] flex items-center justify-center hover:bg-[#1f2b42] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label htmlFor="prod-title" className="block text-xs font-bold text-[#e2e8f0] mb-1">
                Item Name*
              </label>
              <input
                id="prod-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Dark Denim Chain Waistband Bag"
                className="w-full px-3 py-2 text-sm rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
              />
            </div>

            <div>
              <label htmlFor="prod-price" className="block text-xs font-bold text-[#e2e8f0] mb-1">
                Price (USD)*
              </label>
              <input
                id="prod-price"
                type="number"
                min="1"
                step="0.01"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono-retro rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label htmlFor="prod-avail" className="block text-xs font-bold text-[#e2e8f0] mb-1">
                Availability Tag
              </label>
              <select
                id="prod-avail"
                value={availability}
                onChange={(e) => setAvailability(e.target.value as AvailabilityStatus)}
                className="w-full px-3 py-2 text-sm rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
              >
                {AVAILABILITY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="prod-cat" className="block text-xs font-bold text-[#e2e8f0] mb-1">
                Category
              </label>
              <input
                id="prod-cat"
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Bags, Carryalls, Sleeves..."
                className="w-full px-3 py-2 text-sm rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
              />
            </div>

            <div>
              <label htmlFor="prod-vibe" className="block text-xs font-bold text-[#e2e8f0] mb-1">
                Fabric / Material Vibe
              </label>
              <input
                id="prod-vibe"
                type="text"
                value={materialVibe}
                onChange={(e) => setMaterialVibe(e.target.value)}
                placeholder="Dark Denim, Camo Cargo..."
                className="w-full px-3 py-2 text-sm rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="prod-hw" className="block text-xs font-bold text-[#e2e8f0] mb-1">
                Hardware &amp; Mod Details
              </label>
              <input
                id="prod-hw"
                type="text"
                value={hardwareNotes}
                onChange={(e) => setHardwareNotes(e.target.value)}
                placeholder="Carabiner · Chain strap · Magnetic snap"
                className="w-full px-3 py-2 text-sm rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
              />
            </div>
            <div>
              <label htmlFor="prod-dims" className="block text-xs font-bold text-[#e2e8f0] mb-1">
                Dimensions
              </label>
              <input
                id="prod-dims"
                type="text"
                value={dimensions}
                onChange={(e) => setDimensions(e.target.value)}
                placeholder='10.5" W × 7" H × 2.5" D'
                className="w-full px-3 py-2 text-sm rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="prod-desc" className="block text-xs font-bold text-[#e2e8f0] mb-1">
              Build Story &amp; Description*
            </label>
            <textarea
              id="prod-desc"
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the salvaged textiles, stitch details, lining, and fit..."
              className="w-full px-3 py-2 text-sm rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
            />
          </div>

          {/* Multi-photo upload & compression */}
          <div className="bg-[#0c111b] border border-[#354769] rounded p-3.5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-xs font-bold text-[#f1f5f9]">
                  Product Photos ({photos.length})
                </h3>
                <p className="text-[11px] text-[#9fb0c7]">
                  Mobile camera roll uploads are automatically resized &amp; compressed client-side.
                </p>
              </div>
              <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-[#b8ff3c] text-[#090c12] text-xs font-bold hover:bg-[#a3e635] cursor-pointer">
                <Camera className="w-3.5 h-3.5" />
                <span>{compressing ? 'Compressing...' : 'Upload Photos'}</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileUpload}
                  className="sr-only"
                />
              </label>
            </div>

            {compressionNotice && (
              <p className="text-xs font-semibold text-[#b8ff3c] bg-[#11261a] border border-[#4d7c0f] rounded px-2.5 py-1.5">
                {compressionNotice}
              </p>
            )}

            {photos.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {photos.map((photo, idx) => (
                  <div
                    key={photo.id}
                    className="flex items-center gap-2.5 bg-[#111724] p-2 rounded border border-[#2b3852]"
                  >
                    <div className="w-16 h-12 rounded overflow-hidden border border-[#354769] shrink-0 bg-[#090c12]">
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
                    </div>
                    <div className="flex-1 min-w-0">
                      <input
                        type="text"
                        value={photo.caption}
                        onChange={(e) => handleCaptionChange(photo.id, e.target.value)}
                        aria-label={`Photo ${idx + 1} caption`}
                        className="w-full text-xs px-2 py-1 rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9]"
                      />
                      <div className="flex items-center gap-2 mt-1">
                        {idx === 0 ? (
                          <span className="font-mono-retro text-[10px] font-bold text-[#b8ff3c]">
                            Cover Photo
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleMakePrimary(idx)}
                            className="inline-flex items-center gap-0.5 text-[10px] font-bold text-[#38bdf8] hover:underline cursor-pointer"
                          >
                            <ArrowUp className="w-3 h-3" />
                            <span>Set Cover</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleRemovePhoto(photo.id)}
                          className="ml-auto inline-flex items-center gap-0.5 text-[10px] font-bold text-[#fda4af] hover:underline cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-2 border-t border-[#2b3852] flex flex-wrap items-center gap-2">
              <select
                value={selectedSvgPreset}
                onChange={(e) => setSelectedSvgPreset(e.target.value as SvgPresetId)}
                aria-label="SVG placeholder preset"
                className="flex-1 min-w-[170px] px-2.5 py-1.5 text-xs rounded border border-[#354769] bg-[#161f30] text-[#f1f5f9]"
              >
                {SVG_PRESET_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleAddSvgPlaceholder}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded text-xs font-bold bg-[#161f30] border border-[#354769] text-[#38bdf8] hover:bg-[#1f2b42] cursor-pointer"
              >
                <ImagePlus className="w-3.5 h-3.5" />
                <span>Add SVG Illustration</span>
              </button>
            </div>
          </div>

          <div className="pt-2 flex items-center gap-2.5">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded text-sm font-bold bg-[#b8ff3c] text-[#090c12] hover:bg-[#a3e635] transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{isEditing ? 'Save Changes' : 'Publish to Storefront'}</span>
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
