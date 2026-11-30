/**
 * Security and sanitization utilities.
 * Ensures:
 * 1. Links only open http, https, or mailto.
 * 2. No null/undefined values ever leak into rendered markup.
 * 3. Text is treated as plain text with line/paragraph breaking.
 */

export function isSafeUrl(url: string | null | undefined): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim().toLowerCase();
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('mailto:')
  );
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
  if (!text) return [];
  return text
    .split(/\r?\n\r?\n/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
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
        badgeClass: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
      };
    case 'beta':
      return {
        category: 'beta',
        label: 'Beta',
        usageToday: 'Usable in beta',
        badgeClass: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
      };
    case 'in_development':
      return {
        category: 'in_development',
        label: 'In Development',
        usageToday: 'Coming soon',
        badgeClass: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20',
      };
    case 'archived':
      return {
        category: 'archived',
        label: 'Archived',
        usageToday: 'Archived / Reference only',
        badgeClass: 'bg-stone-500/10 text-stone-600 dark:text-stone-400 border-stone-500/20',
      };
    default:
      return {
        category: 'other',
        label: sanitizeText(status) || 'Unknown',
        usageToday: sanitizeText(status) || 'Unknown status',
        badgeClass: 'bg-stone-500/10 text-stone-600 dark:text-stone-400 border-stone-500/20',
      };
  }
}
