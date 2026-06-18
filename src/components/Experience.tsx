import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { FaBriefcase } from 'react-icons/fa';

export const Experience = () => {
  return (
    <section id="experience" style={{ position: 'relative' }}>
      <div className="container">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="section-title"
        >
          Professional Journey
        </motion.h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
          {portfolioData.experience.map((exp, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              style={{ 
                borderLeft: '3px solid var(--accent)', 
                paddingLeft: '2.5rem', 
                position: 'relative' 
              }}
            >
              <div style={{
                position: 'absolute',
                left: '-11px',
                top: '0',
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                backgroundColor: 'var(--accent)',
                boxShadow: '0 0 15px var(--accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.6rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <FaBriefcase size={20} color="var(--accent-light)" /> {exp.role}
                  </h3>
                  <div style={{ fontSize: '1.2rem', color: 'var(--accent-light)', marginTop: '0.25rem' }}>{exp.company}</div>
                </div>
                <span style={{ 
                  backgroundColor: 'rgba(59, 130, 246, 0.1)', 
                  padding: '0.4rem 1.2rem', 
                  borderRadius: '999px',
                  color: 'var(--accent-light)', 
                  fontSize: '0.9rem', 
                  fontWeight: 600,
                  border: '1px solid rgba(59, 130, 246, 0.2)'
                }}>
                  {exp.period}
                </span>
              </div>
              <ul style={{ color: 'var(--text-secondary)', listStyleType: 'none' }}>
                {exp.responsibilities.map((task, i) => (
                  <li key={i} style={{ marginBottom: '0.75rem', position: 'relative', paddingLeft: '1.5rem' }}>
                    <span style={{ position: 'absolute', left: 0, color: 'var(--accent)' }}>▹</span> {task}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
