import { useState } from 'react';
import { motion } from 'framer-motion';

/** Tilted photo print. Renders nothing if the image file isn't there. */
export default function Polaroid({ src, caption }: { src: string; caption: string }) {
  const [missing, setMissing] = useState(false);
  if (missing) return null;

  return (
    <motion.figure
      initial={{ opacity: 0, rotate: -8, y: 30 }}
      whileInView={{ opacity: 1, rotate: -3, y: 0 }}
      whileHover={{ rotate: 0, scale: 1.03 }}
      viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 120, damping: 14 }}
      className="mx-auto w-full max-w-xs rounded-md bg-surface p-3 pb-4 shadow-[0_20px_40px_-20px_rgba(42,33,27,0.35)] ring-1 ring-border"
    >
      <img
        src={src}
        alt={caption}
        loading="lazy"
        onError={() => setMissing(true)}
        className="aspect-4/3 w-full rounded-sm object-cover"
      />
      <figcaption className="mt-3 text-center font-serif text-sm text-text-muted italic">{caption}</figcaption>
    </motion.figure>
  );
}
