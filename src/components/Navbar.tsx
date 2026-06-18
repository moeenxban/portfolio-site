import { motion } from 'framer-motion';
import { FaLinkedin, FaEnvelope } from 'react-icons/fa';

export const Navbar = () => {
  return (
    <nav className="glass-nav" style={{
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      padding: '1rem 0'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--accent-light)', letterSpacing: '1px' }}
        >
          SYED GHULAM MOEEN UD DIN SHAH BANOORI
        </motion.div>
        <ul style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <li><a href="#about" style={{ fontSize: '0.9rem', fontWeight: 500 }}>About</a></li>
          <li><a href="#products" style={{ fontSize: '0.9rem', fontWeight: 500 }}>Products</a></li>
          <li><a href="#projects" style={{ fontSize: '0.9rem', fontWeight: 500 }}>Projects</a></li>
          <li><a href="#skills" style={{ fontSize: '0.9rem', fontWeight: 500 }}>Skills</a></li>
          <div style={{ display: 'flex', gap: '1rem', marginLeft: '1rem', borderLeft: '1px solid var(--border-color)', paddingLeft: '1.5rem' }}>
            <a href="https://linkedin.com/in/syed-ghulam-moeen-ud-din-banoori" target="_blank" rel="noreferrer"><FaLinkedin size={20} /></a>
            <a href="mailto:banoorimoeen@gmail.com"><FaEnvelope size={20} /></a>
          </div>
        </ul>
      </div>
    </nav>
  );
};
