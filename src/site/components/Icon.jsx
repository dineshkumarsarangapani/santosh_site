// Small line icons used across the site. Decorative only, so each one is
// hidden from screen readers; the text next to it carries the meaning.
const PATHS = {
  // "What I bring" tiles
  Technical: <><path d="M9 8l-5 4 5 4M15 8l5 4-5 4" /><path d="M13.5 5l-3 14" /></>,
  Commercial: <><path d="M4 19h16" /><path d="M5 15l4-4 3 3 6-7" /><path d="M14 7h4v4" /></>,
  Clinical: <path d="M8 4c-2.5 0-4 2-4 4.5 0 3 1.5 4.5 2 7.5.4 2.5 1 4 2 4s1.3-2 1.8-4c.3-1.2.9-2 2.2-2s1.9.8 2.2 2c.5 2 .8 4 1.8 4s1.6-1.5 2-4c.5-3 2-4.5 2-7.5C20 6 18.5 4 16 4c-1.6 0-2.6.8-4 .8S9.6 4 8 4z" />,
  Leadership: <><path d="M4 20h4v-5h4v-5h4V5h4" /><path d="M17 8l3-3" /></>,
  'UK market': <><path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z" /><circle cx="12" cy="10" r="2.2" /></>,

  // Projects
  'provider-pricing': <><path d="M4 21V7l8-4 8 4v14" /><path d="M3 21h18" /><path d="M12 8v6M9 11h6" /><path d="M10 21v-3h4v3" /></>,
  fraud: <><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" /><circle cx="11.5" cy="11.5" r="3" /><path d="M13.7 13.7L16 16" /></>,
  'auto-adjudication': <path d="M13 3L5 13.5h6L10 21l9-11h-6z" />,
  gad: <><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /><path d="M7 12h2.5l1.5-3 2 5 1.5-2H17" /></>,
  pmi: <><path d="M3 19h18" /><path d="M4 18c3 0 3.5-11 6-11s3 8 5 10 3 1 5 1" /><path d="M10 7v11" /></>,

  // Qualifications
  degree: <><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c2 2 10 2 12 0v-5" /><path d="M22 9v5" /></>,
  exams: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 3v2h6V3" /><path d="M8.5 11l1.5 1.5L13 9.5M8.5 16.5h7" /></>,
  mba: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" /><path d="M3 13h18" /></>,
  award: <><circle cx="12" cy="9" r="5.5" /><path d="M8.5 13.5L7 21l5-2.5 5 2.5-1.5-7.5" /></>,
  book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" /><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" /></>,
  research: <><path d="M9 3h6M10 3v6l-5.5 9.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3" /><path d="M7.5 15h9" /></>,
  volunteer: <><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.4" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><path d="M15 14.5c3 0 6 1.8 6 5" /></>,

  // Target roles and job-search facts
  analyst: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 7h8M8 12h2M12 12h2M16 12h0M8 16h2M12 16h2M16 16h0" /></>,
  associate: <><circle cx="8" cy="8" r="3" /><circle cx="16" cy="8" r="3" /><path d="M2.5 20c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5M13.5 15a5.5 5.5 0 0 1 8 5" /></>,
  rnd: <><path d="M9 3h6M10 3v6l-5.5 9.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3" /><path d="M7.5 15h9" /><circle cx="11" cy="17.5" r=".6" /></>,
  pricing: <><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="8.5" r="1.5" /></>,
  strategy: <><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></>,
  health: <><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" /><path d="M12 8.5v7M8.5 12h7" /></>,
  where: <><path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z" /><circle cx="12" cy="10" r="2.2" /></>,
  sectors: <><path d="M3 21h18M5 21V9l7-5 7 5v12" /><path d="M9 21v-6h6v6M9 11h.01M15 11h.01" /></>,
  visa: <><rect x="4" y="3" width="16" height="18" rx="2" /><circle cx="12" cy="10" r="3" /><path d="M8 17h8" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /><path d="M9 15l2 2 4-4" /></>,

  // Problem, what I did, result
  problem: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5v5M12 16v.5" /></>,
  did: <path d="M14.5 5.5a4 4 0 0 0-5 5L4 16v4h4l5.5-5.5a4 4 0 0 0 5-5L16 12l-4-4z" />,
  result: <><circle cx="12" cy="12" r="8.5" /><path d="M8 12.5l2.7 2.7L16 9.5" /></>,
};

export default function Icon({ name, className = 'icon' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"
      strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      {PATHS[name]}
    </svg>
  );
}
