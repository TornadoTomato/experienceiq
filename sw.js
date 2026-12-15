"use strict";
const PREFIX='experienceiq-portfolio:'+self.registration.scope+':';
const CACHE=PREFIX+'portfolio-v045-two-year-20261214';
const CORE=["./app.js?v=045", "./assets/editorial.webp", "./assets/icon-192.png", "./assets/icon-512.png", "./assets/learning.webp", "./assets/market.webp", "./assets/travel.webp", "./forecast.js", "./index.html", "./manifest.webmanifest", "./market.js", "./marketing_lab.js", "./media.js", "./project.html", "./pwa.js", "./snapshot.js?v=045", "./snapshot.json", "./style.css", "./technical.js", "./validation.js"];
const urls=new Set(CORE.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;
 if(r.mode==='navigate'&&(u.href.split(/[?#]/)[0]===self.registration.scope||urls.has(u.href.split(/[?#]/)[0]))){const path=u.pathname.endsWith('/project.html')?'./project.html':'./index.html';e.respondWith(fetch(r,{cache:"no-cache"}).then(v=>{if(!v.ok)throw Error("network");return v;}).catch(()=>caches.open(CACHE).then(c=>c.match(path))));return;}
 if(urls.has(u.href))e.respondWith(fetch(r,{cache:"no-cache"}).then(v=>{if(!v.ok)throw Error("network");return v;}).catch(()=>caches.open(CACHE).then(c=>c.match(r))));
});
