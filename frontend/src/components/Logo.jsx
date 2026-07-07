/* Devbhoomi HouseHunt logo — Himalayan peaks (a nod to Uttarakhand, the
   "Devbhoomi" / Land of the Gods) with a home doorway in the main peak.
   Drawn inline as SVG so it scales crisply and needs no image asset. */
export default function Logo({ size = 34, showText = true, light = false }) {
  const uid = 'dh';
  return (
    <span className={`hh-logo ${light ? 'hh-logo-light' : ''}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        role="img"
        aria-label="Devbhoomi HouseHunt logo"
      >
        <defs>
          <linearGradient id={`${uid}-grad`} x1="0" y1="0" x2="48" y2="48">
            <stop offset="0" stopColor="#0e7490" />
            <stop offset="0.5" stopColor="#15803d" />
            <stop offset="1" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        {/* rounded tile background */}
        <rect x="1" y="1" width="46" height="46" rx="12" fill={`url(#${uid}-grad)`} />

        {/* sun / moon over the range */}
        <circle cx="34" cy="15" r="3.4" fill="#fde68a" />

        {/* back peak (softer) */}
        <path d="M8 35 L19 19 L28 30 L24 35 Z" fill="rgba(255,255,255,0.45)" />

        {/* main peak with snow cap + home doorway */}
        <path d="M14 35 L27 15 L40 35 Z" fill="#ffffff" />
        {/* snow cap accent */}
        <path d="M27 15 L31.4 21.8 L27.8 20.4 L24.6 22.4 L22.6 21.8 Z" fill="#d1fae5" />
        {/* home doorway in the peak */}
        <path
          d="M25 35 v-4.2 a2 2 0 0 1 4 0 V35 Z"
          fill={`url(#${uid}-grad)`}
        />
      </svg>

      {showText && (
        <span className="hh-word">
          <span className="hh-word-top">DEVBHOOMI</span>
          <span className="hh-word-main">
            House<span className="hh-word-accent">Hunt</span>
          </span>
        </span>
      )}
    </span>
  );
}
