import { useState } from 'react';
import './index.css';

const experiences = [
  { name: 'Quad', number: '01', image: '/images/hero-quad.png', copy: 'Ride beyond the road through the ochre trails of Agafay.' },
  { name: 'Buggy', number: '02', image: '/images/hero-buggy.png', copy: 'A faster line through open desert and rocky valleys.' },
  { name: 'Camel', number: '03', image: '/images/hero-camel.png', copy: 'Slow down and meet the landscape at its own pace.' },
  { name: 'Hot air balloon', number: '04', image: '/images/hero-balloon.png', copy: 'Watch the Atlas light up from above the silence.' },
  { name: 'Motocross', number: '05', image: '/images/feature-quad.jpg', copy: 'Take the technical track and leave a new line.' },
  { name: 'Paragliding', number: '06', image: '/images/feature-balloon.jpg', copy: 'Trade the dust for a wide-open view of Marrakech.' },
];

const whatsapp = (message: string) => `https://wa.me/212687502126?text=${encodeURIComponent(message)}`;

export default function App() {
  const [selected, setSelected] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const openBooking = (offer = 'a desert adventure') => setSelected(offer);

  return <div className="site-shell">
    <header className="site-header">
      <a className="brand" href="#top"><span>ULTRA</span><em>QUAD</em><small>MARRAKECH · AGAFAY</small></a>
      <nav className={menu ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
        <a href="#routes" onClick={() => setMenu(false)}>Experiences</a><a href="#quad" onClick={() => setMenu(false)}>The quad</a><a href="#details" onClick={() => setMenu(false)}>Details</a><a href="#contact" onClick={() => setMenu(false)}>Contact</a>
      </nav>
      <button className="menu-button" onClick={() => setMenu(!menu)} aria-label="Toggle menu">{menu ? 'Close' : 'Menu'}</button>
      <a className="header-cta" href={whatsapp('Hello, I would like to book an Ultra Quad experience in Marrakech.')}>Book a ride <span>↗</span></a>
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-photo"><img src="/images/hero-quad.png" alt="Quad riding across the Agafay desert" /></div>
        <div className="hero-copy"><p className="eyebrow">Marrakech · Morocco</p><h1>Find your<br /><i>desert line.</i></h1><p className="hero-intro">A day in the Agafay is not a tour. It is a change of pace, a little further from the expected.</p><a className="round-link" href="#routes">Explore<br />the routes <span>↓</span></a></div>
        <div className="hero-meta"><span>31° 37&apos; N · 8° 02&apos; W</span><span>Scroll to explore ↓</span></div>
      </section>

      <section className="route-section" id="routes"><div className="section-heading"><span className="section-num">01</span><div><p className="eyebrow">The starting point</p><h2>Choose your <i>route.</i></h2></div><p className="section-note">Six ways to see the desert.<br />One place to begin.</p></div>
        <div className="experience-grid">{experiences.map((item) => <article className="experience-card" key={item.name} onClick={() => item.name === 'Quad' && document.getElementById('quad')?.scrollIntoView({ behavior: 'smooth' })}><div className="card-image"><img src={item.image} alt={`${item.name} experience in Marrakech`} /><span>{item.number}</span></div><div className="card-info"><h3>{item.name}</h3><p>{item.copy}</p><span className="arrow">↗</span></div></article>)}</div>
      </section>

      <section className="quad-section" id="quad"><div className="quad-image"><img src="/images/feature-quad.jpg" alt="Ultra Quad in the Moroccan desert" /><div className="image-stamp">AGAFAY<br /><strong>ROUTES</strong><br />MARRAKECH</div></div><div className="quad-copy"><span className="section-num">02</span><p className="eyebrow">Make it yours</p><h2>The quad is<br /><i>your passport.</i></h2><p>Not too fast. Not too slow. Just enough engine to take you deep into the landscape, where the city disappears and the horizon gets bigger.</p><div className="spec-list"><span><b>01</b> Mountain & desert tracks</span><span><b>02</b> Tea pause with a view</span><span><b>03</b> Hotel transfer included</span></div><a className="text-link" href="#offers">See the offers <span>↘</span></a></div></section>

      <section className="offers-section" id="offers"><div className="section-heading"><span className="section-num">03</span><div><p className="eyebrow">Make a day of it</p><h2>Choose your <i>pace.</i></h2></div></div><div className="offers-grid"><Offer title="THE ESSENTIAL" price="$22" detail="1 hour quad · tea pause · photo stop" onClick={() => openBooking('the Essential Quad ride at $22')} /><Offer title="THE FULL DAY" price="$27" detail="2 hours quad · camel ride · tea pause" featured onClick={() => openBooking('the Full Day Quad ride at $27')} /></div></section>

      <section className="landscape-section" id="landscape"><div><span className="section-num">04</span><p className="eyebrow">Read the landscape</p><h2>Stone, silence,<br /><i>open sky.</i></h2></div><img src="/images/gallery-2.jpg" alt="Warm desert landscape near Marrakech" /><p>Agafay is a desert of texture. Follow the dry riverbeds, stop where the light turns silver, and let the Atlas Mountains do the talking.</p></section>
      <section className="details-section" id="details"><div className="details-image"><img src="/images/feature-camel.jpg" alt="Camel in the Palmeraie" /></div><div><span className="section-num">05</span><p className="eyebrow">Details that matter</p><h2>Good rides<br /><i>feel easy.</i></h2><div className="detail-rows"><p><b>Pick-up</b><span>From your hotel in Marrakech</span></p><p><b>Meeting point</b><span>Agafay, 35 minutes from the city</span></p><p><b>What to bring</b><span>Sun protection, closed shoes, curiosity</span></p></div></div></section>
      <section className="memory-section" id="contact"><div className="memory-copy"><span className="section-num">06</span><p className="eyebrow">Bring the memory home</p><h2>Leave with<br /><i>more than dust.</i></h2><p>Tell us when you are coming. We will take care of the rest.</p><a className="solid-button" href={whatsapp('Hello, I would like to book a desert experience in Marrakech.')}>Book your adventure <span>↗</span></a></div><img src="/images/gallery-1.jpg" alt="Desert adventure at sunset" /></section>
    </main>
    <footer><div className="brand"><span>ULTRA</span><em>QUAD</em><small>MARRAKECH · AGAFAY</small></div><p>Adventure, without the noise.</p><div><a href="https://www.instagram.com/ultra_quad_marrakech09">Instagram</a><a href="https://www.facebook.com/profile.php?id=61560068225815">Facebook</a><a href={whatsapp('Hello Ultra Quad!')}>WhatsApp</a></div><small>© 2026 Ultra Quad Marrakech</small></footer>
    {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="booking-modal" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close booking">×</button><p className="eyebrow">Ready when you are</p><h2>Book <i>{selected}</i></h2><p>Send us a message on WhatsApp and we will confirm your route, pickup, and time.</p><a className="solid-button" href={whatsapp(`Hello, I would like to book ${selected}.`)}>Continue on WhatsApp <span>↗</span></a></div></div>}
  </div>;
}

function Offer({ title, price, detail, featured, onClick }: { title: string; price: string; detail: string; featured?: boolean; onClick: () => void }) { return <button className={featured ? 'offer-card featured' : 'offer-card'} onClick={onClick}><span className="offer-label">{title}</span><strong>{price}</strong><span>{detail}</span><b>Reserve <i>↗</i></b></button>; }
