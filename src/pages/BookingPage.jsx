import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, ShieldAlert, CheckCircle2, Calendar, Clock, CreditCard, ArrowRight } from 'lucide-react';
import { salonData } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

export default function BookingPage() {
  const {
    selectedServices,
    addServiceToBooking,
    removeServiceFromBooking,
    bookingDraft,
    setBookingDraft,
    createBooking,
  } = useSalon();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Demo Online Payment (UPI / Card)');
  const [demoCardLast4, setDemoCardLast4] = useState('4242');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const pricedSubtotal = selectedServices.reduce(
    (sum, item) => sum + (typeof item.price === 'number' ? item.price : 0),
    0
  );
  const hasConsultationItems = selectedServices.some((item) => typeof item.price !== 'number');
  const estimatedGst = Math.round(pricedSubtotal * 0.18);
  const estimatedTotal = pricedSubtotal + estimatedGst;

  const selectedStylistObj = salonData.team.find((m) => m.id === bookingDraft.stylistId);
  const stylistName = selectedStylistObj ? selectedStylistObj.name : 'Any Available Stylist';

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (selectedServices.length === 0) return;

    const created = createBooking({
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerEmail: customerEmail.trim(),
      notes: notes.trim(),
      date: bookingDraft.date,
      timeSlot: bookingDraft.timeSlot,
      stylistId: bookingDraft.stylistId,
      stylistName,
      services: selectedServices.map((s) => ({
        id: s.id,
        name: s.name,
        price: s.price,
        priceDisplay: s.priceDisplay,
      })),
      subtotal: pricedSubtotal,
      gstAmount: estimatedGst,
      totalEstimate: estimatedTotal,
      hasConsultationItems,
      paymentMethod,
      paymentStatus:
        paymentMethod === 'Pay at Salon' ? 'Due at Salon (Demo)' : 'Paid Online (Demo Only)',
    });

    setConfirmedBooking(created);
  };

  if (confirmedBooking) {
    return (
      <section className="section-pad section-ivory">
        <div className="container" style={{ maxWidth: '760px' }}>
          <div className="panel-card" style={{ textAlign: 'center', padding: 'clamp(2rem, 5vw, 3.25rem)' }}>
            <div
              style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                backgroundColor: 'var(--accent-sage-soft)',
                color: 'var(--accent-sage)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem',
              }}
            >
              <CheckCircle2 size={30} />
            </div>

            <span className="eyebrow">Appointment Request Saved (Demo)</span>
            <h1 className="section-heading" style={{ fontSize: '2.35rem', marginBottom: '0.75rem' }}>
              See you in Kompally, <em>{confirmedBooking.customerName}</em>
            </h1>
            <p style={{ color: 'var(--text-muted)', margin: '0 auto 1.75rem', maxWidth: '52ch' }}>
              Booking ID <strong>{confirmedBooking.id}</strong> has been stored in your browser&apos;s localStorage so you can inspect and manage it immediately inside the Owner Dashboard.
            </p>

            <div
              style={{
                textAlign: 'left',
                padding: '1.25rem',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--bg-travertine)',
                border: '1px solid var(--border-hairline)',
                display: 'grid',
                gap: '0.55rem',
                fontSize: '0.9rem',
                marginBottom: '1.75rem',
              }}
            >
              <div><strong>Date &amp; Slot:</strong> {confirmedBooking.date} · {confirmedBooking.timeSlot}</div>
              <div><strong>Stylist Preference:</strong> {confirmedBooking.stylistName}</div>
              <div><strong>Services:</strong> {confirmedBooking.services.map((s) => s.name).join(', ')}</div>
              <div>
                <strong>Estimated Amount:</strong>{' '}
                {confirmedBooking.totalEstimate > 0
                  ? `₹${confirmedBooking.totalEstimate.toLocaleString('en-IN')} (incl. 18% GST)`
                  : 'Upon Consultation'}
                {confirmedBooking.hasConsultationItems && confirmedBooking.totalEstimate > 0
                  ? ' + consultation items'
                  : ''}
              </div>
              <div><strong>Payment Step:</strong> {confirmedBooking.paymentStatus}</div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.85rem' }}>
              <Link to="/owner/login" className="btn btn-primary">
                View in Owner Dashboard
                <ArrowRight size={15} />
              </Link>
              <Link to="/services" className="btn btn-outline">
                Browse More Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Appointment &amp; Demo Checkout</span>
          <h1 className="section-heading">
            Reserve your chair in <em>Kompally</em>
          </h1>
          <p className="lead-copy" style={{ marginTop: '0.85rem' }}>
            Review your selected services, choose a date, time slot, and stylist preference, and complete the demo checkout.
          </p>
        </div>
      </section>

      <section className="section-pad section-ivory">
        <div className="container">
          <div className="split-2col">
            {/* LEFT: FORM & DEMO PAYMENT */}
            <form onSubmit={handleConfirmBooking} style={{ display: 'grid', gap: '1.5rem' }}>
              {/* 1. Selected Services */}
              <div className="panel-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <h2 className="font-display" style={{ fontSize: '1.55rem', fontWeight: 500, margin: 0 }}>
                    1. Selected Services
                  </h2>
                  <Link to="/services" className="btn btn-outline btn-sm">
                    <Plus size={14} />
                    Add Services
                  </Link>
                </div>

                {selectedServices.length === 0 ? (
                  <div style={{ padding: '1.25rem', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-travertine)' }}>
                    <p style={{ margin: '0 0 0.85rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                      No services selected yet. Pick one of our popular Kompally services below or browse the full menu:
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                      {salonData.services.slice(0, 4).map((svc) => (
                        <button
                          key={svc.id}
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => addServiceToBooking(svc)}
                        >
                          <Plus size={13} />
                          {svc.name}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div style={{ display: 'grid', gap: '0.75rem' }}>
                    {selectedServices.map((svc) => (
                      <div
                        key={svc.id}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '1rem',
                          padding: '0.85rem 1rem',
                          borderRadius: 'var(--radius-sm)',
                          backgroundColor: 'var(--bg-ivory)',
                          border: '1px solid var(--border-hairline)',
                        }}
                      >
                        <div>
                          <strong style={{ display: 'block', fontSize: '0.95rem' }}>{svc.name}</strong>
                          <small style={{ color: 'var(--text-muted)' }}>
                            {svc.duration} · {svc.priceDisplay}
                          </small>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeServiceFromBooking(svc.id)}
                          aria-label={`Remove ${svc.name}`}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: '#991b1b',
                            cursor: 'pointer',
                            padding: '0.35rem',
                          }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* 2. Date, Slot & Stylist */}
              <div className="panel-card">
                <h2 className="font-display" style={{ fontSize: '1.55rem', fontWeight: 500, margin: '0 0 1.1rem' }}>
                  2. Date, Time Slot &amp; Stylist
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
                  <div className="field-group">
                    <label htmlFor="book-date" className="field-label">
                      <Calendar size={12} style={{ display: 'inline', marginRight: '4px' }} />
                      Date
                    </label>
                    <input
                      id="book-date"
                      type="date"
                      className="input-control"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={bookingDraft.date}
                      onChange={(e) => setBookingDraft((prev) => ({ ...prev, date: e.target.value }))}
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="book-time" className="field-label">
                      <Clock size={12} style={{ display: 'inline', marginRight: '4px' }} />
                      Time Slot (8 AM – 9 PM)
                    </label>
                    <select
                      id="book-time"
                      className="input-control"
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
                    <label htmlFor="book-stylist" className="field-label">Stylist Preference</label>
                    <select
                      id="book-stylist"
                      className="input-control"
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
                </div>
              </div>

              {/* 3. Customer Details */}
              <div className="panel-card">
                <h2 className="font-display" style={{ fontSize: '1.55rem', fontWeight: 500, margin: '0 0 1.1rem' }}>
                  3. Guest Details
                </h2>
                <div style={{ display: 'grid', gap: '1rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '1rem' }}>
                    <div className="field-group">
                      <label htmlFor="guest-name" className="field-label">Full Name</label>
                      <input
                        id="guest-name"
                        type="text"
                        className="input-control"
                        placeholder="e.g. Ananya Rao"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                      />
                    </div>
                    <div className="field-group">
                      <label htmlFor="guest-phone" className="field-label">Mobile Number</label>
                      <input
                        id="guest-phone"
                        type="tel"
                        className="input-control"
                        placeholder="+91 98XXX XXXXX"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="field-group">
                    <label htmlFor="guest-email" className="field-label">Email (Optional)</label>
                    <input
                      id="guest-email"
                      type="email"
                      className="input-control"
                      placeholder="you@example.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="guest-notes" className="field-label">Consultation Notes (Optional)</label>
                    <textarea
                      id="guest-notes"
                      rows={2}
                      className="input-control"
                      placeholder="Share hair length, reference look, or bridal date..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* 4. DEMO Online Payment Step */}
              <div className="panel-card" style={{ borderColor: 'var(--accent-brass)' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--accent-brass-soft)',
                    marginBottom: '1.1rem',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                  }}
                >
                  <ShieldAlert size={18} color="var(--accent-teak)" />
                  <span>Demo payment only, no real money is charged.</span>
                </div>

                <h2 className="font-display" style={{ fontSize: '1.55rem', fontWeight: 500, margin: '0 0 1rem' }}>
                  4. Payment Step (Demo Only)
                </h2>

                <div style={{ display: 'grid', gap: '0.75rem', marginBottom: '1rem' }}>
                  {['Demo Online Payment (UPI / Card)', 'Pay at Salon'].map((opt) => (
                    <label
                      key={opt}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.65rem',
                        padding: '0.85rem 1rem',
                        borderRadius: 'var(--radius-sm)',
                        border:
                          paymentMethod === opt
                            ? '1.5px solid var(--bg-onyx)'
                            : '1px solid var(--border-hairline)',
                        cursor: 'pointer',
                        backgroundColor: paymentMethod === opt ? 'var(--bg-ivory)' : 'var(--bg-white)',
                      }}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={opt}
                        checked={paymentMethod === opt}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      <CreditCard size={16} />
                      <span style={{ fontWeight: 500, fontSize: '0.92rem' }}>{opt}</span>
                    </label>
                  ))}
                </div>

                {paymentMethod.startsWith('Demo Online') && (
                  <div className="field-group" style={{ marginBottom: '1.25rem' }}>
                    <label htmlFor="demo-card" className="field-label">
                      Demo Reference / Last 4 Digits (Fake Test Input)
                    </label>
                    <input
                      id="demo-card"
                      type="text"
                      maxLength={4}
                      className="input-control"
                      value={demoCardLast4}
                      onChange={(e) => setDemoCardLast4(e.target.value)}
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                  disabled={selectedServices.length === 0}
                >
                  {selectedServices.length === 0
                    ? 'Select at least 1 service above to continue'
                    : 'Confirm Demo Booking'}
                </button>
              </div>
            </form>

            {/* RIGHT: STICKY BOOKING SUMMARY */}
            <aside className="panel-card" style={{ backgroundColor: 'var(--bg-travertine)' }}>
              <span className="eyebrow">Booking Summary</span>
              <h2 className="font-display" style={{ fontSize: '1.65rem', fontWeight: 500, margin: '0.5rem 0 1.25rem' }}>
                TONI&amp;GUY Essensuals Kompally
              </h2>

              <div style={{ display: 'grid', gap: '0.65rem', fontSize: '0.88rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-hairline)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Date</span>
                  <strong>{bookingDraft.date}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Time Slot</span>
                  <strong>{bookingDraft.timeSlot}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Stylist</span>
                  <strong>{stylistName}</strong>
                </div>
              </div>

              <div style={{ paddingBlock: '1rem', borderBottom: '1px solid var(--border-hairline)' }}>
                {selectedServices.length === 0 ? (
                  <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                    Your service bag is currently empty.
                  </p>
                ) : (
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.55rem', fontSize: '0.88rem' }}>
                    {selectedServices.map((s) => (
                      <li key={s.id} style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                        <span>{s.name}</span>
                        <strong>{s.priceDisplay}</strong>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div style={{ paddingTop: '1rem', display: 'grid', gap: '0.5rem', fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Estimated Subtotal</span>
                  <span>{pricedSubtotal > 0 ? `₹${pricedSubtotal.toLocaleString('en-IN')}` : '—'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>18% GST (Catalogue Policy)</span>
                  <span>{estimatedGst > 0 ? `₹${estimatedGst.toLocaleString('en-IN')}` : '—'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.08rem', fontWeight: 700, paddingTop: '0.5rem', borderTop: '1px dashed var(--border-hairline)' }}>
                  <span>Estimated Total</span>
                  <span>
                    {estimatedTotal > 0 ? `₹${estimatedTotal.toLocaleString('en-IN')}` : 'Upon Consultation'}
                  </span>
                </div>
                {hasConsultationItems && (
                  <small style={{ color: 'var(--accent-teak)', fontSize: '0.76rem', lineHeight: 1.45 }}>
                    Note: Services marked &ldquo;Upon Consultation&rdquo; have final pricing confirmed by your stylist in-salon before the service begins.
                  </small>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
