import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { CV_DOWNLOAD_URL } from '../services/api';
import type { Profile } from '../types';
import Magnetic from '../components/Magnetic';
import Marquee from '../components/Marquee';
import Portrait from '../components/Portrait';

const DEFAULT_TAGLINE = 'Lead Developer at Kehla · Full-Stack Web & Mobile';

const DEFAULT_SUMMARY =
  'I build production web and mobile apps with **React**, **Next.js**, **React Native** and **TypeScript**, plus **Vue** and **Laravel**, from UI design to APIs, databases and KHQR payments.';

const ROTATING = ['web apps', 'mobile apps', 'booking systems', 'dashboards', 'payment flows'];

function renderHighlighted(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <span key={index} className="font-medium text-accent-dark">
          {part.slice(2, -2)}
        </span>
      );
    }
    return part;
  });
}

const word = {
  hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { delay: 0.15 + i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % ROTATING.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <span className="relative inline-grid h-[1.3em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={ROTATING[i]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="col-start-1 row-start-1 font-serif text-accent italic"
        >
          {ROTATING[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero({ profile }: { profile: Profile | null }) {
  const ref = useRef<HTMLElement>(null);
  const [hasPhoto, setHasPhoto] = useState(true);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const stack = profile?.stack?.length
    ? profile.stack
    : ['React', 'Next.js', 'React Native', 'TypeScript', 'Vue 3', 'Laravel', 'Tailwind CSS', 'PostgreSQL'];

  return (
    <section ref={ref} id="top" className="relative">
      <motion.div
        style={{ y, opacity }}
        className={`mx-auto max-w-6xl px-6 pt-20 pb-12 sm:pt-28 ${
          hasPhoto ? 'grid items-center gap-12 text-center lg:grid-cols-[1.2fr_1fr] lg:text-left' : 'text-center'
        }`}
      >
        <div>
        <motion.p
          {...rise(0)}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3.5 py-1.5 text-sm text-text-muted shadow-sm backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage/70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
          </span>
          Open to freelance · {profile?.location ?? 'Phnom Penh, Cambodia'}
        </motion.p>

        <h1 className="mt-6 font-serif text-5xl font-semibold tracking-tight text-heading sm:text-7xl">
          {['Danil', 'Top'].map((w, i) => (
            <motion.span
              key={w}
              custom={i}
              variants={word}
              initial="hidden"
              animate="visible"
              className="mr-[0.25em] inline-block last:mr-0"
            >
              {w}
            </motion.span>
          ))}
        </h1>

        <motion.p {...rise(0.45)} className="mt-4 text-lg text-text-muted sm:text-xl">
          {profile?.tagline ?? DEFAULT_TAGLINE}
        </motion.p>

        <motion.p {...rise(0.55)} className="mt-6 text-2xl text-heading sm:text-3xl">
          I build <RotatingWord />
        </motion.p>

        <motion.p {...rise(0.65)} className={`mt-5 max-w-xl leading-relaxed text-text-muted ${hasPhoto ? 'mx-auto lg:mx-0' : 'mx-auto'}`}>
          {renderHighlighted(profile?.summary ?? DEFAULT_SUMMARY)}
        </motion.p>

        <motion.div {...rise(0.75)} className={`mt-9 flex flex-wrap items-center justify-center gap-4 ${hasPhoto ? 'lg:justify-start' : ''}`}>
          <Magnetic>
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-surface shadow-md shadow-accent/25 transition hover:bg-accent-dark"
            >
              View Projects
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </Magnetic>
          {profile?.has_cv && (
            <Magnetic>
              <a
                href={CV_DOWNLOAD_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex rounded-full border border-border bg-surface/70 px-6 py-3 text-sm font-medium text-heading backdrop-blur transition hover:border-accent hover:text-accent"
              >
                Download CV
              </a>
            </Magnetic>
          )}
          <Magnetic>
            <a
              href="#contact"
              className="inline-flex rounded-full border border-border bg-surface/70 px-6 py-3 text-sm font-medium text-heading backdrop-blur transition hover:border-accent hover:text-accent"
            >
              Contact Me
            </a>
          </Magnetic>
        </motion.div>
        </div>
        {hasPhoto && <Portrait onMissing={() => setHasPhoto(false)} />}
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.8 }}>
        <Marquee items={stack} />
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.2 }, y: { repeat: Infinity, duration: 2, ease: 'easeInOut' } }}
        className="mx-auto mt-2 mb-6 flex h-10 w-6 items-start justify-center rounded-full border-2 border-border p-1.5"
      >
        <span className="h-2 w-1 rounded-full bg-accent" />
      </motion.a>
    </section>
  );
}
