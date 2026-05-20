import React from 'react';
import { motion } from 'framer-motion';

export const LoadingScreen: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center"
    >
      <div className="relative mb-8">
        <motion.div
          animate={{
            rotate: 360,
            borderRadius: ["20%", "50%", "20%"],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear"
          }}
          className="w-20 h-20 bg-neon-purple shadow-neon-purple"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-white font-black text-2xl">C</span>
        </div>
      </div>

      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 200 }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="h-1 bg-neon-purple shadow-neon-purple rounded-full mb-4"
      />

      <motion.p
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="text-xs font-bold uppercase tracking-[0.5em] text-white font-anime"
      >
        Initializing Cinematic Experience
      </motion.p>
    </motion.div>
  );
};

export const Skeleton: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`animate-pulse bg-white/5 rounded-xl ${className}`} />
);

export const AnimeCardSkeleton: React.FC = () => (
  <div className="space-y-4">
    <Skeleton className="aspect-[2/3] w-full" />
    <Skeleton className="h-4 w-3/4" />
    <Skeleton className="h-3 w-1/2" />
  </div>
);
