import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardCheck, BarChart3, Clock, Target, Calendar, Users, BookOpen, TrendingUp, Award } from 'lucide-react';
import './Pages.css';

const testTypes = [
  {
    title: 'Weekly Chapter Tests',
    description: 'Short, focused tests after every chapter to ensure concepts are locked in. Results shared within 24 hours with detailed error analysis.',
    icon: <ClipboardCheck size={24} />,
    iconClass: 'icon-teal',
    frequency: 'Every Week',
    duration: '45 Minutes',
    subjects: 'Per Subject',
  },
  {
    title: 'Monthly Mock Exams',
    description: 'Full-syllabus monthly assessments simulating the actual board exam environment. Includes OMR/answer sheet practice and time management training.',
    icon: <Calendar size={24} />,
    iconClass: 'icon-gold',
    frequency: 'Monthly',
    duration: '3 Hours',
    subjects: 'All Subjects',
  },
  {
    title: 'Board Simulation Tests',
    description: 'Exact replicas of board exam patterns with real invigilators, printed question papers, and strict timing. Detailed performance reports shared with parents.',
    icon: <Target size={24} />,
    iconClass: 'icon-purple',
    frequency: 'Quarterly',
    duration: '3 Hours',
    subjects: 'Full Board Pattern',
  },
  {
    title: 'Competitive Mock Tests',
    description: 'JEE/NEET pattern tests with negative marking, percentile ranking, and All-India comparison. Includes topic-wise and difficulty-wise breakdowns.',
    icon: <BarChart3 size={24} />,
    iconClass: 'icon-red',
    frequency: 'Bi-Weekly',
    duration: '3 Hours',
    subjects: 'JEE / NEET Pattern',
  },
];

const upcomingTests = [
  { day: '15', month: 'Jul', title: 'Class 12 Physics — Electrostatics Full Test', subjects: 'Physics', duration: '1.5 hrs' },
  { day: '18', month: 'Jul', title: 'NEET Mock Test #14 — Full Syllabus', subjects: 'PCB', duration: '3 hrs' },
  { day: '22', month: 'Jul', title: 'Class 10 Mathematics — Trigonometry & Circles', subjects: 'Maths', duration: '1 hr' },
  { day: '25', month: 'Jul', title: 'JEE Mains Mock #12 — Full Syllabus', subjects: 'PCM', duration: '3 hrs' },
  { day: '28', month: 'Jul', title: 'Class 11 Chemistry — Organic Basics', subjects: 'Chemistry', duration: '1 hr' },
];

export default function TestSeries() {
  return (
    <div className="animate-fade-in-up">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="page-badge">TEST SERIES</span>
          <h1 className="page-title">Practice Makes <span className="text-gradient">Perfect</span></h1>
          <p className="page-subtitle">
            A rigorous testing framework that mirrors real exams, identifies weak areas, and tracks your improvement week by week.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="page-section bg-alt">
        <div className="container">
          <div className="stats-bar">
            <div className="stat-item liquid-glass">
              <div className="stat-number">50+</div>
              <div className="stat-text">Tests Per Year</div>
            </div>
            <div className="stat-item liquid-glass">
              <div className="stat-number">10k+</div>
              <div className="stat-text">Questions Bank</div>
            </div>
            <div className="stat-item liquid-glass">
              <div className="stat-number">24hr</div>
              <div className="stat-text">Result Turnaround</div>
            </div>
            <div className="stat-item liquid-glass">
              <div className="stat-number">100%</div>
              <div className="stat-text">Detailed Analysis</div>
            </div>
          </div>
        </div>
      </section>

      {/* Test Types */}
      <section className="page-section bg-main">
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>Types of Tests</h2>
          <p className="section-subtitle">Multiple testing formats designed for different stages of your preparation.</p>
          <div className="cards-grid cards-grid-2">
            {testTypes.map((test, index) => (
              <div key={index} className="page-card liquid-glass">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  <div className={`card-icon ${test.iconClass}`}>{test.icon}</div>
                  <h3 style={{ marginBottom: 0 }}>{test.title}</h3>
                </div>
                <p>{test.description}</p>
                <div className="card-meta" style={{ marginTop: '1.25rem' }}>
                  <span className="meta-tag"><Clock size={14} /> {test.duration}</span>
                  <span className="meta-tag"><Calendar size={14} /> {test.frequency}</span>
                  <span className="meta-tag"><BookOpen size={14} /> {test.subjects}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="page-section bg-alt">
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>How It Works</h2>
          <p className="section-subtitle">A simple 3-step process from registration to performance analysis.</p>
          <div className="steps-row">
            <div className="step-card liquid-glass">
              <div className="step-num">1</div>
              <h4>Register & Schedule</h4>
              <p>Enroll in a course to get automatic access to all relevant tests. View your test calendar and prepare accordingly.</p>
            </div>
            <div className="step-card liquid-glass">
              <div className="step-num">2</div>
              <h4>Take the Test</h4>
              <p>Appear for the test at our center under exam conditions — timed, proctored, and on real answer sheets.</p>
            </div>
            <div className="step-card liquid-glass">
              <div className="step-num">3</div>
              <h4>Get Detailed Analysis</h4>
              <p>Receive a comprehensive report within 24 hours — topic-wise scores, accuracy stats, time analysis, and improvement tips.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Analytics Preview */}
      <section className="page-section bg-main">
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>Performance Analytics</h2>
          <p className="section-subtitle">Every test comes with deep performance insights to help you improve strategically.</p>
          <div className="analytics-preview liquid-glass">
            <h3 style={{ fontSize: '1.1rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>Sample Analysis Report</h3>
            <div className="analytics-row">
              <div className="analytics-metric">
                <div className="metric-circle high">
                  <span className="metric-value">87%</span>
                </div>
                <span className="metric-label">Overall Accuracy</span>
              </div>
              <div className="analytics-metric">
                <div className="metric-circle medium">
                  <span className="metric-value">72%</span>
                </div>
                <span className="metric-label">Time Efficiency</span>
              </div>
              <div className="analytics-metric">
                <div className="metric-circle high">
                  <span className="metric-value">94%</span>
                </div>
                <span className="metric-label">Strong Topics</span>
              </div>
              <div className="analytics-metric">
                <div className="metric-circle">
                  <span className="metric-value">3</span>
                </div>
                <span className="metric-label">Weak Areas Found</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Tests */}
      <section className="page-section bg-alt">
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>Upcoming Tests</h2>
          <p className="section-subtitle">Mark your calendar — here's what's coming up next.</p>
          <div className="schedule-list">
            {upcomingTests.map((test, index) => (
              <div key={index} className="schedule-item liquid-glass">
                <div className="schedule-date">
                  <span className="date-day">{test.day}</span>
                  <span className="date-month">{test.month}</span>
                </div>
                <div className="schedule-info">
                  <h4>{test.title}</h4>
                  <p>{test.subjects}</p>
                </div>
                <div className="schedule-meta">
                  <span><Clock size={14} /> {test.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="page-section bg-main">
        <div className="container">
          <div className="page-cta">
            <TrendingUp size={40} style={{ color: 'var(--primary-light)', marginBottom: '1rem' }} />
            <h2>Ready to test your preparation?</h2>
            <p>Enroll now to get access to our complete test series with detailed performance tracking.</p>
            <Link to="/contact" className="btn-primary">
              Enroll Now <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
