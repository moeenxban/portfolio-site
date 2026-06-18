import { portfolioData } from '../data/portfolioData';

export const Skills = () => {
  return (
    <section id="skills" className="container">
      <h2 className="section-title">Technical Expertise</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
        {Object.entries(portfolioData.skills).map(([category, skills]) => (
          <div key={category} className="card">
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', textTransform: 'capitalize', color: 'var(--accent-light)' }}>
              {category.replace(/([A-Z])/g, ' $1')}
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
              {skills.map((skill, i) => (
                <span key={i} className="tag">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
