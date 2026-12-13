const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// "Mar 2023 – Aug 2025" -> "2 yrs 6 mos" (counting both end months, as
// LinkedIn does). "2025 – 2026" -> "1 yr". Returns null if it can't tell.
export function duration(period) {
  const parts = String(period).split(/\s*[–-]\s*/);
  if (parts.length !== 2) return null;
  const parse = (t) => {
    const m = t.trim().match(/^(?:([A-Z][a-z]{2})\s+)?(\d{4})$/);
    if (!m) return null;
    return { month: m[1] ? MONTHS.indexOf(m[1]) : null, year: Number(m[2]) };
  };
  const a = parse(parts[0]);
  const b = parse(parts[1]);
  if (!a || !b) return null;
  let months;
  if (a.month === null || b.month === null) months = (b.year - a.year) * 12;
  else months = (b.year - a.year) * 12 + (b.month - a.month) + 1;
  if (months <= 0) return null;
  const y = Math.floor(months / 12);
  const m = months % 12;
  const out = [];
  if (y) out.push(`${y} yr${y > 1 ? 's' : ''}`);
  if (m) out.push(`${m} mo${m > 1 ? 's' : ''}`);
  return out.join(' ');
}
