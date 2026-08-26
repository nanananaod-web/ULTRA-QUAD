import { useEffect } from 'react';
import { ALL_OFFERS, BALLOON_OFFERS, BUGGY_OFFERS, CAMEL_OFFERS, QUAD_OFFERS } from './data';

type Experience = { slug: string; name: string; title: string; image: string; intro: string; details: string[]; offers: typeof QUAD_OFFERS };

const experiences: Experience[] = [
  { slug: 'quad', name: 'Quad', title: 'Desert Quad Adventure', image: '/images/feature-quad.jpg', intro: 'Ride beyond the road through the ochre trails of Agafay. Not too fast, not too slow — just enough engine to take you deep into the landscape.', details: ['Mountain & desert tracks', 'Tea pause with a view', 'Hotel transfer included'], offers: QUAD_OFFERS },
  { slug: 'buggy', name: 'Buggy', title: 'Agafay Buggy Adventure', image: '/images/feature-buggy.jpg', intro: 'Take the faster line through open desert and rocky valleys with a powerful buggy and a local guide.', details: ['800cc buggy rides', 'Tea and photo pauses', 'Hotel transfer included'], offers: BUGGY_OFFERS },
  { slug: 'camel', name: 'Camel', title: 'Palmeraie Camel Ride', image: '/images/feature-camel.jpg', intro: 'Slow down and meet the landscape at its own pace on a timeless ride through the Palmeraie.', details: ['Traditional camel ride', 'Scenic palm groves', 'Local guide included'], offers: CAMEL_OFFERS },
  { slug: 'hot-air-balloon', name: 'Hot Air Balloon', title: 'Marrakech From Above', image: '/images/feature-balloon.jpg', intro: 'Watch the Atlas light up from above the silence, then return to earth for a morning of desert discoveries.', details: ['Sunrise flight', 'Breakfast included', 'Transport from Marrakech'], offers: BALLOON_OFFERS },
  { slug: 'motocross', name: 'Motocross', title: 'Desert Motocross', image: '/images/feature-quad.jpg', intro: 'Take the technical track and leave a new line across the rugged terrain outside Marrakech.', details: ['Technical desert tracks', 'Local riding guidance', 'Equipment briefing'], offers: [] },
  { slug: 'paragliding', name: 'Paragliding', title: 'Open Sky Marrakech', image: '/images/feature-balloon.jpg', intro: 'Trade the dust for a wide-open view of Marrakech and the Atlas Mountains from the sky.', details: ['Panoramic flight', 'Experienced instructor', 'Transport arranged'], offers: [] },
];

const whatsapp = (message: string) => `https://wa.me/212687502126?text=${encodeURIComponent(message)}`;
export const getExperience = (slug: string) => experiences.find((item) => item.slug === slug);

export default function ExperiencePage({ slug, onHome }: { slug: string; onHome: () => void }) {
  const experience = getExperience(slug);
  useEffect(() => { window.scrollTo(0, 0); }, [slug]);
  if (!experience) return <main className="not-found"><h1>Route not found.</h1><button className="solid-button" onClick={onHome}>Return home <span>↗</span></button></main>;
  return <div className="site-shell"><header className="site-header"><a className="brand" href="#top" onClick={onHome}><span>ULTRA</span><em>QUAD</em><small>MARRAKECH · AGAFAY</small></a><nav className="nav" aria-label="Main navigation"><a href="/#routes">Experiences</a><a href="/#offers">Offers</a><a href="/#details">Details</a><a href="/#contact">Contact</a></nav><a className="header-cta" href={whatsapp(`Hello, I would like to book the ${experience.name} experience.`)}>Book a ride <span>↗</span></a></header>
    <main id="top"><section className="experience-hero"><div className="experience-hero-copy"><span className="section-num">01</span><p className="eyebrow">Ultra Quad Marrakech</p><h1>{experience.name}<br /><i>{experience.title.replace(`${experience.name} `, '')}</i></h1><p>{experience.intro}</p><a className="solid-button" href={whatsapp(`Hello, I would like to book the ${experience.name} experience.`)}>Book experience <span>↗</span></a></div><img src={experience.image} alt={`${experience.name} experience in Marrakech`} /></section>
    <section className="experience-info"><div><span className="section-num">02</span><p className="eyebrow">The experience</p><h2>Make it<br /><i>yours.</i></h2></div><div><p>{experience.intro}</p><div className="spec-list">{experience.details.map((detail, index) => <span key={detail}><b>0{index + 1}</b> {detail}</span>)}</div></div></section>
    <section className="offers-section experience-offers" id="offers"><div className="section-heading"><span className="section-num">03</span><div><p className="eyebrow">Make a day of it</p><h2>{experience.name} <i>offers.</i></h2></div></div>{experience.offers.length ? <div className="offers-grid">{experience.offers.map((offer, index) => <a className={index === 1 ? 'offer-card featured' : 'offer-card'} key={offer.id} href={whatsapp(offer.whatsappMessage)}><span className="offer-label">Offer 0{index + 1}</span><strong>{offer.price}</strong><span>{offer.title}</span><b>Book experience <i>↗</i></b></a>)}</div> : <p className="empty-offers">Contact us for the current {experience.name.toLowerCase()} packages and availability.</p>}</section>
    <section className="related-section"><div><span className="section-num">04</span><p className="eyebrow">Keep exploring</p><h2>You may<br /><i>also like.</i></h2></div><div className="related-grid">{experiences.filter((item) => item.slug !== slug).map((item) => <a href={`/experiences/${item.slug}`} key={item.slug}><img src={item.image} alt={item.name} /><span>{item.name}</span><b>↗</b></a>)}</div></section></main><footer><div className="brand"><span>ULTRA</span><em>QUAD</em><small>MARRAKECH · AGAFAY</small></div><p>Adventure, without the noise.</p><a href={whatsapp(`Hello Ultra Quad, I would like to book the ${experience.name} experience.`)}>WhatsApp ↗</a><small>© 2026 Ultra Quad Marrakech</small></footer></div>;
}

export { experiences };
export { ALL_OFFERS };
