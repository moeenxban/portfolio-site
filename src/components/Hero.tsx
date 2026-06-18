import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { FaRocket, FaEnvelope } from 'react-icons/fa';

export const Hero = () => {
  return (
    <section id="about" className="container" style={{ 
      textAlign: 'center', 
      paddingTop: '10rem', 
      paddingBottom: '10rem',
      position: 'relative'
    }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 style={{ fontSize: '5rem', marginBottom: '1rem', lineHeight: 1.1, fontWeight: 900 }}>
          Hi, I'm <span style={{ 
            background: 'linear-gradient(to right, #3b82f6, #60a5fa)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>Moeen</span>
        </h1>
        <h2 style={{ 
          fontSize: '2rem', 
          color: 'var(--text-secondary)', 
          marginBottom: '2.5rem', 
          fontWeight: 500,
          letterSpacing: '1px'
        }}>
          {portfolioData.title}
        </h2>
        <p style={{ 
          maxWidth: '850px', 
          margin: '0 auto 4rem auto', 
          fontSize: '1.25rem', 
          color: 'var(--text-secondary)',
          lineHeight: 1.8
        }}>
          {portfolioData.about}
        </p>
        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#products" 
            className="btn"
          >
            <FaRocket /> Explore My Products
          </motion.a>
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={`mailto:${portfolioData.email}`} 
            className="btn" 
            style={{ background: 'transparent', border: '1px solid var(--accent)' }}
          >
            <FaEnvelope /> {portfolioData.email}
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
};
