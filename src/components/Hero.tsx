import { portfolioData } from '../data/portfolioData';

export const Hero = () => {
  return (
    <section id="about" className="container fade-in" style={{ textAlign: 'center', paddingTop: '8rem', paddingBottom: '8rem' }}>
      <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem', lineHeight: 1.1 }}>
        Hi, I'm <span style={{ color: 'var(--accent)' }}>Moeen</span>
      </h1>
      <h2 style={{ fontSize: '1.8rem', color: 'var(--text-secondary)', marginBottom: '2rem', fontWeight: 400 }}>
        {portfolioData.title}
      </h2>
      <p style={{ maxWidth: '800px', margin: '0 auto 3rem auto', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
        {portfolioData.about}
      </p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <a href="#projects" className="btn">View My Work</a>
        <a href="mailto:banoorimoeen@gmail.com" className="btn" style={{ background: 'transparent', border: '1px solid var(--accent)' }}>Contact Me</a>
      </div>
    </section>
  );
};
