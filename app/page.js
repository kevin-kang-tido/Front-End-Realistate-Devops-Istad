'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import house1 from './images/house1.jpg';
import house2 from './images/house2.jpg';
import house3 from './images/house3.jpg';
import house4 from './images/house4.jpg';

const BRAND = 'Dwellora';

const PROPERTIES = [
  { id: 1, title: 'Modern Garden Villa', city: 'Miami, Florida', type: 'Villa', beds: 5, baths: 4, sqft: 4200, price: 4200, tag: 'Featured', tagClass: 'tag-purple', img: house1 },
  { id: 2, title: 'Prairie Stone House', city: 'Chicago, Illinois', type: 'House', beds: 3, baths: 2, sqft: 2100, price: 2850, tag: 'New', tagClass: 'tag-green', img: house2 },
  { id: 3, title: 'Hillside Retreat', city: 'Austin, Texas', type: 'House', beds: 4, baths: 3, sqft: 3600, price: 3100, tag: 'Hot Deal', tagClass: 'tag-pink', img: house3 },
  { id: 4, title: 'Alpine Pool Chalet', city: 'Denver, Colorado', type: 'Chalet', beds: 6, baths: 5, sqft: 5400, price: 6900, tag: 'Luxury', tagClass: 'tag-amber', img: house4 },
];

const PRICE_RANGES = [
  { label: 'Any price', min: 0, max: Infinity },
  { label: '$1,000 - $3,000', min: 1000, max: 3000 },
  { label: '$3,000 - $5,000', min: 3000, max: 5000 },
  { label: '$5,000+', min: 5000, max: Infinity },
];

const FEATURES = [
  { icon: <HomeIcon />, title: 'Verified Properties', text: 'All properties are verified for your peace of mind.', tone: 'tone-violet' },
  { icon: <ShieldIcon />, title: 'Safe & Secure', text: 'Your safety is our priority in every transaction.', tone: 'tone-pink' },
  { icon: <HeadsetIcon />, title: '24/7 Support', text: 'Our team is here to help you anytime, anywhere.', tone: 'tone-blue' },
  { icon: <SparkIcon />, title: 'Best Price Guarantee', text: 'Get the best deals at the best prices.', tone: 'tone-rose' },
];

const STEPS = [
  { icon: <SearchIcon size={26} />, title: 'Search & Explore', text: 'Browse thousands of verified listings in your desired location.' },
  { icon: <HomeIcon size={26} />, title: 'Choose Your Property', text: 'Compare options and find the perfect space for your lifestyle.' },
  { icon: <KeyIcon />, title: 'Move In & Enjoy', text: 'Complete the process and start your new journey with confidence.' },
];

const REVIEWS = [
  { name: 'Sarah Johnson', initials: 'SJ', color: '#f59e8b', text: 'Finding our dream home was so easy. The process was smooth and fully professional!' },
  { name: 'David Miller', initials: 'DM', color: '#8b9cf5', text: 'Amazing service and verified listings. I got the perfect apartment in just a few days!' },
  { name: 'Emily Carter', initials: 'EC', color: '#f5c38b', text: 'A trusted platform with real value. Highly recommended for anyone looking for a new home.' },
];

export default function Home() {
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');
  const [range, setRange] = useState(0);
  const [applied, setApplied] = useState({ location: '', type: '', range: 0 });
  const [favorites, setFavorites] = useState(() => new Set());

  const cities = [...new Set(PROPERTIES.map((p) => p.city))];
  const types = [...new Set(PROPERTIES.map((p) => p.type))];

  const results = useMemo(() => {
    const r = PRICE_RANGES[applied.range];
    return PROPERTIES.filter((p) =>
      (!applied.location || p.city === applied.location) &&
      (!applied.type || p.type === applied.type) &&
      p.price >= r.min && p.price <= r.max);
  }, [applied]);

  function search(e) {
    e.preventDefault();
    setApplied({ location, type, range });
    document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' });
  }

  function resetSearch() {
    setLocation(''); setType(''); setRange(0);
    setApplied({ location: '', type: '', range: 0 });
  }

  function toggleFavorite(id) {
    setFavorites((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  const filtersOn = applied.location || applied.type || applied.range;

  return (
    <div className="page">
      {/* ---------- Nav ---------- */}
      <header className="nav">
        <a href="#top" className="brand">
          <span className="brand-mark"><HomeIcon size={22} /></span>
          <span>
            <strong>{BRAND}</strong>
            <small>Live Elevated</small>
          </span>
        </a>
        <nav className="nav-links">
          <a href="#top" className="active">Home</a>
          <a href="#listings">Listings</a>
          <a href="#services">Services</a>
          <a href="#listings">Favorites</a>
          <a href="#reviews">Blog</a>
          <a href="#why">About Us</a>
        </nav>
        <div className="nav-right">
          <a href="#listings" className="heart-link" aria-label="Favorites">
            <HeartIcon filled={favorites.size > 0} />
            {favorites.size > 0 && <span className="heart-count">{favorites.size}</span>}
          </a>
          <a href="#listings" className="btn btn-navy">Get Started</a>
        </div>
      </header>

      {/* ---------- Hero save change---------- */}
      <section className="hero" id="top">
        <Image src={house4} alt="Wooden chalet with a pool in front of mountains" fill priority placeholder="blur" sizes="(max-width: 1240px) 100vw, 1200px" className="hero-img" />
        <div className="hero-overlay" />
        <div className="trusted">
          <span className="avatars">
            {REVIEWS.map((r) => <span key={r.name} style={{ background: r.color }}>{r.initials[0]}</span>)}
          </span>
          <span><strong>Trusted by 25K+</strong><small>Happy Families</small></span>
        </div>
        <div className="hero-content">
          <span className="chip"><HomeIcon size={14} /> Dream • Search • Own</span>
          <h1>Discover Spaces<br />That Feel Like <span className="underline">Home DEVOPS ISTAD 2026</span></h1>
          <p>Find handpicked properties for rent or sale that match your lifestyle and budget.</p>
        </div>

        <form className="search" onSubmit={search}>
          <label className="field">
            <span className="field-icon"><PinIcon /></span>
            <span className="field-text">
              <small>Location</small>
              <select value={location} onChange={(e) => setLocation(e.target.value)}>
                <option value="">Any location</option>
                {cities.map((c) => <option key={c}>{c}</option>)}
              </select>
            </span>
          </label>
          <label className="field">
            <span className="field-icon"><HomeIcon size={18} /></span>
            <span className="field-text">
              <small>Property Type</small>
              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="">Any Type</option>
                {types.map((t) => <option key={t}>{t}</option>)}
              </select>
            </span>
          </label>
          <label className="field">
            <span className="field-icon dollar">$</span>
            <span className="field-text">
              <small>Price Range</small>
              <select value={range} onChange={(e) => setRange(Number(e.target.value))}>
                {PRICE_RANGES.map((r, i) => <option key={r.label} value={i}>{r.label}</option>)}
              </select>
            </span>
          </label>
          <button type="submit" className="btn btn-violet search-btn"><SearchIcon size={18} /> Search</button>
        </form>
      </section>

      {/* ---------- Features ---------- */}
      <section className="features" id="services">
        {FEATURES.map((f) => (
          <div className="feature" key={f.title}>
            <span className={`feature-icon ${f.tone}`}>{f.icon}</span>
            <div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          </div>
        ))}
      </section>

      {/* ---------- Why us ---------- */}
      <section className="why" id="why">
        <div className="why-text">
          <span className="eyebrow">Why choose {BRAND}</span>
          <h2>More Than Just<br />A Property</h2>
          <p>We offer more than just spaces. We deliver experiences that fit your life and future.</p>
          <ul className="checks">
            {['Wide range of premium rental options', 'Flexible rent terms & easy agreements', 'Personalized recommendations', 'Trusted by thousands of happy clients'].map((t) => (
              <li key={t}><span className="check"><CheckIcon /></span>{t}</li>
            ))}
          </ul>
          <a href="#listings" className="btn btn-navy">Learn More <ArrowIcon /></a>
        </div>
        <div className="why-img">
          <Image src={house3} alt="Stone and timber house on a hillside at dusk" fill placeholder="blur" sizes="(max-width: 900px) 100vw, 600px" />
        </div>
      </section>

      {/* ---------- Listings ---------- */}
      <section className="listings" id="listings">
        <div className="section-head">
          <h2>Featured Properties</h2>
          {filtersOn
            ? <button className="text-link" onClick={resetSearch}>Clear filters <ArrowIcon /></button>
            : <a href="#listings" className="text-link">View All Properties <ArrowIcon /></a>}
        </div>

        <div className="cards">
          {results.map((p) => (
            <article className="card" key={p.id}>
              <div className="card-img">
                <Image src={p.img} alt={p.title} fill placeholder="blur" sizes="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 300px" />
                <span className={`tag ${p.tagClass}`}>{p.tag}</span>
                <button
                  className={favorites.has(p.id) ? 'fav on' : 'fav'}
                  onClick={() => toggleFavorite(p.id)}
                  aria-label={favorites.has(p.id) ? 'Remove from favorites' : 'Add to favorites'}
                >
                  <HeartIcon filled={favorites.has(p.id)} />
                </button>
              </div>
              <div className="card-body">
                <h3>{p.title}</h3>
                <p className="loc"><PinIcon size={14} /> {p.city}</p>
                <div className="specs">
                  <span><BedIcon /> {p.beds} Beds</span>
                  <span><BathIcon /> {p.baths} Baths</span>
                  <span><AreaIcon /> {p.sqft.toLocaleString('en-US')} sqft</span>
                </div>
                <div className="card-foot">
                  <p className="price">${p.price.toLocaleString('en-US')} <small>/ month</small></p>
                  <a href="#listings" className="btn btn-navy btn-sm">View Details</a>
                </div>
              </div>
            </article>
          ))}
        </div>
        {results.length === 0 && (
          <p className="empty">No properties match your search. <button className="text-link" onClick={resetSearch}>Show all</button></p>
        )}
      </section>

      {/* ---------- How it works ---------- */}
      <section className="steps">
        <span className="eyebrow center">How it works</span>
        <h2>Find Your Dream Home in 3 Easy Steps</h2>
        <div className="step-row">
          {STEPS.map((s, i) => (
            <div className="step" key={s.title}>
              <span className="step-icon">{s.icon}</span>
              <div>
                <span className="step-num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Reviews ---------- */}
      <section className="reviews" id="reviews">
        <h2>What Our Clients Say</h2>
        <div className="review-row">
          {REVIEWS.map((r) => (
            <figure className="review" key={r.name}>
              <span className="avatar" style={{ background: r.color }}>{r.initials}</span>
              <div>
                <figcaption>{r.name}</figcaption>
                <span className="stars" aria-label="5 out of 5 stars">★★★★★</span>
                <blockquote>“{r.text}”</blockquote>
              </div>
            </figure>
          ))}
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="cta">
        <Image src={house1} alt="" fill placeholder="blur" sizes="1200px" className="cta-img" />
        <div className="cta-inner">
          <span className="cta-icon"><HomeIcon size={26} /></span>
          <div>
            <h2>Ready to Find Your Dream Home?</h2>
            <p>Join thousands of happy families who found their perfect space with {BRAND}.</p>
          </div>
          <a href="#top" className="btn btn-white">Get Started <ArrowIcon /></a>
        </div>
      </section>

      <footer className="footer">
        © {new Date().getFullYear()} {BRAND} · version {process.env.NEXT_PUBLIC_APP_VERSION || 'dev'}
      </footer>
    </div>
  );
}

/* ---------- Icons ---------- */
function Svg({ size = 20, children, fill = 'none', sw = 2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}
function HomeIcon({ size }) { return <Svg size={size}><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V20h5v-6h4v6h5V9.5" /></Svg>; }
function ShieldIcon() { return <Svg><path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3z" /><path d="M12 8v5M12 16h.01" /></Svg>; }
function HeadsetIcon() { return <Svg><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="14" width="4" height="6" rx="1.5" /><rect x="17" y="14" width="4" height="6" rx="1.5" /></Svg>; }
function SparkIcon() { return <Svg><path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7z" /></Svg>; }
function SearchIcon({ size }) { return <Svg size={size} sw={2.4}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></Svg>; }
function KeyIcon() { return <Svg size={26}><circle cx="8" cy="15" r="4" /><path d="m11 12 9-9M17 6l3 3M14 9l2 2" /></Svg>; }
function PinIcon({ size = 18 }) { return <Svg size={size}><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></Svg>; }
function HeartIcon({ filled }) { return <Svg size={18} fill={filled ? 'currentColor' : 'none'}><path d="M12 20s-7.5-4.6-9.2-9.4C1.6 7.2 4 4 7.3 4c2 0 3.4 1.1 4.7 2.8C13.3 5.1 14.7 4 16.7 4 20 4 22.4 7.2 21.2 10.6 19.5 15.4 12 20 12 20z" /></Svg>; }
function CheckIcon() { return <Svg size={12} sw={3.5}><path d="m5 12 5 5 9-10" /></Svg>; }
function ArrowIcon() { return <Svg size={16} sw={2.4}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>; }
function BedIcon() { return <Svg size={15}><path d="M3 18V7M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6" /><circle cx="7" cy="11" r="1.5" /></Svg>; }
function BathIcon() { return <Svg size={15}><path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3zM6 12V6a2 2 0 0 1 4 0" /></Svg>; }
function AreaIcon() { return <Svg size={15}><path d="M4 9V4h5M20 15v5h-5M4 4l7 7M20 20l-7-7" /></Svg>; }
