import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  index: number;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function Section({ id, index, title, subtitle, action, children }: SectionProps) {
  return (
    <section id={id} className="mx-auto max-w-5xl scroll-mt-20 px-6 py-20">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="flex items-baseline gap-3"
      >
        <motion.span
          variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease } } }}
          className="font-mono text-sm text-accent"
        >
          {String(index).padStart(2, '0')}
        </motion.span>
        <motion.span
          variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 0.7, delay: 0.1, ease } } }}
          className="h-px w-10 origin-left bg-accent/60"
        />
        <motion.h2
          variants={{
            hidden: { opacity: 0, y: 20, filter: 'blur(6px)' },
            visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, delay: 0.15, ease } },
          }}
          className="text-3xl font-semibold text-heading sm:text-4xl"
        >
          {title}
        </motion.h2>
      </motion.div>

      {(subtitle || action) && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-3 flex flex-wrap items-center justify-between gap-3"
        >
          {subtitle ? <p className="text-text-muted">{subtitle}</p> : <span />}
          {action}
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7, delay: 0.2, ease }}
        className="mt-10"
      >
        {children}
      </motion.div>
    </section>
  );
}
