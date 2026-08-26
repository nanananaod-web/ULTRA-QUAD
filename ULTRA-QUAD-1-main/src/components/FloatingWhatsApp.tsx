import { SOCIAL_LINKS } from '../data';
import { WhatsAppIcon } from './ui/SocialIcons';

export function FloatingWhatsApp() {
  return (
    <div className="group fixed bottom-5 right-5 z-40 flex items-center md:bottom-8 md:right-8">
      <span className="mr-3 hidden bg-panel-2 px-4 py-2 font-display text-[0.62rem] uppercase tracking-[0.2em] text-ink opacity-0 shadow-lg transition-opacity group-hover:opacity-100 sm:block">
        Book on WhatsApp
      </span>
      <a
        href={SOCIAL_LINKS.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp"
        className="flex h-14 w-14 items-center justify-center bg-clay text-paper shadow-2xl transition-transform hover:scale-105 hover:bg-clay-soft"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>
    </div>
  );
}
