import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Reveal from '../components/Reveal';
import Logo from '../components/Logo';
import './Landing.css';

const HERO_IMG =
  'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=1600&q=80';

const FEATURES = [
  { icon: '🔎', title: 'Smart Search', text: 'Filter by location, rent, property type and bedrooms to land on the right home in seconds.' },
  { icon: '✅', title: 'Verified Listings', text: 'Every property comes from a registered owner, so you rent with confidence.' },
  { icon: '⚡', title: 'Instant Booking', text: 'Send a booking request and track its status — pending, approved or rejected — live.' },
  { icon: '🛡️', title: 'Role-based Access', text: 'Dedicated dashboards for renters, owners and admins keep everyone in control.' },
];

const STEPS = [
  { n: '01', title: 'Create your account', text: 'Sign up as a renter or list your property as an owner in under a minute.' },
  { n: '02', title: 'Browse & filter', text: 'Explore verified homes and narrow down by budget, location and size.' },
  { n: '03', title: 'Book with one click', text: 'Request a booking and get notified the moment the owner responds.' },
];

const STATS = [
  { value: '1,200+', label: 'Listed homes' },
  { value: '850+', label: 'Happy renters' },
  { value: '300+', label: 'Verified owners' },
  { value: '13', label: 'Districts covered' },
];

export default function Landing() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const contentRef = useRef(null);

  // Subtle scroll parallax: foreground drifts up & fades (photo keeps its
  // CSS Ken Burns zoom). Disabled for reduced-motion.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (contentRef.current && y < 900) {
          contentRef.current.style.transform = `translateY(${y * 0.25}px)`;
          contentRef.current.style.opacity = String(Math.max(0, 1 - y / 600));
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const search = (e) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/browse?location=${encodeURIComponent(q)}` : '/browse');
  };

  return (
    <div className="landing">
      {/* ---------- HERO ---------- */}
      <section className="hero-photo">
        <div className="hero-photo-bg" aria-hidden="true">
          <img
            src={HERO_IMG}
            alt=""
            className="hero-img"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
          <div className="hero-overlay" />
        </div>

        <div className="hero-photo-inner" ref={contentRef}>
          <Reveal className="hero-content">
            <span className="hero-eyebrow">🔑 Rent smarter, not harder</span>
            <h1 className="hero-title">
              Find your <span className="grad-text">perfect</span> rental home
            </h1>
            <p className="hero-sub">
              Verified rental homes across Uttarakhand — from Dehradun to the hills.
              Filter by what matters and book your next home in a few clicks.
            </p>

            <form className="hero-search" onSubmit={search}>
              <span className="hero-search-icon">📍</span>
              <input
                type="text"
                placeholder="Search by city or location…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search location"
              />
              <button type="submit" className="btn btn-primary">Search</button>
            </form>

            <div className="hero-cta">
              <Link to="/browse" className="btn btn-ghost">Browse all homes →</Link>
              <Link to="/register" className="btn btn-ghost">List your property</Link>
            </div>

            <div className="hero-trust">
              <div className="avatars" aria-hidden="true">
                <span style={{ background: '#15803d' }}>A</span>
                <span style={{ background: '#0e7490' }}>M</span>
                <span style={{ background: '#f59e0b' }}>R</span>
                <span style={{ background: '#ca8a04' }}>K</span>
              </div>
              <span className="muted">Trusted by 850+ renters across Uttarakhand</span>
            </div>
          </Reveal>
        </div>

        <div className="scroll-cue" aria-hidden="true"><span /></div>
      </section>

      {/* ---------- STATS ---------- */}
      <section className="stats-strip">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 80} className="stat-item">
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </Reveal>
        ))}
      </section>

      {/* ---------- FEATURES ---------- */}
      <section className="section">
        <Reveal className="section-head">
          <span className="kicker">Why Devbhoomi HouseHunt</span>
          <h2>Everything you need to rent smarter</h2>
          <p className="muted">A modern rental platform built for renters and owners alike.</p>
        </Reveal>
        <div className="feature-grid">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 90} className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p className="muted">{f.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- HOW IT WORKS ---------- */}
      <section className="section how-section">
        <Reveal className="section-head">
          <span className="kicker">How it works</span>
          <h2>From search to keys in three steps</h2>
        </Reveal>
        <div className="steps">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 100} className="step">
              <div className="step-num">{s.n}</div>
              <h3>{s.title}</h3>
              <p className="muted">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="section">
        <Reveal className="cta-band">
          <h2>Ready to find your next home?</h2>
          <p>Join thousands of renters and owners already using Devbhoomi HouseHunt.</p>
          <div className="hero-cta">
            <Link to="/browse" className="btn btn-lg btn-on-dark">Start browsing</Link>
            <Link to="/register" className="btn btn-ghost-dark btn-lg">Create account</Link>
          </div>
        </Reveal>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer className="landing-footer">
        <div className="footer-inner">
          <div>
            <Logo size={30} light />
            <p className="muted" style={{ marginTop: 8 }}>Find your perfect rental home.</p>
          </div>
          <div className="footer-links">
            <Link to="/browse">Browse</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Sign Up</Link>
          </div>
        </div>
        <p className="footer-copy muted">© {new Date().getFullYear()} Devbhoomi HouseHunt. All rights reserved.</p>
      </footer>
    </div>
  );
}
