import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Trophy, Star, TrendingUp, Award, Target, Medal } from 'lucide-react';
import './Pages.css';

const boardToppers = [
  { name: 'Ananya Sharma', class: 'Class 12', board: 'ICSE', percentage: '97.2%', year: '2025' },
  { name: 'Rohit Das', class: 'Class 12', board: 'CBSE', percentage: '96.8%', year: '2025' },
  { name: 'Priya Mukherjee', class: 'Class 10', board: 'ICSE', percentage: '95.4%', year: '2025' },
  { name: 'Arjun Banerjee', class: 'Class 12', board: 'CBSE', percentage: '95.0%', year: '2025' },
  { name: 'Srishti Ghosh', class: 'Class 10', board: 'CBSE', percentage: '94.8%', year: '2025' },
  { name: 'Debanjan Saha', class: 'Class 12', board: 'ICSE', percentage: '94.5%', year: '2025' },
  { name: 'Tanisha Pal', class: 'Class 10', board: 'ICSE', percentage: '94.2%', year: '2024' },
  { name: 'Aman Roy', class: 'Class 12', board: 'CBSE', percentage: '93.8%', year: '2024' },
];

const competitiveResults = [
  { name: 'Rohit Das', exam: 'JEE Mains', rank: 'AIR 342', percentile: '99.87', year: '2025' },
  { name: 'Sourav Pal', exam: 'JEE Advanced', rank: 'AIR 1,245', percentile: '99.5', year: '2025' },
  { name: 'Ananya Sharma', exam: 'NEET UG', rank: 'AIR 189', percentile: '99.92', year: '2025' },
  { name: 'Deepika Sen', exam: 'NEET UG', rank: 'AIR 523', percentile: '99.78', year: '2025' },
  { name: 'Amit Basu', exam: 'JEE Mains', rank: 'AIR 1,890', percentile: '99.2', year: '2024' },
  { name: 'Riya Chakraborty', exam: 'NEET UG', rank: 'AIR 867', percentile: '99.6', year: '2024' },
];

const yearlyResults = [
  { year: '2022', above90: 68, above95: 22 },
  { year: '2023', above90: 75, above95: 28 },
  { year: '2024', above90: 82, above95: 35 },
  { year: '2025', above90: 91, above95: 42 },
];

const successStories = [
  {
    name: 'Rohit Das',
    achievement: 'JEE Mains AIR 342',
    quote: '"When I joined Fibonacci in Class 11, I could barely solve HC Verma. Two years later, I cracked JEE Mains with AIR 342. The faculty didn\'t just teach me Physics — they taught me how to think like a problem solver."',
    avatar: 'RD',
    gradient: 'linear-gradient(135deg, #EBAE34, #F2C94C)',
  },
  {
    name: 'Ananya Sharma',
    achievement: 'NEET AIR 189',
    quote: '"Biology was always my passion, but I struggled with Physics. Dr. Mukherjee\'s approach changed everything. His daily doubt sessions and Fibonacci\'s test series gave me the confidence to score AIR 189 in NEET."',
    avatar: 'AS',
    gradient: 'linear-gradient(135deg, #118F95, #25B0B8)',
  },
  {
    name: 'Priya Mukherjee',
    achievement: '95.4% in ICSE Class 10',
    quote: '"I was an average student before joining Fibonacci. The structured study plan, amazing notes, and constant encouragement from my teachers helped me score 95.4% in my boards. I owe my success to this institute."',
    avatar: 'PM',
    gradient: 'linear-gradient(135deg, #8B5CF6, #A78BFA)',
  },
];

export default function Achievements() {
  return (
    <div className="animate-fade-in-up">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="page-badge">ACHIEVEMENTS</span>
          <h1 className="page-title">Our Students' <span className="text-gradient">Achievements</span></h1>
          <p className="page-subtitle">
            Year after year, Fibonacci students set benchmarks in board exams and competitive examinations across India.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="page-section bg-alt">
        <div className="container">
          <div className="stats-bar">
            <div className="stat-item liquid-glass">
              <div className="stat-number">42+</div>
              <div className="stat-text">Board Toppers (95%+)</div>
            </div>
            <div className="stat-item liquid-glass">
              <div className="stat-number">15+</div>
              <div className="stat-text">JEE Qualifiers</div>
            </div>
            <div className="stat-item liquid-glass">
              <div className="stat-number">12+</div>
              <div className="stat-text">NEET Qualifiers</div>
            </div>
            <div className="stat-item liquid-glass">
              <div className="stat-number">91%</div>
              <div className="stat-text">Students Scored 90%+</div>
            </div>
          </div>
        </div>
      </section>

      {/* Board Results */}
      <section className="page-section bg-main">
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>
            <Trophy size={28} style={{ verticalAlign: 'middle', marginRight: '0.5rem', color: '#EBAE34' }} />
            Board Exam Toppers
          </h2>
          <p className="section-subtitle">Our top performers in ICSE and CBSE board examinations.</p>
          <div className="comparison-wrapper liquid-glass" style={{ padding: 0, overflow: 'auto', borderRadius: 'var(--border-radius-lg)' }}>
            <table className="results-table">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Class</th>
                  <th>Board</th>
                  <th>Percentage</th>
                  <th>Year</th>
                </tr>
              </thead>
              <tbody>
                {boardToppers.map((s, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 600 }}>{s.name}</td>
                    <td>{s.class}</td>
                    <td>{s.board}</td>
                    <td className="score-highlight">{s.percentage}</td>
                    <td>{s.year}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Competitive Results */}
      <section className="page-section bg-alt">
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>
            <Target size={28} style={{ verticalAlign: 'middle', marginRight: '0.5rem', color: 'var(--primary-color)' }} />
            Competitive Exam Results
          </h2>
          <p className="section-subtitle">Fibonacci students cracking India's toughest exams with top ranks.</p>
          <div className="comparison-wrapper liquid-glass" style={{ padding: 0, overflow: 'auto', borderRadius: 'var(--border-radius-lg)' }}>
            <table className="results-table">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Exam</th>
                  <th>Rank</th>
                  <th>Percentile</th>
                  <th>Year</th>
                </tr>
              </thead>
              <tbody>
                {competitiveResults.map((s, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 600 }}>{s.name}</td>
                    <td>{s.exam}</td>
                    <td className="score-highlight">{s.rank}</td>
                    <td>{s.percentile}%</td>
                    <td>{s.year}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Year over Year Progress */}
      <section className="page-section bg-main">
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>
            <TrendingUp size={28} style={{ verticalAlign: 'middle', marginRight: '0.5rem', color: '#22C55E' }} />
            Year-over-Year Growth
          </h2>
          <p className="section-subtitle">Our results are getting better every year — and the numbers prove it.</p>
          <div className="liquid-glass" style={{ padding: '2.5rem', borderRadius: 'var(--border-radius-lg)', marginTop: '2rem' }}>
            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Students Scoring 90%+ in Board Exams</h4>
              {yearlyResults.map((yr, i) => (
                <div key={i} className="progress-row">
                  <span className="progress-label">{yr.year}</span>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${yr.above90}%` }}>
                      {yr.above90}%
                    </div>
                  </div>
                  <span className="progress-value">{yr.above90}%</span>
                </div>
              ))}
            </div>
            <div>
              <h4 style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Students Scoring 95%+ in Board Exams</h4>
              {yearlyResults.map((yr, i) => (
                <div key={i} className="progress-row">
                  <span className="progress-label">{yr.year}</span>
                  <div className="progress-track">
                    <div className="progress-fill gold" style={{ width: `${yr.above95}%` }}>
                      {yr.above95}%
                    </div>
                  </div>
                  <span className="progress-value">{yr.above95}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="page-section bg-alt">
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>
            <Star size={28} style={{ verticalAlign: 'middle', marginRight: '0.5rem', color: '#EBAE34' }} />
            Success Stories
          </h2>
          <p className="section-subtitle">In their own words — hear from students who achieved the extraordinary.</p>
          <div className="cards-grid cards-grid-3" style={{ marginTop: '2rem' }}>
            {successStories.map((story, index) => (
              <div key={index} className="page-card liquid-glass" style={{ textAlign: 'center' }}>
                <div
                  style={{
                    width: '70px', height: '70px', borderRadius: '50%', background: story.gradient,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem',
                    fontSize: '1.5rem', fontWeight: 800, color: 'white', fontFamily: 'var(--font-heading)',
                  }}
                >
                  {story.avatar}
                </div>
                <h3 style={{ marginBottom: '0.25rem' }}>{story.name}</h3>
                <span style={{ display: 'inline-block', padding: '0.2rem 0.7rem', borderRadius: 'var(--border-radius-full)', background: 'rgba(17, 143, 149, 0.1)', color: 'var(--primary-color)', fontSize: '0.8rem', fontWeight: 600, marginBottom: '1rem' }}>
                  {story.achievement}
                </span>
                <p style={{ fontStyle: 'italic', lineHeight: 1.7 }}>{story.quote}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="page-section bg-main">
        <div className="container">
          <div className="page-cta">
            <Medal size={40} style={{ color: 'var(--secondary-color)', marginBottom: '1rem' }} />
            <h2>Your success story is next!</h2>
            <p>Join Fibonacci Institute and become part of our growing legacy of achievers.</p>
            <Link to="/contact" className="btn-primary">
              Start Your Journey <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
