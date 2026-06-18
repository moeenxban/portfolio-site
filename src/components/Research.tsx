import { portfolioData } from '../data/portfolioData';

export const Research = () => {
  return (
    <section id="research" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <h2 className="section-title">Research Publications</h2>
        <div style={{ display: 'grid', gap: '2rem' }}>
          {portfolioData.research.map((pub, index) => (
            <div key={index} className="card" style={{ borderLeft: '4px solid var(--accent)' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{pub.title}</h3>
              <p style={{ color: 'var(--accent-light)', fontSize: '0.9rem', fontStyle: 'italic' }}>{pub.journal}</p>
            </div>
          ))}
        </div>
        
        <div style={{ marginTop: '5rem', textAlign: 'center' }}>
          <h2 className="section-title">Media Recognition</h2>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap' }}>
            {portfolioData.recognitions.map((media, i) => (
              <div key={i} style={{ fontSize: '1.5rem', fontWeight: 700, opacity: 0.6 }}>{media}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
