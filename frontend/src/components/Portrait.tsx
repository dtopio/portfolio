import { useState } from 'react';
import { motion } from 'framer-motion';

/** Portrait photo framed in a warm arch, with floating labels. Hidden if /portrait.png is missing. */
export default function Portrait({ onMissing }: { onMissing: () => void }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={loaded ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-64 sm:w-80"
    >
      {/* offset clay arch behind the photo */}
      <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full rounded-b-3xl bg-accent-soft" />

      <div className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-3xl ring-4 ring-surface shadow-[0_30px_60px_-30px_rgba(42,33,27,0.55)]">
        <motion.img
          src="/portrait.png"
          alt="Danil Top"
          onLoad={() => setLoaded(true)}
          onError={onMissing}
          initial={{ scale: 1.12 }}
          animate={loaded ? { scale: 1 } : {}}
          transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover object-[50%_35%]"
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-accent/20 to-transparent mix-blend-soft-light" />
      </div>

      <motion.span
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-20 -left-6 rounded-full border border-border bg-surface/90 px-3 py-1.5 text-xs font-medium text-heading shadow-md backdrop-blur sm:-left-12"
      >
        <span className="text-accent">●</span> Lead Dev @ Kehla
      </motion.span>
      <motion.span
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-14 -right-4 rounded-full border border-border bg-surface/90 px-3 py-1.5 text-xs font-medium text-heading shadow-md backdrop-blur sm:-right-10"
      >
        <span className="text-sage">●</span> Web + Mobile
      </motion.span>
    </motion.div>
  );
}
