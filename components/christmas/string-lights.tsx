const COLORS = ["#ff3b3b", "#ffc94d", "#fff4d6", "#ffc94d"]

export function StringLights() {
  return (
    <div aria-hidden className="absolute top-full inset-x-0 h-4 overflow-hidden pointer-events-none">
      <div className="flex w-max">
        {Array.from({ length: 100 }, (_, i) => {
          const color = COLORS[i % COLORS.length]
          return (
            <div key={i} className="relative w-10 h-4 shrink-0">
              {/* Wire */}
              <div className="absolute -top-2 inset-x-0 h-3.5 border-b border-white/25 rounded-[50%]" />
              {/* Bulb */}
              <span
                className="xmas-bulb absolute top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-2 rounded-full"
                style={{ background: color, boxShadow: `0 0 8px 1px ${color}`, animationDelay: `${(i % 4) * -0.6}s` }}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}
