import React from 'react';
import { Target, Flag, Users, Award, ChevronRight, BookOpen } from 'lucide-react';

export default function About() {
  return (
    <div className='section-padding animate-fade-in-up'>
      <div className='container'>
        <div className="text-center" style={{marginBottom: '4rem'}}>
          <span className="hero-badge animate-fade-in-up delay-100" style={{ display: 'inline-block', padding: '0.5rem 1.25rem', background: 'rgba(17, 143, 149, 0.1)', color: 'var(--primary-color)', borderRadius: '99px', fontWeight: '600', marginBottom: '1rem' }}>ABOUT US</span>
          <h1 className="section-title animate-fade-in-up delay-100"><span className="text-gradient">Our Journey</span> & Legacy</h1>
          <p className="section-subtitle animate-fade-in-up delay-200">
            For over two decades, Fibonacci Institute has been at the forefront of shaping brilliant minds, building a legacy of excellence and innovation in education.
          </p>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
          <div className="glass-panel animate-fade-in-up delay-200" style={{padding: '2.5rem', borderRadius: '1rem', transition: 'transform 0.3s ease', cursor: 'pointer'}} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary-color), var(--primary-light))', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: 'white' }}>
              <Target size={28} />
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Our Vision</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>To create a transformative educational ecosystem where every student is empowered to discover their true potential, driving innovation and leading with purpose.</p>
          </div>
          
          <div className="glass-panel animate-fade-in-up delay-300" style={{padding: '2.5rem', borderRadius: '1rem', transition: 'transform 0.3s ease', cursor: 'pointer'}} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--secondary-color), var(--accent-color))', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: 'white' }}>
              <Flag size={28} />
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Our Mission</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>To provide world-class, accessible education through innovative teaching methodologies, fostering critical thinking and a lifelong passion for learning.</p>
          </div>
        </div>

        <div className="glass-panel animate-fade-in-up delay-300" style={{ padding: '3rem', borderRadius: '1.5rem', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'relative', zIndex: 2, display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '3rem', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Leadership <span className="text-gradient">Team</span></h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.7' }}>Our faculty comprises industry veterans, renowned academicians, and dedicated mentors who bring decades of experience to the classroom.</p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {['Dr. Sarah Jenkins - Director', 'Prof. Alan Turing - Head of Sciences', 'Dr. Ramanujan - Mathematics Chair'].map((member, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(17, 143, 149, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-color)' }}>
                      <Users size={20} />
                    </div>
                    <span style={{ fontWeight: '500' }}>{member}</span>
                  </li>
                ))}
              </ul>
              <button className="btn-primary" style={{ marginTop: '2rem' }}>Meet All Faculty <ChevronRight size={18}/></button>
            </div>
            <div style={{ position: 'relative' }}>
              {/* Dummy Image Placeholder */}
              <div style={{ width: '100%', height: '350px', background: 'linear-gradient(45deg, #e2e8f0, #cbd5e1)', borderRadius: '1rem', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Award size={64} style={{ color: '#94a3b8', opacity: 0.5 }} />
              </div>
              <div style={{ position: 'absolute', bottom: '-20px', left: '-20px', background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '1rem', boxShadow: 'var(--shadow-lg)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ background: 'var(--primary-color)', color: 'white', padding: '0.75rem', borderRadius: '0.5rem' }}><BookOpen size={24}/></div>
                <div>
                  <h4 style={{ margin: 0, fontSize: '1.25rem' }}>50+</h4>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Expert Faculty</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
