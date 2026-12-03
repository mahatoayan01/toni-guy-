import React, { useState } from 'react';
import { Phone, MessageCircle, Mail, Instagram, Facebook, CheckCircle2, Send } from 'lucide-react';
import { salonData } from '../data/salonData';

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    topic: 'Haircut & Styling',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Get In Touch</span>
          <h1 className="section-heading">
            Contact the <em>Kompally desk</em>
          </h1>
          <p className="lead-copy" style={{ marginTop: '0.85rem' }}>
            Reach out for bridal studio consultations, keratin &amp; hair Botox assessments, or same-day chair availability.
          </p>
        </div>
      </section>

      <section className="section-pad section-ivory">
        <div className="container">
          <div className="split-2col">
            <div className="panel-card">
              <span className="eyebrow">Demo Enquiry Form</span>
              <h2 className="font-display" style={{ fontSize: '1.75rem', fontWeight: 500, margin: '0.5rem 0 0.75rem' }}>
                Send a message
              </h2>
              <p style={{ margin: '0 0 1.5rem', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                Static frontend demo only — no backend message is transmitted. For immediate bookings, please call or message on WhatsApp.
              </p>

              {submitted ? (
                <div
                  style={{
                    padding: '1.5rem',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--accent-sage-soft)',
                    border: '1px solid var(--accent-sage)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--accent-sage)', fontWeight: 600 }}>
                    <CheckCircle2 size={20} />
                    <span>Demo Enquiry Recorded</span>
                  </div>
                  <p style={{ margin: '0.65rem 0 1rem', fontSize: '0.9rem' }}>
                    Thank you, <strong>{formState.name}</strong>. Your demo enquiry regarding <strong>{formState.topic}</strong> has been previewed locally. For a live response from the Kompally salon, call{' '}
                    <a href={`tel:${salonData.contact.phoneHref}`} style={{ textDecoration: 'underline' }}>
                      {salonData.contact.phoneDisplay}
                    </a>.
                  </p>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({ name: '', phone: '', topic: 'Haircut & Styling', message: '' });
                    }}
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.1rem' }}>
                  <div className="field-group">
                    <label htmlFor="contact-name" className="field-label">Full Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      className="input-control"
                      placeholder="Your full name"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="contact-phone" className="field-label">Phone / WhatsApp Number</label>
                    <input
                      id="contact-phone"
                      type="tel"
                      className="input-control"
                      placeholder="e.g. +91 98XXX XXXXX"
                      required
                      value={formState.phone}
                      onChange={(e) => setFormState((prev) => ({ ...prev, phone: e.target.value }))}
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="contact-topic" className="field-label">Service / Enquiry Topic</label>
                    <select
                      id="contact-topic"
                      className="input-control"
                      value={formState.topic}
                      onChange={(e) => setFormState((prev) => ({ ...prev, topic: e.target.value }))}
                    >
                      <option value="Haircut & Styling">Haircut &amp; Styling</option>
                      <option value="Hair Color, Keratin or Botox">Hair Color, Keratin or Botox</option>
                      <option value="Bridal Studio & Makeup">Bridal Studio &amp; Makeup</option>
                      <option value="Skin, Facial & Threading">Skin, Facial &amp; Threading</option>
                      <option value="Nails & Pedicure">Nails &amp; Pedicure</option>
                      <option value="Men's Grooming">Men&apos;s Grooming</option>
                    </select>
                  </div>

                  <div className="field-group">
                    <label htmlFor="contact-message" className="field-label">Message</label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      className="input-control"
                      placeholder="Share your preferred date, stylist, or questions..."
                      required
                      value={formState.message}
                      onChange={(e) => setFormState((prev) => ({ ...prev, message: e.target.value }))}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary">
                    <Send size={15} />
                    Submit Demo Enquiry
                  </button>
                </form>
              )}
            </div>

            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <div className="panel-card" style={{ backgroundColor: 'var(--bg-travertine)' }}>
                <span className="eyebrow">Direct Channels</span>
                <h3 className="font-display" style={{ fontSize: '1.5rem', fontWeight: 500, margin: '0.5rem 0 1.25rem' }}>
                  Call, WhatsApp or follow
                </h3>

                <div style={{ display: 'grid', gap: '1rem' }}>
                  <a
                    href={`tel:${salonData.contact.phoneHref}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.85rem',
                      padding: '0.9rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--bg-white)',
                      border: '1px solid var(--border-hairline)',
                    }}
                  >
                    <Phone size={18} color="var(--accent-teak)" />
                    <div>
                      <small style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                        Phone (Verified on Google Maps)
                      </small>
                      <strong>{salonData.contact.phoneDisplay}</strong>
                    </div>
                  </a>

                  <a
                    href={salonData.contact.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.85rem',
                      padding: '0.9rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--bg-white)',
                      border: '1px solid var(--border-hairline)',
                    }}
                  >
                    <MessageCircle size={18} color="#1f7a4c" />
                    <div>
                      <small style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                        WhatsApp Quick Chat
                      </small>
                      <strong>Message +91 96421 23841</strong>
                    </div>
                  </a>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.85rem',
                      padding: '0.9rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--bg-white)',
                      border: '1px solid var(--border-hairline)',
                    }}
                  >
                    <Mail size={18} color="var(--accent-teak)" />
                    <div>
                      <small style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                        Email (Placeholder — Edit in salonData.js)
                      </small>
                      <strong>{salonData.contact.emailPlaceholder}</strong>
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: '1.25rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-hairline)' }}>
                  <small style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '0.7rem', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    Social Links (Placeholders — Not listed on Maps)
                  </small>
                  <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                    <a
                      href={salonData.social.instagram.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      <Instagram size={15} />
                      {salonData.social.instagram.handle}
                    </a>
                    <a
                      href={salonData.social.facebook.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      <Facebook size={15} />
                      Facebook Page
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
