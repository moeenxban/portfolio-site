import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { FaLinkedin, FaEnvelope, FaArrowUp } from 'react-icons/fa';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ padding: '8rem 0 4rem 0', borderTop: '1px solid var(--border-color)', position: 'relative' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', fontWeight: 800 }}>Let's Build the Future of AI</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
            Always open to discussing innovative Agentic AI architectures, RAG systems, and production-grade AI solutions.
          </p>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '4rem' }}>
            <motion.a whileHover={{ y: -5 }} href={`mailto:${portfolioData.email}`} className="btn">
              <FaEnvelope /> {portfolioData.email}
            </motion.a>
            <motion.a whileHover={{ y: -5 }} href={portfolioData.linkedin} target="_blank" rel="noreferrer" className="btn" style={{ background: 'transparent', border: '1px solid var(--accent)' }}>
              <FaLinkedin /> LinkedIn
            </motion.a>
          </div>

          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              © {new Date().getFullYear()} {portfolioData.name}. 
              <span style={{ marginLeft: '1rem', color: 'var(--accent-light)' }}>AI Engineer | Researcher</span>
            </div>
            
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={scrollToTop}
              style={{ 
                background: 'var(--bg-secondary)', 
                border: '1px solid var(--border-color)', 
                color: 'var(--accent-light)',
                padding: '0.8rem',
                borderRadius: '50%',
                cursor: 'pointer'
              }}
            >
              <FaArrowUp />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
