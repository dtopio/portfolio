import { motion } from 'framer-motion';

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E\")";

const drift = (x: number[], y: number[], duration: number) => ({
  animate: { x, y },
  transition: { duration, repeat: Infinity, repeatType: 'mirror' as const, ease: 'easeInOut' as const },
});

export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-bg">
      <motion.div
        {...drift([0, 60, -40], [0, 40, 20], 22)}
        className="absolute -top-40 left-1/2 h-144 w-xl -translate-x-1/2 rounded-full bg-accent-soft/45 blur-[140px]"
      />
      <motion.div
        {...drift([0, 80, 20], [0, -60, 30], 26)}
        className="absolute top-1/3 -left-40 h-112 w-md rounded-full bg-sage/25 blur-[140px]"
      />
      <motion.div
        {...drift([0, -70, -20], [0, -40, 50], 30)}
        className="absolute bottom-0 right-0 h-120 w-120 rounded-full bg-accent-soft/30 blur-[140px]"
      />
      <div className="absolute inset-0 opacity-40 mix-blend-multiply" style={{ backgroundImage: GRAIN }} />
    </div>
  );
}
