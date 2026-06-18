import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { FaCode } from 'react-icons/fa';

export const Projects = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <>
      {/* Products Section */}
      <section id="products" className="container">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="section-title"
        >
          Production AI Products
        </motion.h2>
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem' }}
        >
          {portfolioData.products.map((product, index) => (
            <motion.div key={index} variants={item} className="card">
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1.25rem', color: 'var(--accent-light)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <FaCode /> {product.title}
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>{product.overview}</p>
              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ fontSize: '0.85rem', marginBottom: '0.75rem', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Features:</h4>
                <ul style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  {product.features.map((f, i) => <li key={i} style={{ marginBottom: '0.3rem' }}>• {f}</li>)}
                </ul>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                {product.technologies.map((tech, i) => (
                  <span key={i} className="tag">{tech}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Technical Projects Section */}
      <section id="projects" style={{ backgroundColor: 'rgba(15, 23, 42, 0.3)' }}>
        <div className="container">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Technical Implementations
          </motion.h2>
          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}
          >
            {portfolioData.projects.map((project, index) => (
              <motion.div key={index} variants={item} className="card" style={{ padding: '2rem' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>{project.title}</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem', fontSize: '0.9rem' }}>{project.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                  {project.tech.map((t, i) => (
                    <span key={i} className="tag" style={{ fontSize: '0.7rem', padding: '0.2rem 0.6rem' }}>{t}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
};
