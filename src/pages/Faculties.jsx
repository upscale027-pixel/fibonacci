import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, BookOpen, Users, GraduationCap, Star, Briefcase, Heart } from 'lucide-react';
import './Pages.css';

const facultyMembers = [
  {
    name: 'Dr. Sanjay Mukherjee',
    subject: 'Physics',
    subjectColor: 'rgba(17, 143, 149, 0.12)',
    subjectTextColor: '#118F95',
    qualification: 'Ph.D. Physics, IIT Kharagpur',
    experience: '18 Years Experience',
    bio: 'Former professor at Jadavpur University. Specializes in Mechanics and Electrodynamics. Known for making complex derivations intuitive through real-world analogies.',
    avatar: 'SM',
    gradient: 'linear-gradient(135deg, #118F95, #25B0B8)',
  },
  {
    name: 'Prof. Rina Chatterjee',
    subject: 'Chemistry',
    subjectColor: 'rgba(235, 174, 52, 0.12)',
    subjectTextColor: '#c9940a',
    qualification: 'M.Sc. Chemistry, Presidency University',
    experience: '14 Years Experience',
    bio: 'Expert in Organic Chemistry and Physical Chemistry. Has trained 2000+ students for board and competitive exams. Her flowchart-based teaching method is legendary among students.',
    avatar: 'RC',
    gradient: 'linear-gradient(135deg, #EBAE34, #F2C94C)',
  },
  {
    name: 'Mr. Arjun Bose',
    subject: 'Mathematics',
    subjectColor: 'rgba(59, 130, 246, 0.12)',
    subjectTextColor: '#3B82F6',
    qualification: 'M.Sc. Mathematics, ISI Kolkata',
    experience: '12 Years Experience',
    bio: 'ISI alumnus with deep expertise in Calculus, Algebra, and Probability. His structured problem-solving approach has helped hundreds crack JEE Advanced.',
    avatar: 'AB',
    gradient: 'linear-gradient(135deg, #3B82F6, #60A5FA)',
  },
  {
    name: 'Dr. Priya Dasgupta',
    subject: 'Biology',
    subjectColor: 'rgba(34, 197, 94, 0.12)',
    subjectTextColor: '#22C55E',
    qualification: 'Ph.D. Botany, University of Calcutta',
    experience: '15 Years Experience',
    bio: 'NEET preparation specialist with a track record of producing top-100 rankers. Makes Botany and Zoology come alive with diagram-heavy, visual teaching.',
    avatar: 'PD',
    gradient: 'linear-gradient(135deg, #22C55E, #4ADE80)',
  },
  {
    name: 'Mr. Debashis Sen',
    subject: 'Computer Science',
    subjectColor: 'rgba(139, 92, 246, 0.12)',
    subjectTextColor: '#8B5CF6',
    qualification: 'B.Tech CSE, NIT Durgapur',
    experience: '10 Years Experience',
    bio: 'Software engineer turned educator. Teaches Java, Python, and Data Structures with a project-based approach. Students love his live-coding sessions and hackathon mentoring.',
    avatar: 'DS',
    gradient: 'linear-gradient(135deg, #8B5CF6, #A78BFA)',
  },
  {
    name: 'Mrs. Anita Ghosh',
    subject: 'Mathematics',
    subjectColor: 'rgba(59, 130, 246, 0.12)',
    subjectTextColor: '#3B82F6',
    qualification: 'M.Sc. Applied Mathematics, Calcutta University',
    experience: '16 Years Experience',
    bio: 'Veteran educator specializing in Class 9-10 foundation mathematics. Her patience and step-by-step approach turns math-phobic students into confident problem solvers.',
    avatar: 'AG',
    gradient: 'linear-gradient(135deg, #F472B6, #EC4899)',
  },
];

const highlights = [
  {
    icon: <GraduationCap size={28} />,
    title: 'IIT, NIT & ISI Alumni',
    description: 'Our faculty comes from India\'s most prestigious institutions, bringing academic rigor and first-hand competitive exam experience.',
  },
  {
    icon: <Award size={28} />,
    title: '12+ Years Avg. Experience',
    description: 'Every faculty member has over a decade of teaching experience with a proven track record of producing top scorers consistently.',
  },
  {
    icon: <Heart size={28} />,
    title: 'Student-First Approach',
    description: 'Beyond teaching, our faculty acts as mentors — tracking individual progress, resolving doubts patiently, and providing emotional support during exam season.',
  },
];

export default function Faculties() {
  return (
    <div className="animate-fade-in-up">
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="page-badge">OUR FACULTY</span>
          <h1 className="page-title">Meet the <span className="text-gradient">Experts</span></h1>
          <p className="page-subtitle">
            Passionate educators with decades of experience, dedicated to unlocking every student's potential.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="page-section bg-alt">
        <div className="container">
          <div className="stats-bar">
            <div className="stat-item liquid-glass">
              <div className="stat-number">6+</div>
              <div className="stat-text">Expert Faculty</div>
            </div>
            <div className="stat-item liquid-glass">
              <div className="stat-number">12+</div>
              <div className="stat-text">Avg. Years Exp.</div>
            </div>
            <div className="stat-item liquid-glass">
              <div className="stat-number">5000+</div>
              <div className="stat-text">Students Trained</div>
            </div>
            <div className="stat-item liquid-glass">
              <div className="stat-number">100%</div>
              <div className="stat-text">Dedicated Mentors</div>
            </div>
          </div>
        </div>
      </section>

      {/* Faculty Grid */}
      <section className="page-section bg-main">
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>Our Faculty Members</h2>
          <p className="section-subtitle">The brilliant minds behind Fibonacci's success.</p>
          <div className="cards-grid cards-grid-3">
            {facultyMembers.map((faculty, index) => (
              <div key={index} className="faculty-card liquid-glass">
                <div className="faculty-avatar" style={{ background: faculty.gradient }}>
                  {faculty.avatar}
                  <span className="online-dot"></span>
                </div>
                <h3>{faculty.name}</h3>
                <span
                  className="faculty-subject"
                  style={{ background: faculty.subjectColor, color: faculty.subjectTextColor }}
                >
                  {faculty.subject}
                </span>
                <p className="faculty-qualification">{faculty.qualification}</p>
                <p className="faculty-exp">
                  <Star size={14} style={{ verticalAlign: 'middle', marginRight: '0.3rem', color: '#EBAE34' }} />
                  {faculty.experience}
                </p>
                <p className="faculty-bio">{faculty.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Our Faculty */}
      <section className="page-section bg-alt">
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>Why Our Faculty Stands Out</h2>
          <p className="section-subtitle">What makes learning at Fibonacci different from any other institute.</p>
          <div className="steps-row">
            {highlights.map((h, i) => (
              <div key={i} className="step-card liquid-glass">
                <div className="step-num" style={{ background: 'none', border: '2px solid var(--primary-light)', color: 'var(--primary-color)' }}>
                  {h.icon}
                </div>
                <h4>{h.title}</h4>
                <p>{h.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Our Team CTA */}
      <section className="page-section bg-main">
        <div className="container">
          <div className="page-cta">
            <Briefcase size={40} style={{ color: 'var(--primary-light)', marginBottom: '1rem' }} />
            <h2>Are you an educator? Join our team!</h2>
            <p>We're always looking for passionate teachers who can inspire the next generation of achievers.</p>
            <Link to="/contact" className="btn-primary">
              Apply Now <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
