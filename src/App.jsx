import BackToTop from './components/common/BackToTop.jsx';
import Sprite from './components/common/Sprite.jsx';
import Footer from './components/layout/Footer.jsx';
import Navbar from './components/layout/Navbar.jsx';
import VideoModal from './components/video/VideoModal.jsx';
import { BriefProvider } from './context/BriefContext.jsx';
import { PlayerProvider } from './context/PlayerContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { SECTIONS } from './data/site.js';
import useInitialHash from './hooks/useInitialHash.js';
import About from './sections/About.jsx';
import Awards from './sections/Awards.jsx';
import Capabilities from './sections/Capabilities.jsx';
import Directors from './sections/Directors.jsx';
import Hero from './sections/Hero.jsx';
import Manifesto from './sections/Manifesto.jsx';
import Marquee from './sections/Marquee.jsx';
import SectionPlaceholder from './sections/SectionPlaceholder.jsx';
import Spotlight from './sections/Spotlight.jsx';
import Work from './sections/Work.jsx';

/* Page order (agreed): Hero · Marquee · Who We Are · Manifesto · Spotlight · Work · Capabilities ·
   Directors · Awards · Contact. Section backgrounds alternate primary / secondary. */
export default function App() {
  useInitialHash();
  return (
    <ThemeProvider>
      <PlayerProvider>
        <BriefProvider>
          <Sprite />
          <a href="#main" className="skip-link">Skip to content</a>
          <Navbar />
          <main id="main">
            <Hero />
            <Marquee />
            <About />
            <Manifesto />
            <Spotlight />
            <Work />
            <Capabilities />
            <Directors />
            <Awards />
            <SectionPlaceholder id="contact" header={SECTIONS.contact} alt phase={7} />
          </main>
          <Footer />
          <BackToTop />
          <VideoModal />
        </BriefProvider>
      </PlayerProvider>
    </ThemeProvider>
  );
}
