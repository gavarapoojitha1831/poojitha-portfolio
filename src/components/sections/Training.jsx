import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const CERTIFICATIONS = [
  {
    vendor: 'GOOGLE',
    title: 'Data Analytics Workshop',
    description: 'Attended and certified in Data Analytics Workshop Conducted by Google, focusing on foundational analytics concepts and data visualization.',
    color: '#34a853',
    link: '#',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10"></line>
        <line x1="12" y1="20" x2="12" y2="4"></line>
        <line x1="6" y1="20" x2="6" y2="14"></line>
      </svg>
    )
  },
  {
    vendor: 'GEEKSFORGEEKS',
    title: 'Machine Learning and Data Science',
    description: 'Completed a comprehensive Machine Learning and Data Science Course from GeeksforGeeks, gaining expertise in data modeling and ML algorithms.',
    color: '#2f9e44',
    link: '#',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
        <line x1="12" y1="22.08" x2="12" y2="12"></line>
      </svg>
    )
  },
  {
    vendor: 'UDEMY',
    title: 'SQL for Data Analysis',
    description: 'Successfully finished SQL for Data Analysis Course from Udemy, mastering database querying, data manipulation, and extraction techniques.',
    color: '#a435f0',
    link: '#',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
      </svg>
    )
  },
  {
    vendor: 'INFOSYS',
    title: 'Frontend Web Developer Certification',
    description: 'Completed comprehensive training on modern frontend web development, covering HTML, CSS, JavaScript, and responsive design principles.',
    color: '#f472b6',
    link: '#',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
        <line x1="12" y1="22.08" x2="12" y2="12"></line>
      </svg>
    )
  },
  {
    vendor: 'IIT HYDERABAD',
    title: 'Machine Learning Certificate',
    description: 'Successfully completed Machine Learning certification, gaining expertise in algorithms, data modeling, and AI applications.',
    color: '#fbbf24',
    link: '#',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
      </svg>
    )
  }
];

const Training = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="training" className="section" ref={ref}>
      <div className="premium-container">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '3.5rem' }}
        >
          <h2 className="section-title" style={{ marginBottom: '0.8rem' }}>
            Training and <span className="aurora-text">Certificates</span>
          </h2>
          <div style={{ width: '50px', height: '3px', background: 'var(--accent-light)', borderRadius: '10px', margin: '0 auto' }} />
        </motion.div>

        {/* Certs Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.2rem', maxWidth: '800px', margin: '0 auto' }}>
          {CERTIFICATIONS.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
              whileHover={{ x: 10, background: 'rgba(255,255,255,0.05)' }}
              style={{
                display: 'grid',
                gridTemplateColumns: '150px 1fr',
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '16px',
                overflow: 'hidden',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                cursor: cert.link !== '#' ? 'pointer' : 'default'
              }}
              onClick={() => cert.link !== '#' && window.open(cert.link, '_blank')}
            >
              {/* Logo Area */}
              <div style={{
                background: `${cert.color}10`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRight: '1px solid rgba(255,255,255,0.06)',
                color: cert.color
              }}>
                <div style={{ filter: `drop-shadow(0 0 10px ${cert.color}40)` }}>
                  {cert.icon}
                </div>
              </div>

              {/* Card Content */}
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  color: cert.color,
                  marginBottom: '0.6rem'
                }}>
                  {cert.vendor}
                </div>

                <h3 style={{
                  fontFamily: 'var(--font-h)',
                  fontWeight: 800,
                  fontSize: '1.1rem',
                  color: '#fff',
                  marginBottom: '0.4rem',
                }}>
                  {cert.title}
                </h3>

                <p style={{
                  fontSize: '0.85rem',
                  color: 'var(--muted)',
                  lineHeight: 1.6,
                  marginBottom: '1rem'
                }}>
                  {cert.description}
                </p>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: cert.color,
                  opacity: 0.8
                }}>
                  View Credential ↗
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Training;
