export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 45% at 50% -5%, rgba(207,223,214,0.9), transparent 70%),' +
            'radial-gradient(40% 35% at 0% 40%, rgba(201,138,43,0.10), transparent 70%),' +
            'radial-gradient(45% 40% at 100% 100%, rgba(47,93,80,0.10), transparent 70%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(27,31,29,0.07) 1px, transparent 0)',
          backgroundSize: '28px 28px',
          maskImage: 'linear-gradient(to bottom, black, transparent 70%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 70%)',
        }}
      />
    </div>
  );
}
