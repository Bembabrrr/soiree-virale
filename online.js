/* ==================== Soirée Virale v1.23 ====================
   1) MODE EN LIGNE « téléphone virtuel » : chacun joue sur son téléphone, même de chez soi (wifi ou 4G).
      - Ce téléphone (l'hôte) fait tourner le jeu, comme d'habitude.
      - Quand l'appli affiche « Passe le téléphone à Sami », c'est le téléphone de Sami qui reçoit l'écran (mot secret, vote,
        réponse…). Ses appuis sont rejoués chez l'hôte. Les autres voient l'écran commun (la même logique que le mode télé :
        seules les phases de TV_PUB sont publiques).
      - Relais : broker MQTT public via WebSocket sécurisé (comme Kems & Ligretto), messages chiffrés AES-GCM avec une clé tirée
        du code du salon. Ceux qui n'ont pas l'appli (iPhone compris) passent par la page GitHub Pages (même index.html).
   2) VOLET « SANS ANIMÉS » sur l'accueil : seulement les jeux jouables sans connaître les animés, avec des listes filtrées
      (thèmes, univers, catégories…) et des réglages enregistrés à part (clés sv_*_na).
   Chargé APRÈS le script principal d'index.html : il réutilise ses fonctions et ses données. */

/* ---------------------------------------------------------------- styles */
document.head.insertAdjacentHTML('beforeend',`<style>
.volet{display:flex;gap:8px;margin:14px 0 2px}
.volet button{flex:1;border:2px solid #ffffff1a;background:var(--card);color:#fff;font-weight:900;font-size:15px;padding:12px 6px;border-radius:16px;line-height:1.15}
.volet button small{display:block;font-size:11px;font-weight:700;color:var(--mu);margin-top:3px}
.volet button.on{background:linear-gradient(135deg,var(--pk),var(--vi));border-color:transparent;box-shadow:0 6px 20px #fe2c5550}
.volet button.on small{color:#ffffffcc}
#olBadge{position:fixed;left:10px;bottom:10px;z-index:30;height:42px;min-width:42px;border-radius:21px;border:2px solid var(--cy);background:#07070dd9;color:#fff;font-size:15px;font-weight:900;display:none;align-items:center;justify-content:center;gap:4px;padding:0 10px;box-shadow:0 0 14px #25f4ee55}
#olBadge.on{display:flex}
#olCover{position:fixed;inset:0;z-index:90;background:#07070df7;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;gap:14px}
#olCover b{font-size:23px;font-weight:900;max-width:420px}
#olCover span{color:var(--mu);font-size:15px;max-width:380px;line-height:1.4}
#olCover .btn{max-width:320px}
.olcode{font-size:44px;font-weight:900;letter-spacing:6px;text-align:center;color:var(--cy);text-shadow:0 0 22px #25f4ee66;margin:4px 0}
.olqr{display:block;margin:10px auto 4px;width:210px;height:210px;border-radius:14px;image-rendering:pixelated}
.olm{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid #ffffff0d}
.olm:last-child{border-bottom:none}
.olm .nm{flex:1;font-weight:800}
.olm .st{font-size:12px;color:var(--mu);font-weight:700}
.oldot{width:10px;height:10px;border-radius:50%;background:#555;flex-shrink:0}
.oldot.on{background:var(--ok);box-shadow:0 0 8px var(--ok)}
.olbar{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--mu);font-weight:800;margin:-4px 0 10px;flex-wrap:wrap}
.olbar b{color:#fff}
.olbar a{color:var(--cy);text-decoration:underline}
.olyou{display:flex;align-items:center;justify-content:space-between;gap:8px;background:linear-gradient(90deg,#25f4ee22,#a855f722);border:1px solid #25f4ee55;border-radius:14px;padding:9px 12px;font-weight:900;margin-bottom:6px}
.olyou button{border:none;background:var(--card2);color:#fff;font-weight:800;border-radius:10px;padding:7px 10px;font-size:12.5px}
#olrHold .top .iconb{visibility:hidden}
.olsheet{background:#12121d;border:1px solid #ffffff1a;border-radius:22px;padding:18px 16px;margin-top:14px}
.olsheet:empty{display:none}
.olsheet h3{margin:0 0 6px;font-size:21px;font-weight:900}
.olpress{opacity:.6}
.olhead{display:flex;align-items:center;gap:10px;margin-bottom:6px}
.olhead b{flex:1;font-size:19px;font-weight:900}
.oltm{min-width:66px;text-align:center;font-weight:900;font-size:22px;padding:4px 10px;border-radius:12px;border:2px solid var(--cy);background:var(--card2)}
.oltm.low{color:var(--pk);border-color:var(--pk)}
.olturn{font-weight:900;color:var(--cy);font-size:16px;margin:4px 0 8px;text-align:center}
.olph .row:empty{display:none}
.olph .top{display:none}
.olsec{text-align:center;padding:36px 10px}
.olsec .big{font-size:76px;line-height:1}
.olsec b{display:block;font-size:20px;font-weight:900;margin-top:12px}
.olsec .who{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:16px;color:var(--mu);font-weight:800}
.olboard{display:flex;flex-wrap:wrap;gap:6px;margin-top:16px}
.olboard div{display:flex;align-items:center;gap:6px;background:var(--card);border-radius:999px;padding:4px 10px 4px 4px;font-weight:800;font-size:13px}
.olboard i{font-style:normal;color:var(--cy);font-weight:900}
.olboard em{font-style:normal;color:var(--ok);font-size:11.5px}
.tvval{display:inline-block;background:var(--card2);border-radius:12px;padding:8px 14px;font-weight:800;min-width:60px;text-align:center}
</style>`);

/* ================================================================ 1) MODE EN LIGNE */
const OL_WEB='https://bembabrrr.github.io/soiree-virale/';
const OL_BROKERS=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt','wss://relais-jeux.bembabrrr.workers.dev/mqtt'];   /* le 4e = relais perso, essayé en premier */
const OL_ABC='ABCDEFGHJKLMNPQRSTUVWXYZ';
const OL_NOAUTO=['fro','chr'];   /* capteur de mouvement / chrono au centième : on reste sur le téléphone de l'hôte */
const OL_BLOCK=/\bback\(|stack\s*=|\bgo\(|\bshow\(|localStorage|editPlayer|location|\bol[A-Z]\w*\(|tvStart|tvStop|confirmBox/;
const olTE=new TextEncoder(),olTD=new TextDecoder();
const OL={role:null,code:'',key:null,h:'',mq:null,up:false,mid:store.get('sv_olmid',null)||('m'+uid()),
  mem:{},holder:null,holdAuto:false,holdN:0,lastPassKey:'',lastPub:'',pubAt:0,lastHold:'',pv:0,me:store.get('sv_olme',''),tick:null,
  st:null,hold:null,hseq:-1,rpv:-1,name:store.get('sv_olname',''),want:'',pingI:null,forceWho:false};
store.set('sv_olmid',OL.mid);
const olT=x=>'svirale1/'+OL.h+'/'+x;

/* ---------- chiffrement + compression ---------- */
async function olSha(s){return new Uint8Array(await crypto.subtle.digest('SHA-256',olTE.encode(s)))}
const olHex=b=>Array.from(b,x=>x.toString(16).padStart(2,'0')).join('');
async function olZip(u8){if(!window.CompressionStream)return null;try{const s=new Blob([u8]).stream().pipeThrough(new CompressionStream('deflate-raw'));return new Uint8Array(await new Response(s).arrayBuffer())}catch(e){return null}}
async function olUnzip(u8){const s=new Blob([u8]).stream().pipeThrough(new DecompressionStream('deflate-raw'));return new Uint8Array(await new Response(s).arrayBuffer())}
async function olSeal(obj,z){let raw=olTE.encode(JSON.stringify(obj)),flag=0;
  if(z&&raw.length>700){const c=await olZip(raw);if(c&&c.length<raw.length){raw=c;flag=1}}
  const body=new Uint8Array(raw.length+1);body[0]=flag;body.set(raw,1);
  const iv=crypto.getRandomValues(new Uint8Array(12));const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},OL.key,body));
  const out=new Uint8Array(12+ct.length);out.set(iv);out.set(ct,12);return out}
async function olOpen(u8){if(!u8||u8.length<29||!OL.key)return null;
  try{const pt=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:u8.slice(0,12)},OL.key,u8.slice(12)));let b=pt.slice(1);if(pt[0]===1)b=await olUnzip(b);return JSON.parse(olTD.decode(b))}catch(e){return null}}
async function olSend(topic,obj,retain,z){if(!OL.mq||!OL.up)return;try{const p=await olSeal(obj,z);OL.mq&&OL.mq.pub(topic,p,retain)}catch(e){}}

/* ---------- mini client MQTT 3.1.1 sur WebSocket (QoS 0) ---------- */
const OL_LIVE=new Set();let olHiddenAt=0;
function olResume(force){const away=force?1e9:olHiddenAt?Date.now()-olHiddenAt:0;olHiddenAt=0;if(away)OL_LIVE.forEach(x=>x.wake(away))}
document.addEventListener('visibilitychange',()=>{if(document.hidden)olHiddenAt=olHiddenAt||Date.now();else olResume()});
addEventListener('pageshow',e=>{if(e.persisted)olResume(true)});addEventListener('online',()=>olResume(true));
function olMq(url,cid,subs,onMsg,onUp,onDown){
  const m={ws:null,closed:false,up:false,buf:new Uint8Array(0),pid:1,ping:null,seen:Date.now(),fails:0,rt:null,wd:null};
  const cat=(...a)=>{let n=0;a.forEach(x=>n+=x.length);const o=new Uint8Array(n);let k=0;a.forEach(x=>{o.set(x,k);k+=x.length});return o};
  const str=s=>{const b=olTE.encode(s);return cat(new Uint8Array([b.length>>8,b.length&255]),b)};
  const vlen=n=>{const o=[];do{let d=n%128;n=Math.floor(n/128);if(n>0)d|=128;o.push(d)}while(n>0);return new Uint8Array(o)};
  const pkt=(h,body)=>cat(new Uint8Array([h]),vlen(body.length),body);
  const send=b=>{try{if(m.ws&&m.ws.readyState===1)m.ws.send(b)}catch(e){}};
  m.pub=(topic,payload,retain)=>{if(!m.up)return false;send(pkt(0x30|(retain?1:0),cat(str(topic),payload)));return true};
  const sub=t=>{send(pkt(0x82,cat(new Uint8Array([m.pid>>8&255,m.pid&255]),str(t),new Uint8Array([0]))));m.pid=m.pid%60000+1};
  function parse(){
    for(;;){const b=m.buf;if(b.length<2)return;let mul=1,n=0,i=1,d;
      do{if(i>=b.length)return;d=b[i++];n+=(d&127)*mul;mul*=128}while(d&128);
      if(b.length<i+n)return;const h=b[0],type=h>>4,body=b.slice(i,i+n);m.buf=b.slice(i+n);
      if(type===2){if(body[1]!==0)continue;m.up=true;m.fails=0;m.seen=Date.now();subs.forEach(sub);clearInterval(m.ping);m.ping=setInterval(()=>send(new Uint8Array([0xC0,0])),20000);onUp&&onUp()}
      else if(type===3){const qos=(h>>1)&3,tl=(body[0]<<8)|body[1],topic=olTD.decode(body.slice(2,2+tl));let k=2+tl;if(qos)k+=2;try{onMsg(topic,body.slice(k))}catch(e){}}
    }}
  function open(){
    if(m.closed)return;let ws;clearTimeout(m.rt);
    try{ws=new WebSocket(url,['mqtt'])}catch(e){m.rt=setTimeout(open,3000);return}
    m.ws=ws;ws.binaryType='arraybuffer';m.buf=new Uint8Array(0);
    ws.onopen=()=>send(pkt(0x10,cat(str('MQTT'),new Uint8Array([4,2,1,44]),str(cid))));
    ws.onmessage=e=>{m.seen=Date.now();m.buf=cat(m.buf,new Uint8Array(e.data));parse()};m.seen=Date.now();
    ws.onclose=ws.onerror=()=>{if(m.ws!==ws)return;m.ws=null;const was=m.up;m.up=false;clearInterval(m.ping);try{ws.close()}catch(e){}if(was&&onDown)onDown();if(!m.closed){clearTimeout(m.rt);m.rt=setTimeout(open,m.fails++<4?500:2500)}};
  }
  m.reconnect=()=>{if(m.closed)return;const ws=m.ws,was=m.up;m.ws=null;m.up=false;clearInterval(m.ping);clearTimeout(m.rt);if(ws){ws.onclose=ws.onerror=ws.onmessage=null;try{ws.close()}catch(e){}}if(was&&onDown)onDown();open()};
  m.wake=away=>{if(!m.closed&&(!m.up||away>2000))m.reconnect()};
  m.wd=setInterval(()=>{if(m.closed)return;if(m.up?Date.now()-m.seen>45000:m.ws&&m.ws.readyState===0&&Date.now()-m.seen>9000)m.reconnect()},4000);OL_LIVE.add(m);
  m.close=()=>{m.closed=true;OL_LIVE.delete(m);clearInterval(m.wd);clearTimeout(m.rt);clearInterval(m.ping);try{send(new Uint8Array([0xE0,0]));m.ws&&m.ws.close()}catch(e){}m.ws=null;m.up=false};
  open();return m;
}

/* ---------- connexion à un salon ---------- */
function olConnect(role,code5,bi){return new Promise(async res=>{
  try{OL.key=await crypto.subtle.importKey('raw',await olSha('svk|'+code5),'AES-GCM',false,['encrypt','decrypt']);OL.h=olHex(await olSha('svt|'+code5)).slice(0,24)}
  catch(e){toast('Ce navigateur ne gère pas le chiffrement 😕');res(false);return}
  const subs=role==='host'?[olT('c'),olT('h')]:[olT('h'),olT('p/'+OL.mid)];
  let done=false,to=null;const cid='sv'+Math.random().toString(36).slice(2,12);
  const mq=olMq(OL_BROKERS[bi],cid,subs,olOnMsg,()=>{OL.up=true;if(!done){done=true;clearTimeout(to);res(true)}else olReconnected();olRefresh()},()=>{OL.up=false;olRefresh()});
  OL.mq=mq;to=setTimeout(()=>{if(!done){done=true;mq.close();if(OL.mq===mq)OL.mq=null;res(false)}},7000);
})}
async function olOnMsg(topic,payload){
  if(OL.role==='member'&&topic===olT('h')&&!payload.length){olEnded();return}
  const m=await olOpen(payload);if(!m)return;
  if(OL.role==='host'&&topic===olT('c'))olHostMsg(m);
  else if(OL.role==='member'){if(topic===olT('h'))olMemPub(m);else olMemPriv(m)}
}
function olReconnected(){if(OL.role==='member')olHello();else{OL.lastPub='';OL.lastHold=''}}
const olCodeOk=c=>/^[A-Z]{5}[1-9]$/.test(c)&&!!OL_BROKERS[+c[5]-1];
const olLink=()=>OL_WEB+'#j='+OL.code;

/* ================= HÔTE ================= */
async function olCreate(){
  if(OL.role)return;
  const code5=Array.from({length:5},()=>OL_ABC[Math.floor(Math.random()*OL_ABC.length)]).join('');
  OL.role='host';OL.busy=true;renders.ol();
  for(const bi of [3,0,1,2]){
    if(await olConnect('host',code5,bi)){
      OL.busy=false;OL.code=code5+(bi+1);OL.mem={};OL.holder=null;OL.pv=0;OL.lastPub='';OL.lastHold='';OL.lastPassKey='';
      clearInterval(OL.tick);OL.tick=setInterval(olTick,450);olTick();sfx.ok();renders.ol();olBadge();
      try{if(settings.awake&&window.SV&&SV.keepOn)SV.keepOn(true)}catch(e){}
      return}
  }
  OL.role=null;OL.busy=false;toast('Impossible de joindre le relais : vérifie ta connexion internet');renders.ol();
}
async function olClose(){
  if(OL.role!=='host')return;
  clearInterval(OL.tick);OL.tick=null;
  const mq=OL.mq;try{await olSend(olT('h'),{t:'end'},false,false);mq&&mq.pub(olT('h'),new Uint8Array(0),true)}catch(e){}
  setTimeout(()=>{try{mq&&mq.close()}catch(e){}},400);
  OL.mq=null;OL.up=false;OL.role=null;OL.code='';OL.holder=null;OL.mem={};olCover();olBadge();sfx.tap();if(renders.ol)renders.ol();
}
function olHostMsg(m){
  if(!m||!m.mid||typeof m.mid!=='string')return;const now=Date.now();let me=OL.mem[m.mid];
  if(m.t==='hello'){
    const isNew=!me;me=OL.mem[m.mid]=Object.assign(me||{},{name:String(m.name||'').trim().slice(0,16),z:!!m.z,last:now,on:true});
    olBind(m.mid,m.pid,me.name);OL.lastPub='';if(OL.holder===m.mid)OL.lastHold='';
    const p=playerById(me.pid);if(isNew&&p)toast(`🌐 ${p.name} a rejoint le salon`);olRefresh();return}
  if(!me){OL.lastPub='';return}
  me.last=now;if(!me.on){me.on=true;olRefresh()}
  if(m.t==='ping'){if(OL.holder===m.mid&&m.hs!==OL.holdN)OL.lastHold='';return}
  if(m.t==='bye'){me.on=false;if(OL.holder===m.mid)olSetHolder(null);olRefresh();return}
  if(OL.holder!==m.mid)return;
  if(m.t==='click')olExec(m);else if(m.t==='inp')olInp(m);else if(m.t==='rev')olRev();else if(m.t==='give')olSetHolder(null);
}
/* Associe un téléphone à un joueur de la liste (ou crée le joueur) */
function olBind(mid,pid,name){
  const me=OL.mem[mid];let p=pid&&!isGuest(pid)?players.find(x=>x.id===pid):null;
  if(!p&&name)p=players.find(x=>x.name.trim().toLowerCase()===name.toLowerCase());
  if(!p&&name){p={id:uid(),name:name.slice(0,16),emoji:rnd(EMOJIS),color:COLORS[players.length%COLORS.length],photo:null};players.push(p);savePlayers();
    try{nxAddPlayer(p.id)}catch(e){}
    [impCfg,menCfg,spyCfg].forEach(c=>{if(c&&Array.isArray(c.sel)&&!c.sel.includes(p.id))c.sel.push(p.id)});
    try{saveCfg();saveMenCfg();store.set('sv_spycfg',spyCfg)}catch(e){}}
  if(p){me.pid=p.id;me.name=p.name}
}
function olMidOf(pid){if(!pid||pid===OL.me)return null;const e=Object.entries(OL.mem).find(([,me])=>me.pid===pid&&me.on);return e?e[0]:null}
function olPidByName(name,ids){const n=name.trim().toLowerCase();const l=(ids||[]).map(playerById).filter(Boolean).concat(players);const p=l.find(x=>x.name.trim().toLowerCase()===n);return p?p.id:null}
function olSetHolder(mid,auto){
  const prev=OL.holder;OL.holder=mid||null;OL.holdAuto=!!(mid&&auto);OL.lastHold='';OL.lastPub='';
  if(prev&&prev!==OL.holder)olSend(olT('p/'+prev),{t:'unhold',n:++OL.holdN},false,false);
  olCover();olBadge();
}
/* Le « téléphone virtuel » passe tout seul au bon joueur sur les écrans « Passe le téléphone à… » */
function olAuto(){
  const c=tvCtx();
  if(c.idle){if(OL.holder)olSetHolder(null);OL.lastPassKey='';return}
  const w=c.box.querySelector('.pass .who');
  if(w){const name=w.textContent.trim(),key=c.g+'|'+c.ph+'|'+name;
    if(key!==OL.lastPassKey){OL.lastPassKey=key;
      if(OL_NOAUTO.includes(c.g)){if(OL.holder&&OL.holdAuto)olSetHolder(null);return}
      olSetHolder(olMidOf(olPidByName(name,c.ids)),true)}
    return}
  OL.lastPassKey='';
  if(OL.holder&&OL.holdAuto&&(TV_PUB[c.g]||[]).includes(c.ph))olSetHolder(null);
}
function olTick(){
  if(OL.role!=='host')return;const now=Date.now();
  Object.entries(OL.mem).forEach(([mid,me])=>{if(me.on&&now-me.last>300000){me.on=false;
    if(OL.holder===mid){olSetHolder(null);toast(`📴 ${me.name||'Un joueur'} ne répond plus : tu reprends la main`)}olRefresh()}});
  try{olAuto()}catch(e){}
  let st;try{st=olPubState()}catch(e){return}
  const s=JSON.stringify(st);
  if(s!==OL.lastPub||now-OL.pubAt>9000){OL.lastPub=s;OL.pubAt=now;olSend(olT('h'),Object.assign({t:'pub',v:++OL.pv},st),true,olAllZ())}
  if(OL.holder){let h;try{h=olHoldState()}catch(e){h={html:''}}const hs=JSON.stringify(h);
    if(hs!==OL.lastHold){OL.lastHold=hs;OL.holdN++;olSend(olT('p/'+OL.holder),Object.assign({t:'hold',n:OL.holdN},h),false,(OL.mem[OL.holder]||{}).z)}}
  olCover();
}
const olAllZ=()=>Object.values(OL.mem).every(m=>!m.on||m.z);

/* ---------- ce que voient les autres (écran commun) ---------- */
function olImgFix(root){root.querySelectorAll('img').forEach(im=>{const s=im.getAttribute('src')||'';if(s.indexOf('data:')!==0||im.classList.contains('olcv'))return;
  const p=players.find(q=>q.photo===s)||GUESTS.find(q=>q.photo===s);const sp=document.createElement('span');sp.textContent=p?(p.emoji||'😎'):'🙂';im.replaceWith(sp)})}
function olCanvas(src,dst){const lc=src.querySelectorAll('canvas'),cc=dst.querySelectorAll('canvas');
  cc.forEach((cv,i)=>{const o=lc[i],im=document.createElement('img');im.className=cv.className+' olcv';im.setAttribute('style',(cv.getAttribute('style')||'')+';max-width:100%;height:auto');
    try{const k=Math.min(1,380/Math.max(1,o.width)),t=document.createElement('canvas');t.width=Math.max(1,Math.round(o.width*k));t.height=Math.max(1,Math.round(o.height*k));t.getContext('2d').drawImage(o,0,0,t.width,t.height);im.src=t.toDataURL('image/png')}catch(e){}
    cv.replaceWith(im)})}
function olClean(box){
  const c=box.cloneNode(true);olCanvas(box,c);
  const li=box.querySelectorAll('input,textarea'),ci=c.querySelectorAll('input,textarea');
  ci.forEach((e,i)=>{const v=e.type==='range'?'':(li[i].value||'').trim();if(v){const s=document.createElement('div');s.className='tvval';s.textContent=v;e.replaceWith(s)}else e.remove()});
  c.querySelectorAll('.spoil').forEach(e=>e.classList.remove('open','hold'));
  c.querySelectorAll('.reveal,#rev,.tvhide,script,.btn,.iconb,.slot,.mv,.stepper button,.ngrid,.stopb,.frz,.chip.add,#tm,#nxtm,.timer').forEach(e=>e.remove());
  c.querySelectorAll('*').forEach(e=>{[...e.attributes].forEach(a=>{if(/^on/i.test(a.name))e.removeAttribute(a.name)})});
  c.querySelectorAll('.row').forEach(r=>{if(!r.children.length)r.remove()});
  olImgFix(c);return c.innerHTML}
function olBoard(ids,gain){gain=gain||{};return ids.map(id=>{const p=playerById(id);if(!p)return null;return [p.name,p.emoji||'😎',p.color,isGuest(id)?(gain[id]||0):(scores[id]||0),gain[id]||0]}).filter(Boolean).sort((a,b)=>b[3]-a[3])}
function olScreen(){
  const c=tvCtx();
  if(c.idle){const nx=c.idle==='nxSetup'&&NX[NG]?NX[NG].e+' '+NX[NG].t:c.idle==='impSetup'?"🕵️ L'Imposteur":c.idle==='menSetup'?'🔮 Mon perso est celui qui…':c.idle==='spySetup'?"🕶️ L'Infiltré":'';
    const wp=players.filter(p=>scores[p.id]);return {m:'idle',next:nx,board:olBoard((wp.length?wp:[]).map(p=>p.id))}}
  const pub=(TV_PUB[c.g]||[]).includes(c.ph);
  const st={m:'game',t:c.t,g:c.g,ph:c.ph,pub,board:olBoard(c.ids,c.gain)};
  const tm=c.box.querySelector('#tm,#nxtm');if(tm){st.tm=tm.textContent.trim();st.low=tm.classList.contains('low')}
  const w=c.box.querySelector('.pass .who'),sy=c.box.querySelector('.say b');
  if(w)st.turn='📱 Téléphone : '+w.textContent.trim();
  else if(c.g==='imp'&&c.ph==='play'){const f=playerById(G.order[0]);if(f)st.turn='🎲 '+f.name+' commence !'}
  else if(sy)st.turn=sy.textContent.trim();
  if(pub){st.html=olClean(c.box);if(st.turn&&st.html.indexOf(esc(st.turn.replace(/^\S+\s/,'')))>=0)delete st.turn}
  else{st.msg=TV_MSG[c.g+':'+c.ph]||TV_MSG[c.ph]||'Phase secrète…';
    const hp=OL.holder?playerById((OL.mem[OL.holder]||{}).pid):null;
    if(hp)st.who=[hp.name,hp.emoji||'😎',hp.color];
    else if(w){const p=playerById(olPidByName(w.textContent.trim(),c.ids));st.who=p?[p.name,p.emoji||'😎',p.color]:[w.textContent.trim(),'📱','#25F4EE']}}
  return st}
function olPubState(){
  const mem={};Object.entries(OL.mem).forEach(([mid,me])=>{mem[mid]=[me.pid||'',me.on?1:0]});
  const hp=OL.holder?playerById((OL.mem[OL.holder]||{}).pid):null;
  return {roster:players.map(p=>[p.id,p.name,p.emoji||'😎',p.color]),mem,hold:OL.holder||'',hw:hp?hp.name:'',s:olScreen()}}

/* ---------- ce que reçoit le joueur qui a le « téléphone » ---------- */
function olFreeze(src,dst){const li=src.querySelectorAll('input,textarea,select'),ci=dst.querySelectorAll('input,textarea,select');
  ci.forEach((e,i)=>{const o=li[i];if(!o)return;if(e.tagName==='TEXTAREA')e.textContent=o.value;else if(e.tagName==='SELECT'){[...e.options].forEach((op,k)=>{if(k===o.selectedIndex)op.setAttribute('selected','');else op.removeAttribute('selected')})}
    else if(e.type==='checkbox'||e.type==='radio'){if(o.checked)e.setAttribute('checked','');else e.removeAttribute('checked')}else e.setAttribute('value',o.value)})}
function olHoldState(){
  const c=tvCtx();if(c.idle)return {html:''};
  const box=c.box.cloneNode(true);olCanvas(c.box,box);olFreeze(c.box,box);olImgFix(box);box.querySelectorAll('script').forEach(e=>e.remove());
  let sheet='';if($('#ov').classList.contains('open')){const s=$('#sheet'),k=s.cloneNode(true);olFreeze(s,k);olImgFix(k);k.querySelectorAll('script').forEach(e=>e.remove());sheet=k.innerHTML}
  return {html:box.innerHTML,sheet}}
function olEls(){const c=tvCtx();if(c.idle)return [];const a=[...c.box.querySelectorAll('[onclick]')];if($('#ov').classList.contains('open'))a.push(...$('#sheet').querySelectorAll('[onclick]'));return a}
function olIns(){const c=tvCtx();if(c.idle)return [];const a=[...c.box.querySelectorAll('input,textarea,select')];if($('#ov').classList.contains('open'))a.push(...$('#sheet').querySelectorAll('input,textarea,select'));return a}
function olSetVal(e,x){if(!e||x==null||e.type==='file')return;
  if(e.type==='checkbox'||e.type==='radio'){if(e.checked!==!!x){e.checked=!!x;e.dispatchEvent(new Event('change',{bubbles:true}))}return}
  x=String(x).slice(0,300);if(e.value!==x){e.value=x;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}}
function olExec(m){
  if(Array.isArray(m.v)){const ins=olIns();m.v.forEach((x,k)=>olSetVal(ins[k],x))}
  const el=olEls()[m.i];
  if(!el||typeof m.oc!=='string'||el.getAttribute('onclick')!==m.oc||OL_BLOCK.test(m.oc)||el.disabled){OL.lastHold='';return}
  el.click();OL.lastHold='';setTimeout(olTick,40)}
function olInp(m){olSetVal(olIns()[m.i],m.v);OL.lastHold=''}
function olRev(){const c=tvCtx();if(c.idle)return;const r=c.box.querySelector('#rev');if(!r)return;
  r.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}));setTimeout(()=>r.dispatchEvent(new PointerEvent('pointerup',{bubbles:true})),80);setTimeout(olTick,120)}

/* ---------- écran de l'hôte pendant qu'un autre a le « téléphone » ---------- */
function olCover(){
  let e=$('#olCover');const on=OL.role==='host'&&OL.holder;
  if(!on){if(e)e.remove();return}
  const me=OL.mem[OL.holder]||{},p=playerById(me.pid),key=OL.holder+(me.on?'1':'0');
  if(!e){e=document.createElement('div');e.id='olCover';document.body.appendChild(e)}
  if(e.dataset.k!==key){e.dataset.k=key;
    e.innerHTML=`${p?av(p,110):'<div style="font-size:80px">📲</div>'}<b>📲 C'est sur le téléphone de ${esc(p?p.name:(me.name||'?'))}</b>
    <span>${me.on?'Ça se passe sur son téléphone : ne regarde pas 🙈<br>L\'écran revient tout seul ici après.':'📴 Connexion perdue… Attends un peu ou reprends la main.'}</span>
    <button class="btn ghost small" onclick="olSetHolder(null)">↩️ Reprendre la main</button>`}
}
function olBadge(){
  let b=$('#olBadge');if(!b){b=document.createElement('button');b.id='olBadge';b.onclick=olMenu;document.body.appendChild(b)}
  const on=OL.role==='host';b.classList.toggle('on',on);if(!on)return;
  const n=Object.values(OL.mem).filter(m=>m.on&&m.pid).length;b.innerHTML=`🌐 <span>${n}</span>`}
function olMenu(){
  if(OL.role!=='host')return;sfx.tap();const c=tvCtx(),inGame=!c.idle;
  const on=Object.entries(OL.mem).filter(([,m])=>m.on&&m.pid);
  openModal(`<h3>🌐 Salon ${esc(OL.code)}</h3>
  ${inGame?`<p>Envoyer l'écran actuel sur le téléphone de quelqu'un (pour un vote, une réponse, un perso à regarder…). Il revient ici quand il touche « Rendre la main », ou au prochain « Passe le téléphone ».</p>
  <div class="chips">${on.map(([mid,m])=>{const p=playerById(m.pid);return p?`<button class="chip ${OL.holder===mid?'on':''}" onclick="olSetHolder('${mid}',false);closeModal()">${av(p,28)}${esc(p.name)}</button>`:''}).join('')||'<span class="hint">Personne n\'est connecté.</span>'}</div>
  ${OL.holder?'<button class="btn ghost" onclick="olSetHolder(null);closeModal()">↩️ Reprendre la main</button>':''}`:''}
  <button class="btn" onclick="closeModal();if(stack[stack.length-1]!=='ol')go('ol')">⚙️ Ouvrir le salon</button>`)}
function olShare(){
  const t=`🎉 Rejoins ma partie de Soirée Virale ! Code du salon : ${OL.code}\n${olLink()}`;
  try{if(window.SV&&SV.share){SV.share(t);return}}catch(e){}
  if(navigator.share){navigator.share({text:t}).catch(()=>{});return}
  try{navigator.clipboard.writeText(t).then(()=>toast('Lien copié 📋'),()=>toast(olLink()))}catch(e){toast(olLink())}}
function olSetMe(id){OL.me=OL.me===id?'':id;store.set('sv_olme',OL.me);sfx.tap();renders.ol()}
function olKick(mid){const m=OL.mem[mid];if(!m)return;if(OL.holder===mid)olSetHolder(null);delete OL.mem[mid];OL.lastPub='';renders.ol();olBadge()}
function olRefresh(){olBadge();const sc=document.querySelector('.screen.active');if(sc&&sc.id==='ol')renders.ol();if(sc&&sc.id==='olr')olrRender()}

/* ---------- écran « En ligne » (hôte ou pour rejoindre) ---------- */
function olScreenEl(id,title){let s=$('#'+id);if(s)return s;s=document.createElement('div');s.className='screen';s.id=id;
  s.innerHTML=`<div class="top"><button class="iconb" onclick="back()">←</button><h2>${title}</h2></div><div id="${id}Box"></div>`;document.body.appendChild(s);return s}
olScreenEl('ol','🌐 Jouer en ligne');
olScreenEl('olr','🌐 En ligne');
renders.ol=()=>{
  const b=$('#olBox');if(!b)return;
  if(OL.role==='member'){b.innerHTML=`<div class="hint center">Tu es connecté à un salon.</div><button class="btn" onclick="stack=['home','olr'];show('olr')">↩️ Retourner au salon</button>`;return}
  if(OL.role==='host'&&OL.busy){b.innerHTML=`<div class="olsec"><div class="big">📡</div><b>Ouverture du salon…</b></div>`;return}
  if(OL.role!=='host'){
    b.innerHTML=`<div class="sec" style="text-align:center"><div style="font-size:54px">🌐</div><b style="font-size:19px">Chacun sur son téléphone, même de chez soi</b>
      <div class="hint" style="text-align:left">• Wi-Fi ou 4G, chacun chez soi ou tous ensemble.<br>• Quand l'appli dit « Passe le téléphone à Sami », c'est le <b>téléphone de Sami</b> qui reçoit son mot, son vote ou sa réponse.<br>• Les autres voient l'écran commun : consignes, chrono, scores, révélations.<br>• Pour se parler à distance : un appel à côté (WhatsApp, Discord…).<br>• Ceux qui n'ont pas l'appli (iPhone compris) rejoignent avec le lien ou le QR code, sans rien installer.</div></div>
      <button class="btn cy" onclick="olCreate()">🌐 Créer un salon</button>
      <div class="sec"><h4>Rejoindre un salon</h4><input class="f" id="olJoinIn" maxlength="6" autocomplete="off" autocapitalize="characters" placeholder="Code (ex : KPRTW1)" style="text-transform:uppercase;letter-spacing:3px;font-weight:900">
      <button class="btn vi" onclick="olJoin($('#olJoinIn').value)">📲 Rejoindre</button></div>`;return}
  const link=olLink(),qr=qrUrl(link);
  const ms=Object.entries(OL.mem).filter(([,m])=>m.pid);
  b.innerHTML=`<div class="sec" style="text-align:center"><h4 style="justify-content:center">Code du salon</h4><div class="olcode">${esc(OL.code)}</div>
    ${qr?`<img class="olqr" src="${qr}" alt="QR">`:''}<div class="hint center">Scanne le QR, ou ouvre le lien, ou tape le code dans l'appli (« 🌐 En ligne » → Rejoindre).</div>
    <button class="btn vi small" onclick="olShare()">📤 Envoyer le lien</button>
    <div class="hint center" style="font-size:12px;word-break:break-all">${esc(link)}</div>
    <div class="hint center">${OL.up?'🟢 Relais connecté':'🟠 Reconnexion au relais…'}</div></div>
  <div class="sec"><h4>Connectés (${ms.filter(([,m])=>m.on).length})</h4>${ms.length?ms.map(([mid,m])=>{const p=playerById(m.pid);return `<div class="olm"><span class="oldot ${m.on?'on':''}"></span>${p?av(p,34):''}<div class="nm">${esc(p?p.name:m.name)}${OL.holder===mid?' <span class="st">· 📲 a le téléphone</span>':''}</div><button class="iconb" onclick="olKick('${mid}')">✕</button></div>`}).join(''):'<div class="hint" style="margin:0">Personne pour l\'instant… Envoie le lien !</div>'}</div>
  <div class="sec"><h4>Moi, sur ce téléphone, c'est…</h4><div class="chips">${players.map(p=>`<button class="chip ${OL.me===p.id?'on':''}" onclick="olSetMe('${p.id}')">${av(p,28)}${esc(p.name)}</button>`).join('')||'<span class="hint">Ajoute-toi dans Joueurs.</span>'}</div>
    <div class="hint">Quand c'est ton tour, l'écran reste ici. Les joueurs qui ne sont pas connectés jouent aussi sur ce téléphone (comme avant).</div></div>
  <div class="hint">Les joueurs connectés sont ajoutés à ta liste de joueurs : coche-les dans les réglages du jeu, comme d'habitude. Le bouton 🌐 en bas à gauche permet d'envoyer n'importe quel écran à quelqu'un.</div>
  <button class="btn" onclick="stack=['home'];show('home')">🎮 Choisir un jeu</button>
  <button class="btn ghost small" onclick="confirmBox('Fermer le salon ? Les autres seront déconnectés.','Fermer',olClose)">⏹ Fermer le salon</button>`;
};

/* ================= JOUEUR À DISTANCE ================= */
async function olJoin(code){
  code=String(code||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(!olCodeOk(code)){toast('Code invalide (5 lettres + 1 chiffre)');return}
  if(OL.role==='host'){toast('Ferme d\'abord ton salon');return}
  if(OL.role==='member'){if(OL.code===code){stack=['home','olr'];show('olr');return}olLeave(true)}
  OL.role='member';OL.code=code;OL.st=null;OL.hold=null;OL.hseq=-1;OL.rpv=-1;OL.up=false;OL.forceWho=false;
  stack=['home','olr'];show('olr');
  const ok=await olConnect('member',code.slice(0,5),+code[5]-1);
  if(OL.role!=='member'||OL.code!==code)return;
  if(!ok){toast('Impossible de rejoindre : vérifie ta connexion internet');olLeave(true);return}
  store.set('sv_olcode',code);
  olHello();
  clearInterval(OL.pingI);OL.pingI=setInterval(()=>{if(OL.role==='member')olSend(olT('c'),{t:'ping',mid:OL.mid,hs:OL.hseq},false,false)},4000);
  try{if(window.SV&&SV.keepOn)SV.keepOn(true)}catch(e){}
  olrRender();
}
const OL_Z=(()=>{try{new DecompressionStream('deflate-raw');new CompressionStream('deflate-raw');return true}catch(e){return false}})();
function olHello(){olSend(olT('c'),{t:'hello',mid:OL.mid,name:OL.name,pid:OL.want||'',z:OL_Z},false,false)}
function olLeave(silent){
  if(OL.role!=='member')return;
  olSend(olT('c'),{t:'bye',mid:OL.mid},false,false);const mq=OL.mq;setTimeout(()=>{try{mq&&mq.close()}catch(e){}},300);
  clearInterval(OL.pingI);OL.mq=null;OL.up=false;OL.role=null;OL.st=null;OL.hold=null;OL.code='';
  try{if(window.SV&&SV.keepOn)SV.keepOn(!!settings.awake)}catch(e){}
  if(!silent){stack=['home'];show('home')}
}
function olEnded(){if(OL.role!=='member')return;toast('L\'hôte a fermé le salon');olLeave()}
function olMemPub(m){
  if(m.t==='end'){olEnded();return}
  if(m.t!=='pub')return;
  if(m.v<=OL.rpv&&m.v>OL.rpv-200)return;OL.rpv=m.v;
  const was=OL.st;OL.st=m;
  if(m.hold!==OL.mid&&OL.hold)OL.hold=null;
  if(!OL.name){const me=m.mem&&m.mem[OL.mid];if(me&&me[0]){const r=(m.roster||[]).find(x=>x[0]===me[0]);if(r)OL.name=r[1]}}
  olrSchedule();
}
function olMemPriv(m){
  if(typeof m.n==='number'){if(m.n<=OL.hseq)return;OL.hseq=m.n}
  if(m.t==='hold'){const fresh=!OL.hold;OL.hold=m;if(fresh){sfx.ok();vibe([60,40,60]);toast('📲 C\'est à toi !')}}
  else if(m.t==='unhold')OL.hold=null;
  olrSchedule();
}
let olrRaf=0;function olrSchedule(){if(olrRaf)return;olrRaf=requestAnimationFrame(()=>{olrRaf=0;olrRender()});setTimeout(()=>{if(olrRaf){cancelAnimationFrame(olrRaf);olrRaf=0;olrRender()}},250)}
function olrPick(id,name){OL.want=id||'';OL.name=name;store.set('sv_olname',name);OL.forceWho=false;olHello();sfx.ok();olrRender()}
function olrNew(){const v=($('#olrName')||{}).value;const n=String(v||'').trim().slice(0,16);if(!n){toast('Écris ton prénom');return}olrPick('',n)}
function olrGive(){olSend(olT('c'),{t:'give',mid:OL.mid},false,false);OL.hold=null;sfx.tap();olrRender()}
const olAvS=(e,c,size)=>`<div class="av" style="width:${size}px;height:${size}px;--c:${esc(c)};font-size:${Math.round(size*.52)}px">${esc(e)}</div>`;
/* on* → data-* : rien ne s'exécute sur ce téléphone, les appuis partent chez l'hôte */
function olConv(root){root.querySelectorAll('*').forEach(e=>{[...e.attributes].forEach(a=>{const n=a.name.toLowerCase();if(n.indexOf('on')!==0)return;
  if(n==='onclick')e.setAttribute('data-oc',a.value);else if(n==='oninput')e.setAttribute('data-oi','1');else if(n==='onchange')e.setAttribute('data-och','1');e.removeAttribute(a.name)})})}
const olSkel=n=>{const c=n.cloneNode(true);c.querySelectorAll('#nxtm,#tm,.timer').forEach(t=>{t.textContent='';t.className=''});return c.innerHTML};
function olMorph(el,html){
  if(el._h===html)return;
  if(el._press){el._pend=html;return}
  const tmp=document.createElement('div');tmp.innerHTML=html;olConv(tmp);const sk=olSkel(tmp);
  if(el._h!=null&&sk===el._sk){const a=el.querySelectorAll('#nxtm,#tm,.timer'),b=tmp.querySelectorAll('#nxtm,#tm,.timer');a.forEach((x,i)=>{if(b[i]){x.textContent=b[i].textContent;x.className=b[i].className}});el._h=html;return}
  const ins=[...el.querySelectorAll('input,textarea')],old=ins.map(x=>x.value),ae=document.activeElement,fi=ins.indexOf(ae),ss=fi>=0?ae.selectionStart:null;
  el.innerHTML='';while(tmp.firstChild)el.appendChild(tmp.firstChild);el._h=html;el._sk=sk;
  const nw=[...el.querySelectorAll('input,textarea')];
  if(nw.length===old.length)nw.forEach((x,i)=>{if(!x.value&&old[i]&&x.type!=='range')x.value=old[i]});
  if(fi>=0&&nw[fi]){try{nw[fi].focus();nw[fi].setSelectionRange(ss,ss)}catch(e){}}
  const r=el.querySelector('#rev');
  if(r){let sent=false;const on=e=>{e.preventDefault();r.classList.add('show');el._press=true;if(!sent){sent=true;olSend(olT('c'),{t:'rev',mid:OL.mid},false,false);vibe(25)}};
    const off=()=>{r.classList.remove('show');el._press=false;if(el._pend){const h=el._pend;el._pend=null;olMorph(el,h)}};
    r.addEventListener('pointerdown',on);['pointerup','pointerleave','pointercancel'].forEach(ev=>r.addEventListener(ev,off));r.addEventListener('contextmenu',e=>e.preventDefault())}
}
function olrShell(mode){
  if(mode==='conn')return `<div class="olsec"><div class="big">📡</div><b>Connexion au salon…</b><div class="hint center">Il faut internet (wifi ou 4G).</div></div>`;
  if(mode==='wait')return `<div class="olsec"><div class="big">⏳</div><b>En attente de l'hôte…</b><div class="hint center">Vérifie le code : le salon doit être ouvert sur le téléphone de l'hôte.</div></div>`;
  if(mode==='who')return `<div id="olrWho"></div>`;
  if(mode==='hold')return `<div class="olyou"><span>📲 C'est à toi !</span><button onclick="olrGive()">↩️ Rendre la main</button></div><div id="olrHold"><div id="olhb"></div><div id="olhs" class="olsheet"></div></div>`;
  return `<div id="olpHead"></div><div id="olpStage"></div><div id="olpBoard" class="olboard"></div>`;
}
function olrRender(){
  const b=$('#olrBox');if(!b||OL.role!=='member')return;
  const s=OL.st,me=s&&s.mem&&s.mem[OL.mid],pid=me&&me[0],r=s&&(s.roster||[]).find(x=>x[0]===pid);
  const mode=!s?(OL.up?'wait':'conn'):(!pid||OL.forceWho||!OL.name)?'who':(s.hold===OL.mid?'hold':'pub');
  const bar=$('#olrBar')||(()=>{const e=document.createElement('div');e.id='olrBar';e.className='olbar';b.parentNode.insertBefore(e,b);return e})();
  const bh=`<span class="oldot ${OL.up?'on':''}"></span><span>Salon <b>${esc(OL.code)}</b></span>${r?`<span>· Toi : <b>${esc(r[1])}</b> <a onclick="OL.forceWho=true;olrRender()">changer</a></span>`:''}`;
  if(bar._h!==bh){bar._h=bh;bar.innerHTML=bh}
  if(b.dataset.mode!==mode){b.dataset.mode=mode;b.innerHTML=olrShell(mode)}
  if(mode==='who'){const w=$('#olrWho'),ro=s.roster||[];
    const h=`<div class="sec"><h4>Qui es-tu ?</h4><div class="chips">${ro.map(x=>`<button class="chip ${x[0]===pid?'on':''}" onclick="olrPick('${esc(x[0])}',this.dataset.n)" data-n="${esc(x[1])}">${olAvS(x[2],x[3],28)}${esc(x[1])}</button>`).join('')||'<span class="hint">La liste de l\'hôte est vide.</span>'}</div>
      <div class="hint">Touche ton nom s'il est dans la liste de l'hôte. Sinon, écris ton prénom :</div>
      <input class="f" id="olrName" maxlength="16" autocomplete="off" placeholder="Ton prénom" value="${esc(pid?'':OL.name)}"><button class="btn cy" onclick="olrNew()">✅ C'est moi</button></div>`;
    if(w._h!==h){w._h=h;w.innerHTML=h}return}
  if(mode==='hold'){
    if(!OL.hold){const hb=$('#olhb');if(hb&&hb._h==null)hb.innerHTML='<div class="olsec"><div class="big">📲</div><b>Ça arrive…</b></div>';return}
    olMorph($('#olhb'),OL.hold.html||'');olMorph($('#olhs'),OL.hold.sheet||'');return}
  if(mode==='pub'){const st=s.s||{m:'idle'};
    const hh=`<div class="olhead"><b>${esc(st.m==='idle'?'🌐 Salon '+OL.code:st.t)}</b>${st.tm?`<span class="oltm ${st.low?'low':''}">${esc(st.tm)}</span>`:''}</div>${st.turn?`<div class="olturn">${esc(st.turn)}</div>`:''}`;
    const he=$('#olpHead');if(he._h!==hh){he._h=hh;he.innerHTML=hh}
    let sh;
    if(st.m==='idle')sh=`<div class="olsec"><div class="big">🎮</div><b>${st.next?'Prochain jeu : '+esc(st.next):'L\'hôte choisit un jeu…'}</b><div class="hint center">Reste sur cet écran : quand ce sera ton tour, ton téléphone recevra ton mot, ton vote ou ta question.</div></div>`;
    else if(st.pub)sh=`<div class="olph">${st.html||''}</div>`;
    else sh=`<div class="olsec"><div class="big">🤫</div><b>${esc(st.msg||'')}</b>${st.who?`<div class="who">📱 Le téléphone est chez ${olAvS(st.who[1],st.who[2],34)}<b style="margin:0;font-size:16px">${esc(st.who[0])}</b></div>`:''}</div>`;
    olMorph($('#olpStage'),sh);
    const bd=(st.board||[]).map(x=>`<div>${olAvS(x[1],x[2],24)}${esc(x[0])} <i>${x[3]}</i>${x[4]?`<em>+${x[4]}</em>`:''}</div>`).join('');
    const be=$('#olpBoard');if(be._h!==bd){be._h=bd;be.innerHTML=bd}
  }
}
renders.olr=olrRender;
/* appuis du joueur à distance → hôte */
document.addEventListener('click',e=>{
  if(OL.role!=='member')return;const box=$('#olrHold');if(!box||!box.contains(e.target))return;
  const el=e.target.closest('[data-oc]');if(!el||!box.contains(el))return;
  e.preventDefault();e.stopPropagation();if(el.disabled)return;
  const els=[...box.querySelectorAll('[data-oc]')],i=els.indexOf(el);
  const v=[...box.querySelectorAll('input,textarea,select')].map(x=>x.type==='checkbox'||x.type==='radio'?x.checked:x.value);
  olSend(olT('c'),{t:'click',mid:OL.mid,i,oc:el.dataset.oc,v},false,false);sfx.tap();el.classList.add('olpress');setTimeout(()=>el.classList.remove('olpress'),700);
},true);
let olInT=null;
document.addEventListener('input',e=>{
  if(OL.role!=='member')return;const box=$('#olrHold'),t=e.target;if(!box||!box.contains(t)||!(t.dataset.oi||t.dataset.och))return;
  clearTimeout(olInT);olInT=setTimeout(()=>{const ins=[...box.querySelectorAll('input,textarea,select')];olSend(olT('c'),{t:'inp',mid:OL.mid,i:ins.indexOf(t),v:t.type==='checkbox'?t.checked:t.value},false,false)},t.type==='range'?120:350);
},true);
/* retour Android / bouton ← */
{const _b=back;back=function(){const cur=stack[stack.length-1];
  if(OL.role==='host'&&OL.holder){toast('Touche d\'abord « Reprendre la main »');return true}
  if(cur==='olr'&&OL.role==='member'&&!$('#ov').classList.contains('open')&&!$('#cam').classList.contains('open')){confirmBox('Quitter le salon ?','Quitter',()=>olLeave());return true}
  return _b.apply(this,arguments)};window.handleBack=back}

/* bouton « 🌐 En ligne » sur l'accueil */
{const row=[...document.querySelectorAll('#home .row')].find(r=>r.querySelector('[onclick*="randGame"]'));
  if(row){const bt=document.createElement('button');bt.className='btn cy small';bt.textContent='🌐 En ligne';bt.onclick=()=>{if(OL.role==='member'){stack=['home','olr'];show('olr')}else go('ol')};row.appendChild(bt)}}

/* ================================================================ 2) VOLET « SANS ANIMÉS » */
const NA={on:false,bk:{}};
const NA_SPYCAT=new Set(SPY_CATS.map(c=>c.id).filter(id=>typeof SPY_PAR!=='undefined'&&SPY_PAR[id]==='ani').concat(['anime','anime2','anime3','shonen','inazuma']));
const NA_NOT=new Set(['sh','anime','animeq','ua']);
const NA_QZ=new Set(['sh','anime','ie']);
const naAnimeTheme=t=>!!t&&(t.grp==='sh'||t.grp==='ie'||t.grp==='anime'||isShTheme(t)||/anime|manga|^mixsh$/.test(t.id));
const naAnimeU=u=>!!u&&(!!u.anime||!!u.ie||isShU(u));
const NA_ACH=new Set();UNIV.filter(naAnimeU).forEach(u=>(u.chars||[]).forEach(c=>NA_ACH.add(c)));
const NA_GEN_G=/^(kp|rap_|foot_)/;
function naAnimeGroup(g){if(!g||!g.chars)return false;if(/^(op_|nar_|db_|ds_|sh\d|ie\d)/.test(g.id)||['big3','jjk','hxh','snk','poke'].includes(g.id))return true;
  if(NA_GEN_G.test(g.id)||['bts','bp','avengers','hp','simpsons'].includes(g.id))return false;
  return g.chars.filter(c=>NA_ACH.has(c)).length*2>=g.chars.length}
const NA_SPYG=new Set();SPY_CATS.filter(c=>NA_SPYCAT.has(c.id)).forEach(c=>c.groups.forEach(g=>NA_SPYG.add(g)));
const naEstA=q=>q[3]==='a'||(typeof EST_SUBS!=='undefined'&&EST_SUBS.some(s=>s[3]==='ani'&&s[0]===q[5]));
/* toutes les listes à filtrer : [nom, tableau, garder(x)] — modifiées SUR PLACE pour que tout le code existant les voie filtrées */
const NA_LISTS=[['THEMES',THEMES,t=>!naAnimeTheme(t)],['UNIV',UNIV,u=>!naAnimeU(u)],['SPY_CATS',SPY_CATS,c=>!NA_SPYCAT.has(c.id)],['NOT_CATS',NOT_CATS,c=>!NA_NOT.has(c[0])],
  ['QZ_CATS',QZ_CATS,c=>!NA_QZ.has(c[0])],['GROUPS',GROUPS,g=>!naAnimeGroup(g)],['QUI_SH',QUI_SH,()=>false]];
if(typeof QUI_SUBS!=='undefined')NA_LISTS.push(['QUI_SUBS',QUI_SUBS,s=>s[3]!=='sh']);
if(typeof EST_Q!=='undefined')NA_LISTS.push(['EST_Q',EST_Q,q=>!naEstA(q)]);
if(typeof EST_SUBS!=='undefined')NA_LISTS.push(['EST_SUBS',EST_SUBS,s=>s[3]!=='ani']);
if(typeof JAU_LEAF!=='undefined')NA_LISTS.push(['JAU_LEAF',JAU_LEAF,l=>l.p!=='sh']);
/* Objectif n°XXX : sans les catégories Animés et Mangas (la base est construite AVANT le filtrage, pour garder toutes les catégories) */
const NA_OBJ=typeof OBJ_CATS!=='undefined'&&typeof objDB==='function';
if(NA_OBJ){try{objDB()}catch(e){}NA_LISTS.push(['OBJ_CATS',OBJ_CATS,c=>c.id!=='ani'&&c.id!=='man'])}
/* identifiants « animés » (pour nettoyer les réglages copiés) */
const NA_IDS=new Set(['shonen','sh','ie','ua','anime','manga','objanime','mixanime','mixsh']);
NA_LISTS.forEach(([n,a,keep])=>a.forEach(x=>{if(keep(x))return;const id=Array.isArray(x)?x[0]:x&&x.id;if(typeof id==='string'&&n!=='EST_Q')NA_IDS.add(id)}));
UNIV.filter(naAnimeU).forEach(u=>NA_IDS.add('u_'+u.id));
const NA_SPYCROSS=typeof SPY_CROSS!=='undefined'?SPY_CROSS:null;
function naData(on){
  NA_LISTS.forEach(([n,a,keep])=>{if(!NA.bk[n])NA.bk[n]=a.slice();const full=NA.bk[n];a.length=0;a.push(...(on?full.filter(keep):full))});
  if(NA_SPYCROSS){if(!NA.bk.SPY_CROSS)NA.bk.SPY_CROSS=NA_SPYCROSS.map(e=>e.slice());const full=NA.bk.SPY_CROSS;NA_SPYCROSS.length=0;
    NA_SPYCROSS.push(...(on?full.map(e=>e.filter(g=>!NA_SPYG.has(g))).filter(e=>e.length>=2):full.map(e=>e.slice())))}
  if(typeof NOT_GRP!=='undefined'){if(!NA.bk.NOT_GRP)NA.bk.NOT_GRP=NOT_GRP.map(g=>[g[0],g[1],g[2].slice()]);const full=NA.bk.NOT_GRP;NOT_GRP.length=0;
    NOT_GRP.push(...full.map(g=>[g[0],g[1],on?g[2].filter(id=>!NA_NOT.has(id)):g[2].slice()]).filter(g=>g[2].length))}
  NOT_LISTS=null;if(typeof QUI_BASE!=='undefined')QUI_BASE=null;
}
{const _nc=notCats;notCats=function(){const L=_nc.apply(this,arguments);return NA.on?L.filter(l=>!NA_NOT.has(l.id)):L}}
/* réglages à part : sv_impcfg → sv_impcfg_na, etc. */
const NA_KEYS=['sv_impcfg','sv_mencfg','sv_spycfg','sv_nxcfg'];
{const g=store.get,s=store.set;store.get=function(k,d){return g.call(store,NA.on&&NA_KEYS.includes(k)?k+'_na':k,d)};store.set=function(k,v){return s.call(store,NA.on&&NA_KEYS.includes(k)?k+'_na':k,v)}}
const IMP_DEF={sel:[],themes:['anime','rapfr'],nbImp:1,mode:'none',hint:true,timer:120,white:false,sim:'close',cross:false};
const MEN_DEF={sel:[],arb:'',src:'group',group:'op_freres',theme:'anime',manual:[],tours:3,save:false,saveName:''};
const SPY_DEF={sel:[],cats:['anime'],nbSpy:1,notes:true,hint:false};
function naSan(o){if(!o||typeof o!=='object')return o;Object.keys(o).forEach(k=>{if(k==='sel'||k==='manual'||k==='teams'||k==='tmA')return;const v=o[k];
  if(Array.isArray(v)&&v.length&&v.every(x=>typeof x==='string')){const f=v.filter(x=>!NA_IDS.has(x));if(f.length!==v.length){if(f.length)o[k]=f;else delete o[k]}}
  else if(typeof v==='string'&&NA_IDS.has(v))delete o[k]});return o}
const naPickTheme=()=>{const pref=['musique','film','lieux','animaux','divers','serie','rapfr'];const ok=pref.filter(id=>THEMES.some(t=>t.id===id));return ok.length?ok:THEMES.slice(0,4).map(t=>t.id)};
function naLoadCfgs(){
  const fresh=NA.on&&localStorage.getItem('sv_impcfg_na')==null;
  if(fresh){/* 1re fois : on part des réglages actuels (joueurs cochés compris), sans rien d'animé */
    localStorage.setItem('sv_impcfg_na',localStorage.getItem('sv_impcfg')||'{}');localStorage.setItem('sv_mencfg_na',localStorage.getItem('sv_mencfg')||'{}');
    localStorage.setItem('sv_spycfg_na',localStorage.getItem('sv_spycfg')||'{}');localStorage.setItem('sv_nxcfg_na',localStorage.getItem('sv_nxcfg')||'{}')}
  impCfg=Object.assign({},IMP_DEF,store.get('sv_impcfg',{}));menCfg=Object.assign({},MEN_DEF,store.get('sv_mencfg',{}));spyCfg=Object.assign({},SPY_DEF,store.get('sv_spycfg',{}));nxCfg=store.get('sv_nxcfg',{});
  if(NA.on){
    naSan(impCfg);impCfg.themes=(impCfg.themes||[]).filter(id=>themeById(id));if(!impCfg.themes.length)impCfg.themes=naPickTheme();
    naSan(menCfg);if(!menCfg.group||!allGroups().some(g=>g.id===menCfg.group))menCfg.group=(GROUPS.find(g=>g.id==='rap_new')||GROUPS[0]||{}).id;if(!menCfg.theme||!themeById(menCfg.theme))menCfg.theme=naPickTheme()[0];if(!menCfg.src)menCfg.src='group';
    naSan(spyCfg);spyCfg.cats=(spyCfg.cats||[]).filter(id=>SPY_CATS.some(c=>c.id===id)||id==='mine');if(!spyCfg.cats.length)spyCfg.cats=SPY_CATS.map(c=>c.id);
    Object.keys(nxCfg).forEach(g=>{const c=naSan(nxCfg[g]);if(!c)return;if(NX[g]&&!NX[g].free){const us=nxUnivs(g).map(u=>u.id);c.univ=(c.univ||[]).filter(id=>us.includes(id));if(!c.univ.length)c.univ=us}c.jauSh=false});
    saveCfg();saveMenCfg();store.set('sv_spycfg',spyCfg);saveNx()}
}
/* jeux cachés dans le volet « Sans animés » */
function naHidden(g){if(g==='dra'||g==='cna'||(g==='obj'&&!NA_OBJ))return true;if(g==='obj')return false;const d=NX[g];if(d&&!d.free){try{return nxUnivs(g).filter(u=>!u.custom).length<2}catch(e){return true}}return false}
function naSet(on,quiet){
  on=!!on;if(on===NA.on)return;
  try{saveCfg();saveMenCfg();store.set('sv_spycfg',spyCfg);saveNx()}catch(e){}
  NA.on=on;naData(on);naLoadCfgs();
  localStorage.setItem('sv_volet',on?'na':'anime');
  if(!quiet){sfx.tap();renders.home();window.scrollTo(0,0)}
}
const NA_TXT={est:['« Combien de pays en Afrique ? » Le plus proche rafle les points !'],qz:['Culture G, musique, sport, islam… Chacun son tour, ou tous en même temps avec le QR code !'],
  imp:['Tout le monde a le même mot… sauf un. Démasquez-le !'],obj:['Objectif 500 épisodes en 5 séries ! L\'appli compte, celui qui dépasse a perdu.'],per:['« Ton perso est plus fort que… ? » Encadre-le et trouve-le.']};
{const vol=document.createElement('div');vol.className='volet';vol.id='volet';
  vol.innerHTML=`<button data-v="anime" onclick="naSet(false)">🎌 Animés &amp; mangas<small>tous les jeux</small></button><button data-v="na" onclick="naSet(true)">🌍 Sans animés<small>culture G, musique, sport…</small></button>`;
  const tabs=$('#homeTabs');tabs.parentNode.insertBefore(vol,tabs)}
{const _h=renders.home;renders.home=function(){
  _h.apply(this,arguments);
  document.querySelectorAll('#volet button').forEach(b=>b.classList.toggle('on',(b.dataset.v==='na')===NA.on));
  const cards=[...document.querySelectorAll('#home .gcard[data-cat]')];
  cards.forEach(card=>{const cl=[...card.classList].find(c=>c.indexOf('g-')===0),g=cl?cl.slice(2):'';const hid=NA.on&&naHidden(g==='perso'?'men':g);
    if(hid)card.classList.add('hide');
    const p=card.querySelector('p');if(p){if(p.dataset.orig==null)p.dataset.orig=p.innerHTML;p.innerHTML=NA.on&&NA_TXT[g]?esc(NA_TXT[g][0]):p.dataset.orig}});
  if(NA.on){const vis=c=>!naHidden(([...c.classList].find(x=>x.indexOf('g-')===0)||'g-').slice(2));
    document.querySelectorAll('#homeTabs .tab').forEach((t,i)=>{const k=HOME_CATS[i]&&HOME_CATS[i][0],sm=t.querySelector('small');if(sm)sm.textContent=cards.filter(c=>vis(c)&&(k==='all'||c.dataset.cat===k)).length});
    document.querySelectorAll('#home .secTitle[data-cat]').forEach(s=>{if(!cards.some(c=>c.dataset.cat===s.dataset.cat&&vis(c)))s.classList.add('hide')})}
}}
/* notes de mise à jour */
if(typeof PATCH!=='undefined'&&!PATCH.some(p=>p[0]==='1.23'))PATCH.unshift(['1.23','29 novembre 2026',[
  "🌐 Mode en ligne : chacun joue sur son téléphone, même de chez soi (wifi ou 4G). Crée un salon (« 🌐 En ligne » sur l'accueil), envoie le lien ou fais scanner le QR code : ça marche aussi sur iPhone, sans rien installer.",
  "📲 Téléphone virtuel : quand l'appli dit « Passe le téléphone à Sami », c'est le téléphone de Sami qui reçoit son mot, son vote ou sa réponse. Les autres voient l'écran commun (consignes, chrono, scores, révélations).",
  "🌐 Le bouton en bas à gauche envoie n'importe quel écran à un joueur connecté (vote, perso à regarder…).",
  "🌍 Nouveau volet « Sans animés » sur l'accueil : seulement les jeux et les thèmes jouables sans connaître les animés (culture G, musique, sport, vie quotidienne…), avec leurs propres réglages."]]);
/* au démarrage */
if(localStorage.getItem('sv_volet')==='na')naSet(true,true);
olBadge();
renders.home();
/* lien d'invitation : https://…/soiree-virale/#j=CODE */
{const q=location.search,m=/[?#&]j=([A-Za-z0-9]{6})/.exec(q+(location.hash||''));if(m){history.replaceState(null,'',location.pathname);
  /* page web sur Android : proposer l'appli (sans l'appli, Android revient ici avec web=1) */
  const ask=!window.SV&&/Android/i.test(navigator.userAgent)&&!/[?&]web=1/.test(q);
  setTimeout(()=>ask?olAskApp(m[1]):olJoin(m[1]),50)}}
function olAskApp(code){
  const u=OL_WEB.replace('https://','')+'?j='+code,fb=encodeURIComponent(OL_WEB+'?web=1&j='+code);
  openModal(`<h3>🎉 Rejoindre le salon ${esc(code)}</h3>
  <a class="btn" style="display:block;text-align:center;text-decoration:none;box-sizing:border-box" href="intent://${u}#Intent;scheme=https;package=fr.bemba.soireevirale;S.browser_fallback_url=${fb};end">📲 Ouvrir dans l'appli</a>
  <button class="btn ghost" onclick="closeModal();olJoin('${code}')">🌐 Continuer ici, sans l'appli</button>`)}
