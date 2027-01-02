/* GetSkyReady visitor counter: pages, button taps and video progress. Never names, form text or the interview link. */
(()=>{const U='https://avdfngxmwvplhxefgaqo.supabase.co/functions/v1/track',W=window.GSR_TRACK||U;
const box=(s,k,v)=>{try{if(v===undefined)return s().getItem(k);s().setItem(k,v)}catch(_){return null}},L=()=>localStorage,S=()=>sessionStorage,id=()=>crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16));
if(/[?&]team\b/.test(location.search))box(L,'gsteam','1');if(box(L,'gsteam')||navigator.globalPrivacyControl)return;
const visitor=box(L,'gsv')||id();box(L,'gsv',visitor);let visit=box(S,'gsvisit');const fresh=!visit;visit=visit||id();box(S,'gsvisit',visit);
const q=new URLSearchParams(location.search);let from;if(fresh){const utm={};for(const k of['utm_source','utm_medium','utm_campaign','utm_content'])if(q.get(k))utm[k]=q.get(k).slice(0,120);from={utm,ref:(document.referrer.match(/^https?:\/\/[^/?#]+/)||[''])[0]};box(S,'gsfrom',JSON.stringify(from))}else try{from=JSON.parse(box(S,'gsfrom'))||{}}catch(_){from={}}
const page=('/'+location.pathname.split('/').pop().replace(/\.html$/,'').replace(/^index$/,'')).toLowerCase();let list=[],timer;
const go=()=>{clearTimeout(timer);timer=0;if(!list.length)return;const body=JSON.stringify({visitor,visit,...from,events:list.splice(0,20)});try{if(navigator.sendBeacon&&navigator.sendBeacon(W,body))return}catch(_){}fetch(W,{method:'POST',body,keepalive:true}).catch(()=>{})};
const add=(kind,label,num)=>{list.push({kind,page,label,num});if(kind==='order')go();else timer=timer||setTimeout(go,1500)};window.gsr=add;
add('view');addEventListener('pagehide',go);document.addEventListener('visibilitychange',()=>document.hidden&&go());
if(page!=='/interview'&&page!=='/student')document.addEventListener('click',e=>{const b=e.target.closest?.('a,button,summary');if(!b)return;let t=b.dataset.t||(b.innerText||b.getAttribute('aria-label')||'').replace(/\s+/g,' ').trim().slice(0,44);if(!t)return;
 const same=[...document.querySelectorAll('a,button')].filter(x=>x.offsetParent&&(x.innerText||'').replace(/\s+/g,' ').trim().slice(0,44)===t);if(!b.dataset.t&&same.length>1)t+=' ('+(same.indexOf(b)+1)+')';add('tap',t)},true);
/* video: one mark every 10 percent */
const mark=()=>{let top=-1;return p=>{p=Math.min(100,Math.floor(p*10+1e-6)*10);while(top<p){top=top<0?0:top+10;add('watch',undefined,top)}}};
document.querySelectorAll('video').forEach(v=>{const m=mark();v.addEventListener('timeupdate',()=>v.duration&&!v.muted&&m(v.currentTime/v.duration))});
const f=document.querySelector('iframe[src*="wistia"]');if(f)addEventListener('load',()=>{f.classList.add('wistia_embed');f.name=f.name||'wistia_embed';const hash=(f.src.match(/iframe\/(\w+)/)||[])[1],m=mark();(window._wq=window._wq||[]).push({id:hash,onReady:v=>v.bind('secondchange',s=>v.duration()&&m(s/v.duration()))});const s=document.createElement('script');s.async=true;s.src='https://fast.wistia.net/assets/external/E-v1.js';document.head.append(s)});
})();
