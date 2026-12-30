import { createContext, useContext, useLayoutEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';

const Settings = createContext(null);
const preferenceKey = 'looplane-animations';

function readChoice() {
  try {
    const saved = localStorage.getItem(preferenceKey);
    if (saved === 'full' || saved === 'reduced') return saved;
  } catch {
    // The setting still works for this session without browser storage.
  }
  return 'system';
}

export function NotebookMotion({ children }) {
  const [choice, setChoice] = useState(readChoice);
  const [media] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)'));
  const [systemReduced, setSystemReduced] = useState(media.matches);
  const reduced = choice === 'system' ? systemReduced : choice === 'reduced';
  const unlock = useRef(null);

  useLayoutEffect(() => {
    const sync = () => setSystemReduced(media.matches);
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, [media]);

  useLayoutEffect(() => {
    document.documentElement.dataset.motion = reduced ? 'reduced' : 'full';
  }, [reduced]);

  function choose(value) {
    setChoice(value);
    try {
      if (value === 'system') localStorage.removeItem(preferenceKey);
      else localStorage.setItem(preferenceKey, value);
    } catch {
      // Browser storage is optional.
    }
  }

  return (
    <Settings.Provider value={{ choice, choose, unlock, reduced }}>
      <MotionConfig reducedMotion={reduced ? 'always' : 'never'}>{children}</MotionConfig>
    </Settings.Provider>
  );
}

export function AnimationControl() {
  const { choice, choose } = useContext(Settings);
  return (
    <label className="animation-choice">
      Animations
      <select aria-label="Animations" value={choice} onChange={(event) => choose(event.target.value)}>
        <option value="system">System</option>
        <option value="full">Full</option>
        <option value="reduced">Reduced</option>
      </select>
    </label>
  );
}

// Remember a first completion only until the next visit to the lane.
export function useStickerAward(lessonId, attempts) {
  const { unlock } = useContext(Settings);
  useLayoutEffect(() => {
    if (attempts === 1) unlock.current = lessonId;
  }, [lessonId, attempts, unlock]);
}

export function useLaneMotion(course, nextId) {
  const { unlock } = useContext(Settings);
  const journey = useRef(null);
  useLayoutEffect(() => {
    const page = journey.current;
    const lessons = course.units.flatMap((unit) => unit.lessons);
    const previous = lessons[lessons.findIndex((lesson) => lesson.id === nextId) - 1];
    const current = page.querySelector('.current');
    if (current && previous?.id === unlock.current) current.dataset.unlock = '';
    unlock.current = null;
    if (!('IntersectionObserver' in window)) return;

    page.dataset.drawing = '';
    // One observer for the whole course. Ink each row once, sleep offscreen doodles.
    const observer = new IntersectionObserver((entries) => {
      const fresh = entries.filter(
        ({ target, isIntersecting }) => isIntersecting && !target.hasAttribute('data-ink'),
      );
      const strokes = fresh.filter(({ target }) => target.matches('.done:not(:last-child)'));
      for (const { target, isIntersecting } of entries) {
        target.toggleAttribute('data-visible', isIntersecting);
      }
      let segment = 0;
      let guide = 0;
      for (const { target } of fresh) {
        if (target.matches('.done')) {
          target.style.setProperty('--segments', Math.max(1, strokes.length));
          target.style.setProperty('--order', segment++);
        } else {
          if (strokes.length) target.dataset.arrival = '';
          target.style.setProperty('--guide', guide++);
        }
        target.dataset.ink = '';
      }
    });
    page.querySelectorAll('.path-row').forEach((row) => observer.observe(row));
    return () => {
      observer.disconnect();
      delete page.dataset.drawing;
      if (current) delete current.dataset.unlock;
    };
  }, [course, nextId, unlock]);
  return journey;
}

export function EarnedXP({ value }) {
  const { reduced } = useContext(Settings);
  const steps = Math.min(25, value);
  if (!steps || reduced) return value;
  return (
    <span className="xp-count" style={{ '--steps': steps }}>
      <span className="xp-final">{value}</span>
      <span className="xp-reel" aria-hidden="true">
        {Array.from({ length: steps + 1 }, (_, i) => (
          <span key={i}>{Math.round((value * i) / steps)}</span>
        ))}
      </span>
    </span>
  );
}

export function PaperBits() {
  const { reduced } = useContext(Settings);
  if (reduced) return null;
  return (
    <span className="paper-bits" aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <i key={i} style={{ '--angle': i * 137.5 + 'deg', '--distance': (i % 3) + 1 }} />
      ))}
    </span>
  );
}
