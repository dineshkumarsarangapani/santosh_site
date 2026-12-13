// A long strip of UK landmarks that drifts sideways in an endless loop, in two
// layers at different speeds. Each strip is drawn twice side by side and moved
// by half its width, so the loop has no seam. Decorative only.

function Landmarks() {
  return (
    <svg className="sky-strip" viewBox="0 0 2400 160" preserveAspectRatio="xMinYMax meet">
      {/* Big Ben and the Houses of Parliament */}
      <path d="M100 160V50h2V40h-2l12-34 12 34h-2v10h2v110z" />
      <rect x="97" y="56" width="30" height="30" />
      <circle cx="112" cy="71" r="10" className="gold" />
      <path d="M112 71V64M112 71h5" className="hands" />
      <path d="M124 160v-50h8v-8h4v8h20v-8h4v8h20v-8h4v8h20v-8h4v8h20v-8h4v8h20v-8h4v8h20v-8h4v8h24v-40l8-10 8 10h4l8-10 8 10v40h8v50z" />

      {/* Westminster Abbey */}
      <path d="M410 160V62l4-8 4 8 4-8 4 8v38h42V62l4-8 4 8 4-8 4 8v98zM426 100l21-20 21 20z" />

      {/* London Eye: the wheel turns */}
      <g className="eye-spin">
        <circle cx="620" cy="80" r="66" className="ring" />
        <path className="spokes" d="M620 14v132M554 80h132M573 33l94 94M667 33l-94 94M595 19l50 122M645 19l-50 122M559 55l122 50M681 55l-122 50" />
        <circle cx="620" cy="14" r="5" /><circle cx="620" cy="146" r="5" />
        <circle cx="554" cy="80" r="5" /><circle cx="686" cy="80" r="5" />
        <circle cx="573" cy="33" r="5" /><circle cx="667" cy="127" r="5" />
        <circle cx="667" cy="33" r="5" /><circle cx="573" cy="127" r="5" />
      </g>
      <path d="M620 80l-34 80h8l26-64 26 64h8z" />

      {/* A red bus and a red phone box */}
      <g className="red">
        <rect x="725" y="112" width="78" height="38" rx="5" />
        <rect x="830" y="116" width="16" height="34" rx="2" />
      </g>
      <g className="window">
        <rect x="732" y="117" width="64" height="9" rx="2" />
        <rect x="732" y="131" width="64" height="9" rx="2" />
        <rect x="834" y="122" width="8" height="18" />
      </g>
      <circle cx="745" cy="150" r="6" /><circle cx="785" cy="150" r="6" />

      {/* St Paul's Cathedral */}
      <path d="M880 160v-50h10V80l8-8 8 8v30h29V92h4a31 36 0 0 1 62 0h4v18h29V80l8-8 8 8v30h10v50z" />
      <rect x="964" y="36" width="12" height="22" />
      <path d="M968 36V22h4v14z" />

      {/* Tower Bridge */}
      <path d="M1170 160V48l6-12 6 10 8-18 8 18 6-10 6 12v112zM1350 160V48l6-12 6 10 8-18 8 18 6-10 6 12v112zM1210 54h140v6h-140zM1210 66h140v6h-140zM1100 120h360v8h-360z" />
      <path className="cable" d="M1100 120Q1140 70 1176 50M1384 50Q1420 70 1460 120" />

      {/* The Gherkin, the Walkie-Talkie and the Shard */}
      <path d="M1500 160c-4-60 14-112 30-122 16 10 34 62 30 122z" />
      <path d="M1600 160l-6-104q28-10 58-2l-8 106z" />
      <path d="M1690 160l38-156h4l2 10 36 146z" />

      {/* The BT Tower */}
      <path d="M1834 160V24h4V10h4v14h4v136z" />
      <rect x="1826" y="36" width="28" height="22" rx="4" />

      {/* Trees, then Stonehenge */}
      <circle cx="1925" cy="132" r="18" /><circle cx="1955" cy="126" r="22" /><circle cx="1985" cy="136" r="14" />
      <path d="M2040 160v-46h12v46zM2068 160v-46h12v46zM2036 104h48v10h-48zM2100 160v-50h12v50zM2128 160v-50h12v50zM2096 100h48v10h-48zM2160 160v-34h12v34zM2184 160l6-22 26 4-4 18z" />

      {/* The Angel of the North */}
      <path d="M2252 160l4-112h8l4 112z" />
      <circle cx="2260" cy="40" r="8" />
      <path d="M2160 80l4-8 88 -6v12l-88 8zM2360 80l-4-8-88-6v12l88 8z" />

      {/* Trees to close the loop */}
      <circle cx="2350" cy="134" r="16" /><circle cx="2378" cy="128" r="20" />
    </svg>
  );
}

function Blocks() {
  return (
    <svg className="sky-strip" viewBox="0 0 1200 160" preserveAspectRatio="xMinYMax meet">
      <path d="M0 160V120h60v-20h40v30h50V90h30v40h60v-25h45v35h70v-50h35v50h80v-30h50v30h60V80h40v50h70v-20h55v30h60v-45h40v45h80v-25h50v25h75v-35h40v35h60v40z" />
    </svg>
  );
}

export default function Skyline() {
  return (
    <div className="skyline" data-look aria-hidden="true">
      <div className="sky-layer sky-back"><div className="sky-track"><Blocks /><Blocks /></div></div>
      <div className="sky-layer sky-front"><div className="sky-track"><Landmarks /><Landmarks /></div></div>
      <div className="sky-ground" />
    </div>
  );
}
