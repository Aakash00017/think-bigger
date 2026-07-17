const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  viewBox: '0 0 24 24',
};

function Atom(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="9" ry="3.5" />
      <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(120 12 12)" />
    </svg>
  );
}

function Shield(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function Compass(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M15 9l-2 6-4 2 2-6 4-2Z" />
    </svg>
  );
}

function Dice(props) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <circle cx="9" cy="9" r="1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="9" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="9" cy="15" r="1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="15" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Bolt(props) {
  return (
    <svg {...base} {...props}>
      <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
    </svg>
  );
}

function Refresh(props) {
  return (
    <svg {...base} {...props}>
      <path d="M3 12a9 9 0 0 1 15.3-6.4L21 8M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-15.3 6.4L3 16M3 21v-5h5" />
    </svg>
  );
}

function Target(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Mars(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="10" cy="14" r="6" />
      <path d="M14.5 9.5 20 4M14 4h6v6" />
    </svg>
  );
}

function Sun(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2.5v2.5M12 19v2.5M4.5 4.5l1.8 1.8M17.7 17.7l1.8 1.8M2.5 12h2.5M19 12h2.5M4.5 19.5l1.8-1.8M17.7 6.3l1.8-1.8" />
    </svg>
  );
}

function Cpu(props) {
  return (
    <svg {...base} {...props}>
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <rect x="9.5" y="9.5" width="5" height="5" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.5 4.5l2 2M17.5 17.5l2 2M4.5 19.5l2-2M17.5 6.5l2-2" />
    </svg>
  );
}

function Transit(props) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="5" width="16" height="12" rx="3" />
      <path d="M4 12h16M8 17l-2 3M16 17l2 3" />
      <circle cx="8.5" cy="9" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="15.5" cy="9" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Brain(props) {
  return (
    <svg {...base} {...props}>
      <path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-1 5.8A3 3 0 0 0 8 17a3 3 0 0 0 4 1.5V6A3 3 0 0 0 9 4Z" />
      <path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 1 5.8A3 3 0 0 1 16 17a3 3 0 0 1-4 1.5V6a3 3 0 0 1 3-2Z" />
    </svg>
  );
}

export const PRINCIPLE_ICONS = {
  atom: Atom,
  shield: Shield,
  compass: Compass,
  dice: Dice,
  bolt: Bolt,
  refresh: Refresh,
  target: Target,
  mars: Mars,
  sun: Sun,
  cpu: Cpu,
  transit: Transit,
  brain: Brain,
};

export function PrincipleIcon({ name, ...props }) {
  const Icon = PRINCIPLE_ICONS[name] ?? Target;
  return <Icon {...props} />;
}
