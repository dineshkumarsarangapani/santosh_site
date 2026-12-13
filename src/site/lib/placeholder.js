// A value wrapped in [square brackets] in site.js is a placeholder that still
// needs Santosh's real words.
export const isPlaceholder = (value) => typeof value === 'string' && /^\[.*\]$/s.test(value.trim());

// Every placeholder in an object, as "path: value" lines. Used by the build to warn.
export function findPlaceholders(obj, path = 'site') {
  if (isPlaceholder(obj)) return [`${path}: ${obj}`];
  if (Array.isArray(obj)) return obj.flatMap((v, i) => findPlaceholders(v, `${path}[${i}]`));
  if (obj && typeof obj === 'object') return Object.entries(obj).flatMap(([k, v]) => findPlaceholders(v, `${path}.${k}`));
  return [];
}
