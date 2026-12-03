import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, Info } from 'lucide-react';
import { salonData } from '../data/salonData';
import { useSalon } from '../context/SalonContext';
import ServiceCard from '../components/ServiceCard';

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { selectedServices } = useSalon();

  const filteredServices = salonData.services.filter((service) => {
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      service.name.toLowerCase().includes(q) ||
      service.description.toLowerCase().includes(q) ||
      service.categoryLabel.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Kompally Service Menu</span>
          <h1 className="section-heading">
            Tailored hair, bridal, skin, <em>nails &amp; grooming</em>
          </h1>
          <p className="lead-copy" style={{ marginTop: '0.85rem' }}>
            Every category below reflects treatments and services confirmed at TONI&amp;GUY Essensuals Kompally. Select one or more services to add them to your appointment booking.
          </p>

          <div
            style={{
              marginTop: '1.25rem',
              padding: '0.85rem 1.1rem',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'var(--bg-white)',
              border: '1px solid var(--border-hairline)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.65rem',
              fontSize: '0.84rem',
              color: 'var(--text-muted)',
            }}
          >
            <Info size={16} color="var(--accent-teak)" />
            <span>
              <strong>Pricing Note:</strong> Catalogue prices exclude 18% GST. Where exact menu rates are not published on Google Maps, placeholders are shown for consultation or easy editing in <code>src/data/salonData.js</code>.
            </span>
          </div>
        </div>
      </section>

      <section className="section-pad section-ivory">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '2rem',
            }}
          >
            <div className="category-pills" role="tablist" aria-label="Filter services by category">
              <button
                type="button"
                className={`category-pill category-pill-light ${selectedCategory === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('all')}
              >
                All Services ({salonData.services.length})
              </button>
              {salonData.categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`category-pill category-pill-light ${selectedCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div style={{ position: 'relative', minWidth: '250px', flex: '0 1 300px' }}>
              <Search
                size={16}
                style={{
                  position: 'absolute',
                  left: '0.85rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }}
              />
              <input
                id="service-search"
                name="serviceSearch"
                type="search"
                className="input-control"
                style={{ paddingLeft: '2.4rem' }}
                placeholder="Search haircut, keratin, bridal..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search salon services"
              />
            </div>
          </div>

          {filteredServices.length === 0 ? (
            <div className="panel-card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
              <h2 className="font-display" style={{ fontSize: '1.6rem', margin: '0 0 0.5rem' }}>
                No matching services found
              </h2>
              <p style={{ color: 'var(--text-muted)', margin: '0 0 1.25rem' }}>
                Try clearing your search or switching back to all categories.
              </p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="service-card-grid">
              {filteredServices.map((service) => (
                <ServiceCard key={service.id} service={service} theme="light" />
              ))}
            </div>
          )}

          {selectedServices.length > 0 && (
            <div
              style={{
                marginTop: '2.75rem',
                padding: '1.35rem 1.75rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-onyx)',
                color: 'var(--text-on-dark)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
              }}
            >
              <div>
                <strong style={{ display: 'block', fontSize: '1.05rem' }}>
                  {selectedServices.length} service{selectedServices.length > 1 ? 's' : ''} ready in your booking
                </strong>
                <small style={{ color: 'var(--text-muted-dark)' }}>
                  {selectedServices.map((s) => s.name).join(' · ')}
                </small>
              </div>
              <Link to="/book" className="btn btn-brass">
                Proceed to Appointment &amp; Checkout
                <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
