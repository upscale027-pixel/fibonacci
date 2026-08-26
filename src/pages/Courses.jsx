import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, FlaskConical, Calculator, Monitor, Stethoscope, Atom, Clock, Users, GraduationCap, Check, X, HelpCircle } from 'lucide-react';
import './Pages.css';

const coursesData = [
  {
    title: 'Class 9–10 ICSE Foundation',
    badge: 'Foundation',
    badgeClass: 'badge-foundation',
    subjects: ['Physics', 'Chemistry', 'Biology', 'Mathematics', 'Computer Science'],
    duration: '1 Year',
    batchSize: '15 Students',
    timing: 'Mon–Fri, 4–6 PM',
    description: 'A strong foundation program tailored for ICSE students covering all core science and math subjects with emphasis on conceptual clarity and exam technique.',
    icon: <BookOpen size={24} />,
    iconClass: 'icon-teal',
  },
  {
    title: 'Class 9–10 CBSE Foundation',
    badge: 'Foundation',
    badgeClass: 'badge-foundation',
    subjects: ['Physics', 'Chemistry', 'Biology', 'Mathematics', 'Computer Science'],
    duration: '1 Year',
    batchSize: '15 Students',
    timing: 'Mon–Fri, 6–8 PM',
    description: 'CBSE-aligned course with NCERT-focused approach, regular chapter tests, and hands-on problem solving for building a rock-solid academic base.',
    icon: <BookOpen size={24} />,
    iconClass: 'icon-blue',
  },
  {
    title: 'Class 11–12 Science (PCM)',
    badge: 'Senior Secondary',
    badgeClass: 'badge-senior',
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
    duration: '2 Years',
    batchSize: '12 Students',
    timing: 'Mon–Sat, 5–8 PM',
    description: 'Advanced science program for engineering aspirants. Covers board syllabus with integrated JEE-level problem solving and weekly mock tests.',
    icon: <Calculator size={24} />,
    iconClass: 'icon-gold',
  },
  {
    title: 'Class 11–12 Science (PCB)',
    badge: 'Senior Secondary',
    badgeClass: 'badge-senior',
    subjects: ['Physics', 'Chemistry', 'Biology'],
    duration: '2 Years',
    batchSize: '12 Students',
    timing: 'Mon–Sat, 5–8 PM',
    description: 'Designed for medical aspirants, this program builds deep understanding in Biology, Physics, and Chemistry with NEET-pattern practice from Day 1.',
    icon: <Stethoscope size={24} />,
    iconClass: 'icon-red',
  },
  {
    title: 'JEE Mains + Advanced',
    badge: 'Competitive',
    badgeClass: 'badge-competitive',
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
    duration: '2 Years',
    batchSize: '10 Students',
    timing: 'Mon–Sat, 3–7 PM',
    description: 'Intensive coaching for JEE with 1000+ problems solved, 50+ full-length mock tests, doubt-clearing marathons, and rank-improvement strategies.',
    icon: <Atom size={24} />,
    iconClass: 'icon-purple',
  },
  {
    title: 'NEET UG Preparation',
    badge: 'Competitive',
    badgeClass: 'badge-competitive',
    subjects: ['Physics', 'Chemistry', 'Biology'],
    duration: '2 Years',
    batchSize: '10 Students',
    timing: 'Mon–Sat, 3–7 PM',
    description: 'Complete NEET preparation with NCERT mastery, advanced Biology modules, previous-year analysis, and AI-driven performance tracking.',
    icon: <Stethoscope size={24} />,
    iconClass: 'icon-red',
  },
  {
    title: 'Board Exam Crash Course',
    badge: 'Crash Course',
    badgeClass: 'badge-crash',
    subjects: ['All Subjects'],
    duration: '3 Months',
    batchSize: '15 Students',
    timing: 'Daily, 9 AM–1 PM',
    description: 'Last-minute intensive revision covering entire syllabus, important questions, paper-solving techniques, and exam-day strategies for Class 10 & 12 boards.',
    icon: <Clock size={24} />,
    iconClass: 'icon-gold',
  },
  {
    title: 'Dropper Batch (JEE/NEET)',
    badge: 'Competitive',
    badgeClass: 'badge-competitive',
    subjects: ['Physics', 'Chemistry', 'Maths/Biology'],
    duration: '1 Year',
    batchSize: '8 Students',
    timing: 'Mon–Sat, 9 AM–3 PM',
    description: 'Dedicated full-day program for students re-attempting JEE or NEET. Personalized mentoring, intensive test series, and strategy sessions included.',
    icon: <GraduationCap size={24} />,
    iconClass: 'icon-teal',
  },
];

const comparisonFeatures = [
  { feature: 'Comprehensive Study Material', foundation: true, senior: true, competitive: true, crash: true },
  { feature: 'Weekly Mock Tests', foundation: true, senior: true, competitive: true, crash: true },
  { feature: 'Doubt Clearing Sessions', foundation: true, senior: true, competitive: true, crash: true },
  { feature: 'Parent-Teacher Meetings', foundation: true, senior: true, competitive: true, crash: false },
  { feature: 'Personalized Mentoring', foundation: false, senior: true, competitive: true, crash: false },
  { feature: 'AI Performance Analytics', foundation: false, senior: false, competitive: true, crash: false },
  { feature: 'Previous Year Deep Analysis', foundation: false, senior: true, competitive: true, crash: true },
  { feature: 'Board + Competitive Integrated', foundation: false, senior: false, competitive: true, crash: false },
];

export default function Courses() {
  return (
    <div className="animate-fade-in-up">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="page-badge">COURSES</span>
          <h1 className="page-title">Our <span className="text-gradient">Course</span> Offerings</h1>
          <p className="page-subtitle">
            From board preparation to competitive exam coaching — structured, result-oriented courses designed by experienced educators.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="page-section bg-alt">
        <div className="container">
          <div className="stats-bar">
            <div className="stat-item liquid-glass">
              <div className="stat-number">8+</div>
              <div className="stat-text">Course Programs</div>
            </div>
            <div className="stat-item liquid-glass">
              <div className="stat-number">15</div>
              <div className="stat-text">Max Batch Size</div>
            </div>
            <div className="stat-item liquid-glass">
              <div className="stat-number">98%</div>
              <div className="stat-text">Pass Rate</div>
            </div>
            <div className="stat-item liquid-glass">
              <div className="stat-number">5+</div>
              <div className="stat-text">Subjects Covered</div>
            </div>
          </div>
        </div>
      </section>

      {/* All Courses */}
      <section className="page-section bg-main">
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>All Courses</h2>
          <p className="section-subtitle">Choose the program that fits your academic goals.</p>
          <div className="cards-grid">
            {coursesData.map((course, index) => (
              <div key={index} className="page-card liquid-glass">
                <span className={`card-badge ${course.badgeClass}`}>{course.badge}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
                  <div className={`card-icon ${course.iconClass}`}>{course.icon}</div>
                  <h3 style={{ marginBottom: 0 }}>{course.title}</h3>
                </div>
                <p>{course.description}</p>
                <div className="card-subjects">
                  {course.subjects.map((subj, i) => (
                    <span key={i} className="subject-pill">{subj}</span>
                  ))}
                </div>
                <div className="card-meta">
                  <span className="meta-tag"><Clock size={14} /> {course.duration}</span>
                  <span className="meta-tag"><Users size={14} /> {course.batchSize}</span>
                  <span className="meta-tag"><BookOpen size={14} /> {course.timing}</span>
                </div>
                <Link to="/contact" className="card-cta">
                  Enquire Now <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="page-section bg-alt">
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>Compare Course Features</h2>
          <p className="section-subtitle">See what's included in each program at a glance.</p>
          <div className="comparison-wrapper liquid-glass" style={{ padding: '0', overflow: 'auto', borderRadius: 'var(--border-radius-lg)' }}>
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Foundation</th>
                  <th>Senior Sec.</th>
                  <th>Competitive</th>
                  <th>Crash Course</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((row, i) => (
                  <tr key={i}>
                    <td>{row.feature}</td>
                    <td>{row.foundation ? <Check size={18} className="check-icon" /> : <X size={18} className="cross-icon" />}</td>
                    <td>{row.senior ? <Check size={18} className="check-icon" /> : <X size={18} className="cross-icon" />}</td>
                    <td>{row.competitive ? <Check size={18} className="check-icon" /> : <X size={18} className="cross-icon" />}</td>
                    <td>{row.crash ? <Check size={18} className="check-icon" /> : <X size={18} className="cross-icon" />}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="page-section bg-main">
        <div className="container">
          <div className="page-cta">
            <HelpCircle size={40} style={{ color: 'var(--primary-light)', marginBottom: '1rem' }} />
            <h2>Can't decide which course is right?</h2>
            <p>Our academic counselors will help you pick the perfect program based on your goals and current level.</p>
            <Link to="/contact" className="btn-primary">
              Get Free Counselling <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
