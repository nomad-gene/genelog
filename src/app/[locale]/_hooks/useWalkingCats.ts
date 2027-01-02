'use client';

import { useEffect, useRef } from 'react';
import type { MouseEvent } from 'react';
import { between, catReaction, pickOne, TAP_STREAK_MS } from '@/lib/cats';

/**
 * Things a cat can go and do at a scenery piece. The piece's `data-spot` is
 * `box`, `yarn`, `nap` (a cushion) or `tower`; a tower is either scratched or climbed
 */
type SpotKind = 'scratch' | 'climb' | 'box' | 'yarn' | 'nap';

type Plan = {
  spot: HTMLElement;
  kind: SpotKind;
  /** Which way the cat faces while at the spot */
  facing: number;
};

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
  /** The spot the cat is walking to */
  plan: Plan | null;
  /** The spot the cat is busy at */
  action: Plan | null;
  actionUntil: number;
  /** When a cat in a box next chews on it */
  chewAt: number;
  /** Taps in the current streak */
  taps: number;
  tapAt: number;
  /** Swipes left at the yarn ball before the cat loses interest */
  bats: number;
  /** The yarn ball the cat will chase once it stops rolling */
  chasing: HTMLElement | null;
  /** Climbing: 1 on the lower shelf, 2 on the top shelf, 3 jumping down */
  stage: number;
  /** Offset from the cat's spot on the floor while up the tower */
  perch: { x: number; y: number } | null;
  /** Will loaf and nap on the top shelf before coming down */
  sleepy: boolean;
};

/** Words the cats say, in the reader's language */
export type CatLines = {
  meow: string[];
  purr: string;
  hiss: string;
};

const RUN_SPEED = 140;
const CHASE_SPEED = 80;
const REST_MIN = 1800;
const REST_MAX = 5200;
const CHATTER_MIN = 5000;
const CHATTER_MAX = 13000;
/** Chance that a rested cat heads to a scenery piece instead of a random spot */
const SPOT_CHANCE = 0.4;
const SCRATCH_TIME = 2400;
const BOX_MIN = 4000;
const BOX_MAX = 7500;
const BAT_TIME = 450;
const HOP_TIME = 460;
/** Shelves of the tower, in its 22×26 viewBox units: center x and top y */
const LOWER_SHELF = { x: 15.5, y: 13 };
const TOP_SHELF = { x: 5.5, y: 4 };
const TOWER_HEIGHT = 26;
const ROLL_TIME = 900;

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Float the speech bubble or the heart above a cat */
function pop(cat: HTMLElement, kind: 'bubble' | 'heart', text?: string) {
  const el = cat.querySelector<HTMLElement>(`[data-pop="${kind}"]`);
  if (!el) return;
  if (text !== undefined) el.textContent = text;
  el.animate(
    {
      opacity: [0, 1, 1, 0],
      translate: ['0 4px', '0 0', '0 -2px', '0 -8px'],
    },
    { duration: kind === 'bubble' ? 1400 : 1000, easing: 'ease-out' },
  );
}

/** Show a mood on the cat (closed eyes, puffed up) for a moment */
function showMood(cat: HTMLElement, mood: 'purr' | 'hiss', bubble: string) {
  const el = cat.querySelector<HTMLElement>('[data-pop="bubble"]');
  if (el) el.dataset.mood = mood;
  cat.dataset.mood = mood;
  pop(cat, 'bubble', bubble);
  window.setTimeout(() => {
    delete cat.dataset.mood;
    if (el) delete el.dataset.mood;
  }, 1400);
}

/** Drop the spot a cat was walking to */
function dropPlan(cat: Cat) {
  if (cat.plan) delete cat.plan.spot.dataset.busy;
  if (cat.chasing) delete cat.chasing.dataset.busy;
  cat.plan = null;
  cat.chasing = null;
}

/** Get up from the spot a cat was busy at */
function leave(cat: Cat) {
  if (cat.action) delete cat.action.spot.dataset.busy;
  cat.action = null;
  cat.bats = 0;
  cat.stage = 0;
  cat.sleepy = false;
  delete cat.el.dataset.action;
  delete cat.el.dataset.pose;
  // Called down from the tower: drop straight back to its spot on the floor
  if (cat.perch) {
    const { x, y } = cat.perch;
    cat.perch = null;
    cat.el.style.translate = '';
    cat.el.animate(
      { translate: [`${x}px ${y}px`, '0 0'] },
      { duration: 320, easing: 'ease-in' },
    );
  }
}

/** Free everything a cat holds */
function release(cat: Cat) {
  dropPlan(cat);
  leave(cat);
}

/**
 * Roll the yarn ball away from the cat that batted it; it bounces off a wall
 * it is too close to
 */
function rollYarn(track: HTMLElement, yarn: HTMLElement, direction: number) {
  const area = track.getBoundingClientRect();
  const box = yarn.getBoundingClientRect();
  const room = (dir: number) =>
    dir > 0 ? area.right - box.right : box.left - area.left;
  const dir = room(direction) < 24 ? -direction : direction;
  const by = Math.min(between(40, 110), Math.max(0, room(dir) - 4));
  const from = Number(yarn.dataset.offset ?? 0);
  const to = from + dir * by;
  yarn.dataset.offset = String(to);
  yarn.style.translate = `${to}px 0`;
  yarn.animate(
    {
      translate: [`${from}px 0`, `${to}px 0`],
      rotate: ['0deg', `${dir * by * 6}deg`],
    },
    { duration: ROLL_TIME, easing: 'cubic-bezier(.2,.7,.3,1)' },
  );
}

/**
 * Reserve a scenery piece for a cat and work out where it should stand
 * @returns Track position (0–1) to walk to
 */
function planSpot(track: HTMLElement, cat: Cat, spot: HTMLElement) {
  const type = spot.dataset.spot;
  const kind: SpotKind =
    type === 'tower'
      ? Math.random() < 0.55
        ? 'climb'
        : 'scratch'
      : (type as SpotKind);
  const area = track.getBoundingClientRect();
  const box = spot.getBoundingClientRect();
  const width = cat.el.offsetWidth;
  const distance = area.width - width;
  const left = box.left - area.left;
  const fromLeft = cat.position * distance + width / 2 < left + box.width / 2;
  let x: number;
  let facing: number;
  if (kind === 'box' || kind === 'nap') {
    // Sit in the middle of the box or cushion
    x = left + (box.width - width) / 2;
    facing = Math.random() < 0.5 ? 1 : -1;
  } else {
    // Stand beside the piece with the front paws on its edge
    x = fromLeft ? left - width * 0.8 : box.right - area.left - width * 0.2;
    facing = fromLeft ? 1 : -1;
  }
  dropPlan(cat);
  spot.dataset.busy = '';
  cat.plan = { spot, kind, facing };
  return Math.max(0, Math.min(1, x / distance));
}

/**
 * Pixel cats wandering a track
 * Client Hook
 * @returns Track ref, a ref setter per cat, and the click handler
 */
export function useWalkingCats(count: number, lines: CatLines) {
  const trackRef = useRef<HTMLButtonElement>(null);
  const catEls = useRef<(HTMLSpanElement | null)[]>([]);
  const cats = useRef<Cat[]>([]);
  const linesRef = useRef(lines);

  useEffect(() => {
    linesRef.current = lines;
  });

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
              speed: between(22, 36),
              chatterAt: start + between(1500, CHATTER_MAX),
              plan: null,
              action: null,
              actionUntil: 0,
              chewAt: 0,
              taps: 0,
              tapAt: 0,
              bats: 0,
              chasing: null,
              stage: 0,
              perch: null,
              sleepy: false,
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

    /** Pick the next wander target: usually a random spot, sometimes a free scenery piece */
    function pickTarget(cat: Cat) {
      cat.target = Math.random();
      const spots = [
        ...track.querySelectorAll<HTMLElement>('[data-spot]:not([data-busy])'),
      ];
      if (!spots.length || Math.random() > SPOT_CHANCE || distance <= 0) return;

      cat.target = planSpot(track, cat, pickOne(spots));
    }

    /** Jump to an offset from the cat's floor spot, along an arc, and stay there */
    function hopTo(cat: Cat, x: number, y: number) {
      const from = cat.perch ?? { x: 0, y: 0 };
      const peak = Math.min(from.y, y) - 14;
      cat.el.style.setProperty('--facing', String(x >= from.x ? 1 : -1));
      cat.el.animate(
        [
          { translate: `${from.x}px ${from.y}px` },
          { translate: `${(from.x + x) / 2}px ${peak}px`, offset: 0.45 },
          { translate: `${x}px ${y}px` },
        ],
        { duration: HOP_TIME, easing: 'ease-out' },
      );
      cat.el.style.translate = `${x}px ${y}px`;
      cat.perch = { x, y };
    }

    /** Offset that puts the cat on a tower shelf */
    function shelfOffset(cat: Cat, tower: Element, shelf: typeof TOP_SHELF) {
      const area = track.getBoundingClientRect();
      const box = tower.getBoundingClientRect();
      const unit = box.height / TOWER_HEIGHT;
      const center = cat.position * distance + cat.el.offsetWidth / 2;
      return {
        x: box.left - area.left + shelf.x * unit - center,
        y: -(TOWER_HEIGHT - shelf.y) * unit,
      };
    }

    /** Next step up (or down) the tower */
    function climb(cat: Cat, now: number) {
      const tower = cat.action!.spot;
      if (cat.stage === 1 && Math.random() < 0.7) {
        cat.stage = 2;
        cat.sleepy = Math.random() < 0.6;
        const { x, y } = shelfOffset(cat, tower, TOP_SHELF);
        hopTo(cat, x, y);
        cat.actionUntil =
          now + HOP_TIME + (cat.sleepy ? 800 : between(3500, 7000));
      } else if (cat.stage === 2 && cat.sleepy) {
        // On the top shelf: tuck into a loaf, doze off, then wake up
        nap(cat, now);
      } else if (cat.stage < 3) {
        // Jump down to the floor on a random side of the tower
        cat.stage = 3;
        delete cat.el.dataset.pose;
        const area = track.getBoundingClientRect();
        const box = tower.getBoundingClientRect();
        const width = cat.el.offsetWidth;
        const side =
          Math.random() < 0.5
            ? box.left - area.left - width * 0.9
            : box.right - area.left - width * 0.1;
        const landing = Math.max(0, Math.min(distance, side));
        hopTo(cat, landing - cat.position * distance, 0);
        cat.actionUntil = now + HOP_TIME;
      } else {
        // Landed: fold the offset back into the floor position
        cat.position = Math.max(
          0,
          Math.min(1, cat.position + cat.perch!.x / distance),
        );
        cat.perch = null;
        cat.el.style.translate = '';
        place(cat);
        leave(cat);
        cat.restUntil = now + between(REST_MIN, REST_MAX) / 2;
        pickTarget(cat);
      }
    }

    function arrive(cat: Cat, now: number) {
      const plan = cat.plan!;
      cat.plan = null;
      cat.action = plan;
      cat.el.dataset.action = plan.kind;
      cat.el.style.setProperty('--facing', String(plan.facing));
      if (plan.kind === 'box') {
        cat.actionUntil = now + between(BOX_MIN, BOX_MAX);
        cat.chewAt = now + between(900, 1800);
      } else if (plan.kind === 'yarn') {
        cat.actionUntil = now + BAT_TIME;
        if (cat.bats <= 0) cat.bats = Math.ceil(between(0, 3));
      } else if (plan.kind === 'nap') {
        // Step up onto the cushion; the nap itself runs in `nap`
        cat.sleepy = true;
        hopTo(cat, 0, -plan.spot.getBoundingClientRect().height * 0.7);
        cat.actionUntil = now + HOP_TIME;
      } else if (plan.kind === 'climb') {
        cat.stage = 1;
        const { x, y } = shelfOffset(cat, plan.spot, LOWER_SHELF);
        hopTo(cat, x, y);
        cat.actionUntil = now + HOP_TIME + between(1500, 3000);
      } else {
        cat.actionUntil = now + SCRATCH_TIME;
        plan.spot.animate(
          { rotate: ['0deg', '-1.5deg', '1.5deg', '0deg'] },
          { duration: 240, iterations: SCRATCH_TIME / 240 },
        );
      }
    }

    /**
     * Loaf, doze off, wake up; on the top shelf and on the cushion
     * @returns Whether the nap is over
     */
    function nap(cat: Cat, now: number) {
      const pose = cat.el.dataset.pose;
      if (!cat.sleepy) return true;
      if (!pose) {
        cat.el.dataset.pose = 'loaf';
        cat.actionUntil = now + between(1500, 3000);
      } else if (pose === 'loaf') {
        cat.el.dataset.pose = 'sleep';
        cat.actionUntil = now + between(7000, 13000);
      } else {
        delete cat.el.dataset.pose;
        cat.sleepy = false;
        cat.actionUntil = now + 900;
      }
      return false;
    }

    /** While at a spot: chew on the box now and then, then leave (hopping out of a box) */
    function stay(cat: Cat, now: number) {
      const action = cat.action!;
      if (action.kind === 'climb') {
        if (now >= cat.actionUntil) climb(cat, now);
        return;
      }
      if (action.kind === 'nap') {
        if (now < cat.actionUntil || !nap(cat, now)) return;
        // Awake: step off the cushion and wander again
        leave(cat);
        cat.restUntil = now + between(REST_MIN, REST_MAX) / 2;
        pickTarget(cat);
        return;
      }
      if (action.kind === 'yarn' && now >= cat.actionUntil) {
        // Bat the ball, then chase it while still interested
        rollYarn(track, action.spot, action.facing);
        const bats = cat.bats - 1;
        cat.action = null;
        delete cat.el.dataset.action;
        cat.bats = bats;
        cat.restUntil = now + ROLL_TIME;
        if (bats > 0) {
          cat.chasing = action.spot;
        } else {
          delete action.spot.dataset.busy;
          pickTarget(cat);
        }
        return;
      }
      if (now >= cat.actionUntil) {
        if (action.kind === 'box') {
          cat.el.animate(
            [
              { translate: '0 0' },
              { translate: '0 -14px' },
              { translate: '0 0' },
            ],
            { duration: 420, easing: 'ease-out' },
          );
        }
        release(cat);
        cat.restUntil = now + between(REST_MIN, REST_MAX) / 2;
        pickTarget(cat);
        return;
      }
      if (action.kind === 'box' && now >= cat.chewAt) {
        cat.chewAt = now + between(1100, 2200);
        // Jiggle sideways; tilting would lift a corner off the floor
        action.spot.animate(
          { translate: ['0 0', '-1px 0', '1px 0', '0 0'] },
          { duration: 180, iterations: 3 },
        );
        // Dip only the head and body, so nothing pokes out under the box
        cat.el
          .querySelector('[data-part="body"]')
          ?.animate(
            [
              { translate: '0 0' },
              { translate: '0 1.5px' },
              { translate: '0 0' },
            ],
            { duration: 180, iterations: 3 },
          );
      }
    }

    function move(cat: Cat, now: number, elapsed: number) {
      if (now >= cat.chatterAt) {
        cat.chatterAt = now + between(CHATTER_MIN, CHATTER_MAX);
        if (Math.random() < 0.6) {
          pop(cat.el, 'bubble', pickOne(linesRef.current.meow));
        } else {
          pop(cat.el, 'heart');
        }
      }
      if (cat.action) {
        if (cat.goal === null) return stay(cat, now);
        leave(cat);
      }

      const running = cat.goal !== null;
      if (!running && now < cat.restUntil) return;
      if (!running && cat.chasing) {
        const yarn = cat.chasing;
        cat.chasing = null;
        cat.target = planSpot(track, cat, yarn);
      }

      const target = cat.goal ?? cat.target;
      // A cat after the yarn ball trots; otherwise it strolls
      const speed = running
        ? RUN_SPEED
        : cat.plan?.kind === 'yarn'
          ? CHASE_SPEED
          : cat.speed;
      const stride = (speed * elapsed) / distance;
      const direction = target > cat.position ? 1 : -1;
      cat.el.style.setProperty('--facing', String(direction));

      if (Math.abs(target - cat.position) <= stride) {
        cat.position = target;
        cat.el.dataset.walking = 'false';
        cat.goal = null;
        if (cat.plan) {
          arrive(cat, now);
        } else {
          cat.restUntil = now + between(REST_MIN, REST_MAX);
          pickTarget(cat);
        }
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
      cats.current.forEach(release);
    };
  }, [count]);

  function setCat(index: number) {
    return (el: HTMLSpanElement | null) => {
      catEls.current[index] = el;
    };
  }

  /** Send a cat to a point on the track, dropping the spot it was heading to */
  function sendTo(cat: Cat, point: number) {
    dropPlan(cat);
    cat.goal = point;
  }

  /** The cat closest to a track position, among those allowed */
  function nearestCat(point: number, among: Cat[]) {
    return among.reduce((best, cat) =>
      Math.abs(cat.position - point) < Math.abs(best.position - point)
        ? cat
        : best,
    );
  }

  function interact(event: MouseEvent<HTMLButtonElement>) {
    const all = cats.current;
    if (!all.length) return;
    const reduced = prefersReducedMotion();
    const hit = all.find((cat) => cat.el.contains(event.target as Node));
    const spot = (event.target as Element).closest<HTMLElement>('[data-spot]');
    // The cat already sitting at the clicked piece, if any
    const occupant = spot && all.find((cat) => cat.action?.spot === spot);

    // A click on the yarn rolls it away from the click; the cat playing with it
    // (or the nearest idle one) chases it
    if (!reduced && event.detail && spot?.dataset.spot === 'yarn') {
      const area = event.currentTarget.getBoundingClientRect();
      const box = spot.getBoundingClientRect();
      const center = box.left + box.width / 2;
      rollYarn(event.currentTarget, spot, event.clientX < center ? 1 : -1);
      const holder = all.find(
        (cat) =>
          cat.plan?.spot === spot ||
          cat.action?.spot === spot ||
          cat.chasing === spot,
      );
      const idle = all.filter((cat) => !cat.action && cat.goal === null);
      const cat =
        holder ??
        nearestCat((center - area.left) / area.width, idle.length ? idle : all);
      if (holder) {
        holder.plan = null;
        holder.action = null;
        delete holder.el.dataset.action;
      } else {
        dropPlan(cat);
        leave(cat);
      }
      spot.dataset.busy = '';
      cat.chasing = spot;
      cat.goal = null;
      if (cat.bats <= 0) cat.bats = Math.ceil(between(0, 3));
      cat.restUntil = performance.now() + ROLL_TIME * 0.5;
      return;
    }

    // A click on a free scenery piece sends the nearest idle cat to play with it
    if (
      !reduced &&
      event.detail &&
      !hit &&
      spot &&
      spot.dataset.busy === undefined
    ) {
      const area = event.currentTarget.getBoundingClientRect();
      const box = spot.getBoundingClientRect();
      const point = (box.left + box.width / 2 - area.left) / area.width;
      const idle = all.filter((cat) => !cat.action && cat.goal === null);
      const cat = nearestCat(point, idle.length ? idle : all);
      cat.goal = planSpot(event.currentTarget, cat, spot);
      return;
    }

    // A click on the empty track calls the nearest cat over
    if (!reduced && event.detail && !hit && !occupant) {
      const area = event.currentTarget.getBoundingClientRect();
      const width = all[0].el.offsetWidth;
      const point = Math.max(
        0,
        Math.min(
          1,
          (event.clientX - area.left - width / 2) / (area.width - width),
        ),
      );
      sendTo(nearestCat(point, all), point);
      return;
    }

    // A click on a cat, on a box with a cat in it, or a keyboard press:
    // the reaction grows with the tap streak
    const cat = hit ?? occupant ?? pickOne(all);
    const inBox = cat.action?.kind === 'box';
    if (inBox && !reduced) {
      cat.action!.spot.animate(
        { translate: ['0 0', '-1px 0', '1px 0', '0 0'] },
        { duration: 160, iterations: 2 },
      );
    }
    const now = performance.now();
    // A tap wakes a loafing or napping cat; it stretches and soon comes down
    if (cat.el.dataset.pose) {
      delete cat.el.dataset.pose;
      cat.sleepy = false;
      cat.actionUntil = now + 1200;
    }
    cat.taps = now - cat.tapAt < TAP_STREAK_MS ? cat.taps + 1 : 1;
    cat.tapAt = now;
    const reaction = catReaction(cat.taps);

    if (reaction === 'heart') {
      if (!reduced) {
        // In a box the cat only pops its head up; it stays clipped by the box
        cat.el.animate(
          [
            { translate: '0 0' },
            { translate: inBox ? '0 -4px' : '0 -19px' },
            { translate: '0 0' },
          ],
          // Added on top, so a cat up the tower hops from its shelf
          {
            duration: inBox ? 360 : 480,
            easing: 'ease-in-out',
            composite: 'add',
          },
        );
      }
      pop(cat.el, 'heart');
    } else if (reaction === 'meow') {
      pop(cat.el, 'bubble', pickOne(linesRef.current.meow));
    } else if (reaction === 'purr') {
      showMood(cat.el, 'purr', linesRef.current.purr);
      pop(cat.el, 'heart');
    } else {
      // Pestered too long: puff up, hiss and run to the far side
      cat.taps = 0;
      showMood(cat.el, 'hiss', linesRef.current.hiss);
      if (!reduced) {
        cat.el.animate({ scale: ['1', '1.15', '1'] }, { duration: 320 });
        sendTo(cat, cat.position < 0.5 ? 1 : 0);
      }
    }
  }

  return { trackRef, setCat, interact };
}
