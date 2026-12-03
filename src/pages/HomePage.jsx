import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Star,
  ArrowRight,
  Clock,
  MapPin,
  Sparkles,
  Calendar,
  ChevronDown,
  Instagram,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { salonData } from '../data/salonData';
import { useSalon } from '../context/SalonContext';
import ServiceCard from '../components/ServiceCard';

export default function HomePage() {
  const navigate = useNavigate();
  const { bookingDraft, setBookingDraft, addServiceToBooking } = useSalon();

  const [activeSpaceTab, setActiveSpaceTab] = useState(0);
  const [activeServiceCat, setActiveServiceCat] = useState('all');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const popularServices = salonData.services.filter((s) =>
    activeServiceCat === 'all' ? s.featured : s.category === activeServiceCat
  );

  const handleShortcutSubmit = (e) => {
    e.preventDefault();
    navigate('/book');
  };

  const handleRequestStylist = (stylistId) => {
    setBookingDraft((prev) => ({ ...prev, stylistId }));
    navigate('/book');
  };

  const activeSpace = salonData.studioSpaces[activeSpaceTab];

  return (
    <>
      {/* 1. ARCHITECTURAL ASYMMETRIC HERO */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-grid">
            <div>
              <div className="hero-rating-chip">
                <Star size={14} fill="#C49A6C" color="#C49A6C" />
                <span>
                  {salonData.rating.score} ★ · {salonData.rating.count.toLocaleString()} Google Reviews
                </span>
                <span style={{ color: 'var(--text-muted)' }}>· Kompally</span>
              </div>

              <h1 className="hero-title">
                London Precision. <em>Kompally Craft.</em>
              </h1>

              <p className="lead-copy" style={{ marginBottom: '1.85rem' }}>
                {salonData.hero.subtitle}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                <Link to="/book" className="btn btn-primary">
                  Reserve Your Chair
                  <ArrowRight size={16} />
                </Link>
                <Link to="/services" className="btn btn-outline">
                  Explore Service Menu
                </Link>
              </div>

              <div className="hero-meta-strip">
                <div className="hero-meta-item">
                  <small>Open Every Day</small>
                  <strong>8:00 AM – 9:00 PM</strong>
                </div>
                <div className="hero-meta-item">
                  <small>Location</small>
                  <strong>Buchammas Plaza, Kompally</strong>
                </div>
                <div className="hero-meta-item">
                  <small>Studio Focus</small>
                  <strong>Unisex Hair · Bridal · Skin · Nails</strong>
                </div>
              </div>
            </div>

            <div className="hero-visual-stack">
              <div className="hero-main-frame">
                <img
                  src={salonData.hero.primaryImage.src}
                  alt={salonData.hero.primaryImage.alt}
                />
              </div>

              <div className="hero-inset-card">
                <img
                  src={salonData.hero.insetImage.src}
                  alt={salonData.hero.insetImage.alt}
                />
                <div className="hero-inset-caption">
                  <strong>We Care · Client Promise</strong>
                  Consultation-led haircuts, hygiene code &amp; private bridal suites in Petbasheerabad.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT & INTERACTIVE STUDIO SANCTUARY */}
      <section className="section-pad section-travertine">
        <div className="container">
          <div className="space-grid">
            <div>
              <span className="eyebrow">The Kompally Sanctuary</span>
              <h2 className="section-heading">
                Designed for <em>calm focus</em> &amp; everyday confidence.
              </h2>
              <p className="lead-copy" style={{ marginTop: '1rem' }}>
                {salonData.about.description}
              </p>

              <div className="space-tabs" role="tablist" aria-label="Salon spaces">
                {salonData.studioSpaces.map((space, idx) => (
                  <button
                    key={space.id}
                    type="button"
                    role="tab"
                    aria-selected={activeSpaceTab === idx}
                    className={`space-tab-btn ${activeSpaceTab === idx ? 'active' : ''}`}
                    onClick={() => setActiveSpaceTab(idx)}
                  >
                    <div>
                      <span style={{ fontSize: '0.72rem', letterSpacing: '0.14em', textTransform: 'uppercase', display: 'block', color: 'var(--accent-teak)' }}>
                        0{idx + 1} · {space.tag}
                      </span>
                      <span className="space-tab-title">{space.title}</span>
                    </div>
                    <ArrowRight size={18} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="space-photo-card">
                <img src={activeSpace.image} alt={activeSpace.imageAlt} loading="lazy" />
                <span className="sample-badge maps-badge">Real Salon Photo</span>
              </div>
              <div
                style={{
                  marginTop: '1rem',
                  padding: '1rem 1.25rem',
                  backgroundColor: 'var(--bg-white)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-hairline)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1rem',
                  flexWrap: 'wrap',
                }}
              >
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)', flex: 1 }}>
                  {activeSpace.caption}
                </p>
                <span style={{ fontSize: '0.74rem', fontWeight: 600, color: 'var(--accent-sage)' }}>
                  <ShieldCheck size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '4px' }} />
                  On-site · Appointments Recommended
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. POPULAR SERVICES (DARK ONYX ARCHITECTURAL BAND) */}
      <section className="section-pad section-onyx">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1.5rem',
              marginBottom: '2.25rem',
            }}
          >
            <div>
              <span className="eyebrow eyebrow-dark">Service Menu Preview</span>
              <h2 className="section-heading" style={{ color: 'var(--text-on-dark)' }}>
                Signature <em>chair rituals</em>
              </h2>
              <p className="lead-copy lead-copy-dark" style={{ marginTop: '0.75rem', marginBottom: 0 }}>
                Select services to build your booking. Catalogue prices exclude 18% GST; items marked consultation are confirmed before your service begins.
              </p>
            </div>

            <Link to="/services" className="btn btn-outline-dark">
              View All {salonData.services.length} Services
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="category-pills" style={{ marginBottom: '2rem' }}>
            <button
              type="button"
              className={`category-pill ${activeServiceCat === 'all' ? 'active' : ''}`}
              onClick={() => setActiveServiceCat('all')}
            >
              Popular Highlights
            </button>
            {salonData.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`category-pill ${activeServiceCat === cat.id ? 'active' : ''}`}
                onClick={() => setActiveServiceCat(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="service-card-grid">
            {popularServices.slice(0, 6).map((service) => (
              <ServiceCard key={service.id} service={service} theme="dark" />
            ))}
          </div>
        </div>
      </section>

      {/* 4. BRIDAL & OCCASION PACKAGES */}
      <section className="section-pad section-travertine">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1.5rem',
              marginBottom: '2.25rem',
            }}
          >
            <div>
              <span className="eyebrow">Bridal Studio · Private Suites</span>
              <h2 className="section-heading">
                Bridal, occasion &amp; <em>prep packages</em>
              </h2>
              <p className="lead-copy" style={{ marginTop: '0.75rem', marginBottom: 0 }}>
                Our Kompally studio houses private bridal &amp; facial suites for wedding makeup, baby shower looks, saree draping, and pre-event hair treatments.
              </p>
            </div>
          </div>

          <div className="service-card-grid">
            {salonData.packages.map((pkg) => (
              <div key={pkg.id} className="panel-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="eyebrow" style={{ fontSize: '0.68rem' }}>
                    {pkg.tag}
                  </span>
                  <Sparkles size={16} color="var(--accent-teak)" />
                </div>

                <div>
                  <h3 className="font-display" style={{ fontSize: '1.55rem', fontWeight: 500, margin: '0 0 0.5rem' }}>
                    {pkg.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    {pkg.description}
                  </p>
                </div>

                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.5rem', fontSize: '0.88rem' }}>
                  {pkg.includes.map((item) => (
                    <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <CheckCircle2 size={15} color="var(--accent-sage)" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--border-hairline)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.75rem',
                  }}
                >
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.96rem' }}>{pkg.priceDisplay}</strong>
                    <small style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>{pkg.priceNote}</small>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      addServiceToBooking({
                        id: pkg.id,
                        name: pkg.title,
                        categoryLabel: 'Bridal & Occasion',
                        duration: pkg.duration,
                        price: null,
                        priceDisplay: pkg.priceDisplay,
                        priceNote: pkg.priceNote,
                      });
                    }}
                  >
                    Request Package
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WORK & STUDIO GALLERY */}
      <section className="section-pad section-ivory">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1.5rem',
              marginBottom: '2.25rem',
            }}
          >
            <div>
              <span className="eyebrow">Real Salon Portfolio</span>
              <h2 className="section-heading">
                Inside the studio &amp; <em>chair results</em>
              </h2>
            </div>
            <p className="lead-copy" style={{ margin: 0, fontSize: '0.9rem' }}>
              Authentic photos from TONI&amp;GUY Essensuals Kompally on Google Maps—showing client hair color, keratin finishes, braided updos, nail bar, and private rooms.
            </p>
          </div>

          <div className="gallery-grid">
            {salonData.gallery.map((item) => (
              <figure
                key={item.id}
                className="gallery-item"
                style={{ gridColumn: `span ${item.colSpan}`, margin: 0 }}
              >
                <img src={item.image} alt={item.alt} loading="lazy" />
                <span className={`sample-badge ${item.sampleImage ? '' : 'maps-badge'}`}>
                  {item.sampleImage ? 'Sample Image' : 'Google Maps Photo'}
                </span>
                <figcaption className="gallery-caption">
                  <small>{item.category}</small>
                  <strong>{item.title}</strong>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MEET THE TEAM (REAL STYLISTS NAMED IN MAPS REVIEWS, NEUTRAL MONOGRAMS) */}
      <section className="section-pad section-travertine">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1.5rem',
              marginBottom: '2.25rem',
            }}
          >
            <div>
              <span className="eyebrow">Kompally Specialists</span>
              <h2 className="section-heading">
                Stylists &amp; artists <em>praised by guests</em>
              </h2>
            </div>
            <p className="lead-copy" style={{ margin: 0, fontSize: '0.88rem' }}>
              {salonData.teamNote}
            </p>
          </div>

          <div className="team-grid">
            {salonData.team.map((member) => (
              <div key={member.id} className="team-card">
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <div className="team-monogram" aria-hidden="true">
                      {member.initials}
                    </div>
                    <span style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--accent-teak)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                      {member.role}
                    </span>
                  </div>
                  <h3 className="font-display" style={{ fontSize: '1.4rem', fontWeight: 500, margin: '0 0 0.35rem' }}>
                    {member.name}
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                    {member.specialty}
                  </p>
                </div>

                <div style={{ paddingTop: '0.85rem', borderTop: '1px solid var(--border-hairline)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <small style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    {member.reviewHighlight}
                  </small>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => handleRequestStylist(member.id)}
                  >
                    Request
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. APPOINTMENT BOOKING SHORTCUT BAR */}
      <section className="section-pad section-onyx">
        <div className="container">
          <div className="shortcut-panel">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem', alignItems: 'flex-end' }}>
              <div>
                <span className="eyebrow eyebrow-dark">Quick Chair Reservation</span>
                <h2 className="section-heading" style={{ color: 'var(--text-on-dark)' }}>
                  Reserve your <em>date, slot &amp; stylist</em>
                </h2>
              </div>
              <span style={{ fontSize: '0.84rem', color: 'var(--text-muted-dark)' }}>
                <Clock size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px', color: 'var(--accent-brass)' }} />
                Open Daily · 8:00 AM – 9:00 PM
              </span>
            </div>

            <form className="shortcut-form" onSubmit={handleShortcutSubmit}>
              <div className="field-group">
                <label htmlFor="shortcut-date" className="field-label field-label-dark">
                  Preferred Date
                </label>
                <input
                  id="shortcut-date"
                  type="date"
                  className="input-control input-control-dark"
                  value={bookingDraft.date}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setBookingDraft((prev) => ({ ...prev, date: e.target.value }))}
                  required
                />
              </div>

              <div className="field-group">
                <label htmlFor="shortcut-time" className="field-label field-label-dark">
                  Time Slot
                </label>
                <select
                  id="shortcut-time"
                  className="input-control input-control-dark"
                  value={bookingDraft.timeSlot}
                  onChange={(e) => setBookingDraft((prev) => ({ ...prev, timeSlot: e.target.value }))}
                >
                  {salonData.timeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field-group">
                <label htmlFor="shortcut-stylist" className="field-label field-label-dark">
                  Stylist Preference
                </label>
                <select
                  id="shortcut-stylist"
                  className="input-control input-control-dark"
                  value={bookingDraft.stylistId}
                  onChange={(e) => setBookingDraft((prev) => ({ ...prev, stylistId: e.target.value }))}
                >
                  <option value="any">Any Available Stylist</option>
                  {salonData.team.map((member) => (
                    <option key={member.id} value={member.id}>
                      {member.name} ({member.role})
                    </option>
                  ))}
                </select>
              </div>

              <button type="submit" className="btn btn-brass" style={{ height: '46px' }}>
                <Calendar size={16} />
                Continue to Booking
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 8. INSTAGRAM / STUDIO HIGHLIGHTS STRIP */}
      <section className="section-pad section-ivory">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1rem',
              marginBottom: '1.75rem',
            }}
          >
            <div>
              <span className="eyebrow">Studio Feed</span>
              <h2 className="section-heading">
                On the floor in <em>Kompally</em>
              </h2>
            </div>
            <a
              href={salonData.social.instagram.url}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline btn-sm"
            >
              <Instagram size={15} />
              {salonData.social.instagram.handle} (Update Handle)
            </a>
          </div>

          <div className="insta-strip">
            {salonData.instagramHighlights.map((post) => (
              <Link key={post.id} to="/services" className="insta-tile" title={post.caption}>
                <img src={post.image} alt={post.alt} loading="lazy" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. VERIFIED GOOGLE MAPS REVIEWS */}
      <section className="section-pad section-travertine">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1.5rem',
              marginBottom: '2.25rem',
            }}
          >
            <div>
              <span className="eyebrow">Real Client Voices · Google Maps</span>
              <h2 className="section-heading">
                Rated <em>{salonData.rating.score} ★</em> across {salonData.rating.count.toLocaleString()} reviews
              </h2>
            </div>
            <a
              href={salonData.location.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline btn-sm"
            >
              Read All on Google Maps
              <ArrowRight size={14} />
            </a>
          </div>

          <div className="reviews-grid">
            {salonData.reviews.slice(0, 6).map((review) => (
              <article key={review.id} className="review-card">
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                    <div style={{ display: 'flex', gap: '2px' }} aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} size={14} fill="#C49A6C" color="#C49A6C" />
                      ))}
                    </div>
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{review.date}</span>
                  </div>
                  <p className="review-quote">“{review.text}”</p>
                </div>

                <div style={{ paddingTop: '0.85rem', borderTop: '1px solid var(--border-hairline)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.9rem' }}>{review.author}</strong>
                    <small style={{ fontSize: '0.74rem', color: 'var(--accent-teak)' }}>{review.serviceTag}</small>
                  </div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Google Review</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. HOURS, LOCATION PREVIEW & FAQ */}
      <section className="section-pad section-ivory">
        <div className="container">
          <div className="split-2col">
            <div>
              <span className="eyebrow">Common Questions</span>
              <h2 className="section-heading" style={{ marginBottom: '1.5rem' }}>
                Before your <em>appointment</em>
              </h2>

              <div className="faq-list">
                {salonData.faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={faq.question} className="faq-item">
                      <button
                        type="button"
                        className="faq-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          size={18}
                          style={{
                            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.25s ease',
                            flexShrink: 0,
                          }}
                        />
                      </button>
                      {isOpen && <div className="faq-answer">{faq.answer}</div>}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="panel-card" style={{ backgroundColor: 'var(--bg-travertine)' }}>
              <span className="eyebrow">Visit Our Kompally Studio</span>
              <h3 className="font-display" style={{ fontSize: '1.85rem', fontWeight: 500, margin: '0.65rem 0 1rem' }}>
                Hours &amp; Directions
              </h3>
              <p style={{ margin: '0 0 1rem', fontSize: '0.92rem', color: 'var(--text-muted)' }}>
                <MapPin size={15} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px', color: 'var(--accent-teak)' }} />
                {salonData.address.full}
              </p>

              <div style={{ borderTop: '1px solid var(--border-hairline)', paddingTop: '1rem', marginBottom: '1.25rem' }}>
                {salonData.hours.map((row) => (
                  <div
                    key={row.day}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      paddingBlock: '0.42rem',
                      fontSize: '0.88rem',
                      borderBottom: '1px dashed var(--border-hairline)',
                    }}
                  >
                    <span style={{ fontWeight: 500 }}>{row.day}</span>
                    <span style={{ color: 'var(--text-muted)' }}>{row.hours}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <a
                  href={salonData.location.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  Get Directions
                  <ArrowRight size={14} />
                </a>
                <Link to="/location" className="btn btn-outline btn-sm">
                  View Full Map Page
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
