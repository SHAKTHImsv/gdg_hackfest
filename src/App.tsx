import Hero from './components/Hero';
import About from './components/About';
import EventDetails from './components/EventDetails';
import Tracks from './components/Tracks';
import Speakers from './components/Speakers';
import Sponsors from './components/Sponsors';
import Registration from './components/Registration';
import Footer from './components/Footer';
import FloatingShapes from './components/FloatingShapes';
// Removed ThemeToggle since it's dark-only

function App() {
  return (
    <div className="min-h-screen bg-[#1e1e1e] text-white transition-colors duration-500">
      <FloatingShapes />
      <Hero />
      <About />
      <EventDetails />
      <Tracks />
      <Speakers />
      <Sponsors />
      <Registration />
      <Footer />
    </div>
  );
}

export default App;
