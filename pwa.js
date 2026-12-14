"use strict";
let installPrompt;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;const b=document.getElementById('installApp');if(b)b.hidden=false;});
window.addEventListener('appinstalled',()=>{installPrompt=null;const b=document.getElementById('installApp');if(b)b.hidden=true;});
document.addEventListener('DOMContentLoaded',()=>{
 const b=document.getElementById('installApp'),s=document.getElementById('offlineStatus');
 if(installPrompt)b.hidden=false;
 b.addEventListener('click',async()=>{if(!installPrompt)return;const p=installPrompt;installPrompt=null;b.hidden=true;try{await p.prompt();await p.userChoice;}catch{}});
 if('serviceWorker' in navigator&&window.isSecureContext){navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{s.textContent='Offline copy ready';}).catch(()=>{s.textContent='Offline setup unavailable';});}
 else{s.textContent='Use HTTPS or localhost for offline support';}
});
