import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { LoadingScreen } from './components/common/LoadingScreen';
import { Navbar } from './components/common/Navbar';
import { ScrollToTopButton } from './components/common/ScrollToTopButton';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Mindset } from './sections/Mindset';
import { Companies } from './sections/Companies';
import { Achievements } from './sections/Achievements';
import { Quotes } from './sections/Quotes';
import { FutureVision } from './sections/FutureVision';
import { Community } from './sections/Community';
import { Footer } from './sections/Footer';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <ThemeProvider>
      {loading && <LoadingScreen onFinish={() => setLoading(false)} />}

      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent-blue focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      <Navbar />

      <main>
        <Hero />
        <About />
        <Mindset />
        <Companies />
        <Achievements />
        <Quotes />
        <FutureVision />
        <Community />
      </main>

      <Footer />
      <ScrollToTopButton />
    </ThemeProvider>
  );
}

export default App;
