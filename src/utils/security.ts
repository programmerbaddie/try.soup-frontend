/**
 * Security, sanitization, and safe-utility helpers.
 * Ensures:
 * 1. Links only open http:, https:, or mailto: (never javascript:, data:, etc.).
 * 2. No null/undefined values ever leak into rendered markup.
 * 3. Text is treated strictly as plain text with safe paragraph splitting.
 * 4. Clipboard operations never throw uncaught rejections.
 */

export function isSafeUrl(url: string | null | undefined): boolean {
  if (!url || typeof url !== 'string') return false;
  // Strip ASCII control characters and surrounding whitespace
  const cleaned = url.replace(/[\u0000-\u001F\u007F]/g, '').trim();
  if (!cleaned) return false;

  try {
    const parsed = new URL(cleaned);
    return (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'http:' ||
      parsed.protocol === 'mailto:'
    );
  } catch {
    return false;
  }
}

export function isSafeEmail(email: string | null | undefined): boolean {
  const clean = sanitizeText(email);
  if (!clean || /\s/.test(clean)) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean);
}

export function sanitizeText(val: unknown): string {
  if (val === null || val === undefined) return '';
  const s = String(val).trim();
  if (s.toLowerCase() === 'null' || s.toLowerCase() === 'undefined') return '';
  return s;
}

export function hasValue(val: unknown): boolean {
  return sanitizeText(val).length > 0;
}

export function splitParagraphs(text: string | null | undefined): string[] {
  const clean = sanitizeText(text);
  if (!clean) return [];
  return clean
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (!text) return false;
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function getStatusBadge(status: string | null | undefined): {
  category: 'released' | 'beta' | 'in_development' | 'archived' | 'other';
  label: string;
  usageToday: string;
  badgeClass: string;
} {
  const clean = sanitizeText(status).toLowerCase();
  switch (clean) {
    case 'released':
      return {
        category: 'released',
        label: 'Released',
        usageToday: 'Ready to use today',
        badgeClass: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25',
      };
    case 'beta':
      return {
        category: 'beta',
        label: 'Beta',
        usageToday: 'Usable in beta',
        badgeClass: 'bg-amber-500/10 text-amber-800 dark:text-amber-400 border-amber-500/25',
      };
    case 'in_development':
      return {
        category: 'in_development',
        label: 'In Development',
        usageToday: 'Coming soon',
        badgeClass: 'bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-500/25',
      };
    case 'archived':
      return {
        category: 'archived',
        label: 'Archived',
        usageToday: 'Archived / Reference only',
        badgeClass: 'bg-stone-500/10 text-stone-700 dark:text-stone-400 border-stone-500/25',
      };
    default: {
      const raw = sanitizeText(status) || 'Unknown';
      return {
        category: 'other',
        label: raw,
        usageToday: raw,
        badgeClass: 'bg-stone-500/10 text-stone-700 dark:text-stone-400 border-stone-500/25',
      };
    }
  }
}
