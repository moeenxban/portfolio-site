import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Research } from './components/Research';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Projects />
        <Experience />
        <Skills />
        <Research />
      </main>
      <Footer />
    </div>
  )
}

export default App
