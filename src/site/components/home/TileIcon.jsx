// Small line icons for the "What I bring" tiles. Decorative only.
const PATHS = {
  Technical: <><path d="M9 8l-5 4 5 4M15 8l5 4-5 4" /><path d="M13.5 5l-3 14" /></>,
  Commercial: <><path d="M4 19h16" /><path d="M5 15l4-4 3 3 6-7" /><path d="M14 7h4v4" /></>,
  Clinical: <path d="M8 4c-2.5 0-4 2-4 4.5 0 3 1.5 4.5 2 7.5.4 2.5 1 4 2 4s1.3-2 1.8-4c.3-1.2.9-2 2.2-2s1.9.8 2.2 2c.5 2 .8 4 1.8 4s1.6-1.5 2-4c.5-3 2-4.5 2-7.5C20 6 18.5 4 16 4c-1.6 0-2.6.8-4 .8S9.6 4 8 4z" />,
  Leadership: <><path d="M4 20h4v-5h4v-5h4V5h4" /><path d="M17 8l3-3" /></>,
  'UK market': <><path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z" /><circle cx="12" cy="10" r="2.2" /></>,
};

export default function TileIcon({ name }) {
  return (
    <svg className="tile-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"
      strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      {PATHS[name]}
    </svg>
  );
}
