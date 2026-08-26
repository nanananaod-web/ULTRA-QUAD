import { SOCIAL_LINKS } from '../data';
import { InstagramIcon, FacebookIcon, TikTokIcon } from './ui/SocialIcons';

const socials = [
  {
    key: 'instagram',
    label: 'Instagram',
    handle: '@ultra_quad_marrakech09',
    href: SOCIAL_LINKS.instagram,
    Icon: InstagramIcon,
  },
  {
    key: 'facebook',
    label: 'Facebook',
    handle: 'Ultra Quad Marrakech',
    href: SOCIAL_LINKS.facebook,
    Icon: FacebookIcon,
  },
  {
    key: 'tiktok',
    label: 'TikTok',
    handle: '@ayoub_ultra',
    href: SOCIAL_LINKS.tiktok,
    Icon: TikTokIcon,
  },
];

export function SocialSection() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {socials.map(({ key, label, handle, href, Icon }) => (
        <a
          key={key}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-4 border border-line bg-panel p-6 transition-colors hover:border-clay"
        >
          <span className="flex h-12 w-12 items-center justify-center border border-line text-ink transition-colors group-hover:border-clay group-hover:text-clay">
            <Icon />
          </span>
          <span className="flex flex-col">
            <span className="font-display text-sm uppercase tracking-widest">{label}</span>
            <span className="text-sm text-muted">{handle}</span>
          </span>
        </a>
      ))}
    </div>
  );
}
