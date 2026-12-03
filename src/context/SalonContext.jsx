import React, { createContext, useContext, useEffect, useState } from 'react';
import { salonData } from '../data/salonData';

const SalonContext = createContext(null);

const CART_KEY = 'tg_essensuals_kompally_cart_v1';
const BOOKINGS_KEY = 'tg_essensuals_kompally_bookings_v1';
const OWNER_AUTH_KEY = 'tg_essensuals_kompally_owner_auth_v1';

export function SalonProvider({ children }) {
  const [selectedServices, setSelectedServices] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem(BOOKINGS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to sample bookings
    }
    return salonData.sampleBookings;
  });

  const [isOwnerAuthenticated, setIsOwnerAuthenticated] = useState(() => {
    try {
      return localStorage.getItem(OWNER_AUTH_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [bookingDraft, setBookingDraft] = useState({
    date: new Date().toISOString().split('T')[0],
    timeSlot: '11:00 AM',
    stylistId: 'any',
  });

  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(selectedServices));
    } catch {
      // Ignore storage quota errors
    }
  }, [selectedServices]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(''), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const addServiceToBooking = (service) => {
    setSelectedServices((prev) => {
      const exists = prev.some((item) => item.id === service.id);
      if (exists) {
        setToastMessage(`${service.name} is already in your booking`);
        return prev;
      }
      setToastMessage(`Added "${service.name}" to your booking`);
      return [...prev, service];
    });
  };

  const removeServiceFromBooking = (serviceId) => {
    setSelectedServices((prev) => prev.filter((item) => item.id !== serviceId));
  };

  const clearSelectedServices = () => {
    setSelectedServices([]);
  };

  const createBooking = (newBooking) => {
    const record = {
      ...newBooking,
      id: `TGK-${Date.now().toString().slice(-5)}`,
      createdAt: new Date().toISOString(),
      status: 'Pending',
    };
    setBookings((prev) => [record, ...prev]);
    clearSelectedServices();
    return record;
  };

  const updateBookingStatus = (bookingId, nextStatus) => {
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === bookingId ? { ...booking, status: nextStatus } : booking
      )
    );
  };

  const loginOwner = (username, password) => {
    const { demoCredentials } = salonData.ownerPortal;
    if (
      username.trim().toLowerCase() === demoCredentials.username.toLowerCase() &&
      password === demoCredentials.password
    ) {
      setIsOwnerAuthenticated(true);
      try {
        localStorage.setItem(OWNER_AUTH_KEY, 'true');
      } catch {
        // Ignore storage errors
      }
      return true;
    }
    return false;
  };

  const logoutOwner = () => {
    setIsOwnerAuthenticated(false);
    try {
      localStorage.removeItem(OWNER_AUTH_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const resetDemoBookings = () => {
    setBookings(salonData.sampleBookings);
  };

  return (
    <SalonContext.Provider
      value={{
        selectedServices,
        addServiceToBooking,
        removeServiceFromBooking,
        clearSelectedServices,
        bookings,
        createBooking,
        updateBookingStatus,
        resetDemoBookings,
        bookingDraft,
        setBookingDraft,
        isOwnerAuthenticated,
        loginOwner,
        logoutOwner,
        toastMessage,
        setToastMessage,
      }}
    >
      {children}
    </SalonContext.Provider>
  );
}

export function useSalon() {
  const ctx = useContext(SalonContext);
  if (!ctx) {
    throw new Error('useSalon must be used inside SalonProvider');
  }
  return ctx;
}
