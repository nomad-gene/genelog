/**
 * Visual tweaks from the settings panel (film grain, card tilt) and the category sidebar state.
 * Stored in cookies and applied to <html data-grain data-tilt> by a tiny
 * script in <head> before first paint, so static pages stay static and nothing flickers.
 */
export const TWEAKS = {
  grain: { cookie: 'glog-grain', values: ['off', 'on'], fallback: 'off' },
  tilt: { cookie: 'glog-tilt', values: ['0', '1', '2', '3'], fallback: '1' },
  sidebar: {
    cookie: 'glog-sidebar',
    values: ['open', 'closed'],
    fallback: 'open',
  },
} as const;

export type TweakName = keyof typeof TWEAKS;
export type TweakValue<N extends TweakName> =
  (typeof TWEAKS)[N]['values'][number];

/** Max card rotation in degrees for each tilt level. */
export const TILT_DEGREES: Record<TweakValue<'tilt'>, number> = {
  '0': 0,
  '1': 4,
  '2': 8,
  '3': 12,
};

/** One year, so the choice survives browser restarts. */
export const TWEAK_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/** Fired on window after a tweak changes, so every subscriber re-reads <html> data attributes. */
export const TWEAKS_EVENT = 'glog:tweaks';

/**
 * Inline script for <head>: copies the cookies (or fallbacks) onto <html> data attributes.
 * Unknown cookie values fall back, so a tampered cookie can't inject anything.
 */
export const TWEAKS_SCRIPT = `(function(){try{var t=${JSON.stringify(TWEAKS)},d=document.documentElement,c=document.cookie;for(var k in t){var m=c.match(new RegExp('(?:^|; )'+t[k].cookie+'=([^;]*)'));var v=m?m[1]:t[k].fallback;d.dataset[k]=t[k].values.indexOf(v)>=0?v:t[k].fallback}}catch(e){}})()`;
