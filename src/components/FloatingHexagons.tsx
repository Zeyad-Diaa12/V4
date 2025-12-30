import { useEffect, useState } from "react";

interface Hexagon {
  id: number;
  size: number;
  x: number;
  y: number;
  delay: number;
  duration: number;
  opacity: number;
}

const FloatingHexagons = () => {
  const [hexagons, setHexagons] = useState<Hexagon[]>([]);

  useEffect(() => {
    const generated: Hexagon[] = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      size: Math.random() * 80 + 40,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
      duration: Math.random() * 10 + 10,
      opacity: Math.random() * 0.15 + 0.05,
    }));
    setHexagons(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hexagons.map((hex) => (
        <div
          key={hex.id}
          className="absolute"
          style={{
            left: `${hex.x}%`,
            top: `${hex.y}%`,
            width: hex.size,
            height: hex.size,
            opacity: hex.opacity,
            animation: `float ${hex.duration}s ease-in-out infinite`,
            animationDelay: `${hex.delay}s`,
          }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <linearGradient id={`hex-gradient-${hex.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(220, 100%, 46%)" />
                <stop offset="50%" stopColor="hsl(73, 100%, 57%)" stopOpacity="0.8" />
                <stop offset="100%" stopColor="hsl(255, 60%, 59%)" />
              </linearGradient>
            </defs>
            <polygon
              points="50,2.5 86.6,22.5 86.6,62.5 50,82.5 13.4,62.5 13.4,22.5"
              fill="none"
              stroke={`url(#hex-gradient-${hex.id})`}
              strokeWidth="2"
            />
          </svg>
        </div>
      ))}
    </div>
  );
};

export default FloatingHexagons;
