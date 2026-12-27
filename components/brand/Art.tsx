/* Original line illustrations. */
export function Truck({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 100" aria-hidden="true">
      <g stroke="#38271F" strokeWidth="2.5" strokeLinejoin="round">
        <path d="M6 22h92v54H6z" fill="#A52320" />
        <path d="M6 22q11 14 23 0q11 14 23 0q11 14 23 0q11 14 23 0" fill="#E9AA27" />
        <path d="M14 46h76v22H14z" fill="#FAF4E6" />
        <path d="M98 34h34l22 24v18H98z" fill="#254535" />
        <path d="M108 40h20l14 16h-34z" fill="#FAF4E6" />
        <path d="M2 22c20-14 80-14 100 0" fill="#E9AA27" />
      </g>
      <path d="M52 48l7 9-7 9-7-9zM28 52l4 5-4 5-4-5zM76 52l4 5-4 5-4-5z" fill="#A52320" />
      <g fill="#24211D"><circle cx="34" cy="80" r="13" /><circle cx="124" cy="80" r="13" /></g>
      <g fill="#E9AA27"><circle cx="34" cy="80" r="5" /><circle cx="124" cy="80" r="5" /></g>
    </svg>
  );
}

export function Lassi({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 120" aria-hidden="true">
      <g stroke="#38271F" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M16 30h48l-8 82H24z" fill="#C98A3C" />
        <path d="M19 62h42M21 84h38" stroke="#FAF4E6" />
        <path d="M14 30c0-12 12-8 14-12 4-10 22-10 25 0 6-2 16 3 13 12-10 8-42 8-52 0z" fill="#FAF4E6" />
        <path d="M46 16L60 2" stroke="#A52320" strokeWidth="4" />
      </g>
    </svg>
  );
}

export function Kadhai({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 90" aria-hidden="true">
      <g stroke="#38271F" strokeWidth="2.5" fill="none" strokeLinecap="round">
        <path d="M14 46h92c-4 24-22 36-46 36S18 70 14 46z" fill="#B86B3A" />
        <path d="M14 46c-12-8-12 8 2 10M106 46c12-8 12 8-2 10" />
        <path d="M14 46c12-12 80-12 92 0" fill="#E9AA27" />
        <path d="M40 30c-8-8 8-12 0-22M62 28c-8-8 8-12 0-22M84 30c-8-8 8-12 0-22" stroke="#A52320" />
      </g>
    </svg>
  );
}

/** Signboard, lanterns, brass pots and cane stools: the things a dhaba is made of. */
export function Storefront({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 600 420" role="img" aria-label="Illustration of a dhaba with a painted signboard, hanging lanterns, brass pots and cane stools">
      <defs>
        <pattern id="weave" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M0 0l16 16M16 0L0 16" stroke="#A52320" strokeWidth="2.5" />
        </pattern>
      </defs>
      <rect width="600" height="420" fill="#681D19" />
      <g stroke="#E9AA27" strokeWidth="3" fill="none">
        <path d="M40 120L90 60h420l50 60" />
        {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${40 + i * 40} 120q20 26 40 0`} />)}
      </g>
      <g>
        <rect x="170" y="78" width="260" height="70" rx="4" fill="#24211D" stroke="#E9AA27" strokeWidth="4" />
        <text x="300" y="126" textAnchor="middle" fill="#F5A623" fontSize="40" style={{ fontFamily: "var(--font-hand)" }} fontWeight="700">the Dhaba</text>
      </g>
      {[90, 130, 470, 510].map((x, i) => (
        <g key={x} className="lantern" style={{ animationDelay: `${i * -0.8}s` }}>
          <path d={`M${x} 135v${i % 2 ? 50 : 30}`} stroke="#FAF4E6" strokeWidth="1.5" />
          <path d={`M${x - 12} ${i % 2 ? 185 : 165}h24l-4 28h-16z`} fill="#E9AA27" stroke="#FAF4E6" strokeWidth="2" />
        </g>
      ))}
      <g stroke="#FAF4E6" strokeWidth="3" strokeLinejoin="round">
        <path d="M250 250c-30 10-30 60 0 70h30c30-10 30-60 0-70l-4-16h-22z" fill="#C98A3C" />
        <path d="M322 270c-22 8-22 44 0 50h22c22-6 22-42 0-50l-3-12h-16z" fill="#B86B3A" />
        <path d="M80 300h100M92 300l-14 70M168 300l14 70M88 340h84" />
        <path d="M420 300h100M432 300l-14 70M508 300l14 70M428 340h84" />
      </g>
      <rect x="80" y="284" width="100" height="18" fill="url(#weave)" stroke="#FAF4E6" strokeWidth="3" />
      <rect x="420" y="284" width="100" height="18" fill="url(#weave)" stroke="#FAF4E6" strokeWidth="3" />
      <rect x="200" y="320" width="200" height="14" fill="#254535" stroke="#FAF4E6" strokeWidth="3" />
      <path d="M220 334v40M380 334v40M30 374h540" stroke="#FAF4E6" strokeWidth="3" />
    </svg>
  );
}
