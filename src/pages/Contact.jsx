import React from 'react';
import { MapPin, Phone, Mail, Send, MessageSquare } from 'lucide-react';

export default function Contact() {
  return (
    <div className='section-padding animate-fade-in-up'>
      <div className='container'>
        <div className="text-center" style={{marginBottom: '4rem'}}>
          <span className="hero-badge animate-fade-in-up delay-100" style={{ display: 'inline-block', padding: '0.5rem 1.25rem', background: 'rgba(17, 143, 149, 0.1)', color: 'var(--primary-color)', borderRadius: '99px', fontWeight: '600', marginBottom: '1rem' }}>CONTACT US</span>
          <h1 className="section-title animate-fade-in-up delay-100">Let's Start a <span className="text-gradient">Conversation</span></h1>
          <p className="section-subtitle animate-fade-in-up delay-200">
            Have questions about admissions, courses, or our campus? We're here to help you out.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem' }}>
          <div className="animate-fade-in-up delay-200" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="glass-panel" style={{ padding: '2rem', borderRadius: '1.5rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start', transition: 'transform 0.3s, box-shadow 0.3s' }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }} onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
              <div style={{ padding: '1rem', background: 'rgba(17, 143, 149, 0.1)', borderRadius: '50%', color: 'var(--primary-color)' }}><MapPin size={28}/></div>
              <div>
                <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Visit Us</h4>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>123 Innovation Drive,<br/>Knowledge Park III,<br/>New Delhi 110001</p>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '2rem', borderRadius: '1.5rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start', transition: 'transform 0.3s, box-shadow 0.3s' }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }} onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
              <div style={{ padding: '1rem', background: 'rgba(17, 143, 149, 0.1)', borderRadius: '50%', color: 'var(--primary-color)' }}><Phone size={28}/></div>
              <div>
                <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Call Us</h4>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>Toll Free: 1800-123-4567<br/>Office: +91 98765 43210</p>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '2rem', borderRadius: '1.5rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start', transition: 'transform 0.3s, box-shadow 0.3s' }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }} onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
              <div style={{ padding: '1rem', background: 'rgba(17, 143, 149, 0.1)', borderRadius: '50%', color: 'var(--primary-color)' }}><Mail size={28}/></div>
              <div>
                <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Email Us</h4>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>admissions@fibonacci.edu<br/>support@fibonacci.edu</p>
              </div>
            </div>
          </div>

          <div className="glass-panel animate-fade-in-up delay-300" style={{ padding: '3rem', borderRadius: '1.5rem' }}>
            <h3 style={{ fontSize: '1.75rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}><MessageSquare color="var(--primary-color)"/> Send a Message</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem' }}>Fill out the form below and our team will get back to you within 24 hours.</p>
            
            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}>First Name</label>
                  <input type="text" placeholder="John" style={{ width: '100%', padding: '1rem', borderRadius: '0.75rem', border: '1px solid var(--border-color)', background: 'var(--bg-main)', outline: 'none', color: 'var(--text-main)', transition: 'border-color 0.3s' }} onFocus={e => e.currentTarget.style.borderColor = 'var(--primary-color)'} onBlur={e => e.currentTarget.style.borderColor = 'var(--border-color)'}/>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}>Last Name</label>
                  <input type="text" placeholder="Doe" style={{ width: '100%', padding: '1rem', borderRadius: '0.75rem', border: '1px solid var(--border-color)', background: 'var(--bg-main)', outline: 'none', color: 'var(--text-main)', transition: 'border-color 0.3s' }} onFocus={e => e.currentTarget.style.borderColor = 'var(--primary-color)'} onBlur={e => e.currentTarget.style.borderColor = 'var(--border-color)'}/>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}>Email Address</label>
                <input type="email" placeholder="john@example.com" style={{ width: '100%', padding: '1rem', borderRadius: '0.75rem', border: '1px solid var(--border-color)', background: 'var(--bg-main)', outline: 'none', color: 'var(--text-main)', transition: 'border-color 0.3s' }} onFocus={e => e.currentTarget.style.borderColor = 'var(--primary-color)'} onBlur={e => e.currentTarget.style.borderColor = 'var(--border-color)'}/>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}>Message</label>
                <textarea rows="5" placeholder="How can we help you?" style={{ width: '100%', padding: '1rem', borderRadius: '0.75rem', border: '1px solid var(--border-color)', background: 'var(--bg-main)', outline: 'none', color: 'var(--text-main)', resize: 'vertical', transition: 'border-color 0.3s' }} onFocus={e => e.currentTarget.style.borderColor = 'var(--primary-color)'} onBlur={e => e.currentTarget.style.borderColor = 'var(--border-color)'}></textarea>
              </div>

              <button type="button" className="btn-primary" style={{ alignSelf: 'flex-start', padding: '1rem 2.5rem', marginTop: '1rem', fontSize: '1.1rem' }}>
                Send Message <Send size={18}/>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
