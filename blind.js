/* ==================== Soirée Virale : BLIND TEST ====================
   Une musique est lancée (extrait de 30 s en ligne : iTunes puis Deezer en secours). Chacun a un buzzer.
   Celui qui buzze tape sa réponse et l'appli vérifie toute seule (tolérante aux fautes). En cas de doute, le jury
   (les autres) décide : l'arbitre maintient le doigt pour voir la bonne réponse.
   Openings / endings : anime (+1), numéro (+3, il faut avoir l'anime), artiste (+1), titre (+2), artiste ET titre d'un coup (+2 en plus = 5).
   Autres styles : artiste (+1), titre (+2), les deux d'un coup (+1 en plus = 4).
   Données : blind_data.js. Chargé APRÈS index.html : réutilise ses fonctions. */
document.querySelector('style').insertAdjacentText('beforeend',`
.g-blind{background:linear-gradient(135deg,#7c3aed,#06b6d4 55%,#0f172a);box-shadow:0 12px 34px #7c3aed45}
.bdisc{width:150px;height:150px;border-radius:50%;margin:10px auto;display:flex;align-items:center;justify-content:center;font-size:62px;background:repeating-radial-gradient(circle,#111 0 6px,#1d1d2b 6px 12px);border:4px solid #7c3aed;box-shadow:0 0 34px #7c3aed77}
.bdisc.spin{animation:bspin 2.4s linear infinite}@keyframes bspin{to{transform:rotate(360deg)}}
.btag{text-align:center;font-weight:900;letter-spacing:.08em;color:var(--cy);margin:2px 0}
.bbuz{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin:12px 0}
.bbz{display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 8px;border-radius:20px;border:3px solid #7c3aed;background:linear-gradient(160deg,#241046,var(--card));color:inherit;font-weight:900;font-size:16px}
.bbz:active{transform:scale(.94);background:#7c3aed55}.bbz.lock{opacity:.35;border-color:#ffffff22;pointer-events:none}
.bfound{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px 0}
.bfound span{padding:5px 11px;border-radius:99px;background:#22c55e30;border:1px solid #22c55e88;font-weight:800;font-size:13px}
.bfound span.no{background:#ffffff10;border-color:#ffffff22;color:var(--mu)}
.bcover{width:170px;height:170px;border-radius:18px;object-fit:cover;display:block;margin:8px auto;box-shadow:0 8px 28px #0008;background:#1d1d2b}
.bans{margin:10px 0;padding:14px;border-radius:20px;background:var(--card);border:2px solid #7c3aed66}
.bans label{display:block;font-weight:800;font-size:14px;margin:8px 0 3px}
.bchk{display:flex;align-items:center;gap:10px;margin:8px 0;padding:10px 12px;border-radius:14px;background:var(--card)}
.bchk .tx{flex:1;font-weight:800}.bchk .tx small{display:block;color:var(--mu);font-weight:600}
.bchk .mk{font-size:26px}
.bcard{margin:8px 0;padding:16px;border-radius:22px;border:2px solid #7c3aed88;background:linear-gradient(160deg,#1b0f33,var(--card));text-align:center;font-size:24px;font-weight:900;line-height:1.25}.bcard small{display:block;font-size:12px;letter-spacing:.14em;color:#a78bfa;margin-bottom:8px}
.brow{display:flex;gap:8px;align-items:center;margin:5px 0;font-weight:800}.brow small{color:var(--mu);font-weight:600;margin-left:auto;text-align:right}
`);

/* ---------------------------------------------------------------- données */
const BT_PTS={a:{anime:1,num:3,artist:1,title:2,both:2},s:{artist:1,title:2,both:1}};
const BT_FLD={anime:'🎌 Anime',artist:'🎤 Artiste',title:'🎵 Titre'};
const BT_SIL='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
const BT_AU=new Audio();BT_AU.preload='auto';
const btNA=()=>typeof NA!=='undefined'&&!!NA&&!!NA.on;
function btDB(){if(btDB.c)return btDB.c;const L=[],seen=new Set(),sp=x=>(x||'').split('~').map(s=>s.trim()).filter(Boolean);
  BT_SUBS.forEach(([sid,p])=>{const raw=BT_RAW[sid];if(!raw)return;
    raw.split('\n').forEach((ln,i)=>{ln=ln.trim();if(!ln)return;const a=ln.split('|');let tr;
      if(p==='op'||p==='ed'){if(a.length<4)return;tr={k:'a',ty:p==='op'?'OP':'ED',an:sp(a[0]),n:parseInt(a[1]),ti:sp(a[2]),art:sp(a[3])}}
      else{if(a.length<2)return;tr={k:'s',ti:sp(a[1]),art:sp(a[0]),cc:(a[2]||'').trim()}}
      if(!tr.ti.length||!tr.art.length)return;
      const key=(tr.k==='a'?tr.an[0]+'|'+tr.ty+tr.n:tr.art[0]+'|'+tr.ti[0]).toLowerCase();if(seen.has(key))return;seen.add(key);
      tr.id=sid+'#'+i;tr.s=sid;tr.p=p;L.push(tr)})});
  return btDB.c=L}
const btSub=id=>BT_SUBS.find(s=>s[0]===id);
function btItems(){const db=btDB(),na=btNA(),out=[];
  BT_SUBS.forEach(([id,p,e,name])=>{if(na&&(p==='op'||p==='ed'))return;
    const cats=p==='mix'?BT_MIX[id]:null;
    const n=p==='mix'?db.filter(t=>!(na&&t.k==='a')&&(!cats||cats.includes(t.p))).length:db.filter(t=>t.s===id).length;
    if(n)out.push({id,p,emoji:e,name,n})});
  return out}
function btPool(ids){const db=btDB(),na=btNA(),S=new Set();
  ids.forEach(id=>{const s=btSub(id);if(!s)return;
    if(s[1]==='mix'){const cats=BT_MIX[id];db.forEach(t=>{if(!cats||cats.includes(t.p))S.add(t)})}else db.forEach(t=>{if(t.s===id)S.add(t)})});
  return [...S].filter(t=>!(na&&t.k==='a'))}

/* ---------------------------------------------------------------- vérification des réponses */
const btN=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/&/g,' and ').replace(/[^a-z0-9぀-ヿ一-鿿]+/g,' ').replace(/\s+/g,' ').trim();
const btNT=s=>btN(String(s||'').replace(/\(.*?\)|\[.*?\]/g,' ').replace(/\b(feat|ft)\b.*$/i,' '));
function btLev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,j)=>j);
  for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
/* 1 = juste, 0,5 = à vérifier par le jury, 0 = faux */
function btCmp(inp,answers,isTitle){const f=isTitle?btNT:btN,a=f(inp).replace(/ /g,'');if(!a)return 0;let best=0;
  for(const ans of answers){const b=f(ans).replace(/ /g,'');if(!b)continue;if(a===b)return 1;let s=0;
    if(a.length>=4&&b.length>=4){
      if(a.includes(b)||b.includes(a)){const r=Math.min(a.length,b.length)/Math.max(a.length,b.length);s=r>=.7?1:r>=.45?.5:0;if(a.includes(b)&&b.length>=5)s=1;else if(b.startsWith(a)&&a.length>=5)s=Math.max(s,.5)}
      const sim=1-btLev(a,b)/Math.max(a.length,b.length);s=Math.max(s,sim>=.84?1:sim>=.7?.5:0)}
    else if(a.length>=2&&b.length>=2&&Math.max(a.length,b.length)<=3&&btLev(a,b)===0)s=1;
    best=Math.max(best,s);if(best===1)return 1}
  return best}
const BT_NUMW={un:1,une:1,premier:1,premiere:1,deux:2,second:2,seconde:2,trois:3,quatre:4,cinq:5,six:6,sept:7,huit:8,neuf:9,dix:10,onze:11,douze:12,treize:13,quatorze:14,quinze:15,seize:16,deuxieme:2,troisieme:3,quatrieme:4,cinquieme:5,sixieme:6,septieme:7,huitieme:8,neuvieme:9,dixieme:10};
function btNum(v){const s=btN(v),m=s.match(/\d+/);if(m)return parseInt(m[0]);for(const w of s.split(' '))if(BT_NUMW[w])return BT_NUMW[w];return null}

/* ---------------------------------------------------------------- recherche du son (iTunes, puis Deezer) */
async function btJson(url){try{const ac=new AbortController(),t=setTimeout(()=>ac.abort(),7000);const r=await fetch(url,{signal:ac.signal});clearTimeout(t);return r.ok?await r.json():null}catch(e){return null}}
function btJsonp(url){return new Promise(res=>{const cb='btdz'+Math.random().toString(36).slice(2),s=document.createElement('script');let done=false;
  const end=v=>{if(done)return;done=true;try{delete window[cb]}catch(e){window[cb]=undefined}s.remove();res(v)};window[cb]=d=>end(d);s.onerror=()=>end(null);setTimeout(()=>end(null),7000);
  s.src=url+(url.includes('?')?'&':'?')+'output=jsonp&callback='+cb;document.head.appendChild(s)})}
function btScore(artist,title,tr,rank){
  const BAD=/karaoke|tribute|instrumental|made famous|originally performed|in the style of|lullaby|8[- ]bit|music box|ringtone|piano version|cover version|backing track/i;
  if(BAD.test(artist+' '+title)&&!BAD.test(tr.ti.join(' ')+tr.art.join(' ')))return 0;
  if(/remix/i.test(title)&&!/remix/i.test(tr.ti.join(' ')))return 0;
  const an=btN(artist),tn=btNT(title),A=tr.art.map(btN).filter(Boolean),T=tr.ti.map(btNT).filter(Boolean);let s=0;
  const nl=x=>/[^\x00-\x7f]/.test(x)&&!/[À-ÿ]/.test(x);let fa=0,ft=0;
  if(A.some(a=>an&&(an.includes(a)||(a.includes(an)&&an.length>2))))s+=2;else if(nl(artist)){s+=1.5;fa=1}
  if(T.some(t=>tn&&(tn===t||tn.includes(t)||(t.includes(tn)&&tn.length>3))))s+=2;else if(nl(title)){s+=1.5;ft=1}
  if(T.some(t=>tn===t))s+=.5;
  if(fa&&ft&&!(rank<3))return 0; /* ni artiste ni titre reconnus (tout en japonais) : seulement si c'est un des 3 premiers résultats */
  return s}
async function btFind(tr){
  const ccs=[...new Set([tr.cc||(tr.k==='a'?'jp':'us'),'us','fr','jp','gb'])],C=[],seen=new Set();
  const add=(url,art,sc)=>{if(url&&!seen.has(url)){seen.add(url);C.push({url,art:art||'',sc})}};
  const term=(tr.art[0]+' '+tr.ti[0]).replace(/\(.*?\)/g,' ').replace(/\s+/g,' ').trim();
  for(const cc of ccs.slice(0,4)){
    const j=await btJson('https://itunes.apple.com/search?entity=song&limit=12&country='+cc+'&term='+encodeURIComponent(term));
    if(j&&j.results)j.results.forEach((r,ri)=>{if(!r.previewUrl)return;const sc=btScore(r.artistName,r.trackName,tr,ri);if(sc>=3)add(r.previewUrl,(r.artworkUrl100||'').replace('100x100','400x400'),sc)});
    if(C.some(c=>c.sc>=4))break}
  if(!C.length){
    for(const q of ['artist:"'+tr.art[0]+'" track:"'+tr.ti[0].replace(/"/g,'')+'"',term]){
      const d=await btJsonp('https://api.deezer.com/search?limit=12&q='+encodeURIComponent(q));
      if(d&&d.data)d.data.forEach((r,ri)=>{if(!r.preview)return;const sc=btScore((r.artist||{}).name,r.title,tr,ri);if(sc>=3)add(r.preview,(r.album||{}).cover_big,sc)});
      if(C.length)break}}
  C.sort((a,b)=>b.sc-a.sc);return C}
async function btLoad(tr){if(tr.res&&tr.res.c.length)return true;if(tr.loading)return tr.loading;
  tr.loading=btFind(tr).then(c=>{tr.res={c,i:0};tr.loading=null;return c.length>0});return tr.loading}
const btCur=()=>{const r=X.cur.res;return r&&r.c[r.i]};

/* ---------------------------------------------------------------- réglages */
function btExtra(c){const d={bN:10,bClip:30,bAns:20,bPen:0,bBonus:1};Object.keys(d).forEach(k=>{if(c[k]===undefined)c[k]=d[k]});
  const items=btItems();selFix(c,'bCats',items);
  return `<div class="sec"><h4>Nombre de musiques</h4>${nxSeg('bN',[[5,'5'],[10,'10'],[15,'15'],[20,'20'],[30,'30']])}</div>
  <div class="sec"><h4>Durée de l'extrait</h4>${nxSeg('bClip',[[15,'15 s'],[30,'30 s (entier)']])}<div class="hint">Le son vient d'extraits en ligne : il faut internet. Si un extrait est introuvable, l'appli passe à la musique suivante.</div></div>
  <div class="sec"><h4>Temps pour répondre après le buzzer</h4>${nxSeg('bAns',[[10,'10 s'],[20,'20 s'],[40,'40 s'],[0,'Libre']])}</div>
  <div class="sec"><h4>Mauvaise réponse</h4>${nxSeg('bPen',[[0,'Aucune pénalité'],[1,'−1 point']])}<div class="hint">Dans tous les cas, celui qui se trompe est bloqué pour cette musique.</div></div>
  <div class="sec"><h4>Bonus « artiste + titre d'un coup »</h4>${nxSeg('bBonus',[[1,'⚡ Avec'],[0,'Sans']])}</div>
  <div class="sec"><h4>Styles (${selTot(c,'bCats',items)} musiques)</h4>${catTree('blind',items,{tree:BT_TREE,path:i=>[i.p,'x'],sel:()=>nc('blind').bCats,set:a=>{nc('blind').bCats=a},min1:1,rr:()=>renders.nxSetup(),chip:i=>chipA('bCats',i)})}
    <div class="hint">🔀 « Tout mélangé » pioche dans tous les styles. Les points : voir les règles.</div></div>`}

/* ---------------------------------------------------------------- partie */
const btFields=tr=>tr.k==='a'?[['anime','🎌 Nom de l\'anime'],['num','🔢 Numéro de l\''+(tr.ty==='OP'?'opening':'ending')],['artist','🎤 Artiste'],['title','🎵 Titre de la musique']]:[['artist','🎤 Artiste'],['title','🎵 Titre de la musique']];
const btLabel=tr=>tr.k==='a'?(tr.ty==='OP'?'🎌 OPENING D\'ANIMÉ':'🌙 ENDING D\'ANIMÉ'):((BT_TREE.find(t=>t[0]===tr.p)||[0,'🎵'])[1].toUpperCase());
function btStart(){const c=nc('blind'),pool=btPool(c.bCats);
  if(!pool.length){toast('Aucune musique dans ces styles');return false}
  Object.assign(X,{both:c.bBonus,N:c.bN,R:Math.min(c.bN,pool.length),clip:c.bClip,ansT:c.bAns,pen:c.bPen,r:0,tot:{},fails:0});
  const wf=f=>{const ps=[...new Set(f.map(x=>x.p))],p=rnd(ps);return rnd(f.filter(x=>x.p===p))},q=[];let l=pool.slice();
  const want=Math.min(pool.length,X.R+2);while(q.length<want){const it=bagPick('blind',l,x=>x.id,wf);q.push(it);l=l.filter(x=>x!==it)}
  X.q=q;btRound();return true}
function btRound(){X.r++;X.cur=X.q[X.r-1];X.fd={};X.lock=[];X.rp={};X.pend=null;X.last=null;X.phase='bload';X.tok=(X.tok||0)+1;const tok=X.tok;renderNx();
  btLoad(X.cur).then(ok=>{if(!X||X.g!=='blind'||X.tok!==tok||X.phase!=='bload')return;
    if(ok){X.fails=0;btBegin();return}
    X.fails++;X.q.splice(X.r-1,1);X.r--;X.R=Math.min(X.R,X.q.length);
    if(X.fails>=3||X.q.length<=X.r){X.phase='bfail';renderNx()}else{toast('🔌 Extrait introuvable, on passe à la suivante');btRound()}})}
function btPlay(){const u=btCur();if(!u)return;BT_AU.src=u.url;BT_AU.currentTime=0;X.noplay=false;
  const p=BT_AU.play();if(p&&p.catch)p.catch(()=>{X.noplay=true;if(X.phase==='bplay')renderNx()})}
function btBegin(){X.phase='bplay';btPlay();nxTimer(X.clip,btTimeUp);renderNx();
  const nx=X.q[X.r];if(nx)btLoad(nx);const nx2=X.q[X.r+1];if(nx2)setTimeout(()=>btLoad(nx2),4000)}
function btResume(){BT_AU.play().then(()=>{X.noplay=false;renderNx()}).catch(()=>toast('Son bloqué : vérifie le volume'))}
function btAlt(){const r=X.cur.res;if(!r||r.i+1>=r.c.length){toast('Pas d\'autre extrait pour cette musique');return}r.i++;sfx.tap();toast('🔄 Autre extrait');
  if(X.phase==='bplay'||X.phase==='bres')btPlay();renderNx()}
function btBuzz(id){if(X.phase!=='bplay'||X.lock.includes(id))return;BT_AU.pause();X.cl=X.left;nxStop();X.who=id;X.phase='bans';sfx.ok();vibe(80);
  if(X.ansT)nxTimer(X.ansT,btSubmit);renderNx();setTimeout(()=>{const e=$('#bf_anime')||$('#bf_artist');e&&e.focus()},60)}
function btTimeUp(){if(!X||X.phase!=='bplay')return;sfx.alarm();btReveal()}
function btGrade(vals){const tr=X.cur,out={};
  btFields(tr).forEach(([f])=>{const v=(vals[f]||'').trim();if(!v||X.fd[f])return;
    out[f]={v,r:f==='anime'?btCmp(v,tr.an):f==='num'?(btNum(v)===tr.n?1:0):f==='artist'?btCmp(v,tr.art):btCmp(v,tr.ti,true)}});
  return out}
function btSubmit(){if(X.phase!=='bans')return;nxStop();const vals={};btFields(X.cur).forEach(([f])=>{const e=$('#bf_'+f);if(e)vals[f]=e.value});
  X.pend=btGrade(vals);X.v0=X.who;
  if(Object.values(X.pend).some(p=>p.r>0&&p.r<1)){X.phase='bjury';sfx.tap();renderNx();bindHold();return}
  btApply()}
function btJury(f,ok){X.pend[f].r=ok?1:0;X.pend[f].j=1;sfx.tap();
  if(Object.values(X.pend).some(p=>p.r>0&&p.r<1)){renderNx();bindHold();return}btApply()}
function btGive(id,g){if(!g)return;addPts(id,g);X.rp[id]=(X.rp[id]||0)+g;X.tot[id]=(X.tot[id]||0)+g}
function btApply(){const P=X.pend,who=X.v0,tr=X.cur,pt=BT_PTS[tr.k],ok=f=>P[f]&&P[f].r===1;let sum=0;const got=[],bad=[];
  if(P.num&&P.num.r===1&&!(X.fd.anime||ok('anime'))){P.num.r=0;P.num.need=1}
  Object.keys(P).forEach(f=>{if(P[f].r===1){X.fd[f]={by:who,v:P[f].v};sum+=pt[f];got.push(f)}else bad.push(f)});
  if(X.both&&ok('artist')&&ok('title'))sum+=pt.both;
  if(sum)btGive(who,sum);
  const none=!Object.keys(P).length;
  if(bad.length||none)X.lock.push(who);
  if(!got.length&&X.pen&&(bad.length||none))btGive(who,-1);
  X.last={who,P,got,bad,sum,none};X.phase='bfb';
  got.length?(sfx.win(),vibe([60,40,60])):sfx.bad();renderNx()}
function btAfter(){sfx.tap();const F=btFields(X.cur);
  if(F.every(([f])=>X.fd[f])||X.ids.every(id=>X.lock.includes(id))){btReveal();return}
  X.phase='bplay';BT_AU.play().catch(()=>{X.noplay=true});nxTimer(Math.max(5,X.cl||5),btTimeUp);renderNx()}
function btReveal(){nxStop();X.phase='bres';if(BT_AU.paused)BT_AU.play().catch(()=>{});renderNx()}
function btNext(){sfx.tap();BT_AU.pause();if(X.r>=X.R){X.phase='bend';sfx.win()}else{btRound();return}renderNx()}
const btName=id=>esc(playerById(id).name);
/* en ligne : l'hôte n'a que son buzzer (et ceux des joueurs sans téléphone connecté) ; les autres buzzent chez eux */
const btHere=id=>{try{return !(OL.role==='host'&&olxOnline(id))}catch(e){return true}};
/* mode télé : le son sort de la télé (le téléphone joue en sourdine pour garder le chrono et la fin de l'extrait) */
const btTvSnd=()=>{try{return !!(window.SV&&SV.tvAudio&&typeof tvOn!=='undefined'&&tvOn&&SV.tvConnected()&&SV.tvAudio())}catch(e){return false}};
setInterval(()=>{const m=btTvSnd();if(BT_AU.muted!==m)BT_AU.muted=m},250);
{const _ts=tvState;tvState=function(){const st=_ts.apply(this,arguments);
  try{if(X&&X.g==='blind'&&['bplay','bans','bjury','bfb','bres'].includes(X.phase)&&typeof tvOn!=='undefined'&&tvOn&&window.SV&&SV.tvAudio){
    const u=btCur(),now=Date.now();
    if(u&&u.url&&BT_AU.src&&BT_AU.src===u.url||u&&BT_AU.src&&BT_AU.src.indexOf(u.url)===0){
      const on=!BT_AU.paused&&!BT_AU.ended;
      if(on){if(!X.sndOn||X.sndU!==u.url){X.sndAt=Math.round(now-BT_AU.currentTime*1000);X.sndU=u.url}}else{X.sndPos=Math.round(BT_AU.currentTime*10)/10}
      X.sndOn=on;st.snd={u:u.url,k:u.url,on,at:X.sndAt||0,pos:X.sndPos||0}}}}catch(e){}
  return st}}

function btRender(b){
  const tr=X.cur,F=tr?btFields(tr):[],tag=tr?`<div class="btag">${btLabel(tr)} · ${X.r}/${X.R}</div>`:'';
    const SH={anime:'Anime',num:'N°',artist:'Artiste',title:'Titre'},found=()=>`<div class="bfound">${F.map(([f])=>X.fd[f]?`<span>✅ ${SH[f]}${X.fd[f].by?' · '+btName(X.fd[f].by):''}</span>`:`<span class="no">❔ ${SH[f]}</span>`).join('')}</div>`;
  if(X.phase==='bload'){b.innerHTML=`${topBar('🎧 Blind Test')}${tag}<div class="bdisc spin">🎧</div><div class="hint center">Recherche de l'extrait…</div>`;return}
  if(X.phase==='bfail'){b.innerHTML=`${topBar('🎧 Blind Test')}<div class="banner">🔌 Impossible de charger les extraits</div><div class="hint center">Vérifie ta connexion internet puis réessaie : le son est cherché en ligne.</div>
    ${nxEndBtns('🔁 Réessayer','btStart();renderNx()')}`;return}
  if(X.phase==='bplay'){
    b.innerHTML=`${topBar('🎧 Blind Test')}${tag}<div class="bdisc ${X.noplay?'':'spin'}">🎧</div>
      ${X.noplay?`<button class="btn cy" onclick="btResume()">▶️ Lancer le son</button>`:`<div class="timer" id="nxtm">${tfmt(X.left)}</div>`}
      ${found()}${X.lock.length?`<div class="hint center">🔒 Bloqués : ${X.lock.map(btName).join(', ')}</div>`:''}
      <div class="hint center">Buzz dès que tu sais !${tr.k==='a'?' Anime + numéro + artiste + titre.':' Artiste + titre.'}</div>
      <div class="bbuz">${X.ids.filter(btHere).map(id=>{const p=playerById(id);return `<button class="bbz ${X.lock.includes(id)?'lock':''}" onclick="btBuzz('${id}')">${av(p,54)}<span>${esc(p.name)}</span></button>`}).join('')||'<div class="hint center" style="grid-column:1/-1">📲 Chacun buzze sur son téléphone</div>'}</div>
      <div class="row"><button class="btn ghost small" onclick="btReveal()">⏭️ Passer / révéler</button><button class="btn ghost small" onclick="btAlt()">🔄 Mauvais extrait ?</button></div>`;return}
  if(X.phase==='bans'){const p=playerById(X.who);
    b.innerHTML=`${topBar('🔔 Buzzer !',av(p,40))}${tag}<div class="pass" style="min-height:0">${av(p,86)}<div class="who">${esc(p.name)}</div>${tmMembers(X.who,'')?`<div class="hint center" style="margin:0">${tmMembers(X.who,'')}</div>`:''}</div>
      ${X.ansT?`<div class="timer" id="nxtm">${tfmt(X.left)}</div>`:''}${found()}
      <div class="bans">${F.filter(([f])=>!X.fd[f]).map(([f,l])=>`<label>${l}</label><input class="f" id="bf_${f}" ${f==='num'?'inputmode="numeric" maxlength="12"':'maxlength="80"'} autocomplete="off" autocapitalize="off" placeholder="${f==='num'?'Ex : 2':'Réponds…'}">`).join('')}
        <div class="hint" style="margin:8px 0 0">Remplis ce que tu sais, laisse vide le reste. Une faute de frappe, ce n'est pas grave.</div></div>
      <button class="btn" onclick="btSubmit()">✅ Valider</button>
      <button class="btn ghost small" onclick="X.phase='bplay';BT_AU.play().catch(()=>{});nxTimer(Math.max(5,X.cl||5),btTimeUp);renderNx()">↩️ Annuler (rejouer)</button>`;return}
  if(X.phase==='bjury'){const P=X.pend,cl=Object.keys(P).filter(f=>P[f].r>0&&P[f].r<1),f=cl[0],lab=(F.find(x=>x[0]===f)||[0,f])[1];
    const ans=f==='anime'?X.cur.an[0]:f==='artist'?X.cur.art[0]:f==='title'?X.cur.ti[0]:String(X.cur.n);
    b.innerHTML=`${topBar('⚖️ Le jury décide')}${tag}<div class="hint center">${btName(X.v0)} a répondu <b>presque</b> juste. Un arbitre (pas ${btName(X.v0)}) maintient pour voir la bonne réponse, puis tranche.</div>
      <div class="bchk"><div class="tx">${esc(lab)}<small>Réponse donnée : « ${esc(P[f].v)} »</small></div></div>
      ${holdHtml(`<div class="w">${esc(ans)}</div>`,'Maintiens le doigt appuyé<br>pour voir la bonne réponse')}
      <button class="btn" onclick="btJury('${f}',true)">✅ C'est bon, je valide</button><button class="btn vi" onclick="btJury('${f}',false)">❌ Non, c'est faux</button>`;return}
  if(X.phase==='bfb'){const L=X.last,pt=BT_PTS[X.cur.k];
    b.innerHTML=`${topBar('🔔 Résultat')}${tag}<div class="pass" style="min-height:0">${av(playerById(L.who),70)}<div class="who">${btName(L.who)}</div></div>
      ${L.none?'<div class="banner">😶 Pas de réponse</div>':Object.keys(L.P).map(f=>{const x=L.P[f],lab=(F.find(a=>a[0]===f)||[0,f])[1];
        return `<div class="bchk"><div class="mk">${x.r===1?'✅':'❌'}</div><div class="tx">${esc(lab)}<small>« ${esc(x.v)} »${x.need?' · il faut d\'abord trouver l\'anime':''}</small></div><b>${x.r===1?'+'+pt[f]:''}</b></div>`}).join('')}
      ${X.both&&L.got.includes('artist')&&L.got.includes('title')?`<div class="banner">🎯 Artiste ET titre d'un coup : +${pt.both} de bonus !</div>`:''}
      <div class="banner">${L.sum?'🎉 +'+L.sum+' point'+(L.sum>1?'s':''):(X.pen&&!L.got.length?'💥 −1 point, tu es bloqué':'🔒 Raté, tu es bloqué pour cette musique')}</div>
      ${found()}<button class="btn" onclick="btAfter()">${F.every(([f])=>X.fd[f])?'🎵 Voir la réponse':'▶️ Reprendre la musique'}</button>`;return}
  if(X.phase==='bres'){const u=btCur(),ids=Object.keys(X.rp);
    b.innerHTML=`${topBar('🎧 La réponse')}${tag}${u&&u.art?`<img class="bcover" src="${esc(u.art)}" alt="" onerror="this.style.display='none'">`:''}
      <div class="bcard"><small>${btLabel(tr)}</small>${tr.k==='a'?`${esc(tr.an[0])}<br><span style="font-size:20px">${tr.ty} ${tr.n}</span><br>`:''}<span style="font-size:${tr.k==='a'?'20':'24'}px">${esc(tr.ti[0])}</span><br><span style="font-size:18px;opacity:.85">${esc(tr.art[0])}</span></div>
      ${F.map(([f,l])=>`<div class="brow">${X.fd[f]?'✅':'❌'} ${esc(l)}<small>${X.fd[f]?btName(X.fd[f].by):'personne'}</small></div>`).join('')}
      ${ids.length?`<div style="margin-top:8px">${ids.map(id=>`<div class="res">${av(playerById(id),40)}<div class="rt"><b>${btName(id)}</b></div><div class="pts">${X.rp[id]>0?'+':''}${X.rp[id]}</div></div>`).join('')}</div>`:'<div class="banner">🤷 Personne n\'a trouvé !</div>'}
      <button class="btn" onclick="btNext()">${X.r>=X.R?'🏁 Voir le classement':'➡️ Musique suivante'}</button>
      <div class="row"><button class="btn ghost small" onclick="BT_AU.paused?BT_AU.play():BT_AU.pause()">⏯️ Son</button><button class="btn ghost small" onclick="btAlt()">🔄 Ce n'est pas la bonne musique ?</button></div>`;return}
  if(X.phase==='bend'){const list=X.ids.slice().sort((a,b)=>(X.tot[b]||0)-(X.tot[a]||0)),top=X.tot[list[0]]||0,win=list.filter(id=>(X.tot[id]||0)===top);
    b.innerHTML=`${topBar('🏁 Classement')}<div class="banner">${!top?'🧱 Personne n\'a marqué !':win.length>1?'🤝 Égalité !':'🏆 Roi du blind test : '+btName(win[0])+' !'}</div>
      ${list.map((id,k)=>{const p=playerById(id),v=X.tot[id]||0;return `<div class="res" style="animation-delay:${k*.07}s">${av(p,44)}<div class="rt"><b>${top&&v===top?'🏆 ':''}${esc(p.name)}</b>${tmMembers(id,'')?`<span class="hint" style="margin:0">${tmMembers(id,'')}</span>`:''}</div><div class="pts">${v} pt${Math.abs(v)>1?'s':''}</div></div>`}).join('')}
      ${nxEndBtns('🔁 Nouvelle partie','btStart();renderNx()')}`}
}

/* ---------------------------------------------------------------- branchements */
NX.blind={t:'Blind Test',e:'🎧',min:2,free:1,ok:()=>false};
NX_RULES.blind=`Une musique est lancée (extrait de 30 s trouvé en ligne : il faut internet). <b>Buzze</b> dès que tu la reconnais, puis tape ta réponse : l'appli vérifie toute seule (les petites fautes passent, et en cas de doute le jury décide).<br><br>
<b>🎌 Openings & endings</b> : il faut citer le <b>nom de l'anime</b> (+1 point), le <b>numéro</b> de l'opening ou de l'ending (+3, il faut avoir l'anime), l'<b>artiste</b> (+1) et le <b>titre</b> (+2). Artiste ET titre d'un coup : +2 de bonus, soit <b>5 points</b> pour les deux.<br>
<b>🎤 Rap, général, K-pop…</b> : <b>artiste</b> +1, <b>titre</b> +2, les deux d'un coup <b>4 points</b>.<br><br>
Mauvaise réponse = tu es bloqué pour cette musique (−1 point en option), les autres peuvent buzzer. Tout trouvé ou plus personne : on découvre la réponse. Choisis tes styles (rap FR, rap US, général US, général FR, K-pop, openings, endings, ou tout mélangé) et joue en équipes si tu veux !`;
GAME_INFO.blind=[2,'~20 min'];
VIDS.m_blind=['m_blind','anim','Blind Test expliqué en vidéo'];
TM_GAMES.push('blind');
TV_PUB.blind=['bplay','bfb','bres','bend'];TV_REV.blind=['bres','bend'];
Object.assign(TV_MSG,{'blind:bload':'Recherche de la musique…','blind:bans':'Un joueur répond…','blind:bjury':'Le jury délibère…'});
{const _x8=nxExtra8;nxExtra8=function(c){return NG==='blind'?btExtra(c):_x8.apply(this,arguments)}}
{const _rn=renderNx;renderNx=function(){if(X&&X.g==='blind'){btRender($('#nxBox'));return}return _rn.apply(this,arguments)}}
{const _ns=nxStart;nxStart=function(){if(NG!=='blind')return _ns.apply(this,arguments);
  const c=nc(),ids=players.filter(p=>c.sel.includes(p.id)).map(p=>p.id),min=c.tm?2:2;
  if(ids.length<min){toast(`Il faut au moins ${min} joueurs`);return}
  if(c.tm&&!tmOk(c)){toast('Équipes incomplètes');return}
  nxStop();BT_AU.src=BT_SIL;BT_AU.play().catch(()=>{});
  X={g:'blind',ids:shuffle(ids),gain:{}};if(c.tm)tmBuild(c);
  if(!btStart())return;
  if(stack[stack.length-1]!=='nx'){stack.push('nx');show('nx')}else renderNx()}}
BT_AU.addEventListener('ended',()=>{if(X&&X.g==='blind'&&X.phase==='bplay')btTimeUp()});
BT_AU.addEventListener('error',()=>{if(X&&X.g==='blind'&&(X.phase==='bplay'||X.phase==='bres')&&BT_AU.src&&!BT_AU.src.startsWith('data:')){const r=X.cur.res;if(r&&r.i+1<r.c.length)btAlt()}});
setInterval(()=>{if(!BT_AU.paused&&(!X||X.g!=='blind'||stack[stack.length-1]!=='nx'||!['bplay','bres'].includes(X.phase)))BT_AU.pause()},700);
{const ref=document.querySelector('#home .gcard[data-cat="quiz"]');if(ref)ref.insertAdjacentHTML('beforebegin',
  `<button data-cat="quiz" class="gcard g-blind" onclick="nxOpen('blind')"><span class="badge">NOUVEAU</span><div class="ge">🎧</div><div><h3>Blind Test</h3><p>Rap FR/US, général, K-pop, openings : buzze et devine l'artiste, le titre, l'anime et son numéro.</p></div></button>`)}
if(typeof PATCH!=='undefined'){let e=PATCH.find(p=>p[0]==='1.37');if(!e){e=['1.37','19 décembre 2026',[]];PATCH.unshift(e)}
  e[2].push("🎧 Nouveau jeu : Blind Test ! Buzze, tape l'artiste et le titre, l'appli vérifie. Openings et endings d'animés : cite l'anime (+1), le numéro (+3), puis artiste et titre (jusqu'à 5). Rap FR, rap US, général US, général FR, K-pop ou tout mélangé, rangés par catégories et sous-catégories. Équipes et télé. Il faut internet pour le son.")}
if(typeof renders!=='undefined'&&renders.home)renders.home();
if(typeof PATCH!=='undefined'){let e=PATCH.find(p=>p[0]==='1.40');if(!e){e=['1.40','19 décembre 2026',[]];PATCH.unshift(e)}
  e[2].push('🎧 Blind Test : vidéo explicative animée ajoutée (bouton sous « Compris ! »).')}
