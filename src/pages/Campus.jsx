import React from 'react';
import { Wifi, Book, Monitor, Coffee, Activity, MapPin } from 'lucide-react';

export default function Campus() {
  const facilities = [
    { title: 'Smart Classrooms', desc: 'Air-conditioned rooms with interactive flat panels and surround sound.', icon: <Monitor size={24}/> },
    { title: 'Digital Library', desc: 'Over 10,000 physical books and unlimited access to online journals.', icon: <Book size={24}/> },
    { title: 'Hi-Tech Labs', desc: 'State-of-the-art physics, chemistry, and computer science laboratories.', icon: <Activity size={24}/> },
    { title: 'Campus Wi-Fi', desc: 'High-speed internet access across the campus for seamless digital learning.', icon: <Wifi size={24}/> },
    { title: 'Cafeteria', desc: 'Hygienic and nutritious meals to keep students energized.', icon: <Coffee size={24}/> },
    { title: 'Prime Location', desc: 'Easily accessible campus situated in the heart of the knowledge city.', icon: <MapPin size={24}/> }
  ];

  return (
    <div className='section-padding animate-fade-in-up'>
      <div className='container'>
        <div className="text-center" style={{marginBottom: '4rem'}}>
          <span className="hero-badge animate-fade-in-up delay-100" style={{ display: 'inline-block', padding: '0.5rem 1.25rem', background: 'rgba(17, 143, 149, 0.1)', color: 'var(--primary-color)', borderRadius: '99px', fontWeight: '600', marginBottom: '1rem' }}>OUR CAMPUS</span>
          <h1 className="section-title animate-fade-in-up delay-100">A Space to <span className="text-gradient">Grow</span></h1>
          <p className="section-subtitle animate-fade-in-up delay-200">
            Our campus is designed to inspire, equipped with modern amenities that provide a safe and stimulating environment.
          </p>
        </div>

        {/* Gallery Placeholder */}
        <div className="animate-fade-in-up delay-200" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gridAutoRows: '250px', gap: '1.5rem', marginBottom: '4rem' }}>
          <div style={{ gridColumn: 'span 2', gridRow: 'span 2', background: 'linear-gradient(45deg, var(--primary-light), var(--primary-dark))', borderRadius: '1rem', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'flex-end', padding: '1.5rem' }}>
             <div style={{ background: 'var(--bg-glass)', backdropFilter: 'blur(10px)', padding: '0.75rem 1.5rem', borderRadius: '0.5rem', fontWeight: '600', color: 'var(--text-main)', width: '100%' }}>Main Academic Block</div>
          </div>
          <div style={{ background: 'linear-gradient(45deg, #e2e8f0, #cbd5e1)', borderRadius: '1rem', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'flex-end', padding: '1.5rem' }}>
             <div style={{ background: 'var(--bg-glass)', backdropFilter: 'blur(10px)', padding: '0.5rem 1rem', borderRadius: '0.5rem', fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-main)', width: '100%' }}>Advanced Science Labs</div>
          </div>
          <div style={{ background: 'linear-gradient(45deg, #e2e8f0, #cbd5e1)', borderRadius: '1rem', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'flex-end', padding: '1.5rem' }}>
             <div style={{ background: 'var(--bg-glass)', backdropFilter: 'blur(10px)', padding: '0.5rem 1rem', borderRadius: '0.5rem', fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-main)', width: '100%' }}>Central Library</div>
          </div>
        </div>

        <h2 className="animate-fade-in-up delay-300" style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2rem' }}>World-Class Facilities</h2>
        
        <div className="content-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {facilities.map((fac, idx) => (
            <div key={idx} className="glass-panel animate-fade-in-up" style={{ padding: '2.5rem', borderRadius: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', transition: 'transform 0.3s', animationDelay: `${(idx + 3) * 100}ms` }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-8px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{ padding: '1.25rem', borderRadius: '50%', background: 'rgba(17, 143, 149, 0.05)', color: 'var(--primary-color)', marginBottom: '1.5rem' }}>
                {fac.icon}
              </div>
              <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>{fac.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>{fac.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
