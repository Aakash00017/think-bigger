import { SOCIAL_LINKS } from '../../data/socialLinks';
import { SocialGlyph } from '../icons';

export function SocialIcons({ className }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className ?? ''}`}>
      {SOCIAL_LINKS.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-accent-blue hover:text-accent-blue"
        >
          <SocialGlyph name={social.icon} className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}
