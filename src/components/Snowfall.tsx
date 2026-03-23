import { useMemo } from "react";

interface Flake {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  colorClass: string;
}

const Snowfall = () => {
  const flakes = useMemo<Flake[]>(() =>
    Array.from({ length: 35 }, (_, i) => {
      const colorRand = Math.random();
      let colorClass = "golden";
      if (colorRand > 0.6) colorClass = "golden-light";
      if (colorRand > 0.85) colorClass = "golden-sparkle";
      return {
        id: i,
        left: Math.random() * 100,
        size: Math.random() * 12 + 8,
        duration: Math.random() * 12 + 10,
        delay: Math.random() * 15,
        colorClass,
      };
    }), []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {flakes.map((f) => (
        <div
          key={f.id}
          className={`snowflake ${f.colorClass}`}
          // eslint-disable-next-line react/forbid-dom-props
          style={
            {
              "--flake-left": `${f.left}%`,
              "--flake-size": `${f.size}px`,
              "--flake-duration": `${f.duration}s`,
              "--flake-delay": `${f.delay}s`,
            } as React.CSSProperties
          }
        >
          ✦
        </div>
      ))}
    </div>
  );
};

export default Snowfall;
