import { motion } from 'framer-motion';
import { Briefcase, MapPin, Rocket, Smartphone } from 'lucide-react';
import Section from '../components/Section';
import EditProfileDialog from '../components/EditProfileDialog';
import Polaroid from '../components/Polaroid';
import type { Profile } from '../types';
import { staggerContainer, fadeUpItem } from '../lib/motion';

const DEFAULT_BIO = `I'm a dual-degree Computer Science (Fort Hays State University, Kansas) and Information Technology Management (American University of Phnom Penh) graduate. As a Software Developer and Teaching Assistant at AUPP, I shipped end-to-end features on two large-scale platforms — Request Engine and a High School Student Information System — spanning UI/UX, REST API integration, database operations, and performance optimisation.

Outside of work, I'm into gaming, open-source, content creation on YouTube, and tinkering with my Arch Linux + Hyprland setup. I enjoy owning features end-to-end and applying best practices across the full development lifecycle.`;

export default function About({
  profile,
  onUpdated,
}: {
  profile: Profile | null;
  onUpdated: () => void;
}) {
  const FACTS = [
    { label: 'Now', value: 'Lead Dev @ Kehla', icon: Briefcase },
    { label: 'Shipping since', value: '2024', icon: Rocket },
    { label: 'Builds for', value: 'Web & mobile', icon: Smartphone },
    { label: 'Based in', value: 'Phnom Penh', icon: MapPin },
  ];
  const paragraphs = (profile?.bio ?? DEFAULT_BIO).split(/\n{2,}/).filter(Boolean);

  return (
    <Section
      id="about"
      index={1}
      title="About"
      action={profile && <EditProfileDialog profile={profile} onUpdated={onUpdated} />}
    >
      <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div className="max-w-2xl space-y-4 leading-relaxed text-text-muted">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="w-full md:w-72">
          <Polaroid src="/kehla-booth.jpg" caption="Kehla · FrancoTech 2026" />
        </div>
      </div>

      <motion.dl
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="mt-14 grid grid-cols-2 gap-x-6 gap-y-6 rounded-3xl bg-accent-soft/35 px-6 py-7 sm:px-8 md:grid-cols-4"
      >
        {FACTS.map(({ label, value, icon: Icon }) => (
          <motion.div key={label} variants={fadeUpItem} className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-surface text-accent shadow-sm">
              <Icon className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <div className="min-w-0">
              <dt className="text-xs text-text-muted">{label}</dt>
              <dd className="font-display text-[15px] font-semibold whitespace-nowrap text-heading sm:text-base">
                {value}
              </dd>
            </div>
          </motion.div>
        ))}
      </motion.dl>
    </Section>
  );
}
