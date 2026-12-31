/* Entry for the website, built once and reused.
   World.mount(el) opens the full garden. World.page(el, { view, id, y }) stands the same garden in a page's header:
   view is a place, id a project whose exhibit goes on the plinth, and y() how far the header has scrolled away, 0 to 1.
   World.leave() pauses it. */
import { create } from './main.js';
let host, w, ready, seen = false, turn = 0;
const boot = () => { if (!host) { host = document.createElement('div'); host.style.cssText = 'position:absolute;inset:0'; } return ready ||= create(host, { base: window.WORLD_BASE || '' }).then(x => window.__w = w = x); };
window.World = {
  mount(el) { const me = ++turn; boot(); el.append(host); return ready.then(() => { if (me !== turn) return; if (!w.isReady) seen ? w.wake() : w.enter(); w.home(); w.start(); }); },
  page(el, o) { const me = ++turn; return boot().then(() => { if (me !== turn) return; seen = true; w.show(el, o); w.start(); }); },
  pause(on) { if (w) on ? w.stop() : w.start(); },
  leave() { turn++; if (w) w.stop(); }
};
