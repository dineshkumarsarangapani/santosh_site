// A flat London skyline (Big Ben, the Shard, the Eye, St Paul's) in two
// layers that drift with the mouse. Decorative only.
export default function Skyline() {
  return (
    <div className="skyline" data-look aria-hidden="true">
      <svg className="sky-back" viewBox="0 0 1200 160" preserveAspectRatio="xMidYMax slice">
        <path d="M0 160V120h60v-20h40v30h50V90h30v40h60v-25h45v35h70v-50h35v50h80v-30h50v30h60V80h40v50h70v-20h55v30h60v-45h40v45h80v-25h50v25h75v-35h40v35h60v40z" />
      </svg>
      <svg className="sky-front" viewBox="0 0 1200 160" preserveAspectRatio="xMidYMax slice">
        {/* Big Ben */}
        <path d="M150 160V60h-6l14-28 14 28h-6v100z" />
        <rect x="146" y="70" width="24" height="24" className="clock" />
        {/* London Eye */}
        <circle cx="430" cy="92" r="58" className="eye-wheel" />
        <path d="M430 92l-30 68h60z" />
        {/* St Paul's */}
        <path d="M640 160v-40h20a40 40 0 0 1 80 0h20v40z" />
        <rect x="696" y="58" width="8" height="24" />
        {/* The Shard */}
        <path d="M930 160l28-150 28 150z" />
        <path d="M0 160v-14h1200v14z" />
      </svg>
    </div>
  );
}
