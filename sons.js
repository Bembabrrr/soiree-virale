/* ===== v1.29 : BRUITAGES + VIBRATIONS dans toute l'appli =====
   Sons synthétisés (Web Audio, aucun fichier). Deux réglages indépendants dans Réglages :
   settings.sound (bruitages) et settings.vibe (vibrations). Chargé après le script principal. */
(function(){
'use strict';
let last=0,lastKind='';
const ctx=()=>{try{actx=actx||new(window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume();return actx}catch(e){return null}};
/* une note : f en Hz (ou [f1,f2] = glissando), d en s, t = délai en s */
function note(f,d,type,vol,t){
  if(!settings.sound)return;const a=ctx();if(!a)return;
  try{const o=a.createOscillator(),g=a.createGain(),t0=a.currentTime+(t||0);
    o.type=type||'sine';
    if(Array.isArray(f)){o.frequency.setValueAtTime(f[0],t0);o.frequency.exponentialRampToValueAtTime(Math.max(20,f[1]),t0+d)}else o.frequency.setValueAtTime(f,t0);
    g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(vol||.1,t0+.01);g.gain.exponentialRampToValueAtTime(.0001,t0+d);
    o.connect(g);g.connect(a.destination);o.start(t0);o.stop(t0+d+.02)}catch(e){}
}
function noise(d,vol,t,hp){
  if(!settings.sound)return;const a=ctx();if(!a)return;
  try{const n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);
    for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*(1-i/n);
    const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain(),t0=a.currentTime+(t||0);
    s.buffer=b;f.type='bandpass';f.frequency.value=hp||2200;f.Q.value=.8;g.gain.value=vol||.05;
    s.connect(f);f.connect(g);g.connect(a.destination);s.start(t0)}catch(e){}
}
function vib(p){try{if(settings.vibe&&navigator.vibrate)navigator.vibrate(p)}catch(e){}}
/* anti-doublon : le même geste ne joue qu'un son (clic global + sfx.tap du code existant) */
function gate(kind,ms){const n=Date.now();if(n-last<(ms||55))return false;last=n;lastKind=kind;return true}

const S={
  tap(){note([520,760],.07,'triangle',.07);vib(8)},
  card(){note([330,660],.12,'triangle',.09);note(990,.08,'sine',.04,.05);vib(14)},
  nav(){noise(.16,.035,0,1800);note([300,520],.13,'sine',.05);vib(10)},
  back(){noise(.14,.03,0,1200);note([520,300],.12,'sine',.05);vib(8)},
  tog(){note(880,.05,'square',.04);note(1320,.06,'square',.035,.045);vib(12)},
  chip(){note([700,900],.045,'triangle',.05);vib(5)},
  open(){note([400,800],.14,'sine',.06);vib(10)},
  close(){note([700,380],.11,'sine',.05)},
  toast(){note(988,.07,'sine',.05);note(1319,.1,'sine',.045,.07)},
  ok(){note(523,.1,'triangle',.1);note(784,.16,'triangle',.1,.09);vib([15,40,20])},
  bad(){note([260,150],.28,'sawtooth',.09);vib([60,40,60])},
  win(){[523,659,784,1047,1319].forEach((f,i)=>note(f,.2,'triangle',.1,i*.1));noise(.4,.03,.45,5000);vib([30,60,30,60,120])},
  alarm(){[0,.25,.5].forEach(t=>note(880,.18,'square',.08,t));vib([200,100,200,100,200])},
  tick(){note(1100,.03,'square',.04);vib(6)},
  pop(){note([300,900],.09,'sine',.08);vib(10)}
};
window.SFX=S;

/* remplace les sons de base du code existant (les appels sfx.tap(), sfx.ok()… prennent le nouveau style) */
['tap','ok','bad','win','alarm'].forEach(k=>{sfx[k]=function(){if(k==='tap'&&!gate('tap'))return;S[k]()}});
beep=function(f,d,type,vol){note(f,d||.15,type,vol||.12)};
const _vibe=window.vibe;vibe=function(ms){vib(ms)};

/* ---- gestes : un seul écouteur pour tous les boutons de l'appli ---- */
const SEL='button,.btn,.gcard,.tog,.chip,.tab,.opt,.cat,.acc,.catrow,summary,[onclick]';
function kindOf(el){
  const c=el.className&&el.className.baseVal===undefined?String(el.className):'';
  if(/\bgcard\b/.test(c))return 'card';
  if(/\btog\b/.test(c))return 'tog';
  if(/\b(chip|tab|opt|cat|acc|catrow)\b/.test(c)||el.tagName==='SUMMARY')return 'chip';
  const oc=el.getAttribute('onclick')||'';
  if(/back\(/.test(oc)||/\bbk\b/.test(c))return 'back';
  return 'tap';
}
document.addEventListener('click',function(e){
  const t=e.target;if(!t||!t.closest)return;
  if(t.closest('canvas,.frw,#cam video'))return;
  const el=t.closest(SEL);if(!el||el.disabled)return;
  const k=kindOf(el);if(!gate(k))return;S[k]()
},true);

/* ---- transitions d'écran, fenêtres, messages ---- */
const _show=show;
show=function(id){const r=_show.apply(this,arguments);if(gate('nav',120))S.nav();return r};
const _om=openModal;openModal=function(){const r=_om.apply(this,arguments);if(gate('open',90))S.open();return r};
const _cm=closeModal;closeModal=function(){const was=$('#ov')&&$('#ov').classList.contains('open');const r=_cm.apply(this,arguments);if(was&&gate('close',90))S.close();return r};
const _toast=toast;toast=function(t){const r=_toast.apply(this,arguments);if(gate('toast',90))S.toast();return r};

/* ---- libellés des réglages ---- */
const _rs=renders.settings;
renders.settings=function(){_rs.apply(this,arguments);
  document.querySelectorAll('#setBox .tog').forEach(el=>{
    if(el.textContent.indexOf('Sons')>-1&&el.firstChild)el.firstChild.nodeValue='🔊 Bruitages (menus, boutons, jeux) ';
    if(el.textContent.indexOf('Vibrations')>-1&&el.firstChild)el.firstChild.nodeValue='📳 Vibrations (clics, résultats, alertes) '})};
})();
