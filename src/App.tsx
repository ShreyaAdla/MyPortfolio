import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Preloader } from './components/Preloader';
import { Mail, Phone, MapPin, Briefcase, FolderOpen, Cpu, ArrowUpRight, ChevronRight } from 'lucide-react';

function App() {
  const [isDark, setIsDark] = useState(false); // Default to Light Mode
  const [currentPage, setCurrentPage] = useState<'home' | 'experience' | 'projects' | 'contact'>('home');
  const [showPreloader, setShowPreloader] = useState(true);
  const [fadePreloader, setFadePreloader] = useState(false);

  // Preloader animation lifecycle
  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setFadePreloader(true);
    }, 2400);

    const unmountTimer = setTimeout(() => {
      setShowPreloader(false);
    }, 3000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(unmountTimer);
    };
  }, []);

  // Toggle Theme Class on Root
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark-mode');
      root.classList.remove('light-mode');
    } else {
      root.classList.remove('dark-mode');
      root.classList.add('light-mode');
    }
  }, [isDark]);

  // Observer for scroll animation triggers on state transitions
  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -50px 0px' }
    );

    const elementsToReveal = document.querySelectorAll(
      '.bento-tile, .timeline-item, .education-card, .project-card, .contact-info, .contact-form-wrapper, .section-header, .spatial-sheet'
    );
    
    elementsToReveal.forEach((el) => {
      el.classList.add('animate-on-scroll');
      revealObserver.observe(el);
    });

    return () => revealObserver.disconnect();
  }, [currentPage]);

  const handleNavigate = (page: 'home' | 'experience' | 'projects' | 'contact') => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-container">
      {showPreloader && <Preloader isFading={fadePreloader} />}
      {/* Main Page Layout Content */}
      <main style={{ flexGrow: 1, paddingBottom: '120px' }}>
        
        {currentPage === 'home' && (
          <div className="content-wrapper" style={{ marginTop: '40px' }}>
            
            {/* Header branding for Bento home screen */}
            <header className="bento-home-header">
              <div className="bento-logo">Shreya<span>Adla</span></div>
              <p className="bento-tagline">Full Stack Engineer</p>
            </header>

            {/* Asymmetric Bento Grid Dashboard */}
            <div className="bento-grid">
              
              {/* Tile 1: Hero branding block (spans 2 columns, 2 rows) */}
              <div className="bento-tile bento-tile-hero glass-panel animate-on-scroll">
                <Hero isDark={isDark} />
              </div>

              {/* Tile 2: Quick Spec Details (spans 1 column, 1 row) */}
              <div className="bento-tile bento-tile-specs glass-panel animate-on-scroll">
                <div className="bento-tile-header">
                  <span className="bento-tile-category">Bio Specs</span>
                  <Cpu size={16} className="bento-icon-dim" />
                </div>
                <h3 className="bento-tile-title-small">Shreya Adla</h3>
                <div className="bento-spec-list">
                  <div className="bento-spec-item">
                    <Mail size={14} className="bento-spec-icon" />
                    <span className="bento-spec-val">shreyaadla@gmail.com</span>
                  </div>
                  <div className="bento-spec-item">
                    <Phone size={14} className="bento-spec-icon" />
                    <span className="bento-spec-val">+1 (414) 260-6827</span>
                  </div>
                  <div className="bento-spec-item">
                    <MapPin size={14} className="bento-spec-icon" />
                    <span className="bento-spec-val">Virginia</span>
                  </div>
                </div>
              </div>

              {/* Tile 3: Experience preview (spans 2 columns, 1 row) */}
              <div className="bento-tile bento-tile-exp glass-panel glass-panel-hover animate-on-scroll" onClick={() => handleNavigate('experience')}>
                <div className="bento-tile-header">
                  <span className="bento-tile-category">Career Glimpse</span>
                  <Briefcase size={16} className="bento-icon-dim" />
                </div>
                <div className="bento-exp-body">
                  <div className="bento-exp-meta">
                    <h4 className="bento-exp-role">JAVA Full Stack Developer</h4>
                    <span className="bento-exp-comp">Capital One • Present</span>
                  </div>
                  <p className="bento-exp-desc">
                    Engineering secure banking microservices, Kafka data event streams, and EKS container clusters. Click to open full timeline.
                  </p>
                </div>
                <div className="bento-tile-footer">
                  <span className="bento-footer-action">Open Career Timeline</span>
                  <ChevronRight size={16} className="bento-arrow" />
                </div>
              </div>

              {/* Tile 4: Projects preview (spans 1 column, 1 row) */}
              <div className="bento-tile bento-tile-proj glass-panel glass-panel-hover animate-on-scroll" onClick={() => handleNavigate('projects')}>
                <div className="bento-tile-header">
                  <span className="bento-tile-category">Architecture Spec</span>
                  <FolderOpen size={16} className="bento-icon-dim" />
                </div>
                <div className="bento-proj-body">
                  <h4 className="bento-proj-title">Banking Event Stream</h4>
                  <p className="bento-proj-text">
                    Kafka + Kubernetes system processing thousands of events.
                  </p>
                </div>
                <div className="bento-tile-footer">
                  <span className="bento-footer-action">Read Spec Sheets</span>
                  <ArrowUpRight size={16} className="bento-arrow" />
                </div>
              </div>

              {/* Tile 5: Tech stack capsule grid (spans 1 column, 1 row) */}
              <div className="bento-tile bento-tile-tech glass-panel animate-on-scroll">
                <div className="bento-tile-header">
                  <span className="bento-tile-category">Core Stack</span>
                  <Cpu size={16} className="bento-icon-dim" />
                </div>
                <div className="bento-tech-cloud">
                  <span className="bento-badge">Java 21</span>
                  <span className="bento-badge">Spring Boot</span>
                  <span className="bento-badge">AWS EKS</span>
                  <span className="bento-badge">Kubernetes</span>
                  <span className="bento-badge">Kafka</span>
                  <span className="bento-badge">React</span>
                  <span className="bento-badge">Postgres</span>
                  <span className="bento-badge">DevOps</span>
                </div>
              </div>

              {/* Tile 6: Contact Glimpse CTA (spans 1 column, 1 row) */}
              <div className="bento-tile bento-tile-contact glass-panel glass-panel-hover animate-on-scroll" onClick={() => handleNavigate('contact')}>
                <div className="bento-tile-header">
                  <span className="bento-tile-category">Get In Touch</span>
                  <Mail size={16} className="bento-icon-dim" />
                </div>
                <div className="bento-contact-body">
                  <p className="bento-contact-text">
                    Have a position or system design project in mind? Let's discuss details.
                  </p>
                </div>
                <div className="bento-tile-footer">
                  <span className="bento-footer-action">Open Message Form</span>
                  <ChevronRight size={16} className="bento-arrow" />
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Tab pages styled as full-screen floating spatial sheets */}
        {currentPage === 'experience' && (
          <div className="content-wrapper spatial-sheet animate-on-scroll">
            <div className="spatial-sheet-header">
              <button onClick={() => handleNavigate('home')} className="btn-back">
                ← Back to Dashboard
              </button>
            </div>
            <Experience />
          </div>
        )}

        {currentPage === 'projects' && (
          <div className="content-wrapper spatial-sheet animate-on-scroll">
            <div className="spatial-sheet-header">
              <button onClick={() => handleNavigate('home')} className="btn-back">
                ← Back to Dashboard
              </button>
            </div>
            <Projects />
          </div>
        )}

        {currentPage === 'contact' && (
          <div className="content-wrapper spatial-sheet animate-on-scroll">
            <div className="spatial-sheet-header">
              <button onClick={() => handleNavigate('home')} className="btn-back">
                ← Back to Dashboard
              </button>
            </div>
            <Contact />
          </div>
        )}
      </main>

      {/* Floating center glass bottom dock navigation */}
      <Navbar 
        isDark={isDark} 
        setIsDark={setIsDark} 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
      />

      {/* Footer */}
      <footer className="footer">
        <div className="content-wrapper footer-content">
          <div className="footer-left">
            <p>© {new Date().getFullYear()} Shreya Adla. All rights reserved.</p>
          </div>
          <div className="footer-right">
            <p>Built with <span>React & Spatial UI</span></p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
