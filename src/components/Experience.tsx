import { portfolioData } from '../data/portfolioData';

export const Experience = () => {
  return (
    <section id="experience" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <h2 className="section-title">Professional Experience</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {portfolioData.experience.map((exp, index) => (
            <div key={index} style={{ borderLeft: '2px solid var(--accent)', paddingLeft: '2rem', position: 'relative' }}>
              <div style={{
                position: 'absolute',
                left: '-9px',
                top: '0',
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                backgroundColor: 'var(--accent)',
                boxShadow: '0 0 10px var(--accent-glow)'
              }}></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <h3 style={{ fontSize: '1.3rem', color: 'var(--text-primary)' }}>{exp.role}</h3>
                <span style={{ color: 'var(--accent-light)', fontSize: '0.9rem', fontWeight: 600 }}>{exp.period}</span>
              </div>
              <div style={{ fontSize: '1.1rem', color: 'var(--accent-light)', marginBottom: '1rem' }}>{exp.company}</div>
              <ul style={{ color: 'var(--text-secondary)' }}>
                {exp.responsibilities.map((task, i) => (
                  <li key={i} style={{ marginBottom: '0.5rem' }}>• {task}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
