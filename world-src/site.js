/* Entry for the website: World.mount(el) shows the garden, World.leave() pauses it. It is built once and reused. */
import { create } from './main.js';
let host, w, ready, here = false;
window.World = {
  mount(el) { here = true; if (!host) { host = document.createElement('div'); host.style.cssText = 'position:absolute;inset:0'; } el.append(host);
    ready ||= create(host, { base: window.WORLD_BASE || '' }).then(x => { w = x; w.enter(); if (here) w.start(); window.__w = w; });
    if (w) { w.resize(); w.start(); } return ready; },
  leave() { here = false; if (w) { w.stop(); w.close(); } }
};
