import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const PROJECTS = [
  {
    title: 'Hierarchical Bone Fracture Detection',
    category: 'Deep Learning',
    date: 'Jan 2025',
    description: 'Developed a comprehensive hierarchical AI-based system to detect bone fractures from X-ray images using EfficientNetB1. Integrated a Flask web interface for image upload, real-time predictions, Grad-CAM visual explanations, and AI-generated PDF fracture reports. The tool assists medical professionals by providing instant, highly accurate diagnostic insights and detailed automated reporting, streamlining the clinical workflow and improving patient care.',
    tech: ['Python', 'TensorFlow', 'EfficientNetB1', 'CNN', 'OpenCV', 'Flask'],
    color: '#0D9488',
    image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&q=80&w=1600',
    gradient: 'linear-gradient(135deg, #060b1a 0%, #0d9488 100%)'
  },
  {
    title: 'SmartChat AI - Chatbot System',
    category: 'Full Stack AI',
    date: 'Feb 2024',
    description: 'Built a healthcare platform that predicts diseases from symptoms, connects patients with doctors, and assigns tasks to medical interns and retired professionals.',
    tech: ['Python', 'Django', 'NLP', 'WebSockets', 'Redis', 'SQLITE'],
    color: '#ff4b4b',
    image: 'https://images.unsplash.com/photo-1674027444485-cec3da58eef4?auto=format&fit=crop&q=80&w=1600',
    gradient: 'linear-gradient(135deg, #1f0b0b 0%, #ff4b4b 100%)'
  },
  {
    title: 'DermaScan AI',
    category: 'Computer Vision',
    date: 'Jul 2025',
    description: 'Built a deep learning skin disease detection system using transfer learning and a stacking ensemble model. Achieved ~98% classification accuracy on dermatology datasets.',
    tech: ['Python', 'TensorFlow', 'Keras', 'CNN', 'OpenCV'],
    color: '#a78bfa',
    image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&q=80&w=1600',
    gradient: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)'
  }
];

const Projects = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="projects" className="section" ref={ref}>
      <div className="premium-container">
        {/* Section Heading - Centered */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '4rem' }}
        >
          <div className="badge-capsule" style={{ letterSpacing: '2px', textTransform: 'uppercase' }}>Featured Work</div>
          <h2 className="section-title">
            Developed <span className="aurora-text">Projects</span>
          </h2>
          <p style={{ color: 'var(--muted)', maxWidth: '600px', margin: '0 auto' }}>
            A selection of high-impact digital solutions, built with focus on scalability, performance, and exceptional experience.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem', maxWidth: '850px', margin: '0 auto' }}>
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.2 }}
              whileHover={{ x: 5 }}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '16px',
                overflow: 'hidden',
                cursor: 'default',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 15px 40px rgba(0,0,0,0.5), 0 0 25px ${p.color}10`;
                e.currentTarget.style.borderColor = `${p.color}30`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
              }}
            >
              {/* Project Image Tile - Left/Top Side */}
              <div style={{
                width: '100%',
                height: '100%',
                background: p.gradient,
                position: 'relative',
                overflow: 'hidden',
                borderRight: '1px solid rgba(255,255,255,0.06)'
              }}>
                <img
                  src={p.image}
                  alt={p.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    opacity: 0.7,
                    filter: 'brightness(0.8) contrast(1.1)',
                    transition: 'transform 0.5s ease',
                    display: 'block'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)', pointerEvents: 'none' }} />


              </div>

              {/* Card Content */}
              <div style={{ padding: '1.5rem 1.8rem', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
                  <span style={{
                    padding: '0.2rem 0.6rem',
                    borderRadius: '6px',
                    background: `${p.color}15`,
                    border: `1px solid ${p.color}30`,
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    color: p.color,
                    letterSpacing: '0.5px'
                  }}>
                    {p.category}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: 600 }}>
                    {p.date}
                  </span>
                </div>

                <h3 style={{
                  fontFamily: 'var(--font-h)',
                  fontSize: '1.25rem',
                  fontWeight: 800,
                  color: '#fff',
                  marginBottom: '0.5rem',
                  lineHeight: 1.3
                }}>
                  {p.title}
                </h3>

                <p style={{
                  color: 'var(--muted)',
                  fontSize: '0.85rem',
                  lineHeight: 1.6,
                  marginBottom: '1.2rem'
                }}>
                  {p.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  {p.tech.map(t => (
                    <span key={t} style={{
                      padding: '0.25rem 0.65rem',
                      borderRadius: '10px',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      fontSize: '0.68rem',
                      fontWeight: 600,
                      color: 'var(--muted)'
                    }}>
                      {t}
                    </span>
                  ))}
                </div>


              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
