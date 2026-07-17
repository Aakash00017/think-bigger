// Stylized, original glyphs representing each company's domain — not reproductions
// of any trademarked logo, since this is an unaffiliated fan tribute.
const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  viewBox: '0 0 24 24',
};

function TeslaGlyph(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3 5 6l2 2h10l2-2-7-3Z" />
      <path d="M12 8v13M7 8c0 1.5 2 2.5 5 2.5S17 9.5 17 8" />
    </svg>
  );
}

function SpaceXGlyph(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 2c2 3 3 6.5 3 10 0 2-.6 3.8-1.4 5.2L12 22l-1.6-4.8C9.6 15.8 9 14 9 12c0-3.5 1-7 3-10Z" />
      <path d="M9.5 16 6 18M14.5 16l3.5 2" />
    </svg>
  );
}

function NeuralinkGlyph(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="6" cy="7" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="18" cy="7" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="6" cy="17" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="18" cy="17" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <path d="M6 7 12 12 18 7M6 17 12 12 18 17" />
    </svg>
  );
}

function BoringGlyph(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <path d="M4 12h4M16 12h4" />
    </svg>
  );
}

function XaiGlyph(props) {
  return (
    <svg {...base} {...props}>
      <path d="M5 5l14 14M19 5 5 19" />
      <circle cx="12" cy="12" r="9" />
    </svg>
  );
}

export const COMPANY_ICONS = {
  tesla: TeslaGlyph,
  spacex: SpaceXGlyph,
  neuralink: NeuralinkGlyph,
  'boring-company': BoringGlyph,
  xai: XaiGlyph,
};

export function CompanyGlyph({ id, ...props }) {
  const Icon = COMPANY_ICONS[id];
  if (!Icon) return null;
  return <Icon {...props} />;
}
