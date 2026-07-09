import { useState, useEffect } from 'react';
import { FaInstagram, FaYoutube } from "react-icons/fa";
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { Menu, X, Mail, Phone, Palette, ChevronRight, Camera } from 'lucide-react';

import './App.css';
import Scene3D from './components/Scene3D';
import CertificateCarousel from './components/CertificateCarousel';
import MusicPlayer from './components/MusicPlayer';
import ArtsGallery from './components/ArtsGallery';
import Lenis from 'lenis';

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = ['about', 'skill', 'project', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'about', label: 'About Me' },
    { id: 'skill', label: 'Skills' },
    { id: 'project', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const lenis = new Lenis({
    autoRaf: true,
  });

  const skills = [
    {
      title: 'UI/UX Design',
      description: 'Merancang antarmuka yang intuitif dan pengalaman pengguna yang menarik dengan fokus pada estetika dan fungsionalitas.',
      icon: <Palette className="icon" />,
      level: 70
    },
    {
      title: 'Adobe Photoshop',
      description: 'Menguasai photo editing, manipulation, dan digital illustration untuk berbagai kebutuhan desain kreatif.',
      icon: <img src="/assets/icon/Adobe_Photoshop_CC_icon.svg.png" alt="Photoshop" className="skill-img-icon" />,
      level: 60
    },
    {
      title: 'Adobe Illustrator',
      description: 'Membuat vector art, logo design, dan ilustrasi dengan presisi dan detail yang sempurna.',
      icon: <img src="/assets/icon/Adobe_Illustrator_CC_icon.svg.png" alt="Illustrator" className="skill-img-icon" />,
      level: 80
    },
    {
      title: 'Blender',
      description: 'Spesialisasi dalam 3D, Sculpting , Texturing dan Animasi Singkat.',
      icon: <img src="/assets/icon/Blender_logo_no_text.svg.png" alt="Blender" className="skill-img-icon" />,
      level: 95
    },
    {
      title: 'After Effects',
      description: 'Motion graphics, visual effects, dan compositing untuk video dan animasi yang dinamis.',
      icon: <img src="/assets/icon/Adobe_After_Effects_CC_icon.svg.png" alt="After Effects" className="skill-img-icon" />,
      level: 85
    },
    {
      title: 'Premiere Pro',
      description: 'Video editing profesional dengan color grading dan audio mixing untuk konten berkualitas tinggi.',
      icon: <img src="/assets/icon/Adobe_Premiere_Pro_CC_icon.svg.png" alt="Premiere Pro" className="skill-img-icon" />,
      level: 85
    },
    {
      title: 'Filmora',
      description: 'Video editing profesional dengan color grading dan audio mixing untuk konten berkualitas tinggi.',
      icon: <img src="/assets/icon/1682566430filmora-icon-png.webp" alt="Filmora" className="skill-img-icon" />,
      level: 80
    },
    {
      title: 'Photography',
      description: 'Fotografi produk, portrait, dan landscape dengan pemahaman mendalam tentang komposisi dan lighting.',
      icon: <Camera className="icon" />,
      level: 80
    },
  ];

  const projects = [
    { name: 'Working On 3D', progress: 95, category: '3D', status: 'Completed' },
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Selamat Pagi';
    if (hour < 18) return 'Selamat Siang';
    return 'Selamat Malam';
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="app">
      {/* Fixed 3D Background */}
      <div className="scene-3d-background">
        <Scene3D scrollYProgress={scrollYProgress} />
      </div>

      {/* Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}
      >
        <div className="container">
          <div className="nav-content">
            <div className="logo">Portofolio</div>

            {/* Desktop Navigation */}
            <div className="nav-links desktop-nav">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                >
                  {link.label}
                  {activeSection === link.id && (
                    <motion.div layoutId="navIndicator" className="nav-indicator" />
                  )}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="mobile-menu-btn"
            >
              {mobileMenuOpen ? <X className="icon" /> : <Menu className="icon" />}
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mobile-menu"
              >
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className="mobile-link"
                  >
                    {link.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="hero-content"
          >
            <motion.div variants={itemVariants} className="greeting-badge">
              <span>{getGreeting()}</span>
            </motion.div>

            <motion.h1 variants={itemVariants} className="hero-title">
              Luffi Isya Januar
            </motion.h1>

            <motion.p variants={itemVariants} className="hero-subtitle">
              3D Artist • UI/UX Designer • Creative Multimedia Specialist
            </motion.p>

            <motion.div variants={itemVariants} className="hero-buttons">
              <button onClick={() => scrollToSection('project')} className="btn-primary">
                Lihat Karya Saya <ChevronRight className="icon-inline" />
              </button>
              <button onClick={() => scrollToSection('contact')} className="btn-outline">
                Hubungi Saya
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="section">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="section-header">
              <h2 className="section-title">
                Tentang Saya
              </h2>
            </motion.div>

            <motion.div variants={itemVariants} className="card">
              <div className="about-grid">
                <div className="about-image">
                  <div className="image-wrapper">
                    <div className="placeholder-image">
                      <img src="/assets/luffiHD2.png" alt="Luffi Isya Januar" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '0.7rem' }} />
                    </div>
                  </div>
                  <motion.div className="status-badge">
                    Available for Projects
                  </motion.div>
                </div>

                <div className="about-text">
                  <h3 className="about-job-title">3D Artist & Creative Designer</h3>
                  <p className="text-content">
                    Halo! Saya Luffi Isya Januar, siswa Desain Komunikasi Visual kelas XI-2 yang passionate dalam dunia kreativitas digital.
                    Dengan spesialisasi utama di <strong>3D</strong>, saya menciptakan visualisasi yang memukau dan realistis.
                  </p>
                  <p className="text-content">
                    Selain 3D, saya juga menguasai berbagai tools multimedia seperti Adobe Creative Suite (Photoshop, Illustrator, After Effects, Premiere Pro),
                    UI/UX Design, dan Photography. Saya percaya bahwa setiap karya harus memiliki cerita dan purpose yang kuat.
                  </p>
                  <div className="tech-tags">
                    <span className="tag">🎨 UI/UX Design</span>
                    <span className="tag">🎭 Photoshop</span>
                    <span className="tag">✨ Illustrator</span>
                    <span className="tag">📦 3D</span>
                    <span className="tag">🎬 After Effects</span>
                    <span className="tag">🎞️ Premiere Pro</span>
                    <span className="tag">📷 Photography</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Skill Section */}
      <section id="skill" className="section">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="section-header">
              <h2 className="section-title">
                Keahlian Saya
              </h2>
            </motion.div>

            <div className="skills-grid-full">
              {skills.map((skill, index) => (
                <motion.div key={index} variants={itemVariants} className="skill-card-wrapper">
                  <div className="card skill-card">
                    <div className="skill-content">
                      <div className="skill-icon">
                        {skill.icon}
                      </div>
                      <div className="skill-text">
                        <div className="skill-header">
                          <h3 className="skill-title">{skill.title}</h3>
                          <span className="skill-percentage">{skill.level}%</span>
                        </div>
                        <p className="skill-description">{skill.description}</p>

                        {/* Skill Level Bar */}
                        <div className="skill-level-bar">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: index * 0.1 }}
                            className="skill-level-fill"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="karya" className='section'>
        <div className='container'>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="section-header">
              <h2 className="section-title">
                My Arts
              </h2>
            </motion.div>

            <motion.div variants={itemVariants} className="arts-gallery-wrap">
              <ArtsGallery />
            </motion.div>
          </motion.div>
        </div>
      </section>


      {/* Project Section */}
      <section id="project" className="section">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="section-header">
              <h2 className="section-title">
                Portofolio Projects
              </h2>
            </motion.div>

            <div className="projects-list">
              {projects.map((project, index) => (
                <motion.div key={index} variants={itemVariants} className="card project-card">
                  <div className="project-header">
                    <div className="project-info">
                      <h3 className="project-name">{project.name}</h3>
                      <p className="project-category">{project.category}</p>
                    </div>
                    <div className="project-meta">
                      <span className="project-status">{project.status}</span>
                      <span className="project-progress-text">{project.progress}%</span>
                    </div>
                  </div>

                  {/* Progress Bar with Sonic */}
                  <div className="progress-wrapper">
                    <div className="progress-bar">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${project.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: index * 0.2, ease: "easeOut" }}
                        className="progress-fill"
                      >
                        {/* Sonic Runner */}
                        <div className="sonic-runner">
                          <img src="/assets/sonic-running.gif" alt="Sonic" />
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          <motion.div variants={itemVariants} className="section-header" style={{ marginTop: '2rem' }}>
            <h5 className="section-title">
              Mau Lihat Karya Saya? Cek di Social Media Saya!
            </h5>
            <div className="social-media-row">
              <div className="social-icons-col">
                <a
                  href="https://www.instagram.com/vbit30/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link social-instagram"
                >
                  <FaInstagram size={60} />
                  <h1 style={{ marginLeft: '0.7rem' }}>Instagram</h1>
                </a>
                <a
                  href="https://www.youtube.com/@PortofolioLuffi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link social-youtube"
                >
                  <FaYoutube size={60} />
                  <h1 style={{ marginLeft: '0.7rem' }}>Youtube</h1>
                </a>
              </div>
              <video
                className='video-hi'
                src="/assets/video/hi.mp4"
                autoPlay
                muted
                playsInline
                loading="lazy"
              ></video>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Certificate Section */}
      <section id="certificate" className="section">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="section-header">
              <h2 className="section-title">
                Sertifikat Saya
              </h2>
            </motion.div>
            <motion.div variants={itemVariants}>
              <CertificateCarousel />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="section-header">
              <h2 className="section-title">
                <Mail className="icon" /> Hubungi Saya
              </h2>
            </motion.div>

            <motion.div variants={itemVariants} className="card">
              <div className="contact-grid">
                <div className="contact-info">
                  <h3 className="contact-title">Mari Berkolaborasi!</h3>
                  <p className="text-content">
                    Punya project kreatif atau butuh bantuan dalam desain?
                    Jangan ragu untuk menghubungi saya! Saya selalu terbuka untuk kolaborasi dan project baru yang menarik.
                  </p>

                  <div className="contact-methods">
                    <a href="mailto:luffiisya3001@gmail.com" className="contact-method">
                      <div className="contact-method-icon">
                        <Mail className="icon" />
                      </div>
                      <div>
                        <div className="contact-method-label">Email</div>
                        <div className="contact-method-value">luffiisya3001@gmail.com</div>
                      </div>
                    </a>

                    <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="contact-method">
                      <div className="contact-method-icon">
                        <Phone className="icon" />
                      </div>
                      <div>
                        <div className="contact-method-label">WhatsApp</div>
                        <div className="contact-method-value">(Tidak tersedia)</div>
                      </div>
                    </a>
                  </div>
                </div>

                <div className="social-media">
                  <h4 className="social-title">Follow My Journey</h4>
                  <div className="social-grid">
                    <a href="https://www.instagram.com/vbit30/" target="_blank" rel="noopener noreferrer" className="social-link social-instagram">
                      <span>Instagram</span>
                    </a>
                    <a href="https://www.youtube.com/@PortofolioLuffi" target="_blank" rel="noopener noreferrer" className="social-link social-youtube">
                      <span>YouTube</span>
                    </a>
                  </div>
                  <p className="social-description">
                    Lihat portfolio visual dan tutorial kreatif saya di Instagram & YouTube!
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Luffi Isya Januar • DKV XI-2 • Made with 💙</p>
        </div>
      </footer>

      {/* Music Player */}
      <MusicPlayer />
    </div>
  );
};

export default App;