import { useEffect, useState } from 'react';

// Geeft een getal k terug dat in "duration" ms van 0 naar 1 gaat,
// zodra "start" true wordt. Handig om cijfers te laten optellen:
//   const k = useCountUp(started);
//   <Text>{Math.round(60543 * k)}</Text>
export default function useCountUp(start, duration = 1800) {
  const [k, setK] = useState(0);

  useEffect(() => {
    if (!start) return undefined;
    let frame;
    const t0 = Date.now();
    const step = () => {
      const x = Math.min(1, (Date.now() - t0) / duration);
      setK(1 - Math.pow(1 - x, 3)); // ease-out: snel beginnen, traag eindigen
      if (x < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [start]);

  return k;
}

// 60543 -> "60.543"
export const dots = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
