import React from 'react';
import { FileSignature, ClipboardCheck, GraduationCap, CheckCircle2 } from 'lucide-react';

export default function Admissions() {
  return (
    <div className='section-padding animate-fade-in-up'>
      <div className='container'>
        <div className="text-center" style={{marginBottom: '4rem'}}>
          <span className="hero-badge animate-fade-in-up delay-100" style={{ display: 'inline-block', padding: '0.5rem 1.25rem', background: 'rgba(17, 143, 149, 0.1)', color: 'var(--primary-color)', borderRadius: '99px', fontWeight: '600', marginBottom: '1rem' }}>ADMISSIONS 2026</span>
          <h1 className="section-title animate-fade-in-up delay-100">Start Your <span className="text-gradient">Journey</span></h1>
          <p className="section-subtitle animate-fade-in-up delay-200">
            Admissions for the upcoming academic year are now open. Follow our streamlined process to secure your seat.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem', marginBottom: '4rem' }}>
          <div className="animate-fade-in-up delay-200">
            <h2 style={{ fontSize: '2rem', marginBottom: '2.5rem' }}>How to Apply</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {[
                { step: '1', title: 'Fill Online Application', desc: 'Complete the digital form with your academic details and preferences.', icon: <FileSignature/> },
                { step: '2', title: 'Eligibility Test (FET)', desc: 'Appear for the Fibonacci Eligibility Test to qualify for scholarships.', icon: <ClipboardCheck/> },
                { step: '3', title: 'Counseling & Enrollment', desc: 'Meet our counselors, clear doubts, and finalize your enrollment.', icon: <GraduationCap/> }
              ].map((item, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '1.5rem', background: 'var(--bg-card)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)', transition: 'transform 0.3s, box-shadow 0.3s' }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateX(10px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }} onMouseLeave={e => { e.currentTarget.style.transform = 'translateX(0)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; }}>
                  <div style={{ width: '50px', height: '50px', flexShrink: 0, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary-color), var(--primary-light))', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', fontWeight: 'bold' }}>
                    {item.step}
                  </div>
                  <div>
                    <h3 style={{ marginBottom: '0.5rem', fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>{item.title} {item.icon}</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel animate-fade-in-up delay-300" style={{ padding: '3rem', borderRadius: '1.5rem', height: 'fit-content' }}>
            <h3 style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>Fee Structure & Scholarships</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.7' }}>We believe quality education should be accessible to all. Up to 100% scholarships available based on FET scores.</p>
            
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '3rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '1.1rem' }}><CheckCircle2 size={24} color="var(--primary-color)"/> Transparent fee policy</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '1.1rem' }}><CheckCircle2 size={24} color="var(--primary-color)"/> Flexible EMI options</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '1.1rem' }}><CheckCircle2 size={24} color="var(--primary-color)"/> Special girl child waiver</li>
            </ul>

            <div style={{ background: 'rgba(235, 174, 52, 0.1)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid rgba(235, 174, 52, 0.3)', marginBottom: '2.5rem' }}>
              <h4 style={{ color: 'var(--secondary-color)', marginBottom: '0.5rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Next Batch Starts</h4>
              <p style={{ fontWeight: '700', fontSize: '1.5rem' }}>August 15, 2026</p>
            </div>

            <button className="btn-primary" style={{ width: '100%', padding: '1.25rem', fontSize: '1.1rem' }}>Apply Now Online</button>
          </div>
        </div>
      </div>
    </div>
  );
}
