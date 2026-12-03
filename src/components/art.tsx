// Small hand-drawn SVG illustrations: logo hanko, hourglass, ensō.

export function LogoMark() {
  return (
    <svg className="mark" viewBox="0 0 40 40" aria-hidden="true">
      <rect x="2" y="2" width="36" height="36" rx="11" fill="var(--sage-soft)" />
      <circle cx="20" cy="20" r="11.5" fill="none" stroke="var(--sage-strong)" strokeWidth="2.6" strokeDasharray="62 12" strokeLinecap="round" transform="rotate(-40 20 20)" />
      <circle cx="29" cy="11" r="3.4" fill="var(--red)" />
      <text x="20" y="24.5" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--sage-strong)" fontFamily="var(--jp)">
        学
      </text>
    </svg>
  );
}

// Hourglass whose sand level follows how much time has passed (0 = full top, 1 = empty top).
export function Hourglass({ used = 0.3 }: { used?: number }) {
  const u = Math.max(0.05, Math.min(0.95, used));
  const topY = 26 + 40 * u;
  const botH = 40 * u;
  return (
    <svg className="art" viewBox="0 0 128 150" width="128" height="150" aria-hidden="true">
      <ellipse cx="64" cy="140" rx="46" ry="6" fill="var(--line)" />
      <rect x="22" y="10" width="84" height="12" rx="5" fill="var(--sage-strong)" />
      <rect x="22" y="124" width="84" height="12" rx="5" fill="var(--sage-strong)" />
      <rect x="27" y="22" width="5" height="102" rx="2" fill="var(--line2)" />
      <rect x="96" y="22" width="5" height="102" rx="2" fill="var(--line2)" />
      <clipPath id="hgTop">
        <path d="M38 22 H90 C90 48 70 60 66 73 H62 C58 60 38 48 38 22 Z" />
      </clipPath>
      <clipPath id="hgBot">
        <path d="M62 73 H66 C70 86 90 98 90 124 H38 C38 98 58 86 62 73 Z" />
      </clipPath>
      <path d="M38 22 H90 C90 48 70 60 66 73 H62 C58 60 38 48 38 22 Z" fill="var(--card)" stroke="var(--line2)" strokeWidth="1.5" />
      <path d="M62 73 H66 C70 86 90 98 90 124 H38 C38 98 58 86 62 73 Z" fill="var(--card)" stroke="var(--line2)" strokeWidth="1.5" />
      <rect x="30" y={topY} width="70" height="60" fill="var(--red)" opacity="0.78" clipPath="url(#hgTop)" />
      <path d={`M38 124 Q64 ${124 - botH - 8} 90 124 Z`} fill="var(--red)" opacity="0.78" clipPath="url(#hgBot)" />
      <rect x="63" y="72" width="2" height={50 - botH * 0.4} fill="var(--red)" opacity="0.6" />
      <path d="M44 28 C46 42 52 50 58 56" stroke="#fff" strokeOpacity="0.55" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

// Ensō brush circle with a kanji — the featured-card illustration.
export function Enso({ kanji = '学' }: { kanji?: string }) {
  return (
    <svg className="art" viewBox="0 0 170 170" width="170" height="170" aria-hidden="true">
      <circle cx="85" cy="85" r="74" fill="var(--card)" opacity="0.7" />
      <path d="M128 40 C 160 78 140 140 88 146 C 40 151 18 112 26 76 C 33 44 62 26 94 28" fill="none" stroke="var(--sage-strong)" strokeWidth="11" strokeLinecap="round" opacity="0.9" />
      <path d="M94 28 C 104 29 112 32 118 36" fill="none" stroke="var(--sage-strong)" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
      <text x="85" y="104" textAnchor="middle" fontSize="54" fontWeight="700" fill="var(--ink)" fontFamily="var(--jp)">
        {kanji}
      </text>
      <rect x="120" y="118" width="26" height="26" rx="5" fill="var(--red)" opacity="0.88" transform="rotate(-8 133 131)" />
      <text x="133" y="137" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff" fontFamily="var(--jp)" transform="rotate(-8 133 131)">
        試
      </text>
    </svg>
  );
}
