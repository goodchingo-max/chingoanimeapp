import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

// Layout
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Scene } from './components/3d/Scene';
import { LoadingScreen } from './components/common/Loading';

// Pages
import { Home } from './pages/Home';
import { AnimeDetail } from './pages/AnimeDetail';
import { Search } from './pages/Search';
import { Genres } from './pages/Genres';
import { Profile } from './pages/Profile';
import { Watchlist } from './pages/Watchlist';

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/anime/:id" element={<AnimeDetail />} />
        <Route path="/trending" element={<Home />} />
        <Route path="/new-season" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/genres" element={<Genres />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/watchlist" element={<Watchlist />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-background text-white selection:bg-neon-purple selection:text-white">
        <AnimatePresence>
          {loading && <LoadingScreen />}
        </AnimatePresence>

        {/* 3D Background */}
        <Scene />

        {/* Ambient Glow */}
        <div className="bg-ambient-glow" />

        <Navbar />

        <main>
          <AnimatedRoutes />
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
