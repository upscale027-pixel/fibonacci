import React from 'react';
import { BookOpen, Video, Users, Clock, ArrowRight, PlayCircle, Star } from 'lucide-react';

export default function Academics() {
  const courses = [
    { title: 'Foundation Course (8-10)', desc: 'Strong basics for ICSE/CBSE boards with competitive exam orientation.', icon: <BookOpen size={24}/> },
    { title: 'Advanced Science (11-12)', desc: 'Rigorous training for JEE/NEET along with board exam excellence.', icon: <Star size={24}/> },
    { title: 'Crash Courses', desc: 'Intensive 3-month revisions for upcoming board and entrance exams.', icon: <Clock size={24}/> }
  ];

  return (
    <div className='section-padding animate-fade-in-up'>
      <div className='container'>
        <div className="text-center" style={{marginBottom: '4rem'}}>
           <span className="hero-badge animate-fade-in-up delay-100" style={{ display: 'inline-block', padding: '0.5rem 1.25rem', background: 'rgba(235, 174, 52, 0.1)', color: 'var(--secondary-color)', borderRadius: '99px', fontWeight: '600', marginBottom: '1rem' }}>ACADEMICS</span>
          <h1 className="section-title animate-fade-in-up delay-100">Excellence in <span className="text-gradient">Education</span></h1>
          <p className="section-subtitle animate-fade-in-up delay-200">
            Comprehensive learning programs designed by experts to ensure conceptual clarity and peak performance.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
          {courses.map((course, idx) => (
            <div key={idx} className="glass-panel animate-fade-in-up" style={{ padding: '2.5rem', borderRadius: '1rem', transition: 'all 0.3s ease', cursor: 'pointer', animationDelay: `${(idx + 1) * 100}ms` }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }} onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ padding: '1rem', borderRadius: '0.75rem', background: 'rgba(17, 143, 149, 0.1)', color: 'var(--primary-color)' }}>
                  {course.icon}
                </div>
                <h3 style={{ margin: 0 }}>{course.title}</h3>
              </div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.6' }}>{course.desc}</p>
              <button className="text-link" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-color)', fontWeight: '600', border: 'none', background: 'none', cursor: 'pointer' }}>Learn more <ArrowRight size={16}/></button>
            </div>
          ))}
        </div>

        <div className="animate-fade-in-up delay-300" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
          <div className="glass-panel" style={{ padding: '3rem', borderRadius: '1.5rem', background: 'linear-gradient(135deg, var(--primary-dark), var(--primary-color))', color: 'white' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <Video size={32} />
              <h2 style={{ color: 'white', margin: 0 }}>Video Learning Hub</h2>
            </div>
            <p style={{ marginBottom: '2rem', opacity: 0.9, lineHeight: '1.7' }}>Missed a class? Want to revise? Access our extensive library of recorded lectures in stunning 4K, interactive 3D models, and smart notes anytime, anywhere.</p>
            <button className="btn-secondary" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.1)' }}>
              <PlayCircle size={18}/> Browse Catalog
            </button>
          </div>

          <div className="glass-panel" style={{ padding: '3rem', borderRadius: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <Users size={32} style={{ color: 'var(--secondary-color)' }} />
              <h2 style={{ margin: 0 }}>Flexible Batches</h2>
            </div>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.7' }}>We understand every student has a unique schedule. Choose from morning, evening, or weekend batches. Switch seamlessly between online and offline modes.</p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
              {['Morning Genesis (7 AM - 9 AM)', 'Evening Pinnacle (5 PM - 8 PM)', 'Weekend Intensive (Sat & Sun)'].map((batch, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-secondary)' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--primary-color)' }}></div>
                  {batch}
                </li>
              ))}
            </ul>
            <button className="btn-primary">View Full Schedule</button>
          </div>
        </div>
      </div>
    </div>
  );
}
