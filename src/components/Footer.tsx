import { portfolioData } from '../data/portfolioData';

export const Footer = () => {
  return (
    <footer style={{ padding: '5rem 0', borderTop: '1px solid var(--border-color)', textAlign: 'center' }}>
      <div className="container">
        <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Let's Build AI That Solves Real Problems</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          Available for innovative AI projects and engineering roles.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '3rem' }}>
          <a href={`mailto:${portfolioData.email}`} className="btn">Email Me</a>
          <a href={portfolioData.linkedin} target="_blank" rel="noopener noreferrer" className="btn" style={{ background: 'transparent', border: '1px solid var(--accent)' }}>LinkedIn</a>
        </div>
        <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          © {new Date().getFullYear()} {portfolioData.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
