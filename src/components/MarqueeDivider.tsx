const MARQUEE_PHRASES = [
  'selected works',
  'wireframes & prototypes',
  'figma design systems',
  'react & tailwind interfaces',
  'brand & visual identity',
  'responsive web layouts',
];

export function MarqueeDivider() {
  const repeated = [...MARQUEE_PHRASES, ...MARQUEE_PHRASES];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-b border-zinc-200 bg-white py-3.5 select-none"
    >
      <div className="animate-marquee flex items-center gap-8 text-xs font-medium tracking-wide text-zinc-500 lowercase">
        {repeated.map((phrase, index) => (
          <span key={`${phrase}-${index}`} className="flex items-center gap-8 whitespace-nowrap">
            <span>{phrase}</span>
            <span className="text-zinc-300">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
