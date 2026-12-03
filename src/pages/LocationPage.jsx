import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Navigation, Clock, Phone, CreditCard, ShieldCheck, ArrowRight } from 'lucide-react';
import { salonData } from '../data/salonData';

export default function LocationPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Visit Our Studio</span>
          <h1 className="section-heading">
            Buchammas Plaza, <em>Kompally</em>
          </h1>
          <p className="lead-copy" style={{ marginTop: '0.85rem' }}>
            Located on Hitention Road in Petbasheerabad, beside Narayana College and opposite Vani Book World.
          </p>
        </div>
      </section>

      <section className="section-pad section-ivory">
        <div className="container">
          <div className="split-2col">
            <div style={{ display: 'grid', gap: '1.5rem' }}>
              <div
                style={{
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  border: '1px solid var(--border-hairline)',
                  boxShadow: 'var(--shadow-soft)',
                  backgroundColor: 'var(--bg-travertine)',
                }}
              >
                <iframe
                  title="TONI&GUY Essensuals Hairdressing Kompally Map"
                  src={salonData.location.embedMapUrl}
                  width="100%"
                  height="420"
                  style={{ border: 0, display: 'block' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="panel-card">
                <span className="eyebrow">Studio Exterior &amp; Arrival</span>
                <h2 className="font-display" style={{ fontSize: '1.65rem', fontWeight: 500, margin: '0.5rem 0 1rem' }}>
                  Easy ground-floor access at Buchammas Plaza
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                  <figure style={{ margin: 0 }}>
                    <img
                      src={salonData.location.exteriorPhotos[0].src}
                      alt={salonData.location.exteriorPhotos[0].alt}
                      loading="lazy"
                      style={{ borderRadius: 'var(--radius-sm)', aspectRatio: '16 / 10', objectFit: 'cover', width: '100%' }}
                    />
                    <figcaption style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.45rem' }}>
                      Daytime storefront &amp; two-wheeler parking apron (Google Maps Photo)
                    </figcaption>
                  </figure>
                  <figure style={{ margin: 0 }}>
                    <img
                      src={salonData.location.exteriorPhotos[1].src}
                      alt={salonData.location.exteriorPhotos[1].alt}
                      loading="lazy"
                      style={{ borderRadius: 'var(--radius-sm)', aspectRatio: '16 / 10', objectFit: 'cover', width: '100%' }}
                    />
                    <figcaption style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.45rem' }}>
                      Evening fascia &amp; Bridal Studio signage (Google Maps Photo)
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '1.5rem' }}>
              <div className="panel-card">
                <span className="eyebrow">Address &amp; Landmark</span>
                <h2 className="font-display" style={{ fontSize: '1.6rem', fontWeight: 500, margin: '0.5rem 0 1rem' }}>
                  {salonData.name}
                </h2>
                <p style={{ margin: '0 0 0.75rem', fontSize: '0.94rem', lineHeight: 1.65 }}>
                  <MapPin size={16} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px', color: 'var(--accent-teak)' }} />
                  {salonData.address.full}
                </p>
                <p style={{ margin: '0 0 0.5rem', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  <strong>Located in:</strong> {salonData.address.building}
                </p>
                <p style={{ margin: '0 0 1.25rem', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  <strong>Plus Code:</strong> {salonData.address.plusCode}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <a
                    href={salonData.location.directionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    <Navigation size={15} />
                    Get Directions
                  </a>
                  <a
                    href={salonData.location.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline"
                  >
                    Open Google Maps
                  </a>
                </div>
              </div>

              <div className="panel-card" style={{ backgroundColor: 'var(--bg-travertine)' }}>
                <span className="eyebrow">Opening Hours</span>
                <h3 className="font-display" style={{ fontSize: '1.45rem', fontWeight: 500, margin: '0.5rem 0 1rem' }}>
                  <Clock size={16} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '8px', color: 'var(--accent-teak)' }} />
                  Open All 7 Days
                </h3>
                {salonData.hours.map((row) => (
                  <div
                    key={row.day}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      paddingBlock: '0.45rem',
                      fontSize: '0.9rem',
                      borderBottom: '1px dashed var(--border-hairline)',
                    }}
                  >
                    <span style={{ fontWeight: 500 }}>{row.day}</span>
                    <span>{row.hours}</span>
                  </div>
                ))}

                <div style={{ marginTop: '1.25rem', display: 'grid', gap: '0.55rem', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  <div>
                    <Phone size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px', color: 'var(--accent-teak)' }} />
                    Call Desk:{' '}
                    <a href={`tel:${salonData.contact.phoneHref}`} style={{ color: 'var(--text-ink)', fontWeight: 600 }}>
                      {salonData.contact.phoneDisplay}
                    </a>
                  </div>
                  <div>
                    <CreditCard size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px', color: 'var(--accent-teak)' }} />
                    Payments: {salonData.amenities.payments.join(' · ')}
                  </div>
                  <div>
                    <ShieldCheck size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px', color: 'var(--accent-teak)' }} />
                    {salonData.amenities.planning} · {salonData.amenities.children} · Restroom available
                  </div>
                </div>

                <Link to="/book" className="btn btn-primary" style={{ marginTop: '1.35rem', width: '100%' }}>
                  Book Your Chair
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
