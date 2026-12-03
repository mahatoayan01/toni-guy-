import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarDays, IndianRupee, Clock, CheckCircle2, LogOut, RotateCcw } from 'lucide-react';
import { useSalon } from '../context/SalonContext';

const STATUS_OPTIONS = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];

export default function OwnerDashboardPage() {
  const {
    isOwnerAuthenticated,
    logoutOwner,
    bookings,
    updateBookingStatus,
    resetDemoBookings,
  } = useSalon();
  const navigate = useNavigate();

  const [statusFilter, setStatusFilter] = useState('All');
  const [activeTab, setActiveTab] = useState('bookings');

  useEffect(() => {
    if (!isOwnerAuthenticated) {
      navigate('/owner/login', { replace: true });
    }
  }, [isOwnerAuthenticated, navigate]);

  if (!isOwnerAuthenticated) return null;

  const todayStr = new Date().toISOString().split('T')[0];
  const todaysBookings = bookings.filter((b) => b.date === todayStr);

  const totalRevenue = bookings
    .filter((b) => b.status !== 'Cancelled')
    .reduce((sum, b) => sum + (Number(b.totalEstimate) || 0), 0);

  const pendingCount = bookings.filter((b) => b.status === 'Pending').length;
  const completedCount = bookings.filter((b) => b.status === 'Completed').length;

  const filteredBookings =
    statusFilter === 'All' ? bookings : bookings.filter((b) => b.status === statusFilter);

  const paymentRecords = bookings.filter((b) => (Number(b.totalEstimate) || 0) > 0);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
            <div>
              <span className="eyebrow">Owner Dashboard · Demo Data</span>
              <h1 className="section-heading" style={{ fontSize: 'clamp(1.85rem, 3.5vw, 2.75rem)' }}>
                Kompally Studio <em>Bookings &amp; Revenue</em>
              </h1>
            </div>

            <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-outline btn-sm" onClick={resetDemoBookings}>
                <RotateCcw size={14} />
                Reset Sample Data
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  logoutOwner();
                  navigate('/owner/login');
                }}
              >
                <LogOut size={14} />
                Log Out
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad section-ivory">
        <div className="container" style={{ display: 'grid', gap: '2rem' }}>
          {/* Summary Cards */}
          <div className="stat-grid">
            <div className="stat-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                <span>Today&apos;s Appointments</span>
                <CalendarDays size={16} color="var(--accent-teak)" />
              </div>
              <strong className="font-display" style={{ display: 'block', fontSize: '2.2rem', marginTop: '0.5rem' }}>
                {todaysBookings.length}
              </strong>
              <small style={{ color: 'var(--text-muted)' }}>Scheduled for {todayStr}</small>
            </div>

            <div className="stat-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                <span>Estimated Revenue</span>
                <IndianRupee size={16} color="var(--accent-teak)" />
              </div>
              <strong className="font-display" style={{ display: 'block', fontSize: '2.2rem', marginTop: '0.5rem' }}>
                ₹{totalRevenue.toLocaleString('en-IN')}
              </strong>
              <small style={{ color: 'var(--text-muted)' }}>Excludes cancelled &amp; consult-only</small>
            </div>

            <div className="stat-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                <span>Pending Confirmation</span>
                <Clock size={16} color="var(--accent-teak)" />
              </div>
              <strong className="font-display" style={{ display: 'block', fontSize: '2.2rem', marginTop: '0.5rem' }}>
                {pendingCount}
              </strong>
              <small style={{ color: 'var(--text-muted)' }}>Awaiting salon desk action</small>
            </div>

            <div className="stat-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                <span>Completed Visits</span>
                <CheckCircle2 size={16} color="var(--accent-sage)" />
              </div>
              <strong className="font-display" style={{ display: 'block', fontSize: '2.2rem', marginTop: '0.5rem' }}>
                {completedCount}
              </strong>
              <small style={{ color: 'var(--text-muted)' }}>Total bookings: {bookings.length}</small>
            </div>
          </div>

          {/* View Switcher & Status Filters */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <button
                type="button"
                className={`btn btn-sm ${activeTab === 'bookings' ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setActiveTab('bookings')}
              >
                All Online Bookings ({bookings.length})
              </button>
              <button
                type="button"
                className={`btn btn-sm ${activeTab === 'payments' ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setActiveTab('payments')}
              >
                Payment History (Demo)
              </button>
            </div>

            {activeTab === 'bookings' && (
              <div className="category-pills">
                {['All', ...STATUS_OPTIONS].map((status) => (
                  <button
                    key={status}
                    type="button"
                    className={`category-pill category-pill-light ${statusFilter === status ? 'active' : ''}`}
                    onClick={() => setStatusFilter(status)}
                  >
                    {status}
                  </button>
                ))}
              </div>
            )}
          </div>

          {activeTab === 'bookings' ? (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Booking ID</th>
                    <th>Client</th>
                    <th>Date &amp; Slot</th>
                    <th>Services</th>
                    <th>Stylist</th>
                    <th>Estimate</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map((booking) => (
                    <tr key={booking.id}>
                      <td>
                        <strong>{booking.id}</strong>
                      </td>
                      <td>
                        <strong style={{ display: 'block' }}>{booking.customerName}</strong>
                        <small style={{ color: 'var(--text-muted)' }}>{booking.customerPhone}</small>
                      </td>
                      <td>
                        <strong style={{ display: 'block' }}>{booking.date}</strong>
                        <small style={{ color: 'var(--text-muted)' }}>{booking.timeSlot}</small>
                      </td>
                      <td>
                        {booking.services.map((s) => s.name).join(', ')}
                      </td>
                      <td>{booking.stylistName}</td>
                      <td>
                        {booking.totalEstimate > 0
                          ? `₹${Number(booking.totalEstimate).toLocaleString('en-IN')}`
                          : 'Upon Consult'}
                      </td>
                      <td>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', minWidth: '130px' }}>
                          <span className={`status-pill status-${booking.status}`}>
                            {booking.status}
                          </span>
                          <select
                            aria-label={`Change status for ${booking.id}`}
                            className="input-control"
                            style={{ padding: '0.35rem 0.5rem', fontSize: '0.8rem' }}
                            value={booking.status}
                            onChange={(e) => updateBookingStatus(booking.id, e.target.value)}
                          >
                            {STATUS_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Booking ID</th>
                    <th>Client</th>
                    <th>Date</th>
                    <th>Method</th>
                    <th>Payment Status</th>
                    <th>Amount (incl. 18% GST)</th>
                  </tr>
                </thead>
                <tbody>
                  {paymentRecords.map((rec) => (
                    <tr key={rec.id}>
                      <td><strong>{rec.id}</strong></td>
                      <td>{rec.customerName}</td>
                      <td>{rec.date}</td>
                      <td>{rec.paymentMethod}</td>
                      <td>{rec.paymentStatus}</td>
                      <td><strong>₹{Number(rec.totalEstimate).toLocaleString('en-IN')}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
