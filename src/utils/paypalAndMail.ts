/**
 * Normalizes a seller's PayPal URL or handle supporting both paypal.me and paypal.biz.
 */
export function normalizePayPalBaseUrl(rawInput: string): string {
  const trimmed = rawInput.trim();
  if (!trimmed) return '';

  // If user pasted just a handle like "@ethanseams" or "ethanseams"
  if (!trimmed.includes('.') && !trimmed.includes('/')) {
    const cleanHandle = trimmed.replace(/^@+/, '');
    return cleanHandle ? `https://paypal.me/${cleanHandle}` : '';
  }

  let candidate = trimmed;
  if (!/^https?:\/\//i.test(candidate)) {
    candidate = `https://${candidate}`;
  }

  try {
    const parsed = new URL(candidate);
    const cleanPathname = parsed.pathname.replace(/\/+$/, '');
    return `${parsed.protocol}//${parsed.host}${cleanPathname}${parsed.search}`;
  } catch {
    return '';
  }
}

/**
 * Formats an amount cleanly into a PayPal checkout URL for paypal.me and paypal.biz links.
 * Preserves any existing query string parameters without double slashes.
 */
export function buildPayPalCheckoutUrl(rawBaseUrl: string, amount: number): string {
  const normalized = normalizePayPalBaseUrl(rawBaseUrl);
  if (!normalized) return '';

  const safeAmount = Math.max(1, Number(amount) || 0);
  const formattedAmount = Number.isInteger(safeAmount)
    ? String(safeAmount)
    : safeAmount.toFixed(2);

  try {
    const parsed = new URL(normalized);
    const host = parsed.hostname.toLowerCase();
    const basePath = parsed.pathname.replace(/\/+$/, '');

    // Both paypal.me/<handle>/<amount> and paypal.biz/<handle>/<amount> accept amount path segment,
    // as well as paypal.com/paypalme/<handle>/<amount>.
    if (
      host.includes('paypal.me') ||
      host.includes('paypal.biz') ||
      basePath.toLowerCase().includes('/paypalme')
    ) {
      // Avoid duplicating if the path already ends with a numeric amount segment
      const segments = basePath.split('/').filter(Boolean);
      const lastSegment = segments[segments.length - 1] ?? '';
      const alreadyHasAmount = /^\d+(\.\d{1,2})?(USD)?$/i.test(lastSegment);
      const nextSegments = alreadyHasAmount
        ? [...segments.slice(0, -1), formattedAmount]
        : [...segments, formattedAmount];
      parsed.pathname = '/' + nextSegments.join('/');
      return parsed.toString();
    }

    // Fallback for custom PayPal payment links or hosted buttons
    if (!parsed.searchParams.has('amount')) {
      parsed.searchParams.set('amount', formattedAmount);
    }
    return parsed.toString();
  } catch {
    return '';
  }
}

export interface OrderEmailParams {
  sellerEmail: string;
  itemTitle: string;
  unitPrice: number;
  quantity: number;
  detailsSummary?: string;
  buyerName: string;
  buyerShipping: string;
  buyerNotes: string;
}

export function formatOrderSummaryText(params: OrderEmailParams): string {
  const total = params.unitPrice * params.quantity;
  const lines = [
    `ETHAN'S SEAM SALVAGE — ORDER REQUEST`,
    `====================================`,
    `Item / Build: ${params.itemTitle}`,
    `Unit Price: $${params.unitPrice.toFixed(2)}`,
    `Quantity: ${params.quantity}`,
    `Estimated Total: $${total.toFixed(2)}`,
  ];

  if (params.detailsSummary?.trim()) {
    lines.push(`Specs / Mods: ${params.detailsSummary.trim()}`);
  }

  lines.push(
    ``,
    `BUYER DETAILS`,
    `-------------`,
    `Name / Handle: ${params.buyerName.trim() || '(please fill in)'}`,
    `Shipping Address: ${params.buyerShipping.trim() || '(please fill in street, city, state, zip)'}`,
    `Notes / Hardware Requests: ${params.buyerNotes.trim() || 'None'}`,
    ``,
    `Sent via Ethan's Seam Salvage Craft Zine`
  );

  return lines.join('\n');
}

export function buildMailtoLink(params: OrderEmailParams): string {
  const email = params.sellerEmail.trim() || 'orders@ethansseamsalvage.example';
  const subject = `Order Request: ${params.itemTitle} (x${params.quantity} — $${(
    params.unitPrice * params.quantity
  ).toFixed(2)})`;
  const body = formatOrderSummaryText(params);
  return `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

/**
 * Client-side canvas image compression optimized for mobile camera roll uploads & localStorage persistence.
 */
export async function compressImageFile(
  file: File,
  maxDimension = 920,
  quality = 0.78
): Promise<{ dataUrl: string; originalKB: number; compressedKB: number }> {
  const originalKB = Math.max(1, Math.round(file.size / 1024));

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to read image file'));
      }
    };
    reader.onerror = () => reject(new Error('FileReader error'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Failed to load image for compression'));
    image.src = dataUrl;
  });

  let { width, height } = img;
  if (width > maxDimension || height > maxDimension) {
    if (width >= height) {
      height = Math.round((height * maxDimension) / width);
      width = maxDimension;
    } else {
      width = Math.round((width * maxDimension) / height);
      height = maxDimension;
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return { dataUrl, originalKB, compressedKB: originalKB };
  }

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);

  const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
  const compressedBytes = Math.round((compressedDataUrl.length * 3) / 4);
  const compressedKB = Math.max(1, Math.round(compressedBytes / 1024));

  return {
    dataUrl: compressedDataUrl,
    originalKB,
    compressedKB,
  };
}
