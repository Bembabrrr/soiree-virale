/* online4.js (v1.44) : les derniers jeux sur SON téléphone
   - Alphabet, Enchères, Objets : le joueur dont c'est le tour reçoit l'écran du jeu (téléphone virtuel, via o3Actor)
   - Sur le front : le front = le téléphone du joueur (capteur de mouvement chez lui). Pas de capteur → l'hôte valide à sa place
   - Chrono : le temps est mesuré sur le téléphone du joueur (aucune latence), les estimations se tapent chacun sur le sien */
const O4={sens:{},cg:{key:'',ans:{}}};
const O4M={base:null,filt:null,arm:false,rot:90,man:false,seen:0,v:null,fb:'',w:'',wStart:0,perm:'',cd:null};
const O4C={cid:'',t0:0,go:false,sent:false};

/* ================================================================ HÔTE : qui joue (téléphone virtuel) */
function o4Rep(t){
  const tm=X.teams&&X.teams[t];if(!tm)return null;
  const on=tm.filter(id=>olxOnline(id));if(!on.length)return null;
  return on[((X.round||1)-1)%on.length]}
{const _a=o3Actor;o3Actor=function(c){
  const r=_a.apply(this,arguments);if(r)return r;
  try{const g=c.g,ph=c.ph;
    if(g==='alp'&&(ph==='theme'||ph==='play'))return X.ids[X.cur];
    if(g==='enc'){if(ph==='bid')return o4Rep(X.turn);if(ph==='go'||ph==='play')return o4Rep(1-X.last)}
    if(g==='obj'&&ph==='oplay')return X.ids[X.k];
  }catch(e){}
  return null}}

/* ================================================================ HÔTE : vues privées Sur le front / Chrono */
const o4Pm=()=>X.pm||X.p;
function o4FroBuild(pid){
  if(!X||X.g!=='fro'||pid!==o4Pm()||!olxOnline(pid))return null;
  const c=nc('fro'),tid='f'+X.k,ph=X.phase;
  if(ph==='fpass')return {view:{k:'fro',ph:'pass',tid,team:X.tmOf?(playerById(X.p)||{}).name||'':''},full:1};
  if(ph==='fcount')return {view:{k:'fro',ph:'count',tid,cd:X.cd,sens:!!c.frSensor},full:1};
  if(ph==='fplay'&&X.word)return {view:{k:'fro',ph:'play',tid,w:X.word,th:c.cat==='show'&&X.wth?(X.wth.emoji+' '+X.wth.name):'',left:X.left,fb:X.fb||'',sens:!!c.frSensor,sv:c.frSens||'norm'},full:1};
  return null}
function o4CgState(){const key='cg'+X.round+'_'+(X.real||0);if(O4.cg.key!==key)O4.cg={key,ans:{}};return O4.cg}
const o4CgVoters=()=>X.ids.filter(id=>olxOnline(id));
function o4ChrBuild(pid){
  if(!X||X.g!=='chr'||!olxOnline(pid))return null;
  const ph=X.phase;
  if(X.mode==='guess'){
    if(pid===X.master){
      if(ph==='cready')return {view:{k:'chr',ph:'ready',cid:'g'+X.round},full:1};
      if(ph==='crun')return {view:{k:'chr',ph:'run',cid:'g'+X.round},full:1}}
    if(ph==='cguess'&&X.ids.includes(pid)){
      const S=o4CgState(),vs=o4CgVoters(),d=vs.filter(id=>S.ans[id]!==undefined).length;
      return {view:{k:'sim',sid:'cg'+X.round+'_'+(X.real||0),me:S.ans[pid]!==undefined,d,tot:vs.length,kind:'num',t:'⏱️ Combien de temps ça a duré ?',hint:'Ton estimation en secondes (ex : 3,25)',unit:'s'},full:1}}
    return null}
  if(X.order&&pid===X.order[X.k]){
    const cid='s'+X.round+'_'+X.k,base={cid,target:fmtS(X.target),vis:chrV(pid),rate:chrRate(pid)};
    if(ph==='cpass')return {view:Object.assign({k:'chr',ph:'pass'},base),full:1};
    if(ph==='cgo')return {view:Object.assign({k:'chr',ph:'go'},base),full:1};
    if(ph==='cstop')return {view:Object.assign({k:'chr',ph:'stop'},base),full:1}}
  return null}
{const _b=olxBuild;olxBuild=function(pid){
  let o=null;try{o=o4FroBuild(pid)||o4ChrBuild(pid)}catch(e){console.error(e)}
  return o||_b.apply(this,arguments)}}

/* actes reçus */
{const _a=olxAct;olxAct=function(pid,m){const a=m.a,d=m.d||{};
  try{
    if(X&&X.g==='fro'&&pid===o4Pm()){
      if(a==='fr'){if(X.phase==='fpass')froReady();return}
      if(a==='fa'){if(X.phase==='fplay'&&d.w===X.word&&!X.fb)froAct(!!d.ok);return}
      if(a==='fs'){O4.sens[pid]=!!d.ok;o4Banner();return}}
    if(X&&X.g==='chr'){
      if(a==='cp'){if(X.mode!=='guess'&&X.phase==='cpass'&&pid===X.order[X.k]){X.phase='cgo';sfx.tap();renderNx()}return}
      if(a==='cg'){
        const mine=X.mode==='guess'?(pid===X.master&&X.phase==='cready'):(X.order&&pid===X.order[X.k]&&X.phase==='cgo');
        if(mine)chrGo();return}
      if(a==='ch'){
        const mine=X.mode==='guess'?(pid===X.master&&X.phase==='crun'):(X.order&&pid===X.order[X.k]&&X.phase==='cstop');
        if(!mine)return;const e=Number(d.e);
        if(isFinite(e)&&e>0&&e<3600)X.t0=performance.now()-e*1000;
        chrHalt();return}
      if(a==='sa'&&X.phase==='cguess'&&X.ids.includes(pid)){
        const S=o4CgState(),s=String(d.v==null?'':d.v).slice(0,24),n=parseNum(s);
        if(!s.trim()||isNaN(n)||n<0||n>3600||S.ans[pid]!==undefined)return;
        S.ans[pid]=n;X.guess=X.guess||{};X.guess[pid]=n;
        const inp=document.getElementById('cg_'+pid);if(inp)inp.value=String(n).replace('.',',');
        o4Banner();return}}
  }catch(e){console.error(e)}
  return _a.apply(this,arguments)}}

/* bandeau côté hôte : qui joue sur son téléphone, et capteur ou pas */
function o4Banner(){
  try{
    if(OL.role!=='host'||!X)return;let msg='';
    const old=document.getElementById('o4Ban');if(old)old.remove();
    if(X.g==='fro'&&['fpass','fcount','fplay'].includes(X.phase)){
      const pm=o4Pm();if(!olxOnline(pm))return;const p=playerById(pm),s=O4.sens[pm],c=nc('fro');
      msg=`📲 ${esc(p.name)} joue sur son téléphone · `+(!c.frSensor?'sans capteur : valide pour '+esc(p.name)+' (✅ / ⏭️ ici)':s===false?'⚠️ pas de capteur : valide pour '+esc(p.name)+' (✅ / ⏭️ ici)':'le capteur valide tout seul (tu peux aussi toucher ici)')}
    else if(X.g==='chr'&&X.mode==='guess'&&X.phase==='cguess'){
      const S=o4CgState(),vs=o4CgVoters();if(!vs.length)return;
      msg=`📲 ${vs.filter(id=>S.ans[id]!==undefined).length}/${vs.length} ont répondu sur leur téléphone (les autres : note ici)`}
    else if(X.g==='chr'&&X.mode!=='guess'&&['cpass','cgo','cstop'].includes(X.phase)){
      const pid=X.order&&X.order[X.k];if(!pid||!olxOnline(pid))return;msg=`📲 ${esc(playerById(pid).name)} joue sur son téléphone`}
    else if(X.g==='qz'&&X.mode==='live'&&X.phase==='qlobby'&&X.pl){
      const n=Object.keys(X.pl).filter(k=>/^ol/.test(k)).length;
      msg=`🌐 Les joueurs du salon en ligne rejoignent tout seuls (${n} connecté${n>1?'s':''}). Le QR reste là pour ceux qui n'ont pas l'appli.`}
    if(!msg)return;
    const w=document.getElementById('frw'),box=$('#nxBox');
    if(w)w.insertAdjacentHTML('afterbegin',`<div id="o4Ban" style="position:absolute;top:54px;left:0;right:0;font-size:14px;font-weight:800;color:#fde68a;padding:0 24px">${msg}</div>`);
    else if(box)box.insertAdjacentHTML('afterbegin',`<div id="o4Ban" class="hint center" style="margin:0 0 8px;font-weight:800;color:#fde68a">${msg}</div>`)}catch(e){}}
{const _r=renderNx;renderNx=function(){const r=_r.apply(this,arguments);o4Banner();return r}}
{const _w=froWord;froWord=function(){const r=_w.apply(this,arguments);setTimeout(()=>{try{olxTick()}catch(e){}},0);return r}}
{const _fr=froReady;froReady=function(){O4.sens={};return _fr.apply(this,arguments)}}
{const _g=chrGo;chrGo=function(){const r=_g.apply(this,arguments);setTimeout(()=>{try{olxTick()}catch(e){}},0);return r}}

/* ================================================================ JOUEUR : écrans Sur le front / Chrono */
{const _v=olxViewRender;olxViewRender=function(el,v){
  if(v&&v.k==='fro')return o4FroView(el,v);
  if(v&&v.k==='chr')return o4ChrView(el,v);
  if(el&&el._k==='fro'&&!(v&&v.k==='fro'))O4M.v=null;
  return _v.apply(this,arguments)}}
{const _t=o3Turn;o3Turn=function(){
  const r=_t.apply(this,arguments);if(r)return r;
  const v=OL.role==='member'&&OL.px&&OL.px.view;if(!v)return null;
  if(v.k==='fro'&&v.ph==='pass')return ['fro'+v.tid,'🤳 À TOI : TÉLÉPHONE SUR LE FRONT !'];
  if(v.k==='chr'&&(v.ph==='ready'||v.ph==='pass'))return ['chr'+v.cid,'⏱️ À TOI DE JOUER !'];
  return null}}

/* --- Sur le front --- */
function o4Perm(){
  try{if(window.DeviceMotionEvent&&typeof DeviceMotionEvent.requestPermission==='function')DeviceMotionEvent.requestPermission().then(r=>{O4M.perm=r}).catch(()=>{O4M.perm='denied'})}catch(e){}}
window.addEventListener('devicemotion',e=>{
  const a=e.accelerationIncludingGravity;if(!a||a.z==null||a.x==null)return;O4M.seen=Date.now();
  const v=O4M.v;if(!v||(v.ph!=='count'&&v.ph!=='play'))return;
  if(!O4M.man&&Math.abs(a.x)>6){const r=a.x>0?90:-90;if(r!==O4M.rot){O4M.rot=r;const w=document.getElementById('o4frw');if(w)w.style.transform=`translate(-50%,-50%) rotate(${r}deg)`}}
  const ang=frAng(a);O4M.filt=O4M.filt==null?ang:O4M.filt*.65+ang*.35;
  if(v.ph==='count'){O4M.base=O4M.base==null?O4M.filt:O4M.base*.8+O4M.filt*.2;return}
  if(!v.sens||O4M.fb)return;
  const base=O4M.base==null?0:Math.max(-30,Math.min(30,O4M.base)),d=O4M.filt-base,T={soft:22,norm:30,hard:40}[v.sv||'norm'];
  if(O4M.arm){if(Date.now()-O4M.wStart>600){if(d<-T){O4M.arm=false;o4FroAct(true)}else if(d>T){O4M.arm=false;o4FroAct(false)}}}
  else if(Math.abs(d)<T*.45)O4M.arm=true});
function o4FroAct(ok){
  const v=O4M.v;if(!v||v.ph!=='play'||O4M.fb)return;
  O4M.fb=ok?'ok':'pass';if(ok){sfx.ok();vibe(50)}else{beep(300,.15,'sawtooth',.08);vibe([30,40,30])}
  olxSend({t:'act',a:'fa',d:{ok,w:v.w}});o4FroDraw(document.getElementById('olxView'))}
function o4FroView(el,v){
  if(el._k!=='fro'){el._k='fro';el._h='';el._vid='';OLXM.d=null;O4M.base=null;O4M.filt=null;O4M.arm=false;O4M.man=false;O4M.w='';O4M.fb='';
    el.onclick=e=>{
      if(e.target.closest('#o4Rdy')){O4M.sentSens=0;o4Perm();sfx.tap();olxSend({t:'act',a:'fr'});return}
      if(e.target.closest('#o4Flip')){O4M.rot=-O4M.rot;O4M.man=true;const w=document.getElementById('o4frw');if(w)w.style.transform=`translate(-50%,-50%) rotate(${O4M.rot}deg)`;return}
      if(e.target.closest('#o4Ok'))o4FroAct(true);else if(e.target.closest('#o4Ps'))o4FroAct(false)}}
  const old=O4M.v;O4M.v=v;
  if(v.ph==='play'&&(!old||old.w!==v.w||old.tid!==v.tid)){O4M.w=v.w;O4M.fb='';O4M.wStart=Date.now()}
  if(v.ph==='count'&&old&&old.ph!=='count'){O4M.base=null;O4M.filt=null}
  if(v.ph==='count'&&v.cd<=1&&!O4M.sentSens&&v.sens){O4M.sentSens=1;olxSend({t:'act',a:'fs',d:{ok:Date.now()-O4M.seen<1500}})}
  o4FroDraw(el)}
function o4FroDraw(el){
  const v=O4M.v;if(!el||!v||el._k!=='fro')return;
  const fb=O4M.fb||v.fb,noSens=v.ph==='play'&&v.sens&&Date.now()-O4M.seen>2500;let h;
  if(v.ph==='pass')h=`<div class="olxv"><h3>🤳 À toi !</h3><div class="hint center" style="margin:0">${v.team?'Seule ton équipe te fait deviner. ':''}Mets le téléphone sur ton <b>front</b>, en paysage, écran tourné vers les autres.</div><button class="btn cy olxbig" id="o4Rdy">✅ C'est bon, on y va</button><div class="olxr">Le téléphone mesure ton mouvement : penche vers le bas = trouvé, vers le haut = passer.</div></div>`;
  else{
    const inner=v.ph==='count'?`<div class="frth">Mets le tél sur ton front !</div><div class="frcd">${v.cd}</div>`
      :`<div class="frt ${v.left<=5?'low':''}">${tfmt(v.left)}</div><div class="frword">${esc(v.w)}</div><div class="frth">${v.th?esc(v.th):'🤫'}</div>
        <button class="frz l" id="o4Ps">⏭️<small>Passer</small></button><button class="frz r" id="o4Ok">✅<small>Trouvé</small></button>
        ${fb?`<div class="frfb">${fb==='ok'?'TROUVÉ !':'PASSE'}</div>`:''}${noSens?'<div style="position:absolute;bottom:50px;left:0;right:0;font-size:13px;color:#fde68a;font-weight:800">⚠️ Pas de capteur : l\'hôte valide pour toi</div>':''}`;
    h=`<div class="frw ${fb==='ok'?'fok':fb?'fpass':''}" id="o4frw" style="transform:translate(-50%,-50%) rotate(${O4M.rot}deg)">${inner}<button class="frflip" id="o4Flip">↻ Retourner l'affichage</button></div>`}
  if(el._h!==h){el._h=h;el.innerHTML=h}}
setInterval(()=>{const el=document.getElementById('olxView');if(el&&el._k==='fro'&&O4M.v&&O4M.v.ph==='play')o4FroDraw(el)},1000);

/* --- Chrono --- */
function o4ChrView(el,v){
  if(el._k!=='chr'){el._k='chr';el._h='';el._vid='';OLXM.d=null;
    el.onclick=e=>{const b=e.target.closest('button[data-a]');if(b)o4ChrAct(b.dataset.a)}}
  if(O4C.cid!==v.cid){O4C.cid=v.cid;O4C.go=false;O4C.sent=false;O4C.t0=0}
  el._v=v;o4ChrDraw(el)}
function o4ChrAct(a){
  const el=document.getElementById('olxView'),v=el&&el._v;if(!v||el._k!=='chr')return;
  if(a==='pass'){sfx.tap();olxSend({t:'act',a:'cp'});return}
  if(a==='go'){if(O4C.go)return;O4C.go=true;O4C.t0=performance.now();beep(880,.08,'square',.1);vibe(30);olxSend({t:'act',a:'cg'});o4ChrDraw(el);o4ChrFlash(el);return}
  if(a==='stop'){if(O4C.sent)return;O4C.sent=true;beep(440,.12,'square',.1);vibe(40);
    const e=O4C.go?(performance.now()-O4C.t0)/1000:null;olxSend({t:'act',a:'ch',d:{e}});o4ChrDraw(el)}}
function o4ChrDraw(el){
  const v=el._v;if(!v||el._k!=='chr')return;let h;
  if(O4C.sent)h=`<div class="olxv"><h3>🤐 Temps enregistré</h3><div class="olxr">On attend la suite…</div></div>`;
  else if(v.ph==='ready'&&!O4C.go)h=`<div class="olxv"><h3>🕰️ Maître du temps</h3><div class="hint center" style="margin:0">Ferme les yeux (ou bande-les 🙈), lance le chrono, et arrête-le quand tu veux. Personne ne voit le temps !</div><button class="stopb go" data-a="go">▶ LANCER</button></div>`;
  else if(v.ph==='pass')h=`<div class="olxv"><h3>⏱️ À toi !</h3><div class="hint center" style="margin:0">Arrête le chrono pile à <b>${esc(v.target)}</b>. Les autres peuvent regarder… mais pas compter à voix haute 🤫</div><button class="btn cy olxbig" data-a="pass">✅ Je suis prêt</button></div>`;
  else if(v.ph==='go'&&!O4C.go)h=`<div class="olxv"><div class="bigq">Arrête le chrono pile à<br><span style="font-size:60px;color:var(--cy)">${esc(v.target)}</span></div><div class="hint center">${v.vis==='flash'?'Le chrono s\'affiche 1 seconde, puis disparaît.':'Aucun chrono affiché : tout dans la tête !'}</div><button class="stopb go" data-a="go">▶ LANCER</button></div>`;
  else{
    const guess=v.ph==='ready'||v.ph==='run';
    h=guess?`<div class="olxv"><div class="chd pulse">🤫</div><div class="hint center" style="font-size:17px">Ça tourne… compte dans ta tête !</div><button class="stopb st" data-a="stop">⏹ STOP</button></div>`
      :`<div class="olxv"><div class="hint center">Cible : <b style="color:#fff">${esc(v.target)}</b></div><div class="chd" id="o4chd">${v.vis==='flash'?'0,00':'???'}</div><button class="stopb st" data-a="stop">⏹ STOP</button></div>`}
  if(el._h!==h){el._h=h;el.innerHTML=h}}
function o4ChrFlash(el){
  const v=el._v;if(!v||v.vis!=='flash'||v.ph==='ready'||v.ph==='run')return;
  const tick=()=>{if(!O4C.go||O4C.sent||el._k!=='chr')return;const d=document.getElementById('o4chd');if(!d)return;
    const e=(performance.now()-O4C.t0)/1000;if(e>=1){d.textContent='???';return}d.textContent=(e*(v.rate||1)).toFixed(2).replace('.',',');requestAnimationFrame(tick)};
  requestAnimationFrame(tick)}
/* reprise après redessin : si le chrono local tourne déjà, relancer l'affichage éclair */
setInterval(()=>{const el=document.getElementById('olxView');if(el&&el._k==='chr'&&el._v&&O4C.go&&!O4C.sent&&(el._v.ph==='stop')&&performance.now()-O4C.t0<1000)o4ChrFlash(el)},300);

/* ================================================================ QUIZ « TOUS EN MÊME TEMPS » EN LIGNE
   Les membres du salon rejoignent tout seuls (plus de QR ni de prénom à taper) et répondent depuis l'appli.
   Le QR reste possible en plus (mêmes données : qzPub). Clé joueur = 'ol'+mid. */
const o4Key=pid=>{const m=olMidOf(pid);return m?'ol'+m:null};
function o4QzOn(){return OL.role==='host'&&!!X&&X.g==='qz'&&X.mode==='live'&&!!X.pl}
function o4QzSync(){
  if(!o4QzOn())return;let ch=0;
  Object.entries(OL.mem).forEach(([mid,me])=>{
    if(!me.on||!me.pid)return;const key='ol'+mid,p=playerById(me.pid);if(!p||X.pl[key]||X.kick.includes(key))return;
    const dup=Object.values(X.pl).find(q=>q.id===p.id);if(dup)return;
    X.pl[key]={id:p.id,name:p.name};if(!X.ids.includes(p.id))X.ids.push(p.id);X.tot[p.id]=X.tot[p.id]||0;
    if(X.nt&&X.teamOf[p.id]==null)X.teamOf[p.id]=qzNextTeam();ch++});
  if(OL.me&&!X._o4h&&X.phase==='qlobby'){X._o4h=1;const p=playerById(OL.me);
    if(p&&!X.pl.host&&!Object.values(X.pl).some(q=>q.id===p.id)){X.pl.host={id:p.id,name:p.name};if(!X.ids.includes(p.id))X.ids.push(p.id);X.tot[p.id]=X.tot[p.id]||0;
      if(X.nt&&X.teamOf[p.id]==null)X.teamOf[p.id]=qzNextTeam();ch++}}
  if(ch){beep(990,.06,'triangle',.08);if(X.phase==='qlobby')renderNx();else qzLiveRefresh()}}
{const _t=olTick;olTick=function(){const r=_t.apply(this,arguments);try{o4QzSync()}catch(e){console.error(e)}return r}}
function o4QzBuild(pid){
  if(!o4QzOn()||!olxOnline(pid))return null;const key=o4Key(pid);if(!key||!X.pl[key])return null;
  const s=qzPub(),q=X.q,a=X.ans&&X.ans[key];
  const v={k:'qz',key,ph:s.ph,n:s.n,N:s.N,left:s.left==null?null:s.left,q:s.q||null,good:s.good||'',board:s.board,teams:s.teams||null,t:s.pl[key]||1,
    res:(s.res&&s.res[key])||null};
  if(a&&q)v.ans=q.f==='qcm'?(q.o[+a.v]||'?'):q.f==='vf'?(a.v==='1'?'✅ Vrai':'❌ Faux'):a.v;
  return {view:v,full:1}}
{const _b=olxBuild;olxBuild=function(pid){let o=null;try{o=o4QzBuild(pid)}catch(e){console.error(e)}return o||_b.apply(this,arguments)}}
{const _a=olxAct;olxAct=function(pid,m){
  if(m.a==='qa'&&o4QzOn()){const key=o4Key(pid);if(key&&X.pl[key])qzLiveAns(key,String((m.d||{}).v==null?'':m.d.v).slice(0,60));return}
  return _a.apply(this,arguments)}}
{const _vr=olxViewRender;olxViewRender=function(el,v){if(v&&v.k==='qz')return o4QzView(el,v);return _vr.apply(this,arguments)}}
{const _t=o3Turn;o3Turn=function(){const r=_t.apply(this,arguments);if(r)return r;
  const v=OL.role==='member'&&OL.px&&OL.px.view;if(v&&v.k==='qz'&&v.ph==='q'&&!(v.ans||(O4Q.n===v.n&&O4Q.sent)))return ['qz'+v.n,'🧠 RÉPONDS VITE !'];return null}}
const O4Q={n:-1,sent:null,rx:0,ln:null};
(function(){const st=document.createElement('style');st.textContent=`
#o4q .big{font-size:60px;text-align:center;margin-top:18px}#o4q .msg{font-size:22px;font-weight:900;text-align:center;margin:12px 0 6px;line-height:1.3}
#o4q .sub{color:var(--mu,#9a9ab3);text-align:center;font-size:15px;line-height:1.45}
#o4q .meta{display:flex;justify-content:space-between;align-items:center;gap:8px;color:var(--mu,#9a9ab3);font-weight:800;font-size:14px}
#o4q .tm{min-width:62px;text-align:center;font-size:26px;font-weight:900;color:var(--cy);background:#1b1b2a;border-radius:14px;padding:4px 10px}#o4q .tm.low{color:var(--pk)}
#o4q .cat{display:inline-block;background:#ffffff14;border-radius:999px;padding:5px 12px;font-weight:800;font-size:13px;margin-top:10px}
#o4q .q{font-size:22px;font-weight:900;line-height:1.28;margin:12px 0 6px;text-align:center}
#o4q .prop{background:#11111b;border:2px dashed #ffffff33;border-radius:16px;padding:12px;text-align:center;font-weight:900;font-size:20px;margin:8px 0}
#o4q .prop small{display:block;color:#9a9ab3;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:4px}
#o4q .opts{display:grid;grid-template-columns:1fr;gap:10px;margin-top:12px}
#o4q .op{border:none;border-radius:18px;padding:15px 14px;font-size:18px;font-weight:900;color:#fff;text-align:left;display:flex;align-items:center;gap:12px;font-family:inherit;min-height:60px}
#o4q .op b{width:34px;height:34px;border-radius:10px;background:#0004;display:flex;align-items:center;justify-content:center;flex-shrink:0}
#o4q .c0{background:linear-gradient(135deg,#fe2c55,#b0179c)}#o4q .c1{background:linear-gradient(135deg,#2563eb,#7c3aed)}#o4q .c2{background:linear-gradient(135deg,#d97706,#ca8a04)}#o4q .c3{background:linear-gradient(135deg,#16a34a,#0f766e)}
#o4q .vf{display:flex;gap:10px;margin-top:12px}#o4q .vf .op{flex:1;justify-content:center;font-size:22px;min-height:90px}
#o4q .v1{background:linear-gradient(135deg,#16a34a,#065f46)}#o4q .v0{background:linear-gradient(135deg,#fe2c55,#9f1239)}
#o4q .in{width:100%;background:#1b1b2a;border:2px solid transparent;border-radius:14px;padding:14px;color:#fff;font-size:19px;font-weight:800;outline:none;font-family:inherit;margin-top:14px}
#o4q .bt{display:block;width:100%;padding:15px;border:none;border-radius:17px;font-size:19px;font-weight:900;color:#fff;background:linear-gradient(90deg,var(--pk),#ff6a88);margin-top:12px;font-family:inherit}
#o4q .sent{background:#11111b;border-radius:20px;padding:20px 16px;text-align:center;margin-top:16px}#o4q .sent b{display:block;font-size:20px;margin-top:8px;word-break:break-word}
#o4q .res{border-radius:22px;padding:20px 16px;text-align:center;margin-top:12px}
#o4q .res.ok{background:linear-gradient(145deg,#14532d,#065f46)}#o4q .res.ko{background:linear-gradient(145deg,#4c0519,#3a0d1c)}
#o4q .res .e{font-size:50px}#o4q .res .t{font-size:25px;font-weight:900;margin-top:4px}#o4q .res .p{font-size:18px;font-weight:800;margin-top:6px}
#o4q .good{background:#11111b;border-radius:16px;padding:12px 14px;margin-top:12px;text-align:center}
#o4q .good small{display:block;color:#9a9ab3;font-weight:800;font-size:12px;letter-spacing:1.5px;text-transform:uppercase}#o4q .good b{font-size:21px;color:var(--cy);word-break:break-word}
#o4q .lr{display:flex;align-items:center;gap:10px;background:#11111b;border-radius:14px;padding:9px 12px;margin:6px 0;font-weight:800}#o4q .lr.me2{border:2px solid var(--cy)}
#o4q .lr .r{width:30px;text-align:center;color:#9a9ab3;font-weight:900}#o4q .lr .n{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}#o4q .lr .s{color:var(--cy);font-weight:900;font-size:18px}`;
  document.head.appendChild(st)})();
function o4QzBoard(v){
  if(!v.board||!v.board.length)return '';const md=['🥇','🥈','🥉'];let h='<div style="margin-top:12px">';
  if(v.teams){const ts=v.teams.slice().sort((a,b)=>b.s-a.s),mt=v.teams[v.t-1];
    ts.forEach((t,j)=>{h+=`<div class="lr${mt&&mt.n===t.n?' me2':''}"><div class="r">${md[j]||j+1}</div><div class="n">${olxEsc(t.e+' '+t.n)}</div><div class="s">${t.s}</div></div>`});
    h+='<div class="sub" style="margin:10px 0 2px">Classement individuel</div>'}
  v.board.slice(0,30).forEach((b,i)=>{h+=`<div class="lr${b.p===v.key?' me2':''}"><div class="r">${md[i]||i+1}</div><div class="n">${olxEsc(b.n)}</div><div class="s">${b.s}</div></div>`});
  return h+'</div>'}
function o4QzView(el,v){
  if(el._k!=='qz'){el._k='qz';el._h='';el._vid='';OLXM.d=null;
    el.onclick=e=>{const b=e.target.closest('[data-qa]');if(b){o4QzAnswer(b.dataset.qa,b.dataset.l||b.dataset.qa);return}
      if(e.target.closest('#o4Lib')){const i=el.querySelector('#o4La'),t=i&&i.value.trim();if(t)o4QzAnswer(t,t)}}}
  const old=el._v;el._v=v;if(!old||old.n!==v.n||old.left!==v.left)O4Q.rx=Date.now();
  if(v.ph==='q'&&(!old||old.n!==v.n)){O4Q.t0=Date.now();vibe(60);try{beep(880,.05,'triangle',.06)}catch(e){}}
  o4QzDraw(el)}
function o4QzAnswer(v,label){
  const el=document.getElementById('olxView'),s=el&&el._v;if(!s||s.ph!=='q'||s.ans||(O4Q.n===s.n&&O4Q.sent))return;
  O4Q.n=s.n;O4Q.sent=label;vibe(30);olxSend({t:'act',a:'qa',d:{v,ms:Date.now()-O4Q.t0}});o4QzDraw(el)}
function o4QzDraw(el){
  const v=el._v;if(!v||el._k!=='qz')return;const q=v.q||{},sent=v.ans||(O4Q.n===v.n?O4Q.sent:null);let h='';
  if(v.ph==='lobby')h=`<div class="big">✅</div><div class="msg">Tu es dans la partie !</div><div class="sub">En attente du lancement par l'hôte…</div>${o4QzBoard(v)}`;
  else if(v.ph==='q'){
    const l=v.left==null?null:Math.max(0,Math.ceil(v.left-(Date.now()-O4Q.rx)/1000));
    h=`<div class="meta"><span>Question ${v.n}${v.N?'/'+v.N:''}</span><span class="tm ${l!=null&&l<=3?'low':''}" id="o4tm">${l==null?'∞':l}</span></div><div style="text-align:center"><span class="cat">${olxEsc(q.cat||'')}</span></div><div class="q">${olxEsc(q.q||'')}</div>`;
    if(sent)h+=`<div class="sent">🔒 Réponse envoyée<b>${olxEsc(sent)}</b><div class="sub" style="margin-top:8px">Attends la révélation…</div></div>`;
    else if(q.f==='vf')h+=`<div class="prop"><small>Réponse proposée</small>${olxEsc(q.prop)}</div><div class="vf"><button class="op v1" data-qa="1" data-l="✅ Vrai">✅ Vrai</button><button class="op v0" data-qa="0" data-l="❌ Faux">❌ Faux</button></div>`;
    else if(q.f==='lib')h+=`<input class="in" id="o4La" maxlength="60" autocomplete="off" placeholder="Ta réponse"><button class="bt" id="o4Lib">📨 Envoyer</button>`;
    else h+=`<div class="opts">${(q.o||[]).map((o,i)=>`<button class="op c${i}" data-qa="${i}" data-l="${olxEsc(o)}"><b>${'ABCD'.charAt(i)}</b>${olxEsc(o)}</button>`).join('')}</div>`}
  else if(v.ph==='a'){
    const r=v.res;
    if(r)h+=`<div class="res ${r.ok?'ok':'ko'}"><div class="e">${r.ok?'🎉':r.none?'⏰':'😬'}</div><div class="t">${r.ok?'Bonne réponse !':r.none?'Trop tard !':'Raté !'}</div><div class="p">${r.ok?'+'+r.pts+' pt'+(r.pts>1?'s':''):'0 pt'}</div></div>`;
    h+=`<div class="good"><small>La bonne réponse</small><b>${olxEsc(v.good)}</b></div>`;
    const rk=v.board.findIndex(b=>b.p===v.key)+1;if(rk)h+=`<div class="sub" style="margin-top:12px">Tu es <b style="color:#fff">${rk===1?'1er 🏆':rk+'e'}</b> sur ${v.board.length}</div>`;
    h+=o4QzBoard(v)}
  else if(v.ph==='end'){const rk=v.board.findIndex(b=>b.p===v.key)+1;
    h=`<div class="big">${rk===1?'🏆':rk===2?'🥈':rk===3?'🥉':'🏁'}</div><div class="msg">${rk===1?'Tu as gagné !':'Fin du quiz'}</div>${rk?`<div class="sub">Tu termines ${rk===1?'1er':rk+'e'} sur ${v.board.length}</div>`:''}${o4QzBoard(v)}`}
  else h='<div class="big">⏳</div><div class="msg">Ça arrive…</div>';
  const key=v.ph+'|'+v.n+'|'+(sent||'')+'|'+(v.ph==='q'?'':h);
  if(el._h!==key){el._h=key;el.innerHTML=`<div id="o4q">${h}</div>`}}
setInterval(()=>{const el=document.getElementById('olxView');if(!el||el._k!=='qz'||!el._v||el._v.ph!=='q'||el._v.left==null)return;
  const e=document.getElementById('o4tm');if(!e)return;const l=Math.max(0,Math.ceil(el._v.left-(Date.now()-O4Q.rx)/1000));e.textContent=l;e.className='tm'+(l<=3?' low':'')},250);

/* ================================================================ v1.46 : « Tout sur 1 téléphone » (Sur le front, Chrono)
   Secours si le salon en ligne bugge : on réglage par jeu (nc(g).one), activable aussi en pleine partie. */
const o4OneOn=()=>!!(X&&(X.g==='fro'||X.g==='chr')&&stack[stack.length-1]==='nx'&&nc(X.g).one);
{const _on=olxOnline;olxOnline=function(pid){return !o4OneOn()&&_on.apply(this,arguments)}}
function o4OneSet(v){
  if(!X||(X.g!=='fro'&&X.g!=='chr'))return;nc(X.g).one=!!v;sfx.tap();
  /* la manche coupée en cours de route repart proprement sur ce téléphone (points déjà marqués gardés) */
  if(v&&X.g==='fro'&&['fcount','fplay'].includes(X.phase)){clearInterval(X.cdInt);nxStop();X.fb=null;X.phase='fpass'}
  if(v&&X.g==='chr'&&!X.auto&&(X.phase==='crun'||X.phase==='cstop')){chrCancel();X.phase=X.phase==='crun'?'cready':'cgo'}
  renderNx();
  if(v&&X.g==='chr'&&X.phase==='cguess'){const a=o4CgState().ans;Object.keys(a).forEach(id=>{const e=document.getElementById('cg_'+id);if(e&&!e.value)e.value=a[id]})}
  try{olxTick()}catch(e){}}
function o4OneBtn(){
  try{
    if(OL.role!=='host'||!X||(X.g!=='fro'&&X.g!=='chr')||/end/.test(X.phase))return;
    const old=document.getElementById('o4One');if(old)old.remove();
    const on=!!nc(X.g).one,w=document.getElementById('frw'),box=$('#nxBox');
    const btn=`<button class="btn ghost small" onclick="event.stopPropagation();o4OneSet(${!on})">${on?'🌐 Repasser chacun sur son tél':'📱 Ça bugge ? Tout sur ce téléphone'}</button>`;
    if(w)w.insertAdjacentHTML('beforeend',`<div id="o4One" style="position:absolute;bottom:6px;left:0;right:0;z-index:2;display:flex;justify-content:center">${btn}</div>`);
    else if(box)box.insertAdjacentHTML('beforeend',`<div id="o4One" class="tvhide">${btn}</div>`)}catch(e){}}
{const _r=renderNx;renderNx=function(){const r=_r.apply(this,arguments);o4OneBtn();return r}}
{const _x=nxExtra8;nxExtra8=function(c){let h=_x.apply(this,arguments);
  if(NG==='fro'||NG==='chr')h+=`<div class="sec"><div class="tog" onclick="nc().one=!nc().one;sfx.tap();renders.nxSetup()">📱 Tout sur 1 téléphone<div class="sw ${c.one?'on':''}"></div></div><div class="hint">En ligne : personne ne joue sur son propre téléphone, tout se passe sur celui-ci. À activer si ça bugge ou si ça lague.</div></div>`;
  return h}}

/* ================================================================ v1.47 : « Rafraîchir » chez le joueur */
let o4RfAt=0;
function o4Refresh(){
  if(OL.role!=='member'||Date.now()-o4RfAt<3000)return;o4RfAt=Date.now();try{sfx.tap()}catch(e){}
  /* on oublie les numéros reçus, on redessine tout et on rouvre la connexion : le « hello » de reconnexion fait tout renvoyer par l'hôte */
  OL.rpv=-1;OLX.mx=0;OL.hseq=-1;const b=$('#olrBox');if(b)b.dataset.mode='';
  OL_LIVE.forEach(x=>x.reconnect());olrRender();toast('🔄 Je redemande l\'écran…')}
{const _r=olrRender;olrRender=function(){const r=_r.apply(this,arguments);
  const bar=document.getElementById('olrBar');
  if(bar&&!bar.querySelector('#o4Rf'))bar.insertAdjacentHTML('beforeend','<button id="o4Rf" onclick="o4Refresh()" style="margin-left:auto;border:none;border-radius:999px;padding:5px 11px;background:#ffffff1c;color:#fff;font:800 13px inherit;font-family:inherit">🔄 Rafraîchir</button>');
  return r};renders.olr=olrRender}

/* ================================================================ v1.47 : buzz et rapidité équitables
   Blind Test : chaque joueur date son buzz à l'heure de l'hôte (horloges recalées), l'hôte attend un court
   instant puis retient le plus ancien. Quiz : le temps de réponse est mesuré sur le téléphone du joueur. */
const O4T={off:0,rtt:1e9,at:0,ask:0},O4_WAIT=900;
setInterval(()=>{if(OL.role!=='member'||!OL.up)return;const n=Date.now();
  if(n-O4T.ask>(O4T.rtt<1e9?20000:3000)){O4T.ask=n;olxSend({t:'act',a:'ts',d:{t0:n,rtt:O4T.last}})}},1000);
const o4Stamp=()=>O4T.rtt<1e9?{at:Date.now()+O4T.off}:{};
{const _p=olMemPriv;olMemPriv=function(m){
  if(m&&m.t==='ts'){const n=Date.now(),rtt=n-m.t0;O4T.last=rtt;if(rtt>=0&&(rtt<=O4T.rtt||n-O4T.at>60000)){O4T.rtt=rtt;O4T.at=n;O4T.off=m.th-(m.t0+rtt/2)}return}
  return _p.apply(this,arguments)}}
let o4Bq=null;
const _btBuzz=btBuzz;
btBuzz=function(id,at){
  if(!X||X.phase!=='bplay'||X.lock.includes(id))return;
  if(OL.role!=='host'||!X.ids.some(i=>olxOnline(i)))return _btBuzz(id);
  const now=Date.now();at=Math.min(now,Math.max(now-2500,+at||now));
  if(o4Bq&&o4Bq.x===X&&o4Bq.r===X.r){if(at<o4Bq.at){o4Bq.at=at;o4Bq.id=id}return}
  const q=o4Bq={id,at,x:X,r:X.r};BT_AU.pause();nxStop();
  setTimeout(()=>{if(o4Bq!==q)return;o4Bq=null;if(X===q.x&&X.r===q.r&&X.phase==='bplay')_btBuzz(q.id)},O4_WAIT)};
{const _a=olxAct;olxAct=function(pid,m){
  const d=m.d||{};
  if(m.a==='ts'){const mid=olMidOf(pid);if(mid)olSend(olT('p/'+mid),{t:'ts',t0:d.t0,th:Date.now()},false,(OL.mem[mid]||{}).z);return}
  if(m.a==='bz'){if(X&&X.g==='blind'&&X.phase==='bplay'&&X.ids.includes(pid))btBuzz(pid,d.at);return}
  if(m.a==='qa'&&o4QzOn()&&d.ms>0){const t=X.qT0,rec=Date.now()-t;
    X.qT0=Date.now()-Math.min(rec,Math.max(rec-4000,+d.ms));
    try{return _a.apply(this,arguments)}finally{X.qT0=t}}
  return _a.apply(this,arguments)}}

/* ================================================================ v1.48 : « Reprendre un joueur » + voyant de connexion
   L'hôte fait jouer sur son téléphone un joueur qui lague (O4S[pid]) : il est traité comme non connecté. */
const O4S={};
{const _m=olMidOf;olMidOf=function(pid){return O4S[pid]?null:_m.apply(this,arguments)}}
{const _b=olxBuild;olxBuild=function(pid){return O4S[pid]?null:_b.apply(this,arguments)}}
const o4Mems=()=>Object.entries(OL.mem).filter(([,m])=>m.pid&&playerById(m.pid));
function o4Dot(m){const age=Date.now()-(m.last||0);
  if(!m.on||age>12000)return ['🔴','coupé'];if(age>6500||m.rtt>1500)return ['🟠','lent'];return ['🟢','ok']}
function o4Take(pid,v){
  if(v){O4S[pid]=1;const e=Object.entries(OL.mem).find(([,m])=>m.pid===pid);if(e&&OL.holder===e[0])olSetHolder(null)}else delete O4S[pid];
  OL.lastPub='';OL.lastHold='';OL.lastPassKey='';sfx.tap();
  try{const c=tvCtx();if(!c.idle){if(c.g==='imp')renderGame();else if(c.g==='spy')renderSpy();else if(c.g==='men')renderMen();else renderNx()}}catch(e){console.error(e)}
  try{olTick()}catch(e){}o4Players()}
function o4PlayersHtml(){const ms=o4Mems();
  return `<h3>📶 Connexion des joueurs</h3>${ms.length?ms.map(([,m])=>{const p=playerById(m.pid),d=O4S[m.pid]?['📱','sur ton téléphone']:o4Dot(m);
    return `<div class="olm">${av(p,34)}<div class="nm">${esc(p.name)} <span class="st">· ${d[0]} ${d[1]}</span></div><button class="btn ghost small" style="width:auto;margin:0" onclick="o4Take('${m.pid}',${!O4S[m.pid]})">${O4S[m.pid]?'↩️ Sur le sien':'📱 Le prendre'}</button></div>`}).join(''):'<p>Personne n\'est connecté.</p>'}
    <p class="hint">« Le prendre » : ses tours et ses votes passent sur ce téléphone. Les autres ne changent pas. S'il n'a pas encore reçu son mot, attends la manche suivante.</p>
    <button class="btn" id="o4PlClose" onclick="closeModal()">Fermer</button>`}
function o4Players(){openModal(o4PlayersHtml())}
/* pastille en bas à gauche chez l'hôte : 📶 + état du plus mal loti, toucher pour la liste */
setInterval(()=>{let b=document.getElementById('o4Net');const ms=OL.role==='host'?o4Mems():[];
  if(OL.role!=='host')Object.keys(O4S).forEach(k=>delete O4S[k]);
  if(!ms.length){if(b)b.remove();return}
  if(!b){b=document.createElement('button');b.id='o4Net';b.onclick=()=>{sfx.tap();o4Players()};
    b.style.cssText='position:fixed;left:8px;bottom:calc(60px + var(--sab,0px));z-index:39;border:1px solid #ffffff33;border-radius:999px;background:#11111bdd;color:#fff;font:800 13px sans-serif;padding:6px 11px';document.body.appendChild(b)}
  const n={'🟢':0,'🟠':0,'🔴':0};ms.forEach(([,m])=>{if(!O4S[m.pid])n[o4Dot(m)[0]]++});
  const t='📶 '+Object.entries(n).filter(x=>x[1]).map(x=>x[0]+x[1]).join(' ')+(Object.keys(O4S).length?' 📱'+Object.keys(O4S).length:'');if(b.textContent!==t)b.textContent=t},1500);
{const _a=olxAct;olxAct=function(pid,m){if(m.a==='ts'){const mid=olMidOf(pid);if(mid&&OL.mem[mid]&&m.d&&m.d.rtt!=null)OL.mem[mid].rtt=+m.d.rtt}return _a.apply(this,arguments)}}

/* ================================================================ v1.48 : télé sans délai
   On envoie l'heure de FIN du chrono : la télé décompte seule, même si un envoi traîne. */
let o4Tk=0;const O4E={sec:null,at:0};
{const _k=nxTick;nxTick=function(){o4Tk=Date.now();return _k.apply(this,arguments)}}
{const _s=tvState;tvState=function(){const st=_s.apply(this,arguments),now=Date.now();
  if(st.live!=null)st.liveAt=now;
  const m=st.tm&&String(st.tm).match(/^(?:(\d+):)?(\d+)\s*s?$/);
  if(m){const sec=(+m[1]||0)*60+(+m[2]);
    if(sec!==O4E.sec){const down=O4E.sec!==null&&O4E.sec-sec===1;O4E.sec=sec;O4E.at=down?(now-o4Tk<600?o4Tk:now):0}
    if(O4E.at&&now-O4E.at<1400)st.end=O4E.at+sec*1000}
  else O4E.sec=null;
  return st}}
/* test de liaison affiché sur l'écran « Mode télé » */
setInterval(()=>{const e=document.getElementById('tvSt');if(!e||!tvOn||!window.SV||!SV.tvDelay||!SV.tvConnected())return;
  const d=SV.tvDelay();if(d<0)return;
  let n=document.getElementById('o4Dl');if(!n){n=document.createElement('div');n.id='o4Dl';n.className='hint center';e.after(n)}
  n.innerHTML=d<150?`📶 Délai ${d} ms : parfait ✅`:d<600?`📶 Délai ${d} ms : correct 🟠`:`📶 Délai ${d} ms : trop lent 🔴<br>Branche la télé sur le <b>partage de connexion</b> de ce téléphone.`},1500);

/* ================================================================ NOTES DE MISE À JOUR */
if(typeof PATCH!=='undefined'){let e=PATCH.find(p=>p[0]==='1.48');if(!e){e=['1.48','20 décembre 2026',[]];PATCH.unshift(e)}
  e[1]='20 décembre 2026';e[2].push("📶 En ligne : pastille de connexion chez l'hôte ; un joueur qui lague peut jouer sur le téléphone de l'hôte.",
    "📺 Mode télé : la télé décompte le chrono toute seule, et le délai s'affiche (télé et téléphone).")}
if(typeof PATCH!=='undefined'){let e=PATCH.find(p=>p[0]==='1.47');if(!e){e=['1.47','20 décembre 2026',[]];PATCH.unshift(e)}
  e[1]='20 décembre 2026';e[2].push("🔄 En ligne : bouton « Rafraîchir » chez le joueur dont l'écran est figé.",
    "⚖️ En ligne : un réseau lent ne pénalise plus au buzzer du Blind Test ni à la rapidité du Quiz.")}
if(typeof PATCH!=='undefined'){let e=PATCH.find(p=>p[0]==='1.44');if(!e){e=['1.44','19 décembre 2026',[]];PATCH.unshift(e)}
  e[1]='19 décembre 2026';e[2].push("🌐 En ligne : tous les jeux se jouent maintenant sur son téléphone quand c'est à toi.",
    "🤳 Sur le front : le téléphone du joueur devient son front (capteur de mouvement chez lui). Pas de capteur ? L'hôte valide ✅ / ⏭️ à sa place.",
    "⏱️ Chrono : le temps est mesuré sur ton téléphone, sans latence. Les estimations se tapent chacun sur le sien.",
    "🔤 Alphabet, 💰 Enchères, 🎯 Objets : l'écran du jeu arrive sur le téléphone du joueur dont c'est le tour (équipe adverse pour compter aux Enchères).",
    "🔮 Mon perso est celui qui… : l'arbitre voit qui a quel perso, uniquement sur son téléphone.");
  try{const vn=v=>String(v).split('.').map(Number);PATCH.sort((a,b)=>{const x=vn(a[0]),y=vn(b[0]);for(let i=0;i<Math.max(x.length,y.length);i++){const d=(y[i]||0)-(x[i]||0);if(d)return d}return 0})}catch(err){}}
if(typeof PATCH!=='undefined'){let e=PATCH.find(p=>p[0]==='1.45');if(!e){e=['1.45','19 décembre 2026',[]];PATCH.unshift(e)}
  e[1]='19 décembre 2026';e[2].push("🧠 Quiz « tous en même temps » : les joueurs du salon en ligne rejoignent tout seuls et répondent dans l'appli, sans QR ni prénom à taper (le QR marche toujours).");
  try{const vn=v=>String(v).split('.').map(Number);PATCH.sort((a,b)=>{const x=vn(a[0]),y=vn(b[0]);for(let i=0;i<Math.max(x.length,y.length);i++){const d=(y[i]||0)-(x[i]||0);if(d)return d}return 0})}catch(err){}}
if(typeof PATCH!=='undefined'){let e=PATCH.find(p=>p[0]==='1.46');if(!e){e=['1.46','20 décembre 2026',[]];PATCH.unshift(e)}
  e[1]='20 décembre 2026';e[2].push("📱 Sur le front et Chrono : bouton « Tout sur 1 téléphone » (réglages, ou en pleine partie si ça bugge).",
    "🎧 Blind Test : le bonus « artiste + titre d'un coup » peut être désactivé.");
  try{const vn=v=>String(v).split('.').map(Number);PATCH.sort((a,b)=>{const x=vn(a[0]),y=vn(b[0]);for(let i=0;i<Math.max(x.length,y.length);i++){const d=(y[i]||0)-(x[i]||0);if(d)return d}return 0})}catch(err){}}
if(typeof PATCH!=='undefined')PATCH.unshift(['1.49','20 décembre 2026',["🛰️ En ligne : notre propre relais, plus rapide et plus fiable. Si un joueur voit « code invalide », il doit mettre son appli à jour."]]);
/* ================================================================ v1.50 : QR → appli, boutons flottants
   Boutons du bas : 📺 / 🌐 en bas, 😀 / 📶 juste au-dessus ; on laisse de la place sous l'écran pour pouvoir tout voir. */
document.head.insertAdjacentHTML('beforeend','<style>body.o5pad .screen{padding-bottom:128px}</style>');
setInterval(()=>document.body.classList.toggle('o5pad',!!OL.role),1000);
/* carte affichée tant qu'Android ouvre les liens du salon dans le navigateur */
const o5LinkOff=()=>{try{return !!(window.SV&&SV.linkState&&SV.linkState()===0)}catch(e){return false}};
{const _r=renders.ol;renders.ol=function(){_r.apply(this,arguments);const b=$('#olBox');if(!b||!o5LinkOff())return;
  b.insertAdjacentHTML('beforeend',`<div class="sec"><h4>📷 Ouvrir les QR dans l'appli</h4>
    <div class="hint" style="margin:0 0 8px">Pour l'instant, scanner un QR ouvre le navigateur sur ce téléphone. À régler une seule fois : touche le bouton, active « Ouvrir les liens compatibles », puis coche <b>bembabrrr.github.io</b> dans « Ajouter un lien ».</div>
    <button class="btn vi" onclick="sfx.tap();SV.linkSettings()">⚙️ Régler</button></div>`)}}
document.addEventListener('visibilitychange',()=>{const s=document.querySelector('.screen.active');if(!document.hidden&&s&&s.id==='ol'&&!OL.busy&&!($('#olJoinIn')||{}).value)renders.ol()});
if(typeof PATCH!=='undefined')PATCH.unshift(['1.50','21 décembre 2026',["📷 En ligne : le QR code peut ouvrir directement l'appli (réglage à faire une fois dans « 🌐 En ligne » si ton téléphone le demande).",
  "😀 En ligne : le bouton emoji n'est plus par-dessus le bouton télé, et la pastille 📶 n'est plus par-dessus le bouton 🌐."]]);
