import { Link } from 'react-router-dom';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import type { MouseEvent } from 'react';
import type { Project } from '../types';
import EditProjectDialog from './EditProjectDialog';
import ToggleProjectFeaturedButton from './ToggleProjectFeaturedButton';
import { useAdmin } from '../context/AdminContext';
import { fadeUpItem } from '../lib/motion';

export default function ProjectCard({
  project,
  onUpdated,
  editable = true,
}: {
  project: Project;
  onUpdated?: () => void;
  editable?: boolean;
}) {
  const { token } = useAdmin();
  const showAdminControls = editable && !!onUpdated && !!token;

  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const rx = useSpring(0, { stiffness: 150, damping: 18 });
  const ry = useSpring(0, { stiffness: 150, damping: 18 });
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mx}% ${my}%, rgba(233,196,168,0.35), transparent 60%)`;

  function onMove(e: MouseEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    mx.set(px * 100);
    my.set(py * 100);
    ry.set((px - 0.5) * 6);
    rx.set((0.5 - py) * 6);
  }

  function onLeave() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.article
      variants={fadeUpItem}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface/80 p-6 shadow-[0_1px_2px_rgba(42,33,27,0.04),0_8px_24px_-12px_rgba(42,33,27,0.12)] backdrop-blur transition-[border-color,box-shadow] duration-300 hover:border-accent/40 hover:shadow-[0_2px_4px_rgba(42,33,27,0.05),0_24px_48px_-20px_rgba(184,97,63,0.35)]"
    >
      <motion.div
        aria-hidden
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="flex items-start justify-between gap-2">
        <h3 className="relative text-xl font-semibold text-heading">
          <Link to={`/projects/${project.id}`} className="hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <div className="flex items-center gap-2">
          {project.featured && (
            <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-mono text-accent">
              featured
            </span>
          )}
          {showAdminControls && (
            <>
              <ToggleProjectFeaturedButton project={project} onUpdated={onUpdated} />
              <EditProjectDialog project={project} onUpdated={onUpdated} />
            </>
          )}
        </div>
      </div>

      <p className="relative mt-3 flex-1 text-sm leading-relaxed text-text-muted">{project.description}</p>

      <ul className="relative mt-4 flex flex-wrap gap-2">
        {project.tech_stack.map((tech) => (
          <li
            key={tech}
            className="relative rounded-full bg-bg px-2.5 py-1 font-mono text-xs text-accent-dark ring-1 ring-border"
          >
            {tech}
          </li>
        ))}
      </ul>

      <div className="relative mt-5 flex gap-4 text-sm">
        <Link to={`/projects/${project.id}`} className="text-text-muted transition hover:text-accent">
          View Details →
        </Link>
        {project.github_url && (
          <a
            href={project.github_url}
            target="_blank"
            rel="noreferrer"
            className="text-text-muted transition hover:text-accent"
          >
            GitHub →
          </a>
        )}
        {project.demo_url && (
          <a
            href={project.demo_url}
            target="_blank"
            rel="noreferrer"
            className="text-text-muted transition hover:text-accent"
          >
            Live demo →
          </a>
        )}
      </div>
    </motion.article>
  );
}
