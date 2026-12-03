import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, KeyRound, AlertCircle } from 'lucide-react';
import { salonData } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

export default function OwnerLoginPage() {
  const { isOwnerAuthenticated, loginOwner } = useSalon();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOwnerAuthenticated) {
      navigate('/owner/dashboard', { replace: true });
    }
  }, [isOwnerAuthenticated, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = loginOwner(username, password);
    if (ok) {
      navigate('/owner/dashboard');
    } else {
      setError('Invalid demo credentials. Use the demo username and password shown below.');
    }
  };

  const fillDemo = () => {
    setUsername(salonData.ownerPortal.demoCredentials.username);
    setPassword(salonData.ownerPortal.demoCredentials.password);
    setError('');
  };

  return (
    <section className="section-pad section-travertine" style={{ minHeight: '75vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ maxWidth: '500px' }}>
        <div className="panel-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
            <Lock size={18} color="var(--accent-teak)" />
            <span className="eyebrow">Owner Portal · Client-Side Demo</span>
          </div>

          <h1 className="font-display" style={{ fontSize: '2.1rem', fontWeight: 500, margin: '0 0 0.5rem' }}>
            Salon Manager Login
          </h1>
          <p style={{ margin: '0 0 1.5rem', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
            This is a static client-side demo login for previewing appointments and revenue stored in browser localStorage.
          </p>

          <div
            style={{
              padding: '0.95rem 1rem',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'var(--accent-brass-soft)',
              border: '1px solid rgba(196, 154, 108, 0.5)',
              marginBottom: '1.35rem',
              fontSize: '0.84rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <strong>Demo Owner Credentials</strong>
              <button type="button" className="btn btn-outline btn-sm" onClick={fillDemo}>
                Auto-fill
              </button>
            </div>
            <div>Username: <code>{salonData.ownerPortal.demoCredentials.username}</code></div>
            <div>Password: <code>{salonData.ownerPortal.demoCredentials.password}</code></div>
          </div>

          {error && (
            <div
              role="alert"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 0.9rem',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: '#fee2e2',
                color: '#991b1b',
                fontSize: '0.84rem',
                marginBottom: '1rem',
              }}
            >
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
            <div className="field-group">
              <label htmlFor="owner-username" className="field-label">Username</label>
              <input
                id="owner-username"
                type="text"
                className="input-control"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter demo username"
              />
            </div>

            <div className="field-group">
              <label htmlFor="owner-password" className="field-label">Password</label>
              <input
                id="owner-password"
                type="password"
                className="input-control"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter demo password"
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: '0.25rem' }}>
              <KeyRound size={15} />
              Sign In to Demo Dashboard
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
