'use client';

import { useEffect, useRef } from 'react';
import type { MouseEvent } from 'react';

type Cat = {
  el: HTMLSpanElement;
  /** Position along the track, 0 (left) to 1 (right) */
  position: number;
  /** Where the cat is wandering to on its own */
  target: number;
  /** Where a click sent the cat; wins over `target` */
  goal: number | null;
  restUntil: number;
  /** Wandering speed in px/s */
  speed: number;
  /** When the cat next meows or shows a heart on its own */
  chatterAt: number;
  /** Scenery the cat is heading to scratch */
  scratch: Element | null;
  /** Which way to face while scratching */
  scratchFacing: number;
  /** When the current scratching stops */
  scratchUntil: number;
};

const RUN_SPEED = 140;
const REST_MIN = 1800;
const REST_MAX = 5200;
const CHATTER_MIN = 5000;
const CHATTER_MAX = 13000;
const SCRATCH_CHANCE = 0.35;
const SCRATCH_TIME = 2400;

function restTime() {
  return REST_MIN + Math.random() * (REST_MAX - REST_MIN);
}

function chatterTime() {
  return CHATTER_MIN + Math.random() * (CHATTER_MAX - CHATTER_MIN);
}

/** Float the meow bubble or the heart above a cat */
function pop(cat: HTMLElement, kind: 'meow' | 'heart') {
  cat.querySelector(`[data-pop="${kind}"]`)?.animate(
    {
      opacity: [0, 1, 1, 0],
      translate: ['0 4px', '0 0', '0 -2px', '0 -8px'],
    },
    { duration: kind === 'meow' ? 1400 : 1000, easing: 'ease-out' },
  );
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Pixel cats wandering a track
 * Client Hook
 * @returns Track ref, a ref setter per cat, and the click handler
 */
export function useWalkingCats(count: number) {
  const trackRef = useRef<HTMLButtonElement>(null);
  const catEls = useRef<(HTMLSpanElement | null)[]>([]);
  const cats = useRef<Cat[]>([]);

  useEffect(() => {
    if (!trackRef.current) return;
    const track: HTMLButtonElement = trackRef.current;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const start = performance.now();
    cats.current = catEls.current.slice(0, count).flatMap((el, index) =>
      el
        ? [
            {
              el,
              position: (index + 1) / (count + 1),
              target: Math.random(),
              goal: null,
              restUntil: start + Math.random() * REST_MAX,
              speed: 22 + Math.random() * 14,
              chatterAt: start + 1500 + Math.random() * CHATTER_MAX,
              scratch: null,
              scratchFacing: 1,
              scratchUntil: 0,
            },
          ]
        : [],
    );
    let visible = false;
    let frame = 0;
    let previous = start;
    let distance = 0;

    function place(cat: Cat) {
      cat.el.style.transform = `translateX(${cat.position * distance}px)`;
    }

    /** Pick the next wander target: usually a random spot, sometimes a scenery piece to scratch */
    function pickTarget(cat: Cat) {
      const spots = track.querySelectorAll('[data-scratch]');
      cat.scratch = null;
      cat.target = Math.random();
      if (!spots.length || Math.random() > SCRATCH_CHANCE || distance <= 0) {
        return;
      }

      const spot = spots[Math.floor(Math.random() * spots.length)];
      const area = track.getBoundingClientRect();
      const box = spot.getBoundingClientRect();
      const width = cat.el.offsetWidth;
      const fromLeft =
        cat.position * distance + width / 2 <
        box.left - area.left + box.width / 2;
      // Stand beside the piece with the front paws on its edge
      const x = fromLeft
        ? box.left - area.left - width * 0.8
        : box.right - area.left - width * 0.2;
      cat.scratch = spot;
      cat.scratchFacing = fromLeft ? 1 : -1;
      cat.target = Math.max(0, Math.min(1, x / distance));
    }

    function startScratching(cat: Cat, now: number) {
      const spot = cat.scratch!;
      cat.scratch = null;
      cat.scratchUntil = now + SCRATCH_TIME;
      cat.restUntil = cat.scratchUntil + restTime();
      cat.el.style.setProperty('--facing', String(cat.scratchFacing));
      cat.el.dataset.action = 'scratch';
      spot.animate(
        { rotate: ['0deg', '-1.5deg', '1.5deg', '0deg'] },
        { duration: 240, iterations: SCRATCH_TIME / 240 },
      );
    }

    function move(cat: Cat, now: number, elapsed: number) {
      if (now >= cat.chatterAt) {
        cat.chatterAt = now + chatterTime();
        pop(cat.el, Math.random() < 0.6 ? 'meow' : 'heart');
      }
      if (
        cat.el.dataset.action &&
        (now >= cat.scratchUntil || cat.goal !== null)
      ) {
        delete cat.el.dataset.action;
      }

      const running = cat.goal !== null;
      if (!running && now < cat.restUntil) return;

      const target = cat.goal ?? cat.target;
      const stride = ((running ? RUN_SPEED : cat.speed) * elapsed) / distance;
      const direction = target > cat.position ? 1 : -1;
      cat.el.style.setProperty('--facing', String(direction));

      if (Math.abs(target - cat.position) <= stride) {
        cat.position = target;
        cat.el.dataset.walking = 'false';
        if (!running && cat.scratch) {
          startScratching(cat, now);
        } else {
          cat.restUntil = now + restTime();
        }
        cat.goal = null;
        pickTarget(cat);
      } else {
        cat.position += direction * stride;
        if (cat.el.dataset.walking !== 'true') cat.el.dataset.walking = 'true';
      }
      place(cat);
    }

    function step(now: number) {
      const elapsed = Math.min(now - previous, 50) / 1000;
      previous = now;
      if (distance > 0) for (const cat of cats.current) move(cat, now, elapsed);
      frame = requestAnimationFrame(step);
    }

    function sync() {
      cancelAnimationFrame(frame);
      previous = performance.now();
      if (visible && !reduced.matches) frame = requestAnimationFrame(step);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const resize = new ResizeObserver(() => {
      distance = track.clientWidth - (cats.current[0]?.el.offsetWidth ?? 0);
      cats.current.forEach(place);
    });
    resize.observe(track);
    observer.observe(track);
    reduced.addEventListener('change', sync);
    return () => {
      observer.disconnect();
      resize.disconnect();
      reduced.removeEventListener('change', sync);
      cancelAnimationFrame(frame);
    };
  }, [count]);

  function setCat(index: number) {
    return (el: HTMLSpanElement | null) => {
      catEls.current[index] = el;
    };
  }

  function interact(event: MouseEvent<HTMLButtonElement>) {
    const all = cats.current;
    if (!all.length) return;
    const reduced = prefersReducedMotion();
    const hit = all.find((cat) => cat.el.contains(event.target as Node));

    // A click on the empty track calls the nearest cat over
    if (!reduced && event.detail && !hit) {
      const area = event.currentTarget.getBoundingClientRect();
      const width = all[0].el.offsetWidth;
      const point = Math.max(
        0,
        Math.min(
          1,
          (event.clientX - area.left - width / 2) / (area.width - width),
        ),
      );
      const nearest = all.reduce((best, cat) =>
        Math.abs(cat.position - point) < Math.abs(best.position - point)
          ? cat
          : best,
      );
      nearest.goal = point;
      nearest.scratch = null;
      return;
    }

    // A click on a cat (or a keyboard press) makes one hop with a heart
    const cat = hit ?? all[Math.floor(Math.random() * all.length)];
    if (!reduced) {
      cat.el.animate(
        [{ translate: '0 0' }, { translate: '0 -19px' }, { translate: '0 0' }],
        { duration: 480, easing: 'ease-in-out' },
      );
    }
    pop(cat.el, 'heart');
  }

  return { trackRef, setCat, interact };
}
