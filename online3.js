/* ==================== Soirée Virale v1.38 : EN LIGNE, suite ====================
   Chargé APRÈS online2.js. Ne touche aux autres fichiers que par surcharge de fonctions.
   1) Tolérance hors-ligne 5 min (online.js), rôle visible en même temps chez tous, y compris chez l'hôte (carte sans « passe le téléphone »).
   2) Tour d'un joueur = son téléphone (L'Infiltré qui interroge, Mon perso : l'arbitre, Sur le front/Devine… : celui qui joue).
   3) Réponses simultanées sur chaque téléphone : Qui de nous, Estimation, Draft (vote), Hot Take (vote + écriture des takes).
   4) Jeux à secret : Classement aveugle, Devine la règle, Devine le perso (comme L'Imposteur).
   5) Bouton « Prêt » (désactivable dans les réglages), réactions emoji, profil à l'arrivée (photo…),
      hôte de secours + passation d'hôte, évidences à l'écran et bruitage quand c'est à soi de jouer. */

document.head.insertAdjacentHTML('beforeend',`<style>
body.olxturn::after{content:'';position:fixed;inset:0;border:4px solid var(--cy,#25F4EE);box-shadow:inset 0 0 34px var(--cy,#25F4EE);pointer-events:none;z-index:9990;animation:o3p 1.3s ease-in-out infinite}
@keyframes o3p{0%,100%{opacity:.35}50%{opacity:1}}
body.o3flash::before{content:'';position:fixed;inset:0;background:radial-gradient(circle,#25F4EE55,transparent 70%);pointer-events:none;z-index:9991;animation:o3f 1.1s ease-out forwards}
@keyframes o3f{0%{opacity:0}20%{opacity:1}100%{opacity:0}}
#o3Ban{position:fixed;left:50%;top:calc(12px + var(--sat,0px));transform:translate(-50%,-200%);z-index:9995;background:linear-gradient(135deg,#25F4EE,#a78bfa);color:#031;font-weight:900;font-size:19px;padding:12px 20px;border-radius:30px;box-shadow:0 8px 28px #0008;pointer-events:none;white-space:nowrap}
#o3Ban.go{animation:o3b 2.6s ease both}
@keyframes o3b{0%{transform:translate(-50%,-200%)}12%,80%{transform:translate(-50%,0)}100%{transform:translate(-50%,-200%)}}
#o3RxB{position:fixed;right:12px;bottom:calc(16px + var(--sab,0px));width:46px;height:46px;border-radius:50%;border:none;background:#1b1b2ecc;font-size:24px;z-index:9980;box-shadow:0 4px 14px #0007;backdrop-filter:blur(6px)}
#o3RxT{position:fixed;right:10px;bottom:calc(70px + var(--sab,0px));z-index:9981;display:none;grid-template-columns:repeat(5,1fr);gap:4px;background:#14142bee;border-radius:18px;padding:8px;box-shadow:0 8px 26px #000a}
#o3RxT.open{display:grid}
#o3RxT button{border:none;background:none;font-size:28px;padding:4px 6px}
.o3rx{position:fixed;bottom:calc(80px + var(--sab,0px));z-index:9985;pointer-events:none;text-align:center;animation:o3r 2.8s ease-out forwards}
.o3rx b{display:block;font-size:44px;line-height:1}
.o3rx i{display:inline-block;font-style:normal;font-size:11px;font-weight:800;background:#000a;border-radius:10px;padding:1px 7px;margin-top:2px}
@keyframes o3r{0%{transform:translateY(0) scale(.5);opacity:0}12%{opacity:1;transform:translateY(-30px) scale(1.15)}100%{transform:translateY(-62vh) scale(1);opacity:0}}
.o3prof{margin-top:12px;background:var(--card,#1b1b2e);border-radius:16px;padding:12px}
.o3prof h4{margin:0 0 8px}
.o3pv{display:flex;align-items:center;gap:12px;margin-bottom:8px}
.o3pv .btn{width:auto;margin:0;padding:8px 12px;font-size:13px}
.o3emo{display:flex;flex-wrap:wrap;gap:4px;margin:8px 0}
.o3emo button{width:38px;height:38px;border-radius:12px;border:2px solid transparent;background:#ffffff10;font-size:22px;padding:0}
.o3emo button.on{border-color:var(--cy,#25F4EE)}
.o3col{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 10px}
.o3col button{width:30px;height:30px;border-radius:50%;border:3px solid transparent;padding:0}
.o3col button.on{border-color:#fff}
.o3bk{font-size:12.5px;color:var(--mu);font-weight:700;margin:2px 0 6px}
</style>`);

const O3={th:{},thp:{},sidN:0,phN:0,pk:'',given:'',holdKey:'',ap:0,SM:null,R:null,gk:'~',hn:0,tk:'',pubT:Date.now(),upAt:0,wasUp:false,ep:0,hid:'',
  rxAt:{},pf:{e:'',c:'',ph:'',n:''},profPend:false,bt:false,dm:false,hostFx:'',fxT:0};
const O3_RX=['😂','🔥','👏','😱','🤔','😡','❤️','💀','👀','🎉'];
if(settings.ready===undefined)settings.ready=true;
if(settings.rx===undefined)settings.rx=true;

/* ================================================================ RÉGLAGES */
{const _rs=renders.settings;renders.settings=function(){_rs.apply(this,arguments);const b=$('#setBox');if(!b||b.querySelector('#o3Set'))return;
  b.insertAdjacentHTML('beforeend',`<div id="o3Set"><h4>🌐 Jeu en ligne</h4>
  <div class="tog" onclick="settings.ready=settings.ready===false;store.set('sv_settings',settings);renders.settings();sfx.tap()">✋ Bouton « Prêt » avant de lancer un jeu<div class="sw ${settings.ready!==false?'on':''}"></div></div>
  <div class="tog" onclick="settings.rx=settings.rx===false;store.set('sv_settings',settings);renders.settings();sfx.tap()">😂 Réactions emoji pendant la partie<div class="sw ${settings.rx!==false?'on':''}"></div></div>
  <div class="hint">« Prêt » : chaque joueur connecté appuie quand il est prêt, les secrets arrivent ensuite. Désactive-le pour lancer tout de suite.</div></div>`)}}

/* ================================================================ ÉVIDENCES + BRUITAGE : « c'est à toi » */
function o3Fx(msg){
  if(Date.now()-O3.fxT<1500)return;O3.fxT=Date.now();
  let b=$('#o3Ban');if(!b){b=document.createElement('div');b.id='o3Ban';document.body.appendChild(b)}
  b.textContent=msg;b.classList.remove('go');void b.offsetWidth;b.classList.add('go');
  document.body.classList.add('o3flash');setTimeout(()=>document.body.classList.remove('o3flash'),1300);
  try{[660,880,1175].forEach((f,i)=>setTimeout(()=>beep(f,.16,'triangle',.18),i*120));vibe([90,50,90,50,200])}catch(e){}}
function o3Turn(){
  if(OL.role!=='member')return null;const st=OL.st;
  if(st&&st.hold===OL.mid)return ['hold'+O3.hn,'📲 À TOI DE JOUER !'];
  const v=OL.px&&OL.px.view;if(!v)return null;
  if(v.k==='vote'&&!v.ok)return ['vote'+v.vid,'🗳️ À TOI DE VOTER !'];
  if(v.k==='draw'&&v.mine&&!v.cur)return ['draw'+v.dk,'✏️ À TOI DE DESSINER !'];
  if(v.k==='sim'&&!v.me)return ['sim'+v.sid,'✋ À TOI DE RÉPONDRE !'];
  if(v.k==='gate'&&!v.me)return ['gate'+v.gid,'✋ ES-TU PRÊT ?'];
  return null}
function o3TurnApply(){
  const t=o3Turn();document.body.classList.toggle('olxturn',!!t);
  const k=t?t[0]:'';if(k!==O3.tk){O3.tk=k;if(t)o3Fx(t[1])}}

/* ================================================================ HÔTE : acteur du moment = son téléphone */
function o3Actor(c){
  const g=c.g,ph=c.ph;
  try{
    if(g==='spy'&&ph==='ask')return S.asker;
    if(g==='cla'&&ph==='place')return X.ids[X.k];
    if(g==='reg'||g==='per'){if(['board','q','gpick'].includes(ph))return secAsker();if(ph==='gconf')return X.target}
    if(g==='hot'&&X.mode==='def'&&(ph==='htake'||ph==='htalk'))return X.spk;
    if(g==='men'&&ph==='board')return menCfg.arb||null;
  }catch(e){}
  return null}
{const _au=olAuto;olAuto=function(){
  let c;try{c=tvCtx()}catch(e){return _au.apply(this,arguments)}
  if(OL.role!=='host'||!c||c.idle)return _au.apply(this,arguments);
  const k=c.g+'|'+c.ph;if(k!==O3.pk){O3.pk=k;O3.phN++}
  if(OL.holdAct&&!OL.holder){O3.given=O3.holdKey;OL.holdAct=false}
  const pid=o3Actor(c),mid=pid&&olMidOf(pid);
  if(mid&&OL.mem[mid]&&OL.mem[mid].on){
    const key=k+'|'+pid+'|'+O3.phN;
    if(O3.given===key)return _au.apply(this,arguments);
    if(OL.holder!==mid){olSetHolder(mid,true);OL.holdAct=true;O3.holdKey=key}
    return}
  if(OL.holdAct){OL.holdAct=false;if(OL.holder)olSetHolder(null)}
  return _au.apply(this,arguments)}}

/* la carte secrète de l'hôte ne doit jamais partir vers un autre téléphone */
function o3Hide(fn){const el=document.getElementById('olxHostCard');let p=null,nx=null;if(el){p=el.parentNode;nx=el.nextSibling;el.remove()}
  try{return fn()}finally{if(el&&p)p.insertBefore(el,nx)}}
{const _h=olHoldState;olHoldState=function(){const a=arguments;return o3Hide(()=>_h.apply(null,a))}}
{const _s=olScreen;olScreen=function(){const a=arguments;return o3Hide(()=>_s.apply(null,a))}}

/* carte de l'hôte, sans « passe le téléphone » quand tous les autres sont connectés */
function o3HostCard(){
  if(OL.role!=='host'||!OL.me)return;
  const c=olxGame();if(!c||!c.box||!olxSolo(c.ids))return;
  let el=c.box.querySelector('#olxHostCard'),card=null;
  if(!O3.R)try{card=olxCard(c,OL.me)}catch(e){}
  if(!card){if(el)el.remove();return}
  if(!el){el=document.createElement('div');el.id='olxHostCard';c.box.insertBefore(el,c.box.children[1]||null)}
  olxCardRender(el,card,true)}

/* ================================================================ BOUTON « PRÊT » */
function o3GateBox(g){return $(g==='imp'?'#gameBox':g==='spy'?'#spyBox':'#nxBox')}
function o3GateIntercept(g){
  if(OL.role!=='host')return false;
  const st=g==='imp'?G:g==='spy'?S:X;if(!st)return false;
  if(st.phase!=='pass'){if(st._rdy)delete st._rdy;if(O3.R&&O3.R.st===st)O3.R=null;return false}
  if(O3.R&&O3.R.st===st){o3GateDraw();return true}
  if(st._rdy||settings.ready===false)return false;
  if(g!=='imp'&&g!=='spy'&&!(olxSecG(g)&&X.secret))return false;
  if((st.i||0)!==0)return false;
  const ids=(st.ids||[]).slice();if(!ids.some(olxOnline))return false;
  st._rdy='w';O3.R={st,g,ids,ready:{},id:Math.random().toString(36).slice(2,7)};o3GateDraw();return true}
const o3GateNeed=R=>R.ids.filter(id=>olxOnline(id)||(id===OL.me&&!OLX.local[id]));
function o3GateDraw(){
  const R=O3.R;if(!R)return;const b=o3GateBox(R.g);if(!b)return;
  const rows=R.ids.map(id=>{const p=playerById(id);if(!p)return '';const on=olxOnline(id)||id===OL.me,ok=R.ready[id];
    return `<div class="olxrow">${av(p,38)}<div class="nm">${esc(p.name)}</div>${ok?'<span class="st ok">✅ Prêt</span>':on?'<span class="st">⏳ …</span>':'<span class="st">📱 sur ce téléphone</span>'}</div>`}).join('');
  b.innerHTML=`<div class="top"><button class="iconb" onclick="back()">✕</button><h2>Prêts ?</h2></div><div class="hint center" style="margin-top:0">Chacun appuie sur « Prêt » sur son téléphone. Les secrets arrivent quand tout le monde est prêt.</div>
  <div class="sec">${rows}</div>${R.ids.includes(OL.me)&&!R.ready[OL.me]&&!OLX.local[OL.me]?'<button class="btn cy" onclick="o3GateMe()">✅ Je suis prêt</button>':''}
  <button class="btn ghost small" onclick="o3GateForce()">▶ Lancer sans attendre</button>`}
function o3GateGo(){const R=O3.R;if(!R)return;O3.R=null;R.st._rdy='ok';sfx.ok();try{if(R.g==='imp')renderGame();else if(R.g==='spy')renderSpy();else renderNx()}catch(e){console.error(e)}}
function o3GateCheck(){const R=O3.R;if(!R)return;if(o3GateNeed(R).every(id=>R.ready[id]))o3GateGo();else o3GateDraw()}
function o3GateMe(){if(O3.R)O3.R.ready[OL.me]=true;sfx.tap();o3GateCheck()}
function o3GateForce(){confirmBox('Lancer sans attendre ceux qui ne sont pas prêts ?','Lancer',o3GateGo)}

/* ================================================================ RÉPONSES SIMULTANÉES (Qui de nous, Estimation, Draft, Hot Take) */
const o3Cand=id=>{const p=playerById(id)||{};return olxAv(p,54)+olxEsc(p.name||'?')};
const o3Strip=h=>String(h).replace(/\son\w+="[^"]*"/gi,'');
const O3SIM={
  qui:[{ph:['qpass','qvote'],title:'Vote',kind:'pick',tok:()=>X.votes,voters:()=>X.ids,idx:()=>X.i,
    view:()=>({kind:'pick',t:quiTxt(),hint:'Choisis un joueur',cand:X.ids.map(id=>[id,o3Cand(id)])}),
    apply:v=>{if(!X.ids.includes(v))return false;quiVote(v);return true}}],
  est:[{ph:['epass','etype'],title:'Réponses',kind:'num',tok:()=>X.ans,voters:()=>X.ids,idx:()=>X.i,
    view:()=>({kind:'num',t:X.q[0],hint:'Écris un nombre'+(X.q[2]?' ('+X.q[2]+')':''),unit:X.q[2]||''}),
    apply:v=>{const n=parseNum(v);if(isNaN(n))return false;const i=document.createElement('input');i.id='estIn';i.value=v;i.style.display='none';document.body.appendChild(i);try{estSave()}finally{i.remove()}return true}}],
  dra:[{ph:['dpass','dvote'],title:'Vote final',kind:'pick',tok:()=>X.votes,voters:()=>X.voters,idx:()=>X.vi,
    view:pid=>({kind:'pick',t:'Quelle équipe gagne ?',hint:'Pas le droit de voter pour la tienne 😏',cand:X.ids.filter(id=>id!==drMine(pid)).map(id=>[id,o3Strip(drTeam(id))])}),
    apply:(v,pid)=>{if(!X.ids.includes(v)||v===drMine(pid))return false;draVote(v);return true}}],
  hot:[{ph:['hvpass','hvsec'],title:'Vote secret',kind:'pick',tok:()=>X.v,voters:()=>hotVoters(),idx:()=>X.vi,
      view:()=>({kind:'pick',t:X.T.t,hint:X.mode==='def'?(playerById(X.spk).name+' défendait '+X.side):'Ton avis, en secret',cand:X.mode==='def'?[['1','👍 Convaincu'],['0','👎 Pas convaincu']]:[['1','👍 POUR'],['0','👎 CONTRE']]}),
      apply:v=>{if(v!=='1'&&v!=='0')return false;hotVote(v==='1');return true}},
    {ph:['hwpass','hwrite'],title:'Vos takes',kind:'text',tok:()=>X.own,voters:()=>X.ids,idx:()=>X.w,
      view:()=>({kind:'text',t:'🔥 Balance tes hot takes',hint:'Drôle, tranchée, qui fait débattre. Elle restera anonyme.',n:X.wn}),
      apply:v=>{if(!v.length)return false;const tmp=[];for(let k=0;k<X.wn;k++){const i=document.createElement('input');i.id='hotW'+k;i.value=v[k]||'';i.style.display='none';document.body.appendChild(i);tmp.push(i)}
        try{hotWrite()}finally{tmp.forEach(e=>e.remove())}return true}}]};
function o3Ad(){if(!X)return null;const L=O3SIM[X.g];if(!L)return null;return L.find(a=>a.ph.includes(X.phase))||null}
function o3SimSt(A){const tk=A.tok()||A;if(!O3.SM||O3.SM.tok!==tk||O3.SM.a!==A)O3.SM={tok:tk,a:A,ans:{},id:++O3.sidN};return O3.SM}
function o3SimOn(){try{const c=tvCtx();return !c.idle&&c.g===X.g}catch(e){return false}}
function o3Process(){
  if(OL.role!=='host'||!X||!o3SimOn())return false;
  let n=0;
  while(n++<40){
    const A=o3Ad();if(!A)return false;
    const vs=A.voters(),cur=vs[A.idx()];if(!cur)return false;
    if(!olxOnline(cur)){
      if(cur===OL.me&&olxSolo(vs)&&X.phase===A.ph[0])X.phase=A.ph[1];
      return false}
    const S=o3SimSt(A);
    if(S.ans[cur]===undefined){o3Wait(A,S,vs);return true}
    const v=S.ans[cur],i0=A.idx();let ok=false;
    delete S.ans[cur];O3.ap++;
    try{ok=A.apply(v,cur)}catch(e){console.error(e)}finally{O3.ap--}
    if(!ok||A.idx()===i0)return false}
  return false}
function o3Wait(A,S,vs){
  const b=$('#nxBox');if(!b)return;
  const rows=vs.map((id,k)=>{const p=playerById(id);if(!p)return '';const done=k<A.idx()||S.ans[id]!==undefined,on=olxOnline(id);
    return `<div class="olxrow">${av(p,38)}<div class="nm">${esc(p.name)}</div>${done?'<span class="st ok">✅ Répondu</span>':on?`<button class="btn ghost" onclick="OLX.local['${id}']=1;renderNx()">📲 Répondre ici</button>`:'<span class="st">📱 sur ce téléphone, après</span>'}</div>`}).join('');
  b.innerHTML=`<div class="top"><button class="iconb" onclick="back()">✕</button><h2>${esc(A.title)}</h2></div><div class="hint center" style="margin-top:0"><b>Tout le monde répond en même temps</b>, chacun sur son téléphone.</div><div class="sec">${rows}</div>`}
function o3SimBuild(pid){
  if(OL.role!=='host'||!X||!o3SimOn())return null;
  const A=o3Ad();if(!A)return null;const vs=A.voters(),pos=vs.indexOf(pid);if(pos<0||!olxOnline(pid))return null;
  if(pos<A.idx())return {view:{k:'html',h:'<div class="olxv"><h3>✅ Merci !</h3><div class="olxr">On attend les autres…</div></div>'},full:1};
  const S=o3SimSt(A),done=vs.filter((id,k)=>k<A.idx()||S.ans[id]!==undefined).length;
  return {view:Object.assign({k:'sim',sid:S.id,me:S.ans[pid]!==undefined,d:done,tot:vs.length},A.view(pid)),full:1}}
function o3Answer(pid,v){
  if(OL.role!=='host'||!X||!o3SimOn())return;
  const A=o3Ad();if(!A)return;const vs=A.voters(),pos=vs.indexOf(pid);if(pos<0||pos<A.idx())return;
  if(A.kind==='pick'){if(typeof v!=='string'||v.length>60)return}
  else if(A.kind==='num'){v=String(v==null?'':v).slice(0,24);if(!v.trim()||isNaN(parseNum(v)))return}
  else{v=(Array.isArray(v)?v:[]).map(s=>String(s||'').trim().slice(0,140)).filter(Boolean).slice(0,3);if(!v.length)return}
  o3SimSt(A).ans[pid]=v;renderNx()}

/* ================================================================ RÉACTIONS EMOJI */
function o3RxShow(e,n){
  if(settings.rx===false||!O3_RX.includes(e))return;
  const d=document.createElement('div');d.className='o3rx';d.style.left=(8+Math.random()*70)+'vw';
  d.innerHTML=`<b>${e}</b><i>${olxEsc(n||'')}</i>`;document.body.appendChild(d);setTimeout(()=>d.remove(),3000);try{beep(880,.05,'sine',.05)}catch(_){}}
function o3RxHost(pid,e){
  if(!O3_RX.includes(e))return;const now=Date.now(),k=pid||'host';if(now-(O3.rxAt[k]||0)<600)return;O3.rxAt[k]=now;
  const n=(playerById(pid)||{}).name||'';o3RxShow(e,n);
  olSend(olT('h'),{t:'rx',e,n,r:Math.random()},false,false)}
function o3Rx(e){
  $('#o3RxT').classList.remove('open');if(!OL.role)return;
  if(OL.role==='host')o3RxHost(OL.me,e);else olxSend({t:'act',a:'rx',d:{e}});sfx.tap()}
setInterval(()=>{
  const on=!!OL.role&&settings.rx!==false;let b=$('#o3RxB');
  if(!on){if(b){b.remove();const t=$('#o3RxT');t&&t.remove()}return}
  if(!b){b=document.createElement('button');b.id='o3RxB';b.textContent='😀';b.onclick=()=>$('#o3RxT').classList.toggle('open');document.body.appendChild(b);
    const t=document.createElement('div');t.id='o3RxT';t.innerHTML=O3_RX.map(e=>`<button onclick="o3Rx('${e}')">${e}</button>`).join('');document.body.appendChild(t)}},1000);

/* ================================================================ HÔTE : actions reçues, tick, état public */
{const _a=olxAct;olxAct=function(pid,m){const a=m.a,d=m.d||{};
  if(a==='rdy'){const R=O3.R;if(R&&R.ids.includes(pid)){R.ready[pid]=true;o3GateCheck()}return}
  if(a==='sa'){o3Answer(pid,d.v);return}
  if(a==='rx'){o3RxHost(pid,d.e);return}
  return _a.apply(this,arguments)}}
{const _b=olxBuild;olxBuild=function(pid){
  const R=O3.R;
  if(R&&R.ids.includes(pid)&&olxOnline(pid)){
    const need=o3GateNeed(R),ok=need.filter(id=>R.ready[id]).length;
    return {view:{k:'gate',gid:R.id,me:!!R.ready[pid],d:ok,tot:need.length,names:need.map(id=>[(playerById(id)||{}).name||'?',!!R.ready[id]])},full:1}}
  const s=o3SimBuild(pid);if(s)return s;
  return _b.apply(this,arguments)}}
{const _t=olTick;olTick=function(){const r=_t.apply(this,arguments);try{o3Tick()}catch(e){console.error(e)}return r}}
function o3Tick(){
  if(OL.role!=='host')return;
  let c=null;try{c=tvCtx()}catch(e){}
  const gk=!c||c.idle?'':c.g;if(gk!==O3.gk){O3.gk=gk;OLX.local={}}
  if(O3.R)o3GateCheck();
  /* c'est à l'hôte : bruitage + évidence */
  let key='';
  if(c&&!c.idle&&OL.me){
    const w=c.box&&c.box.querySelector('.pass .who'),me=playerById(OL.me);
    if(w&&me&&w.textContent.trim()===me.name)key='p|'+c.g+'|'+c.ph+'|'+O3.phN;
    else if(o3Actor(c)===OL.me)key='a|'+c.g+'|'+c.ph+'|'+O3.phN}
  if(key!==O3.hostFx){O3.hostFx=key;if(key)o3Fx('🔔 À TOI DE JOUER !')}
  document.body.classList.toggle('olxturn',!!key)}
{const _p=olPubState;olPubState=function(){const s=_p.apply(this,arguments);
  s.ep=OL.ep||0;s.hid=OL.mid;s.sc=scores;
  s.bk=Object.entries(OL.mem).filter(([,m])=>m.on&&m.pid).map(([mid])=>mid);
  const th={};Object.values(OL.mem).forEach(m=>{const p=m.pid&&playerById(m.pid);if(p){const d=o3Thumb(p);if(d)th[p.id]=d}});
  const me=OL.me&&playerById(OL.me);if(me){const d=o3Thumb(me);if(d)th[me.id]=d}
  s.th=th;return s}}
function o3Thumb(p){
  if(!p||!p.photo)return null;const c=O3.th[p.id];if(c&&c.s===p.photo.length)return c.d;
  if(p.photo.length<9000){O3.th[p.id]={s:p.photo.length,d:p.photo};return p.photo}
  if(!O3.thp[p.id]){O3.thp[p.id]=1;const im=new Image();
    im.onload=()=>{try{const cv=document.createElement('canvas');cv.width=cv.height=56;const x=cv.getContext('2d'),s=Math.min(im.width,im.height);x.drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,56,56);O3.th[p.id]={s:p.photo.length,d:cv.toDataURL('image/jpeg',.6)};OL.lastPub=''}catch(e){O3.th[p.id]={s:p.photo.length,d:null}}O3.thp[p.id]=0};
    im.onerror=()=>{O3.thp[p.id]=0;O3.th[p.id]={s:p.photo.length,d:null}};im.src=p.photo}
  return c?c.d:null}

/* profil reçu à l'arrivée d'un joueur */
{const _h=olHostMsg;olHostMsg=function(m){
  const r=_h.apply(this,arguments);
  try{if(m&&m.t==='hello'&&m.prof&&OL.mem[m.mid]){const p=playerById(OL.mem[m.mid].pid),f=m.prof;
    if(p&&f&&typeof f==='object'){
      if(EMOJIS.includes(f.e))p.emoji=f.e;
      if(typeof f.c==='string'&&/^#[0-9a-fA-F]{6}$/.test(f.c))p.color=f.c;
      if(typeof f.ph==='string'&&f.ph.length<40000&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(f.ph))p.photo=f.ph;
      savePlayers();OL.lastPub='';olRefresh()}}}catch(e){console.error(e)}
  return r}}

/* ================================================================ HÔTE DE SECOURS + PASSATION */
{const _o=olOnMsg;olOnMsg=async function(topic,payload){
  if(OL.role==='host'&&topic===olT('h')){
    if(!payload||!payload.length)return;
    const m=await olOpen(payload);
    if(m&&m.t==='pub'&&m.hid&&m.hid!==OL.mid&&((m.ep||0)>(OL.ep||0)||((m.ep||0)===(OL.ep||0)&&m.hid<OL.mid)))o3Demote();
    return}
  return _o.apply(this,arguments)}}
async function o3Demote(){
  if(OL.role!=='host'||O3.dm)return;O3.dm=true;
  const code=OL.code,pid=OL.me;
  clearInterval(OL.tick);OL.tick=null;const mq=OL.mq;OL.mq=null;OL.up=false;try{mq&&mq.close()}catch(e){}
  OL.role=null;OL.holder=null;OL.mem={};OL.busy=false;O3.R=null;
  try{olCover();olBadge()}catch(e){}
  toast('👑 Un autre téléphone est l\'hôte : tu rejoins comme joueur');
  const p=playerById(pid);OL.want=pid||'';if(p)OL.name=p.name;
  setTimeout(()=>{O3.dm=false;olJoin(code)},700)}
async function o3BecomeHost(){
  if(OL.role!=='member'||O3.bt||!OL.code)return;O3.bt=true;
  const code=OL.code,code5=code.slice(0,5),bi=+code[5]-1,st=OL.st||{},mine=st.mem&&st.mem[OL.mid]?st.mem[OL.mid][0]:'';
  try{
    clearInterval(OL.pingI);const old=OL.mq;OL.mq=null;OL.up=false;try{old&&old.close()}catch(e){}
    (st.roster||[]).forEach(r=>{let p=players.find(x=>x.id===r[0]);
      if(!p){p={id:r[0],name:r[1],emoji:r[2],color:r[3],photo:(st.th&&st.th[r[0]])||null};players.push(p);
        try{nxAddPlayer(p.id)}catch(e){}[impCfg,menCfg,spyCfg].forEach(c=>{if(c&&Array.isArray(c.sel)&&!c.sel.includes(p.id))c.sel.push(p.id)})}
      else if(!p.photo&&st.th&&st.th[r[0]])p.photo=st.th[r[0]]});
    savePlayers();try{saveCfg();saveMenCfg();store.set('sv_spycfg',spyCfg)}catch(e){}
    if(st.sc)(st.roster||[]).forEach(r=>{scores[r[0]]=+st.sc[r[0]]||0});saveScores();
    OL.ep=(st.ep||0)+1;OL.role='host';OL.busy=true;OL.px=null;OLX.mx=0;OL.hold=null;
    let ok=await olConnect('host',code5,bi);if(!ok)ok=await olConnect('host',code5,bi);
    if(!ok){OL.role=null;OL.busy=false;toast('Reprise de l\'hôte impossible : vérifie ta connexion');O3.bt=false;return}
    OL.busy=false;OL.code=code;OL.mem={};OL.holder=null;OL.pv=(st.v||0)+500;OL.lastPub='';OL.lastHold='';OL.lastPassKey='';OL.pubAt=0;
    if(mine){OL.me=mine;store.set('sv_olme',mine)}
    clearInterval(OL.tick);OL.tick=setInterval(olTick,450);olTick();olBadge();sfx.win();
    toast('👑 Tu es le nouvel hôte ! Choisis un jeu : les scores sont gardés');
    stack=['home'];show('home')}
  catch(e){console.error(e);O3.bt=false}
  O3.bt=false}
function o3Handover(mid){
  const me=OL.mem[mid];if(OL.role!=='host'||!me||!me.on)return;const p=playerById(me.pid);
  confirmBox(`Passer l'hôte à ${p?p.name:'ce joueur'} ? La partie en cours sera annulée, les scores et les joueurs sont gardés.`,'Passer l\'hôte',()=>{
    OL.lastPub='';try{olTick()}catch(e){}
    olSend(olT('p/'+mid),{t:'ho',n:++OL.holdN},false,me.z);toast('👑 Passation en cours…');closeModal&&closeModal()})}
/* le membre surveille l'hôte : sans nouvelles, le 1er de la liste de secours prend la main */
setInterval(()=>{
  const now=Date.now();
  if(OL.up&&!O3.wasUp)O3.upAt=now;O3.wasUp=!!OL.up;
  if(OL.role!=='member'||!OL.up||!OL.st||O3.bt||now-O3.upAt<8000)return;
  const rank=(OL.st.bk||[]).indexOf(OL.mid);if(rank<0)return;
  if(now-O3.pubT>35000+rank*20000)o3BecomeHost()},3000);
{const _m=olMemPub;olMemPub=function(m){
  if(m&&m.t==='rx'){o3RxShow(m.e,m.n);return}
  if(m&&m.t==='pub'){
    const ep=m.ep||0;
    if(O3.hid&&m.hid&&m.hid!==O3.hid&&ep>=O3.ep){O3.hid=m.hid;O3.ep=ep;OL.rpv=-1;OLX.mx=0;OL.hold=null;olHello();toast('👑 Nouvel hôte : la partie reprend sur son téléphone')}
    else if(ep<O3.ep)return;
    else{O3.hid=m.hid||O3.hid;O3.ep=ep}
    if(!(m.v<=OL.rpv&&m.v>OL.rpv-200))O3.pubT=Date.now();
    if(O3.profPend&&m.mem&&m.mem[OL.mid]&&m.mem[OL.mid][0])O3.profPend=false}
  return _m.apply(this,arguments)}}
{const _p=olMemPriv;olMemPriv=function(m){
  if(m&&m.t==='ho'){o3BecomeHost();return}
  if(m&&m.t==='hold'&&!OL.hold)O3.hn++;
  return _p.apply(this,arguments)}}
{const _j=olJoin;olJoin=async function(code){
  const same=OL.role==='member'&&OL.code===String(code||'').toUpperCase();
  if(!same){O3.hid='';O3.ep=0;O3.pubT=Date.now();O3.upAt=0}
  return _j.apply(this,arguments)}}
olHello=function(){olSend(olT('c'),Object.assign({t:'hello',mid:OL.mid,name:OL.name,pid:OL.want||'',z:OL_Z},O3.profPend&&OL.prof?{prof:OL.prof}:{}),false,false)};
/* section « Hôte » de l'écran du salon */
{const _o=renders.ol;renders.ol=function(){
  _o.apply(this,arguments);
  const b=$('#olBox');if(!b||OL.role!=='host'||OL.busy)return;
  const on=Object.entries(OL.mem).filter(([,m])=>m.on&&m.pid);
  const bk=on.map(([,m])=>(playerById(m.pid)||{}).name).filter(Boolean);
  const h=`<div class="sec" id="o3Host"><h4>👑 Hôte</h4>
    <div class="o3bk">${bk.length?'Hôte de secours : '+bk.map((n,i)=>(i?'':'🥇 ')+olxEsc(n)).join(' → '):'Pas encore d\'hôte de secours (il faut un joueur connecté).'}</div>
    <div class="hint" style="margin-top:0">Si ton téléphone décroche plus d'une minute, le premier de la liste reprend l'hôte tout seul (partie annulée, scores gardés). Tu peux aussi passer l'hôte à quelqu'un :</div>
    <div class="chips">${on.map(([mid,m])=>{const p=playerById(m.pid);return p?`<button class="chip" onclick="o3Handover('${mid}')">${av(p,28)}${esc(p.name)}</button>`:''}).join('')||'<span class="hint">Personne n\'est connecté.</span>'}</div></div>`;
  if(!b.querySelector('#o3Host'))b.insertAdjacentHTML('beforeend',h)}}

/* ================================================================ PROFIL À L'ARRIVÉE */
function o3PName(){const e=$('#olxPName');return e?e.value:O3.pf.n}
function o3PfAv(s){const f=O3.pf;
  return f.ph?`<div class="av" style="width:${s}px;height:${s}px;--c:${olxEsc(f.c)};background-image:url('${f.ph}');background-size:cover;background-position:center;color:transparent"></div>`:olxAv({color:f.c,emoji:f.e},s)}
function o3ProfInject(){
  const w=$('#olrWho');if(!w)return;
  const nm=w.querySelector('#olrName');
  if(nm){nm.style.display='none';const bt=nm.nextElementSibling;if(bt)bt.style.display='none';const hn=nm.previousElementSibling;if(hn)hn.style.display='none'}
  if(w.querySelector('#olxProf'))return;
  const f=O3.pf;if(!f.e){const sv=store.get('sv_olprof',null)||{};f.e=sv.e||EMOJIS[Math.floor(Math.random()*EMOJIS.length)];f.c=sv.c||COLORS[Math.floor(Math.random()*COLORS.length)];f.ph=sv.ph||'';f.n=OL.name||''}
  const d=document.createElement('div');d.id='olxProf';d.className='o3prof';
  d.innerHTML=`<h4>✨ Ou crée ton profil</h4>
   <div class="o3pv"><div id="o3Pv">${o3PfAv(64)}</div><button class="btn ghost" id="o3PhB">📷 Photo</button><button class="btn ghost" id="o3PhX" style="${f.ph?'':'display:none'}">🗑</button><input type="file" id="o3PhF" accept="image/*" style="display:none"></div>
   <input class="f" id="olxPName" maxlength="16" autocomplete="off" placeholder="Ton prénom" value="${olxEsc(f.n)}">
   <div class="o3emo">${EMOJIS.map(e=>`<button data-e="${e}" class="${f.e===e?'on':''}">${e}</button>`).join('')}</div>
   <div class="o3col">${COLORS.map(c=>`<button data-c="${c}" style="background:${c}" class="${f.c===c?'on':''}"></button>`).join('')}</div>
   <button class="btn cy" id="o3Go">✅ C'est moi, je rejoins</button>`;
  w.appendChild(d);
  const redraw=()=>{$('#o3Pv').innerHTML=o3PfAv(64);$('#o3PhX').style.display=O3.pf.ph?'':'none';
    d.querySelectorAll('.o3emo button').forEach(b=>b.classList.toggle('on',b.dataset.e===O3.pf.e));d.querySelectorAll('.o3col button').forEach(b=>b.classList.toggle('on',b.dataset.c===O3.pf.c))};
  d.querySelector('#olxPName').oninput=e=>{O3.pf.n=e.target.value};
  d.querySelector('.o3emo').onclick=e=>{const b=e.target.closest('button[data-e]');if(!b)return;O3.pf.n=o3PName();O3.pf.e=b.dataset.e;sfx.tap();redraw()};
  d.querySelector('.o3col').onclick=e=>{const b=e.target.closest('button[data-c]');if(!b)return;O3.pf.n=o3PName();O3.pf.c=b.dataset.c;sfx.tap();redraw()};
  d.querySelector('#o3PhB').onclick=()=>d.querySelector('#o3PhF').click();
  d.querySelector('#o3PhX').onclick=()=>{O3.pf.ph='';redraw()};
  d.querySelector('#o3PhF').onchange=e=>{const fl=e.target.files&&e.target.files[0];if(!fl)return;const rd=new FileReader();
    rd.onload=()=>{const im=new Image();im.onload=()=>{try{const cv=document.createElement('canvas');cv.width=cv.height=96;const x=cv.getContext('2d'),s=Math.min(im.width,im.height);
      x.drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,96,96);O3.pf.ph=cv.toDataURL('image/jpeg',.7);redraw()}catch(err){toast('Photo illisible')}};im.onerror=()=>toast('Photo illisible');im.src=rd.result};rd.readAsDataURL(fl)};
  d.querySelector('#o3Go').onclick=()=>{
    const n=String(o3PName()||'').trim().slice(0,16);if(!n){toast('Écris ton prénom');return}
    O3.pf.n=n;const pf=O3.pf;OL.prof={e:pf.e,c:pf.c,ph:pf.ph};store.set('sv_olprof',{e:pf.e,c:pf.c,ph:pf.ph});O3.profPend=true;olrPick('',n)}}

/* ================================================================ RENDU CÔTÉ JOUEUR : prêt, réponses, profil, évidences */
{const _v=olxViewRender;olxViewRender=function(el,v){
  if(v&&v.k==='gate')return o3GateView(el,v);
  if(v&&v.k==='sim')return o3SimView(el,v);
  return _v.apply(this,arguments)}}
function o3GateView(el,v){
  if(el._k!=='gate'||el._gid!==v.gid){el._k='gate';el._gid=v.gid;el._h='';el._vid='';OLXM.d=null;
    el.innerHTML=`<div class="olxv"><h3>✋ Prêt ?</h3><div class="hint center" style="margin:0">Quand tout le monde est prêt, ton secret arrive.</div><button class="btn cy olxbig" id="o3Rdy">✅ Je suis prêt</button><div class="olxr"></div><div class="o3gl"></div></div>`;
    el.onclick=e=>{if(e.target.closest('#o3Rdy')&&!el._v.me&&!el._ok){el._ok=1;sfx.ok();vibe(30);olxSend({t:'act',a:'rdy'});o3GateDraw2(el)}}}
  el._v=v;if(v.me)el._ok=0;o3GateDraw2(el)}
function o3GateDraw2(el){const v=el._v,b=el.querySelector('#o3Rdy');if(!v||!b)return;
  b.disabled=!!(v.me||el._ok);b.textContent=v.me||el._ok?'✅ Prêt · on attend les autres':'✅ Je suis prêt';
  el.querySelector('.olxr').textContent=`${v.d}/${v.tot} prêts`;
  el.querySelector('.o3gl').innerHTML=v.names.map(n=>`<div class="olxrow"><div class="nm">${olxEsc(n[0])}</div><span class="st ${n[1]?'ok':''}">${n[1]?'✅':'⏳'}</span></div>`).join('')}
function o3SimView(el,v){
  if(el._k!=='sim'||el._sid!==v.sid){el._k='sim';el._sid=v.sid;el._h='';el._vid='';el._sent=0;el._pick=null;el._bk='';OLXM.d=null;
    el.innerHTML=`<div class="olxv"><h3></h3><div class="hint center o3h" style="margin:0"></div><div class="o3body"></div><button class="btn" id="o3Sa"></button><div class="olxr"></div></div>`;
    el.onclick=e=>{const b=e.target.closest('.vp[data-id]');
      if(b&&!el._v.me&&!(Date.now()-el._sent<3000)){el._pick=b.dataset.id;sfx.tap();o3SimDraw(el);return}
      if(e.target.closest('#o3Sa'))o3SimSend(el)}}
  el._v=v;o3SimDraw(el)}
function o3SimDraw(el){
  const v=el._v;if(!v||el._k!=='sim'||!el.querySelector('#o3Sa'))return;const q=s=>el.querySelector(s),sent=v.me||Date.now()-el._sent<3000;
  q('h3').textContent=v.t;q('.o3h').textContent=v.hint||'';
  const body=q('.o3body');
  if(v.kind==='pick'){const h=v.cand.map(c=>`<button class="vp ${el._pick===c[0]?'on':''}" data-id="${olxEsc(c[0])}">${c[1]}</button>`).join('');if(el._bk!==h){el._bk=h;body.innerHTML=`<div class="vgrid">${h}</div>`}}
  else if(v.kind==='num'){if(!body.firstChild)body.innerHTML=`<input class="f estIn" id="o3Num" inputmode="decimal" autocomplete="off" placeholder="Ta réponse${v.unit?' ('+olxEsc(v.unit)+')':''}">`}
  else if(!body.firstChild)body.innerHTML=Array.from({length:v.n||1},(_,k)=>`<input class="f o3tx" maxlength="140" autocomplete="off" placeholder="${k?'Une autre (facultatif)':'Ex : Le petit-déjeuner ne sert à rien.'}">`).join('');
  const b=q('#o3Sa');b.disabled=!!sent||(v.kind==='pick'&&!el._pick);
  b.textContent=sent?'✅ Envoyé · on attend les autres':v.kind==='pick'?'✅ Valider mon choix':'🔒 Valider';
  q('.olxr').textContent=`${v.d}/${v.tot} ont répondu`}
function o3SimSend(el){
  const v=el._v;if(!v||v.me||Date.now()-el._sent<3000)return;let val;
  if(v.kind==='pick'){val=el._pick;if(!val)return}
  else if(v.kind==='num'){val=(el.querySelector('#o3Num')||{}).value;if(!String(val||'').trim()){toast('Écris un nombre');return}}
  else{val=[...el.querySelectorAll('.o3tx')].map(i=>i.value.trim()).filter(Boolean);if(!val.length){toast('Écris au moins une take');return}}
  el._sent=Date.now();sfx.ok();vibe(30);olxSend({t:'act',a:'sa',d:{v:val}});o3SimDraw(el);
  const sid=v.sid;setTimeout(()=>{if(el._sid===sid)o3SimDraw(el)},3100)}
{const _r=olrRender;olrRender=function(){const r=_r.apply(this,arguments);
  try{const b=$('#olrBox');if(b&&b.dataset.mode==='who')o3ProfInject();o3TurnApply()}catch(e){console.error(e)}
  return r};renders.olr=olrRender}
/* avatars avec photo dans le vote des joueurs à distance */
function olxAvT(id,e,c,size){const t=OL.st&&OL.st.th&&OL.st.th[id];
  return t?`<div class="av" style="width:${size}px;height:${size}px;--c:${olxEsc(c)};background-image:url('${t}');background-size:cover;background-position:center;color:transparent"></div>`:olAvS(e,c,size)}

/* ================================================================ BRANCHEMENT SUR LES RENDUS DE JEU */
{const _g=renderGame;renderGame=function(){if(O3.ap)return;if(o3GateIntercept('imp'))return;const r=_g.apply(this,arguments);try{o3HostCard()}catch(e){}return r}}
{const _s=renderSpy;renderSpy=function(){if(O3.ap)return;if(o3GateIntercept('spy'))return;const r=_s.apply(this,arguments);try{o3HostCard()}catch(e){}return r}}
{const _n=renderNx;renderNx=function(){
  if(O3.ap)return;
  if(OL.role==='host'&&X){if(o3GateIntercept(X.g))return;if(o3Process())return}
  const r=_n.apply(this,arguments);try{o3HostCard()}catch(e){}return r}}

/* ================================================================ NOTES DE MISE À JOUR */
if(typeof PATCH!=='undefined'){let e=PATCH.find(p=>p[0]==='1.38');if(!e){e=['1.38','19 décembre 2026',[]];PATCH.unshift(e)}
  e[1]='19 décembre 2026';e[2].push("🌐 En ligne : tout le monde voit son rôle en même temps, l'hôte aussi (plus de « passe le téléphone » quand tous les autres sont connectés).",
    "📲 Le tour d'un joueur arrive sur SON téléphone : l'infiltré qui interroge, l'arbitre de Mon perso…, celui qui place sa carte ou pose une question.",
    "✋ Qui de nous ?, Estimation, Draft et Hot Take (vote et écriture) : tout le monde répond en même temps sur son téléphone. Classement aveugle, Devine la règle et Devine le perso : chacun reçoit son secret.",
    "✅ Bouton « Prêt » avant de lancer (désactivable dans les réglages), 😂 réactions emoji pendant la partie, ✨ profil avec photo à l'arrivée.",
    "👑 Hôte de secours automatique si le téléphone de l'hôte décroche, et passation d'hôte quand tu veux.",
    "🔔 Ça clignote et ça sonne quand c'est à toi de jouer. Un joueur peut rester 5 minutes hors-ligne sans être sorti de la partie.");
  try{const vn=v=>String(v).split('.').map(Number);PATCH.sort((a,b)=>{const x=vn(a[0]),y=vn(b[0]);for(let i=0;i<Math.max(x.length,y.length);i++){const d=(y[i]||0)-(x[i]||0);if(d)return d}return 0})}catch(err){}}
