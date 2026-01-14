import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Education from './components/Education';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white cursor-none">
      <CustomCursor />
      <Hero />
      <TechStack />
      <Projects />
      <Education />
      <Footer />
    </div>
  );
}

export default App;
