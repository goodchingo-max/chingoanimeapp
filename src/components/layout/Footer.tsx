import { Link } from 'react-router-dom';
import { Mail, Send, Globe, MessageCircle } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative mt-20 bg-background border-t border-glass-border pt-16 pb-8 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-neon-purple/5 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-neon-purple rounded flex items-center justify-center rotate-45">
                <span className="text-white font-black text-sm -rotate-45">C</span>
              </div>
              <span className="text-xl font-black tracking-tighter font-anime neon-text-purple">
                CHINGO<span className="text-white">ANIME</span>
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              The next generation anime streaming platform with ultra cinematic futuristic UI. Experience anime like never before.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-lg bg-glass border border-glass-border flex items-center justify-center text-white/50 hover:text-neon-purple hover:border-neon-purple/50 transition-all duration-300">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-glass border border-glass-border flex items-center justify-center text-white/50 hover:text-neon-purple hover:border-neon-purple/50 transition-all duration-300">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-glass border border-glass-border flex items-center justify-center text-white/50 hover:text-neon-purple hover:border-neon-purple/50 transition-all duration-300">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-6 font-anime uppercase tracking-wider text-sm">Navigation</h4>
            <ul className="space-y-4">
              {['Home', 'Trending Anime', 'New Season', 'Top Rated', 'Genres'].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-white/50 hover:text-white transition-colors text-sm">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-bold mb-6 font-anime uppercase tracking-wider text-sm">Support</h4>
            <ul className="space-y-4">
              {['Help Center', 'Terms of Service', 'Privacy Policy', 'Cookie Settings', 'Contact Us'].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-white/50 hover:text-white transition-colors text-sm">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold mb-6 font-anime uppercase tracking-wider text-sm">Newsletter</h4>
            <p className="text-white/50 text-sm mb-6">Stay updated with the latest releases and platform updates.</p>
            <div className="relative">
              <input
                type="email"
                placeholder="Email address"
                className="w-full bg-glass border border-glass-border rounded-xl py-3 px-4 focus:outline-none focus:border-neon-purple/50 transition-colors text-sm"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-neon-purple p-2 rounded-lg shadow-neon-purple hover:scale-105 transition-transform">
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-glass-border/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/30 uppercase tracking-widest font-medium">
          <p>© 2024 CHINGOANIME. ALL RIGHTS RESERVED.</p>
          <p>DESIGNED FOR THE FUTURE OF ANIME</p>
        </div>
      </div>
    </footer>
  );
};
