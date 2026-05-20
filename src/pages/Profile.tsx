import React from 'react';
import { motion } from 'framer-motion';
import { User, Settings, Bell, Shield, CreditCard, LogOut, Edit2 } from 'lucide-react';
import { Button } from '../components/common/Button';

export const Profile: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 max-w-7xl mx-auto px-4 md:px-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <div className="glass-card p-8 text-center">
            <div className="relative w-32 h-32 mx-auto mb-6">
              <div className="w-full h-full rounded-full border-4 border-neon-purple p-1">
                <img
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Jules"
                  alt="Profile"
                  className="w-full h-full rounded-full object-cover bg-glass"
                />
              </div>
              <button className="absolute bottom-0 right-0 bg-neon-purple p-2 rounded-full shadow-neon-purple hover:scale-110 transition-transform">
                <Edit2 className="w-4 h-4 text-white" />
              </button>
            </div>
            <h2 className="text-2xl font-black font-anime uppercase tracking-tighter">Jules Engineer</h2>
            <p className="text-white/40 text-sm mb-6">Premium Member since 2024</p>
            <Button variant="neon" size="sm" className="w-full">Edit Profile</Button>
          </div>

          <div className="glass-card overflow-hidden">
            {[
              { icon: User, label: 'Account', active: true },
              { icon: Bell, label: 'Notifications', active: false },
              { icon: Shield, label: 'Privacy & Security', active: false },
              { icon: CreditCard, label: 'Subscription', active: false },
              { icon: Settings, label: 'Settings', active: false },
            ].map((item, i) => (
              <button
                key={i}
                className={`w-full flex items-center gap-4 px-6 py-4 text-sm font-bold uppercase tracking-widest transition-colors ${
                  item.active ? 'bg-neon-purple/10 text-neon-purple border-r-4 border-neon-purple' : 'text-white/50 hover:bg-white/5 hover:text-white'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
            <button className="w-full flex items-center gap-4 px-6 py-4 text-sm font-bold uppercase tracking-widest text-neon-crimson hover:bg-neon-crimson/10 transition-colors border-t border-glass-border">
              <LogOut className="w-5 h-5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-8">
          <section className="glass-card p-8">
            <h3 className="text-xl font-black font-anime uppercase tracking-tighter mb-8 flex items-center gap-3">
              <div className="w-1 h-6 bg-neon-purple shadow-neon-purple rounded-full"></div>
              Account Details
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Username</label>
                <div className="bg-white/5 border border-glass-border rounded-xl px-4 py-3 text-white">jules_engineer</div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Email</label>
                <div className="bg-white/5 border border-glass-border rounded-xl px-4 py-3 text-white">jules@example.com</div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Country</label>
                <div className="bg-white/5 border border-glass-border rounded-xl px-4 py-3 text-white">United States</div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Language</label>
                <div className="bg-white/5 border border-glass-border rounded-xl px-4 py-3 text-white">English (US)</div>
              </div>
            </div>
            <Button variant="outline" className="mt-8">Save Changes</Button>
          </section>

          <section className="glass-card p-8">
            <h3 className="text-xl font-black font-anime uppercase tracking-tighter mb-8 flex items-center gap-3">
              <div className="w-1 h-6 bg-neon-blue shadow-neon-blue rounded-full"></div>
              Subscription Plan
            </h3>
            <div className="bg-neon-purple/10 border border-neon-purple/50 rounded-2xl p-8 flex flex-col md:flex-row justify-between items-center gap-8">
              <div>
                <h4 className="text-2xl font-black font-anime uppercase tracking-tighter text-neon-purple mb-2">Chingo Premium+</h4>
                <p className="text-white/70">Enjoy 4K streaming, zero ads, and early access to new episodes.</p>
              </div>
              <div className="text-center md:text-right shrink-0">
                <p className="text-3xl font-black text-white">$9.99<span className="text-sm font-normal text-white/40">/mo</span></p>
                <p className="text-xs font-bold text-neon-blue uppercase tracking-widest mt-1">Next billing: June 15, 2024</p>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: 'Minutes Watched', value: '12.4k', color: 'purple' },
              { label: 'Anime Completed', value: '158', color: 'blue' },
              { label: 'Current Rank', value: 'Otaku', color: 'crimson' },
            ].map((stat, i) => (
              <div key={i} className="glass-card p-6 text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-2">{stat.label}</p>
                <p className={`text-4xl font-black font-anime ${
                  stat.color === 'purple' ? 'text-neon-purple' :
                  stat.color === 'blue' ? 'text-neon-blue' :
                  'text-neon-crimson'
                }`}>
                  {stat.value}
                </p>
              </div>
            ))}
          </section>
        </div>
      </div>
    </motion.div>
  );
};
