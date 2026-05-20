import { motion } from 'framer-motion';

interface StatProps {
  label: string;
  value: number;
  max: number;
  color: string;
}

const StatBar = ({ label, value, max, color }: StatProps) => {
  const percentage = (value / max) * 100;

  return (
    <div className="mb-6">
      <div className="flex justify-between mb-2">
        <span className="text-sm font-anime uppercase tracking-wider text-gray-400">{label}</span>
        <span className="text-sm font-bold" style={{ color }}>{value}{max === 100 ? '%' : ''}</span>
      </div>
      <div className="h-2 bg-white/5 rounded-full overflow-hidden border border-white/10">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          viewport={{ once: true }}
          className="h-full rounded-full"
          style={{
            backgroundColor: color,
            boxShadow: `0 0 10px ${color}`
          }}
        />
      </div>
    </div>
  );
};

export const AnimeStats = () => {
  return (
    <div className="glass-card p-8 rounded-2xl border-neon-blue/20">
      <h3 className="text-xl mb-8 neon-text-blue">Performance Metrics</h3>
      <StatBar label="Popularity" value={98} max={100} color="#00d4ff" />
      <StatBar label="Animation Quality" value={95} max={100} color="#9d4edd" />
      <StatBar label="Story Depth" value={88} max={100} color="#ff003c" />
      <StatBar label="Community Rating" value={9.2} max={10} color="#00d4ff" />

      <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-white/10">
        <div className="text-center">
          <div className="text-2xl font-anime text-neon-purple">#12</div>
          <div className="text-[10px] text-gray-500 uppercase">Global Rank</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-anime text-neon-crimson">850K</div>
          <div className="text-[10px] text-gray-500 uppercase">Watchlist</div>
        </div>
      </div>
    </div>
  );
};
