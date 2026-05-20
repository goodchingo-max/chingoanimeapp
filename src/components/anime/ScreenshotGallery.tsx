import { motion } from 'framer-motion';
import { useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

interface ScreenshotGalleryProps {
  screenshots: string[];
}

export const ScreenshotGallery = ({ screenshots }: ScreenshotGalleryProps) => {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  return (
    <section className="py-12 px-6 lg:px-20">
      <h2 className="text-3xl mb-8 neon-text-purple">Gallery</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {screenshots.map((src, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, zIndex: 10 }}
            className="relative aspect-video rounded-xl overflow-hidden cursor-pointer group border border-white/10"
            onClick={() => setSelectedImg(src)}
          >
            <img
              src={src}
              alt={`Screenshot ${index + 1}`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Maximize2 className="text-white" />
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 md:p-20"
            onClick={() => setSelectedImg(null)}
          >
            <button
              className="absolute top-10 right-10 text-white/50 hover:text-white transition-colors"
              onClick={() => setSelectedImg(null)}
            >
              <X size={40} />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              src={selectedImg}
              alt="Preview"
              className="max-w-full max-h-full rounded-lg shadow-2xl border border-white/20"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
