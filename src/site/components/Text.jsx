import { isPlaceholder } from '../lib/placeholder';

// Shows a site.js value; placeholders get a dashed outline so they stand out.
export default function Text({ value, as = 'span', className = '' }) {
  const Tag = as;
  if (value == null) return null;
  const cls = `${className} ${isPlaceholder(value) ? 'placeholder' : ''}`.trim();
  return <Tag className={cls || undefined}>{value}</Tag>;
}
