// Flake values are derived from the index so server and client render the same markup.
const FLAKES = Array.from({ length: 45 }, (_, i) => ({
  left: (i * 37.7) % 100,
  size: 2 + (i % 4),
  duration: 9 + ((i * 7) % 11),
  delay: -((i * 13) % 20),
  opacity: 0.25 + ((i * 3) % 5) * 0.1,
}))

export function Snowfall() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none motion-reduce:hidden">
      {FLAKES.map((f, i) => (
        <div
          key={i}
          className="xmas-flake absolute inset-y-0"
          style={{ left: `${f.left}%`, animationDuration: `${f.duration}s`, animationDelay: `${f.delay}s` }}
        >
          <span
            className="block rounded-full bg-white"
            style={{ width: f.size, height: f.size, opacity: f.opacity }}
          />
        </div>
      ))}
    </div>
  )
}
