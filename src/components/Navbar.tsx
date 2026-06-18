import '../styles/globals.css';

export const Navbar = () => {
  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.9)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--border-color)',
      zIndex: 1000,
      padding: '1rem 0'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--accent-light)' }}>
          SM.Banoori
        </div>
        <ul style={{ display: 'flex', gap: '2rem' }}>
          <li><a href="#about" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>About</a></li>
          <li><a href="#projects" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Projects</a></li>
          <li><a href="#experience" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Experience</a></li>
          <li><a href="#skills" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Skills</a></li>
        </ul>
      </div>
    </nav>
  );
};
