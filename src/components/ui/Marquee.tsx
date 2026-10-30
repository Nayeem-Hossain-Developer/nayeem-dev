export function Marquee({
  items,
  reverse = false,
}: {
  items: string[];
  reverse?: boolean;
}) {
  const doubled = [...items, ...items];

  return (
    <div
      className="group relative flex overflow-hidden mask-fade-x"
      role="list"
      aria-label="Technologies I work with"
    >
      <div
        className="animate-marquee flex shrink-0 items-center gap-8 pr-8"
        style={reverse ? { animationDirection: "reverse" } : undefined}
      >
        {doubled.map((item, index) => (
          <span
            key={`${item}-${index}`}
            role="listitem"
            className="flex items-center gap-8 whitespace-nowrap text-sm font-medium tracking-wide text-muted/80 sm:text-base"
          >
            {item}
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-violet-400 to-cyan-400"
            />
          </span>
        ))}
      </div>
    </div>
  );
}
