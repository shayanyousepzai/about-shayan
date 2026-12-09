import { useEffect, useRef, useState } from 'react';
import { useProgress } from '@react-three/drei';

export function LoadingScreen() {
  const { progress } = useProgress();
  const [ready, setReady] = useState(false);
  const [fading, setFading] = useState(false);
  const [gone, setGone] = useState(false);
  const maxProg = useRef(0);

  // Also ensure it finishes smoothly even when procedural geometry has 0 external assets
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 450);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (progress >= 100) setReady(true);
  }, [progress]);

  useEffect(() => {
    if (!ready) return;
    const t1 = setTimeout(() => setFading(true), 250);
    const t2 = setTimeout(() => setGone(true), 950);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [ready]);

  if (gone) return null;

  maxProg.current = Math.max(maxProg.current, ready ? 100 : Math.min(Math.max(progress, 25), 100));
  const r = 34;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - maxProg.current / 100);

  return (
    <div className={`loading-screen${fading ? ' is-hidden' : ''}`} aria-hidden="true">
      <div className="loading-ring">
        <svg viewBox="0 0 80 80">
          <circle className="lr-track" cx="40" cy="40" r={r} />
          <circle
            className="lr-arc"
            cx="40"
            cy="40"
            r={r}
            style={{ strokeDasharray: circ, strokeDashoffset: offset }}
          />
        </svg>
      </div>
    </div>
  );
}
