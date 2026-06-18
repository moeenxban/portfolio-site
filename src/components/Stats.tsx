import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export const Stats = () => {
  return (
    <section style={{ backgroundColor: 'rgba(15, 23, 42, 0.5)', padding: '5rem 0' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', textAlign: 'center' }}>
        {portfolioData.impact.map((stat, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <div style={{ 
              fontSize: '3.5rem', 
              fontWeight: 900, 
              color: 'var(--accent)', 
              marginBottom: '0.5rem',
              textShadow: '0 0 20px var(--accent-glow)'
            }}>
              {stat.value}
            </div>
            <div style={{ 
              color: 'var(--text-secondary)', 
              fontSize: '0.85rem', 
              textTransform: 'uppercase', 
              letterSpacing: '2px',
              fontWeight: 600
            }}>
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
