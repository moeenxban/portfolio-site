import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { FaBrain, FaDatabase, FaEye, FaServer, FaVolumeUp } from 'react-icons/fa';

const getIcon = (category: string) => {
  switch (category) {
    case 'voiceAI': return <FaVolumeUp size={24} />;
    case 'agenticAI': return <FaBrain size={24} />;
    case 'rag': return <FaDatabase size={24} />;
    case 'deepLearningCV': return <FaEye size={24} />;
    default: return <FaServer size={24} />;
  }
};

export const Skills = () => {
  return (
    <section id="skills" className="container">
      <motion.h2 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="section-title"
      >
        Technical Arsenal
      </motion.h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2.5rem' }}>
        {Object.entries(portfolioData.skills).map(([category, skills], index) => (
          <motion.div 
            key={category} 
            className="card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ color: 'var(--accent)' }}>{getIcon(category)}</div>
              <h3 style={{ fontSize: '1.25rem', textTransform: 'capitalize', letterSpacing: '1px' }}>
                {category.replace(/([A-Z])/g, ' $1')}
              </h3>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
              {skills.map((skill, i) => (
                <span key={i} className="tag">{skill}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
