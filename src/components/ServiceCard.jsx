import React from 'react';
import { Clock, Plus, Check } from 'lucide-react';
import { useSalon } from '../context/SalonContext';

export default function ServiceCard({ service, theme = 'dark' }) {
  const { selectedServices, addServiceToBooking, removeServiceFromBooking } = useSalon();
  const isSelected = selectedServices.some((item) => item.id === service.id);
  const isLight = theme === 'light';

  const handleToggle = () => {
    if (isSelected) {
      removeServiceFromBooking(service.id);
    } else {
      addServiceToBooking(service);
    }
  };

  return (
    <article className={`service-card ${isLight ? 'service-card-light' : ''}`}>
      <div className="service-card-img-wrap">
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
        />
        <span className={`sample-badge ${service.sampleImage ? '' : 'maps-badge'}`}>
          {service.sampleImage ? 'Sample Image' : 'Salon Photo'}
        </span>
      </div>

      <div className="service-card-body">
        <div className="service-card-meta">
          <span>{service.categoryLabel}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={12} />
            {service.duration}
          </span>
        </div>

        <h3 className="service-card-title">{service.name}</h3>
        <p className="service-card-desc">{service.description}</p>

        <div className="service-card-footer">
          <div className="price-block">
            <strong>{service.priceDisplay}</strong>
            <small>{service.priceNote}</small>
          </div>

          <button
            type="button"
            onClick={handleToggle}
            className={`btn btn-sm ${
              isSelected
                ? 'btn-brass'
                : isLight
                ? 'btn-primary'
                : 'btn-outline-dark'
            }`}
          >
            {isSelected ? (
              <>
                <Check size={14} />
                Added
              </>
            ) : (
              <>
                <Plus size={14} />
                Add to booking
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
