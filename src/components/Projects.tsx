import { portfolioData } from '../data/portfolioData';

export const Projects = () => {
  return (
    <section id="projects" className="container">
      <h2 className="section-title">AI Products & Deployments</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
        {portfolioData.projects.map((project, index) => (
          <div key={index} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--accent-light)' }}>{project.title}</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', flexGrow: 1 }}>{project.overview}</p>
            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Key Features:</h4>
              <ul style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                {project.features.slice(0, 3).map((f, i) => <li key={i}>• {f}</li>)}
              </ul>
            </div>
            <div>
              {project.technologies.map((tech, i) => (
                <span key={i} className="tag">{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
