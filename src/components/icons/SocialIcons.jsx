const base = {
  viewBox: '0 0 24 24',
  fill: 'currentColor',
};

function XGlyph(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 3h3.6l4 5.4L16.2 3H20l-6.2 8 6.6 10h-3.6l-4.4-5.9L7.8 21H4l6.6-8.6L4 3Z" />
    </svg>
  );
}

function InstagramGlyph(props) {
  return (
    <svg {...base} fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24" {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInGlyph(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M7.5 10v6.5M7.5 7.2v.1M11 16.5v-4c0-1.4 1-2.4 2.3-2.4s2.2 1 2.2 2.4v4" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function YouTubeGlyph(props) {
  return (
    <svg {...base} fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24" {...props}>
      <rect x="3" y="6" width="18" height="12" rx="4" />
      <path d="M10.5 9.5v5l4.5-2.5-4.5-2.5Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export const SOCIAL_ICONS = {
  x: XGlyph,
  instagram: InstagramGlyph,
  linkedin: LinkedInGlyph,
  youtube: YouTubeGlyph,
};

export function SocialGlyph({ name, ...props }) {
  const Icon = SOCIAL_ICONS[name];
  if (!Icon) return null;
  return <Icon {...props} />;
}
