import { Link } from 'react-router-dom';
import { Search, Menu, X, Bell, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-background/80 backdrop-blur-xl border-b border-glass-border py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-neon-purple rounded-lg flex items-center justify-center rotate-45 group-hover:rotate-90 transition-transform duration-500 shadow-neon-purple">
            <span className="text-white font-black text-xl -rotate-45 group-hover:-rotate-90 transition-transform duration-500">C</span>
          </div>
          <span className="text-2xl font-black tracking-tighter font-anime neon-text-purple">
            CHINGO<span className="text-white">ANIME</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8 ml-10">
          {['Home', 'Trending', 'New Season', 'Genres'].map((item) => (
            <Link
              key={item}
              to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`}
              className="text-sm font-medium text-white/70 hover:text-neon-purple transition-colors duration-300"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 group-focus-within:text-neon-purple transition-colors" />
            <input
              type="text"
              placeholder="Search anime..."
              className="w-full bg-glass border border-glass-border rounded-full py-2 pl-12 pr-4 focus:outline-none focus:border-neon-purple/50 focus:ring-1 focus:ring-neon-purple/50 transition-all text-sm"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="hidden sm:block text-white/70 hover:text-neon-purple transition-colors">
            <Heart className="w-5 h-5" />
          </button>
          <button className="hidden sm:block text-white/70 hover:text-neon-purple transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-neon-crimson rounded-full shadow-neon-crimson"></span>
          </button>
          <Link to="/profile" className="w-10 h-10 rounded-full border border-glass-border overflow-hidden cursor-pointer hover:border-neon-purple transition-colors">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Jules" alt="Profile" className="w-full h-full object-cover" />
          </Link>
          <button
            className="lg:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background/95 backdrop-blur-2xl border-b border-glass-border overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {['Home', 'Trending', 'New Season', 'Genres'].map((item) => (
                <Link
                  key={item}
                  to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`}
                  className="text-lg font-medium text-white/70 py-2 border-b border-glass-border/50"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                </Link>
              ))}
              <div className="relative w-full mt-4">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  type="text"
                  placeholder="Search anime..."
                  className="w-full bg-glass border border-glass-border rounded-xl py-3 pl-12 pr-4 focus:outline-none"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
