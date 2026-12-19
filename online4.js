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
    const cid='s'+X.round+'_'+X.k,base={cid,target:fmtS(X.target),vis:X.vis};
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
    const e=(performance.now()-O4C.t0)/1000;if(e>=1){d.textContent='???';return}d.textContent=e.toFixed(2).replace('.',',');requestAnimationFrame(tick)};
  requestAnimationFrame(tick)}
/* reprise après redessin : si le chrono local tourne déjà, relancer l'affichage éclair */
setInterval(()=>{const el=document.getElementById('olxView');if(el&&el._k==='chr'&&el._v&&O4C.go&&!O4C.sent&&(el._v.ph==='stop')&&performance.now()-O4C.t0<1000)o4ChrFlash(el)},300);

/* ================================================================ NOTES DE MISE À JOUR */
if(typeof PATCH!=='undefined'){let e=PATCH.find(p=>p[0]==='1.44');if(!e){e=['1.44','19 décembre 2026',[]];PATCH.unshift(e)}
  e[1]='19 décembre 2026';e[2].push("🌐 En ligne : tous les jeux se jouent maintenant sur son téléphone quand c'est à toi.",
    "🤳 Sur le front : le téléphone du joueur devient son front (capteur de mouvement chez lui). Pas de capteur ? L'hôte valide ✅ / ⏭️ à sa place.",
    "⏱️ Chrono : le temps est mesuré sur ton téléphone, sans latence. Les estimations se tapent chacun sur le sien.",
    "🔤 Alphabet, 💰 Enchères, 🎯 Objets : l'écran du jeu arrive sur le téléphone du joueur dont c'est le tour (équipe adverse pour compter aux Enchères).",
    "🔮 Mon perso est celui qui… : l'arbitre voit qui a quel perso, uniquement sur son téléphone.");
  try{const vn=v=>String(v).split('.').map(Number);PATCH.sort((a,b)=>{const x=vn(a[0]),y=vn(b[0]);for(let i=0;i<Math.max(x.length,y.length);i++){const d=(y[i]||0)-(x[i]||0);if(d)return d}return 0})}catch(err){}}
