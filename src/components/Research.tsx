import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { FaBook, FaAward } from 'react-icons/fa';

export const Research = () => {
  return (
    <section id="research" style={{ backgroundColor: 'rgba(15, 23, 42, 0.5)' }}>
      <div className="container">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="section-title"
        >
          Research & Recognition
        </motion.h2>
        
        <div style={{ display: 'grid', gap: '2rem' }}>
          {portfolioData.research.map((pub, index) => (
            <motion.a 
              key={index} 
              href={pub.link} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="card" 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              style={{ borderLeft: '5px solid var(--accent)', display: 'block' }}
            >
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                <div style={{ color: 'var(--accent)' }}><FaBook size={30} /></div>
                <div>
                  <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>{pub.title}</h3>
                  <p style={{ color: 'var(--accent-light)', fontSize: '0.95rem', fontStyle: 'italic' }}>{pub.journal}</p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
        
        <div style={{ marginTop: '6rem', textAlign: 'center' }}>
          <h3 style={{ fontSize: '1.8rem', marginBottom: '3rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
            <FaAward color="var(--accent)" /> Featured In Media
          </h3>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '4rem', flexWrap: 'wrap' }}>
            {portfolioData.recognitions.map((media, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.7 }}
                whileHover={{ opacity: 1, scale: 1.1 }}
                style={{ fontSize: '1.8rem', fontWeight: 800, letterSpacing: '2px', color: 'var(--text-secondary)' }}
              >
                {media}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
