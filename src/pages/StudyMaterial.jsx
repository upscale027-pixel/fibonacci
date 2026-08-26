import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, BookOpen, ClipboardList, PenTool, FileCheck, Video, Download, Star, Filter } from 'lucide-react';
import './Pages.css';

const materialCategories = [
  {
    title: 'Chapter-wise Notes',
    description: 'Detailed, handwritten-quality notes for every chapter — summarized, highlighted, and exam-ready. Covers all key concepts, derivations, and solved examples.',
    icon: <FileText size={24} />,
    iconClass: 'icon-teal',
    count: '500+ Notes',
    subjects: ['Science', 'Maths', 'CS'],
  },
  {
    title: 'Formula Sheets',
    description: 'One-page formula compilations for quick revision before exams. Color-coded by topic with mnemonics and shortcut tricks included.',
    icon: <PenTool size={24} />,
    iconClass: 'icon-gold',
    count: '120+ Sheets',
    subjects: ['Science', 'Maths'],
  },
  {
    title: 'Previous Year Papers',
    description: 'Last 10 years of ICSE, CBSE, JEE, and NEET papers with detailed step-by-step solutions and marking scheme analysis.',
    icon: <ClipboardList size={24} />,
    iconClass: 'icon-purple',
    count: '200+ Papers',
    subjects: ['Science', 'Maths', 'CS'],
  },
  {
    title: 'Practice Worksheets',
    description: 'Topic-wise worksheets with graded difficulty levels — Basic, Intermediate, and Advanced. Perfect for daily practice and self-assessment.',
    icon: <BookOpen size={24} />,
    iconClass: 'icon-blue',
    count: '1000+ Questions',
    subjects: ['Science', 'Maths', 'CS'],
  },
  {
    title: 'Sample Papers',
    description: 'Board-pattern sample papers designed by our faculty based on the latest exam trends. Includes expected questions and high-weightage topics.',
    icon: <FileCheck size={24} />,
    iconClass: 'icon-green',
    count: '80+ Papers',
    subjects: ['Science', 'Maths', 'CS'],
  },
  {
    title: 'Video Solutions',
    description: 'Step-by-step video explanations for tricky problems, past-year questions, and frequently asked doubts. Accessible 24/7 on our learning portal.',
    icon: <Video size={24} />,
    iconClass: 'icon-red',
    count: '300+ Videos',
    subjects: ['Science', 'Maths', 'CS'],
  },
];

const filters = ['All', 'Science', 'Maths', 'CS'];

export default function StudyMaterial() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? materialCategories
    : materialCategories.filter((m) => m.subjects.includes(activeFilter));

  return (
    <div className="animate-fade-in-up">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="page-badge">STUDY MATERIAL</span>
          <h1 className="page-title">Comprehensive <span className="text-gradient">Study Resources</span></h1>
          <p className="page-subtitle">
            Everything a student needs to excel — from detailed notes to video solutions, all crafted by our expert faculty.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="page-section bg-alt">
        <div className="container">
          <div className="stats-bar">
            <div className="stat-item liquid-glass">
              <div className="stat-number">500+</div>
              <div className="stat-text">Chapter Notes</div>
            </div>
            <div className="stat-item liquid-glass">
              <div className="stat-number">200+</div>
              <div className="stat-text">Solved Papers</div>
            </div>
            <div className="stat-item liquid-glass">
              <div className="stat-number">1000+</div>
              <div className="stat-text">Practice Questions</div>
            </div>
            <div className="stat-item liquid-glass">
              <div className="stat-number">300+</div>
              <div className="stat-text">Video Solutions</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter + Materials Grid */}
      <section className="page-section bg-main">
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>Browse Materials</h2>
          <p className="section-subtitle">Filter by subject to find exactly what you need.</p>

          <div className="filter-tabs">
            {filters.map((f) => (
              <button
                key={f}
                className={`filter-tab ${activeFilter === f ? 'active' : ''}`}
                onClick={() => setActiveFilter(f)}
              >
                {f === 'All' && <Filter size={14} style={{ marginRight: '0.3rem' }} />}
                {f}
              </button>
            ))}
          </div>

          <div className="cards-grid cards-grid-3">
            {filtered.map((mat, index) => (
              <div key={index} className="page-card liquid-glass">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  <div className={`card-icon ${mat.iconClass}`}>{mat.icon}</div>
                  <div>
                    <h3 style={{ marginBottom: 0 }}>{mat.title}</h3>
                    <span style={{ fontSize: '0.8rem', color: 'var(--primary-color)', fontWeight: 600 }}>{mat.count}</span>
                  </div>
                </div>
                <p>{mat.description}</p>
                <div className="card-subjects" style={{ marginTop: '1rem' }}>
                  {mat.subjects.map((s, i) => (
                    <span key={i} className="subject-pill">{s}</span>
                  ))}
                </div>
                <button className="card-cta" style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)' }}>
                  <Download size={16} /> Download Sample
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Create Materials */}
      <section className="page-section bg-alt">
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>How Our Materials Are Created</h2>
          <p className="section-subtitle">A rigorous, multi-step process ensures every resource is accurate and exam-relevant.</p>
          <div className="steps-row">
            <div className="step-card liquid-glass">
              <div className="step-num">1</div>
              <h4>Expert Authoring</h4>
              <p>Our senior faculty members with 10+ years of experience write every note and solution from scratch.</p>
            </div>
            <div className="step-card liquid-glass">
              <div className="step-num">2</div>
              <h4>Peer Review</h4>
              <p>Each piece of content is reviewed by at least two other subject experts for accuracy and completeness.</p>
            </div>
            <div className="step-card liquid-glass">
              <div className="step-num">3</div>
              <h4>Student Testing</h4>
              <p>Materials are beta-tested with real students for clarity, difficulty calibration, and pedagogical effectiveness.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Student Testimonial */}
      <section className="page-section bg-main">
        <div className="container">
          <div className="highlight-box liquid-glass">
            <div className="highlight-icon">
              <Star size={32} />
            </div>
            <div className="highlight-content">
              <h3>"The notes alone were enough to score 95%"</h3>
              <p>
                "I relied heavily on Fibonacci's chapter notes and formula sheets during my Class 12 boards. They were so well-organized
                that I barely needed any other textbook. The practice worksheets helped me identify weak areas weeks before the exam."
              </p>
              <p style={{ fontWeight: 600, color: 'var(--primary-dark)', marginTop: '0.75rem', fontSize: '0.9rem' }}>
                — Sneha Roy, Class 12 ICSE, scored 96.4%
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="page-section bg-alt">
        <div className="container">
          <div className="page-cta">
            <h2>Want full access to all materials?</h2>
            <p>Enroll in any of our courses to get unlimited access to the complete study material library.</p>
            <Link to="/courses" className="btn-primary">
              View Courses <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
