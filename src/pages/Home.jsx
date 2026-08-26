import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Users, Trophy, ChevronRight, Play, MapPin, ChevronDown, Phone, ExternalLink, FlaskConical, Calculator, Monitor, Stethoscope, Atom, MessageCircle, ClipboardCheck, UserPlus, GraduationCap, Star, HelpCircle } from 'lucide-react';
import ShapeGrid from '../components/ShapeGrid';
import './Home.css';

/* ——— Scroll Reveal Hook ——— */
const useScrollReveal = () => {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    const el = ref.current;
    if (el) {
      const targets = el.querySelectorAll('.reveal');
      targets.forEach((t) => observer.observe(t));
    }

    return () => observer.disconnect();
  }, []);

  return ref;
};

/* ——— Quotes Data ——— */
const quotes = [
  { text: '"Education is not the learning of facts, but the training of the mind to think."', author: 'Albert Einstein' },
  { text: '"The beautiful thing about learning is that nobody can take it away from you."', author: 'B.B. King' },
  { text: '"An investment in knowledge pays the best interest."', author: 'Benjamin Franklin' },
  { text: '"The roots of education are bitter, but the fruit is sweet."', author: 'Aristotle' },
  { text: '"Live as if you were to die tomorrow. Learn as if you were to live forever."', author: 'Mahatma Gandhi' },
];

/* ——— FAQ Data ——— */
const faqData = [
  {
    question: 'What is the admission process?',
    answer: 'Our admission process is simple — fill out the online enquiry form or visit our center. A counsellor will schedule an assessment test to evaluate the student\'s current level, followed by a one-on-one session to discuss the right batch. Once confirmed, we finalize enrollment and share the class schedule.',
  },
  {
    question: 'Do you provide study materials?',
    answer: 'Yes! Every enrolled student receives comprehensive study materials curated by our expert faculty. This includes chapter-wise notes, previous year solved papers, formula sheets, and weekly practice worksheets — all aligned to the latest ICSE/CBSE syllabus.',
  },
  {
    question: 'How are the mock tests conducted?',
    answer: 'Mock tests are conducted fortnightly in a simulated exam environment at our centers. They mirror the actual board/competitive exam pattern in terms of duration, marking scheme, and difficulty. Detailed performance reports are shared with students and parents within 48 hours.',
  },
  {
    question: 'What is the batch size?',
    answer: 'We maintain a maximum batch size of 15 students to ensure personalized attention. This allows our faculty to address individual doubts, track progress closely, and provide one-on-one mentoring when needed.',
  },
  {
    question: 'Do you offer online classes as well?',
    answer: 'Yes, we offer hybrid learning. Students can attend live online sessions via our platform if they are unable to attend in person. All sessions are recorded and available for revision. However, we strongly recommend in-center learning for the best experience.',
  },
  {
    question: 'What subjects do you cover for competitive exams?',
    answer: 'For NEET, we cover Physics, Chemistry, and Biology. For JEE, we cover Physics, Chemistry, and Mathematics. Our competitive batch runs parallel with board preparation, so students don\'t have to choose one over the other.',
  },
];

/* ——— Testimonials Data ——— */
const testimonials = [
  {
    name: 'Ananya Sharma',
    class: 'Class 12 ICSE — Science',
    score: '97.2%',
    rating: 5,
    text: 'Fibonacci Institute completely transformed my approach to Physics and Chemistry. The faculty made complex concepts feel intuitive, and the mock tests prepared me brilliantly for the boards.',
    avatar: 'A',
    avatarClass: 'avatar-1',
  },
  {
    name: 'Rohit Das',
    class: 'Class 12 CBSE — JEE',
    score: '96.8%',
    rating: 5,
    text: 'I was struggling with Mathematics until I joined here. The problem-solving techniques they taught helped me crack JEE Mains with a top percentile. Truly grateful to the entire team.',
    avatar: 'R',
    avatarClass: 'avatar-2',
  },
  {
    name: 'Priya Mukherjee',
    class: 'Class 10 ICSE',
    score: '95.4%',
    rating: 5,
    text: 'The personal attention I received here is unmatched. My teachers knew exactly where I was weak and helped me improve steadily. My parents are incredibly happy with my results!',
    avatar: 'P',
    avatarClass: 'avatar-3',
  },
];

/* ——— Process Steps Data ——— */
const processSteps = [
  { icon: MessageCircle, number: 'Step 1', title: 'Enquire', desc: 'Reach out to us online or visit a center for a free counselling session.' },
  { icon: ClipboardCheck, number: 'Step 2', title: 'Assessment', desc: 'Take a diagnostic test so we understand your strengths and gaps.' },
  { icon: UserPlus, number: 'Step 3', title: 'Enroll', desc: 'Choose the right batch and complete a hassle-free enrollment.' },
  { icon: GraduationCap, number: 'Step 4', title: 'Excel', desc: 'Start learning with expert guidance and achieve your academic goals.' },
];

const Home = () => {
  const pageRef = useScrollReveal();

  /* Quotes Carousel State */
  const [activeQuote, setActiveQuote] = useState(0);
  const quoteTimerRef = useRef(null);

  const startQuoteTimer = useCallback(() => {
    if (quoteTimerRef.current) clearInterval(quoteTimerRef.current);
    quoteTimerRef.current = setInterval(() => {
      setActiveQuote((prev) => (prev + 1) % quotes.length);
    }, 5000);
  }, []);

  useEffect(() => {
    startQuoteTimer();
    return () => clearInterval(quoteTimerRef.current);
  }, [startQuoteTimer]);

  const handleDotClick = (index) => {
    setActiveQuote(index);
    startQuoteTimer();
  };

  /* FAQ Accordion State */
  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="home-page" ref={pageRef}>
      {/* Ambient Background Blobs */}
      <div className="ambient-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Hero Section */}
      <section className="hero-section">
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
          <ShapeGrid 
            speed={0.5} 
            squareSize={50}
            direction='diagonal'
            borderColor='rgba(17, 143, 149, 0.2)'
            hoverFillColor='rgba(235, 174, 52, 0.4)'
            shape='hexagon'
            hoverTrailAmount={5} 
          />
        </div>
        <div className="hero-overlay"></div>
        <div className="container hero-container">
          <div className="hero-content animate-fade-in-up">
            <div className="hero-badge delay-100">
              <span className="badge-text">Admissions Open for Classes 9-12</span>
            </div>
            <h1 className="hero-title delay-200">
              Excel in <span className="text-gradient">ICSE & CBSE</span> <br />
              Board Exams
            </h1>
            <p className="hero-subtitle delay-300">
              Expert tuitions for classes 9 to 12. Empowering students with deep conceptual clarity and exam-focused preparation.
            </p>
            <div className="hero-actions delay-300">
              <Link to="/admissions" className="btn-primary">
                Enroll Now <ArrowRight size={18} />
              </Link>
              <Link to="/about" className="btn-secondary">
                <Play size={18} />Watch Video
              </Link>
            </div>
          </div>
          
          <div className="hero-stats delay-300">
            <div className="stat-card liquid-glass">
              <h3 className="stat-value">98%</h3>
              <p className="stat-label">Placement Rate</p>
            </div>
            <div className="stat-card liquid-glass">
              <h3 className="stat-value">50+</h3>
              <p className="stat-label">Programs</p>
            </div>
            <div className="stat-card liquid-glass">
              <h3 className="stat-value">12k+</h3>
              <p className="stat-label">Students</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="highlights-section section-padding">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title reveal">Why Fibonacci Institute?</h2>
            <p className="section-subtitle reveal reveal-delay-1">We provide an ecosystem of growth and focused learning that prepares students for board exams and competitive success.</p>
          </div>

          <div className="highlights-grid">
            <div className="highlight-card reveal reveal-delay-1">
              <div className="icon-wrapper">
                <BookOpen size={32} />
              </div>
              <h3>Board-Focused Curriculum</h3>
              <p>Strict adherence to latest ICSE and CBSE syllabi with comprehensive study materials.</p>
            </div>
            
            <div className="highlight-card reveal reveal-delay-2">
              <div className="icon-wrapper">
                <Users size={32} />
              </div>
              <h3>Expert Tutors</h3>
              <p>Learn from highly experienced faculty specialized in classes 9-12 subjects.</p>
            </div>

            <div className="highlight-card reveal reveal-delay-3">
              <div className="icon-wrapper">
                <Trophy size={32} />
              </div>
              <h3>Proven Results</h3>
              <p>Consistent track record of 90%+ scorers in board examinations year after year.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="programs-section section-padding">
        <div className="container">
          <div className="section-header-flex">
            <div>
              <h2 className="section-title reveal" style={{ textAlign: 'left', marginBottom: '0.5rem' }}>Our Batches</h2>
              <p className="section-subtitle reveal reveal-delay-1" style={{ textAlign: 'left', marginLeft: '0', maxWidth: '500px' }}>Specialized tuition batches for high school and senior secondary students.</p>
            </div>
            <Link to="/academics" className="view-all-link">
              View All Batches <ChevronRight size={20} />
            </Link>
          </div>

          <div className="programs-grid">
            {[
              { title: 'Class 9 & 10 (ICSE/CBSE)', category: 'Foundation', image: 'https://images.unsplash.com/photo-1427504494785-319ce5156695?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
              { title: 'Class 11 & 12 Science', category: 'Senior Secondary', image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
              { title: 'Class 11 & 12 Commerce', category: 'Senior Secondary', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }
            ].map((program, index) => (
              <div key={index} className={`program-card reveal reveal-delay-${index + 1}`}>
                <div className="program-image" style={{ backgroundImage: `url(${program.image})` }}>
                  <div className="program-category">{program.category}</div>
                </div>
                <div className="program-content">
                  <h3>{program.title}</h3>
                  <p>Comprehensive syllabus coverage with regular mock tests and doubt-clearing sessions.</p>
                  <Link to="/academics" className="program-link">Learn more <ArrowRight size={16} /></Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Centers Section — Enhanced */}
      <section className="centers-section section-padding">
        <div className="container">
          <h2 className="section-title reveal" style={{ textAlign: 'left' }}>Centers</h2>
          <div className="centers-grid">
            <div className="center-card liquid-glass reveal reveal-delay-1">
              <div className="center-icon-wrapper">
                <MapPin size={32} className="center-icon" />
                <span className="center-pulse"></span>
              </div>
              <h3>Kolkata</h3>
              <p className="center-address">Park Street, Kolkata 700016, West Bengal</p>
              <span className="center-phone"><Phone size={14} /> +91 98765 43210</span>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="center-map-link">
                View on Map <ExternalLink size={14} />
              </a>
            </div>
            <div className="center-card liquid-glass reveal reveal-delay-2">
              <div className="center-icon-wrapper">
                <MapPin size={32} className="center-icon" />
                <span className="center-pulse"></span>
              </div>
              <h3>Dum Dum</h3>
              <p className="center-address">Near Dum Dum Metro, Kolkata 700028, West Bengal</p>
              <span className="center-phone"><Phone size={14} /> +91 98765 43211</span>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="center-map-link">
                View on Map <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Exams we focus Section — Enhanced */}
      <section className="exams-section section-padding">
        <div className="container">
          <h2 className="section-title reveal">Exams we focus</h2>
          
          <div className="exam-category">
            <h3 className="category-title reveal" style={{ textAlign: 'left' }}>School Exams</h3>
            <div className="subjects-grid">
              <div className="subject-box liquid-glass subject-science reveal reveal-delay-1">
                <div className="subject-header">
                  <div className="subject-icon icon-science"><FlaskConical size={20} /></div>
                  <h4>Science</h4>
                </div>
                <p className="subject-desc">Physics, Chemistry & Biology</p>
                <div className="class-grid">
                  <div className="class-tag">Class 9</div>
                  <div className="class-tag">Class 10</div>
                  <div className="class-tag">Class 11</div>
                  <div className="class-tag">Class 12</div>
                </div>
              </div>
              
              <div className="subject-box liquid-glass subject-math reveal reveal-delay-2">
                <div className="subject-header">
                  <div className="subject-icon icon-math"><Calculator size={20} /></div>
                  <h4>Mathematics</h4>
                </div>
                <p className="subject-desc">Algebra, Calculus & Geometry</p>
                <div className="class-grid">
                  <div className="class-tag">Class 9</div>
                  <div className="class-tag">Class 10</div>
                  <div className="class-tag">Class 11</div>
                  <div className="class-tag">Class 12</div>
                </div>
              </div>

              <div className="subject-box liquid-glass subject-cs reveal reveal-delay-3">
                <div className="subject-header">
                  <div className="subject-icon icon-cs"><Monitor size={20} /></div>
                  <h4>Computer Science</h4>
                </div>
                <p className="subject-desc">Java, Python & Data Structures</p>
                <div className="class-grid">
                  <div className="class-tag">Class 9</div>
                  <div className="class-tag">Class 10</div>
                  <div className="class-tag">Class 11</div>
                  <div className="class-tag">Class 12</div>
                </div>
              </div>
            </div>
          </div>

          <div className="exam-category" style={{ marginTop: '4rem' }}>
            <h3 className="category-title reveal" style={{ textAlign: 'left' }}>Competitive Exams</h3>
            <div className="subjects-grid" style={{ maxWidth: '800px' }}>
              <div className="subject-box liquid-glass subject-neet reveal reveal-delay-1">
                <span className="popular-badge">🔥 Popular</span>
                <div className="subject-header">
                  <div className="subject-icon icon-neet"><Stethoscope size={20} /></div>
                  <h4>NEET</h4>
                </div>
                <p className="subject-desc">Medical Entrance Preparation</p>
                <div className="class-grid">
                  <div className="class-tag">Class 11</div>
                  <div className="class-tag">Class 12</div>
                  <div className="class-tag">Dropper</div>
                </div>
              </div>
              
              <div className="subject-box liquid-glass subject-jee reveal reveal-delay-2">
                <span className="popular-badge">🔥 Popular</span>
                <div className="subject-header">
                  <div className="subject-icon icon-jee"><Atom size={20} /></div>
                  <h4>JEE</h4>
                </div>
                <p className="subject-desc">Engineering Entrance Preparation</p>
                <div className="class-grid">
                  <div className="class-tag">Class 11</div>
                  <div className="class-tag">Class 12</div>
                  <div className="class-tag">Dropper</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quotes & Picture Section — Carousel */}
      <section className="quotes-picture-section section-padding">
        <div className="container">
          <div className="split-layout liquid-glass reveal">
            <div className="quotes-pane">
              <span className="quote-decorative">❝</span>
              <h2 className="pane-title">Words of Wisdom</h2>
              <div className="quotes-carousel">
                {quotes.map((q, index) => (
                  <div key={index} className={`quote-slide ${index === activeQuote ? 'active' : ''}`}>
                    <blockquote className="quote-text">{q.text}</blockquote>
                    <p className="quote-author">— {q.author}</p>
                  </div>
                ))}
              </div>
              <div className="quote-dots">
                {quotes.map((_, index) => (
                  <button
                    key={index}
                    className={`quote-dot ${index === activeQuote ? 'active' : ''}`}
                    onClick={() => handleDotClick(index)}
                    aria-label={`Go to quote ${index + 1}`}
                  />
                ))}
              </div>
            </div>
            <div className="divider-curve"></div>
            <div className="picture-pane">
              <img src="/students-studying.png" alt="Students studying at Fibonacci Institute" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section — NEW */}
      <section className="testimonials-section section-padding">
        <div className="container">
          <h2 className="section-title reveal">What Our Students Say</h2>
          <p className="section-subtitle reveal reveal-delay-1">Real results from real students who trusted us with their academic journey.</p>
          <div className="testimonials-grid">
            {testimonials.map((t, index) => (
              <div key={index} className={`testimonial-card liquid-glass reveal reveal-delay-${index + 1}`}>
                <div className="testimonial-stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill={i < t.rating ? '#EBAE34' : 'none'} className={i < t.rating ? 'star-filled' : 'star-empty'} />
                  ))}
                </div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className={`author-avatar ${t.avatarClass}`}>{t.avatar}</div>
                  <div className="author-info">
                    <h4>{t.name}</h4>
                    <p>{t.class}</p>
                  </div>
                  <div className="author-score">
                    <div className="score-value">{t.score}</div>
                    <div className="score-label">Board Score</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process Section — Complete */}
      <section className="process-section section-padding">
        <div className="container">
          <h2 className="section-title reveal">Our Process</h2>
          <p className="section-subtitle reveal reveal-delay-1">From your first enquiry to academic excellence — here's how we make it happen.</p>
          <div className="process-timeline">
            {processSteps.map((step, index) => (
              <React.Fragment key={index}>
                <div className="process-step reveal reveal-delay-1">
                  <span className="step-number">{step.number}</span>
                  <div className="step-circle">
                    <step.icon size={28} />
                  </div>
                  <div className="step-text">
                    <span className="step-title">{step.title}</span>
                    <span className="step-desc">{step.desc}</span>
                  </div>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="step-line reveal">
                    <div className="step-line-inner"></div>
                    <div className="arrow-right"></div>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section — Interactive */}
      <section className="faq-section section-padding">
        <div className="container">
          <h2 className="section-title reveal" style={{ textAlign: 'left' }}>Frequently Asked Questions</h2>
          <div className="faq-list">
            {faqData.map((faq, index) => (
              <div
                key={index}
                className={`faq-item liquid-glass reveal reveal-delay-${Math.min(index + 1, 3)} ${openFaq === index ? 'open' : ''}`}
                onClick={() => toggleFaq(index)}
              >
                <div className="faq-question">
                  <span>{faq.question}</span>
                  <ChevronDown size={20} className="faq-chevron" />
                </div>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="faq-cta reveal">
            <div className="faq-cta-text">
              <h4>Still have questions?</h4>
              <p>Our team is happy to help you with anything you need.</p>
            </div>
            <Link to="/contact" className="btn-primary">
              Contact Us <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-box liquid-glass reveal">
            <h2>Ready to start your journey?</h2>
            <p>Join thousands of students who are building their future at Fibonacci Institute.</p>
            <Link to="/admissions" className="btn-primary">Apply for 2026 Batch</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
