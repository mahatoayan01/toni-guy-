import React, { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, CalendarCheck, ArrowRight, MapPin, Clock, Instagram, Facebook } from 'lucide-react';
import { salonData } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { selectedServices, toastMessage } = useSalon();
  const location = useLocation();

  const closeMobile = () => setMobileOpen(false);

  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/services', label: 'Services' },
    { to: '/location', label: 'Location' },
    { to: '/contact', label: 'Contact' },
  ];

  const isBookingPage = location.pathname === '/book';

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand-mark" onClick={closeMobile}>
            <span className="brand-mark-main">TONI&amp;GUY</span>
            <span className="brand-mark-sub">Essensuals · Kompally</span>
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <Link to="/owner/login" className="owner-link">
              Owner
            </Link>
            <Link to="/book" className="btn btn-primary btn-sm">
              Book Appointment
              {selectedServices.length > 0 && (
                <span className="cart-pill-count">{selectedServices.length}</span>
              )}
            </Link>
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={closeMobile}
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink to="/owner/login" className="nav-link" onClick={closeMobile}>
            Owner Portal (Demo)
          </NavLink>
          <Link to="/book" className="btn btn-primary" onClick={closeMobile} style={{ marginTop: '0.5rem' }}>
            Book Appointment
            {selectedServices.length > 0 && (
              <span className="cart-pill-count">{selectedServices.length}</span>
            )}
          </Link>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="brand-mark" style={{ marginBottom: '1rem' }}>
                <span className="brand-mark-main" style={{ color: 'var(--text-on-dark)', fontSize: '1.2rem' }}>
                  TONI&amp;GUY ESSENSUALS
                </span>
                <span className="brand-mark-sub" style={{ color: 'var(--accent-brass)' }}>
                  Hairdressing &amp; Bridal Studio · Kompally
                </span>
              </div>
              <p className="lead-copy lead-copy-dark" style={{ fontSize: '0.9rem', margin: '0 0 1.25rem' }}>
                Unisex hairdressing, bridal studio, skin care, nail extensions, and grooming in Petbasheerabad, Kompally.
              </p>
              <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                <a
                  href={salonData.social.instagram.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-dark btn-sm"
                  title={salonData.social.instagram.note}
                >
                  <Instagram size={15} />
                  {salonData.social.instagram.handle}
                </a>
                <a
                  href={salonData.social.facebook.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-dark btn-sm"
                  title={salonData.social.facebook.note}
                >
                  <Facebook size={15} />
                  Facebook
                </a>
              </div>
            </div>

            <div>
              <h3 className="eyebrow eyebrow-dark" style={{ margin: '0 0 1rem' }}>
                Explore
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.6rem', fontSize: '0.9rem' }}>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/services">Service Menu</Link></li>
                <li><Link to="/book">Book Appointment</Link></li>
                <li><Link to="/location">Kompally Studio &amp; Map</Link></li>
                <li><Link to="/contact">Contact &amp; Enquiry</Link></li>
                <li><Link to="/owner/login">Owner Dashboard (Demo)</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="eyebrow eyebrow-dark" style={{ margin: '0 0 1rem' }}>
                Opening Hours
              </h3>
              <p style={{ margin: '0 0 0.75rem', fontSize: '0.9rem', color: 'var(--text-muted-dark)' }}>
                <Clock size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px', color: 'var(--accent-brass)' }} />
                Monday – Sunday: <strong style={{ color: 'var(--text-on-dark)' }}>8:00 AM – 9:00 PM</strong>
              </p>
              <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-muted-dark)' }}>
                Appointments recommended. Walk-ins welcome subject to chair availability.
              </p>
            </div>

            <div>
              <h3 className="eyebrow eyebrow-dark" style={{ margin: '0 0 1rem' }}>
                Visit Us
              </h3>
              <p style={{ margin: '0 0 0.75rem', fontSize: '0.86rem', color: 'var(--text-muted-dark)', lineHeight: 1.55 }}>
                <MapPin size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px', color: 'var(--accent-brass)' }} />
                {salonData.address.full}
              </p>
              <p style={{ margin: '0 0 1rem', fontSize: '0.9rem' }}>
                <a href={`tel:${salonData.contact.phoneHref}`} style={{ color: 'var(--accent-brass)', fontWeight: 600 }}>
                  {salonData.contact.phoneDisplay}
                </a>
              </p>
              <a
                href={salonData.location.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-brass btn-sm"
              >
                Open in Google Maps
                <ArrowRight size={14} />
              </a>
            </div>
          </div>

          <div
            style={{
              marginTop: '3rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid var(--border-dark)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '0.75rem',
              fontSize: '0.78rem',
              color: 'var(--text-muted-dark)',
            }}
          >
            <span>
              Demo Website for {salonData.name} · Kompally, Hyderabad
            </span>
            <span>
              Catalogue prices exclude 18% GST · Online payments on this site are demo only
            </span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp & Call Buttons */}
      <div className="floating-contact-group" aria-label="Quick contact actions">
        <a
          href={salonData.contact.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="fab-btn fab-whatsapp"
          aria-label="Chat on WhatsApp"
          title="WhatsApp Kompally Studio"
        >
          <MessageCircle size={22} />
        </a>
        <a
          href={`tel:${salonData.contact.phoneHref}`}
          className="fab-btn fab-call"
          aria-label={`Call ${salonData.contact.phoneDisplay}`}
          title={`Call ${salonData.contact.phoneDisplay}`}
        >
          <Phone size={20} />
        </a>
      </div>

      {/* Sticky Mobile Book Now Bar */}
      {!isBookingPage && (
        <div className="sticky-mobile-book">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <a
              href={salonData.contact.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mobile-bar-icon mobile-bar-wa"
              aria-label="Chat on WhatsApp"
            >
              <MessageCircle size={17} />
            </a>
            <a
              href={`tel:${salonData.contact.phoneHref}`}
              className="mobile-bar-icon mobile-bar-call"
              aria-label={`Call ${salonData.contact.phoneDisplay}`}
            >
              <Phone size={16} />
            </a>
            <div style={{ fontSize: '0.75rem', lineHeight: 1.25 }}>
              <strong style={{ display: 'block', color: 'var(--accent-brass)' }}>
                {selectedServices.length > 0
                  ? `${selectedServices.length} selected`
                  : '8 AM – 9 PM'}
              </strong>
              <span style={{ color: 'var(--text-muted-dark)' }}>Kompally · 4.8 ★</span>
            </div>
          </div>
          <Link to="/book" className="btn btn-brass btn-sm">
            <CalendarCheck size={15} />
            Book Now
          </Link>
        </div>
      )}

      {/* Toast Feedback */}
      {toastMessage && (
        <div className="toast-banner" role="status" aria-live="polite">
          <span>{toastMessage}</span>
          <Link to="/book" style={{ color: 'var(--accent-brass)', fontWeight: 600 }}>
            View Booking →
          </Link>
        </div>
      )}
    </div>
  );
}
