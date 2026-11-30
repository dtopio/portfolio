export default function Marquee({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  const row = [...items, ...items];

  return (
    <div className="marquee relative overflow-hidden py-6 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <ul className="marquee-track flex w-max gap-10">
        {row.map((item, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length}
            className="flex items-center gap-10 font-serif text-2xl text-text-muted/70 italic sm:text-3xl"
          >
            {item}
            <span className="text-accent/60 not-italic">✦</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
