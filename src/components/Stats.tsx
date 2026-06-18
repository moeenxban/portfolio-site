import { portfolioData } from '../data/portfolioData';

export const Stats = () => {
  return (
    <section style={{ backgroundColor: 'var(--bg-secondary)', padding: '4rem 0' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', textAlign: 'center' }}>
        {portfolioData.impact.map((stat, index) => (
          <div key={index}>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent)', marginBottom: '0.5rem' }}>{stat.value}</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};
