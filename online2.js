/* ==================== Soirée Virale v1.35 : EN LIGNE, chacun joue sur SON téléphone ====================
   Chargé APRÈS online.js (et tous les autres fichiers). Ne modifie online.js que par surcharge de fonctions.
   1) Jeux de bluff (L'Imposteur, L'Infiltré, L'Imposteur sur 10, L'Imposteur dessin) :
      - le mot / rôle arrive en même temps sur tous les téléphones connectés (plus de « passe le téléphone ») ;
        il reste consultable (maintenir le doigt) pendant toute la manche ;
      - VOTE de tous, en même temps, chacun sur son téléphone : on peut changer d'avis tant que TOUS n'ont pas validé,
        les votes sont révélés d'un coup, le plus voté est démasqué, ÉGALITÉ = les imposteurs gagnent ;
      - Imposteur dessin : le dessinateur du moment trace SON trait sur son téléphone (iPhone compris),
        les autres le voient en direct sur le leur.
   2) Créer / rejoindre en un tap (QR, lien, code en secours, bouton « Reprendre »).
   Les joueurs non connectés (ou l'hôte lui-même) jouent comme avant sur le téléphone de l'hôte. */

document.head.insertAdjacentHTML('beforeend',`<style>
#olxBox{margin:4px 0 10px}
.reveal.olxcard{height:auto;min-height:84px;margin:0 0 10px;padding:12px;border-radius:20px;border-width:2px}
.reveal.olxcard .hc span{display:inline;font-size:24px;margin:0 8px 0 0;animation:none}
.reveal.olxcard .sc .w{font-size:34px;margin:8px 0}
.olxv h3{margin:2px 0 2px;font-size:21px;font-weight:900;text-align:center}
.olxw{background:#fe2c5522;border:1px solid #fe2c5566;border-radius:12px;padding:8px 10px;font-weight:800;font-size:13px;text-align:center;margin:8px 0}
.olxr{text-align:center;font-weight:800;color:var(--mu);font-size:13px;margin:10px 0 2px}
.olxcvw{margin:6px 0}
.olxrow{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid #ffffff0d}
.olxrow:last-child{border-bottom:none}
.olxrow .nm{flex:1;font-weight:800}
.olxrow .st{font-size:12.5px;color:var(--mu);font-weight:800}
.olxrow .st.ok{color:var(--ok)}
.olxrow .btn{width:auto;margin:0;padding:8px 12px;font-size:13px}
.olxres{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:14px;background:var(--card);margin:6px 0}
.olxres.acc{border:2px solid var(--pk);background:#fe2c5522}
.olxres .nm{flex:1;font-weight:900}
.olxres small{display:block;color:var(--mu);font-weight:700;font-size:12px;margin-top:2px}
.olxres .n{font-size:24px;font-weight:900;color:var(--cy)}
.olxtie{background:#fbbf2422;border:1px solid #fbbf24;border-radius:14px;padding:10px;text-align:center;font-weight:900;margin:10px 0}
.olxdh{font-weight:900;text-align:center;font-size:17px;margin:4px 0 2px}
.olxdb{display:flex;gap:10px}
.olxdb .btn{margin-top:10px}
.olxbig{font-size:21px;padding:22px}
</style>`);

const OLX={seq:Date.now(),last:{},at:{},V:null,live:null,local:{},sec:{},secFn:null,mx:0};
const OLXM={picks:[],ok:false,edit:0,pts:null,lt:0,d:null,live:null,rp:null};
const olxEsc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const olxAv=(p,s)=>`<div class="av" style="width:${s}px;height:${s}px;--c:${olxEsc(p.color)};font-size:${Math.round(s*.52)}px">${olxEsc(p.emoji||'😎')}</div>`;
const olxSecG=g=>g==='not'||g==='fau'||g==='cla'||g==='reg'||g==='per';
const olxIs=g=>g==='imp'||g==='spy'||olxSecG(g);
/* ce joueur saute-t-il l'écran « passe le téléphone » ? (connecté, ou l'hôte lui-même quand tous les autres sont connectés) */
function olxSk(ids,pid){return olxOnline(pid)||(!!pid&&pid===OL.me&&!OLX.local[pid]&&ids.length>1&&ids.every(id=>id===OL.me||olxOnline(id)))}
const olxSolo=ids=>OL.role==='host'&&!!OL.me&&ids.includes(OL.me)&&ids.length>1&&ids.every(id=>id===OL.me||olxOnline(id));

/* ================================================================ HÔTE */
/* ce joueur est-il connecté sur SON téléphone ? (l'hôte et les joueurs non connectés jouent sur le téléphone de l'hôte) */
function olxOnline(pid){return OL.role==='host'&&!!pid&&!OLX.local[pid]&&!!olMidOf(pid)}
function olxGame(){
  let c;try{c=tvCtx()}catch(e){return null}
  if(!c||c.idle||!olxIs(c.g))return null;return c}
function olxSt(g){return g==='imp'?G:g==='spy'?S:X}
function olxRerender(){
  const c=olxGame();if(!c)return;
  try{if(c.g==='imp')renderGame();else if(c.g==='spy')renderSpy();else renderNx()}catch(e){}}

/* ---------- carte secrète de chaque joueur ---------- */
function olxSpoil(h){try{const d=document.createElement('div');d.innerHTML=h;spoilWrap(d);return d.innerHTML}catch(e){return h}}
function olxCacheSec(){
  if(!X||!X.secret||!olxSecG(X.g))return;
  if(OLX.secFn===X.secret)return;OLX.secFn=X.secret;OLX.sec={};
  X.ids.forEach(id=>{try{OLX.sec[id]=olxSpoil(X.secret(id))}catch(e){}})}
function olxCard(c,pid){
  const g=c.g,ph=c.ph;let h=null,imp=false,lbl='ton mot';
  if(g==='imp'){
    if(!['pass','reveal','play','vote','guess'].includes(ph))return null;
    const w=G.white===pid,isImp=G.imps.includes(pid)||(w&&G.mode==='none');
    if(w)h=`<div class="k">Ton rôle</div><div class="w" style="color:#fff;text-shadow:0 0 18px #fff">🎩 MR. WHITE</div><div class="t">Tu n'as pas de mot : écoute et bluffe !</div>`;
    else if(isImp&&G.mode==='none')h=`<div class="k">Ton rôle</div><div class="w" style="color:var(--pk)">🕵️ IMPOSTEUR</div>${G.hid?`<div class="t">${SECRET_CAT} : bluffe sans indice !</div>`:G.hint?`<div class="t">Indice : ${esc(G.theme)}</div>`:'<div class="t">Bluffe pour ne pas te faire griller</div>'}`;
    else h=`<div class="k">Ton mot</div><div class="w">${esc(isImp?G.impWord:G.word)}</div><div class="t">${G.hid?SECRET_CAT:esc(G.theme)}</div>`;
    imp=(isImp&&G.mode==='none')||w;lbl=(G.mode==='none'||G.white)?'ton rôle ou ton mot':'ton mot';
  }else if(g==='spy'){
    if(!['pass','reveal','ask','answer','vote','guess'].includes(ph))return null;
    const isSpy=S.spies.includes(pid)&&!S.spyGroup,catL=S.hid?SECRET_CAT:esc(S.cat.emoji+' '+S.cat.name);
    h=S.spyGroup&&S.spies.includes(pid)?`<div class="k">Votre groupe secret</div><div class="w">${esc(S.spyGroup)}</div><div class="t">${catL}</div>`
      :isSpy?`<div class="k">Ton rôle</div><div class="w" style="color:var(--pk)">🕶️ ESPION</div><div class="t">${spyCfg.hint&&!S.hid?'Catégorie : '+catL:'Tu ne connais pas le groupe : bluffe !'}</div>`
      :`<div class="k">Votre groupe secret</div><div class="w">${esc(S.group)}</div><div class="t">${catL}</div>`;
    imp=isSpy;lbl='ton rôle';
  }else{
    h=OLX.sec[pid];if(!h||['intro','theme','res'].includes(ph))return null;
    imp=g==='fau'?pid===X.fake:false;lbl=g==='fau'?'ton rôle ou ton mot':g==='cla'?'ton nombre':g==='reg'?'ta règle':g==='per'?'ton perso':'ta note';
  }
  return {h:olxSpoil(h),imp,lbl}}

/* ---------- dessin ---------- */
function olxFlat(s){const a=[];(s.p||[]).forEach(q=>{a.push(Math.round(q[0]*1000),Math.round(q[1]*1000))});return {c:s.c,p:a}}
function olxPts(flat){
  if(!Array.isArray(flat))return null;const n=Math.min(flat.length,1200)&~1,a=[];
  for(let i=0;i<n;i+=2){const x=+flat[i],y=+flat[i+1];if(!isFinite(x)||!isFinite(y))return null;a.push([Math.min(1,Math.max(0,x/1000)),Math.min(1,Math.max(0,y/1000))])}
  return a.length?a:null}
function olxLiveFor(){return OLX.live&&X&&OLX.live.k===X.k?{c:OLX.live.c,p:OLX.live.pts}:null}
function olxFauHost(id){
  const b=$('#nxBox'),p=playerById(id),tot=X.seq.length;
  b.innerHTML=`${topBar('🎨 '+(X.hid?'Thème secret':esc(X.th.name)))}<div class="say">${av(p,46)}<div><b>${esc(p.name)} dessine sur son téléphone</b><span class="hint" style="margin:0">UN seul trait · trait ${X.k+1}/${tot}</span></div></div>
  <canvas id="fauCv" class="fcv"></canvas>
  <div class="hint center">${X.cur?'✅ Trait fait : '+esc(p.name)+' valide…':'✏️ Il dessine…'}</div>
  <button class="btn ghost small" onclick="OLX.local['${id}']=1;OLX.live=null;sfx.tap();renderNx()">📲 Dessiner à sa place sur ce téléphone</button>`;
  const cv=$('#fauCv');if(cv){const r=cv.getBoundingClientRect(),dpr=window.devicePixelRatio||1;cv.width=cv.height=Math.round(r.width*dpr);fauPaint(cv,olxLiveFor())}}

/* ---------- vote de tous ---------- */
function olxVote(g){
  const st=olxSt(g);if(!st)return null;
  const tok=g==='imp'?G:g==='spy'?S:g==='not'?X.qs:X.strokes;
  if(OLX.V&&(OLX.V.g!==g||OLX.V.tok!==tok))OLX.V=null;
  if(!OLX.V){
    const ids=(g==='imp'?G.ids:g==='spy'?S.ids:X.ids).slice();
    if(!ids.some(olxOnline))return null;
    const k=g==='imp'?G.bad.length:g==='spy'?S.spies.length:g==='not'?X.k:1;
    const who=g==='spy'?(k>1?'les '+k+' infiltrés':"l'infiltré"):(k>1?'les '+k+' imposteurs':"l'imposteur");
    OLX.V={id:Math.random().toString(36).slice(2,8),g,tok,voters:ids,cand:ids.slice(),k,picks:{},ok:{},phase:'vote',res:null,
      title:k>1?(g==='spy'?'Qui sont les infiltrés ?':'Qui sont les imposteurs ?'):(g==='spy'?"Qui est l'infiltré ?":"Qui est l'imposteur ?"),
      hint:k>1?`Choisis ${k} joueurs`:'Choisis un joueur',
      warn:`⚖️ Égalité = ${k>1?'les ':''}${who} gagne${k>1?'nt':''} ! Vote bien.`};
  }
  return OLX.V}
function olxPick(V,pid,id){
  if(id===pid||!V.cand.includes(id))return;
  const a=(V.picks[pid]||[]).slice(),i=a.indexOf(id);
  if(i>=0)a.splice(i,1);else{if(V.k===1)a.length=0;else if(a.length>=V.k)a.shift();a.push(id)}
  V.picks[pid]=a;V.ok[pid]=false}
function olxClean(V,pid,arr){
  const a=[];(Array.isArray(arr)?arr:[]).forEach(id=>{if(typeof id==='string'&&id!==pid&&V.cand.includes(id)&&!a.includes(id))a.push(id)});
  return a.slice(0,V.k)}
function olxCheck(V){if(V.phase==='vote'&&V.voters.every(id=>V.ok[id]))olxClose(V)}
function olxClose(V){
  const c={};V.cand.forEach(id=>c[id]=0);
  V.voters.forEach(v=>(V.picks[v]||[]).forEach(id=>{if(id in c)c[id]++}));
  const arr=V.cand.slice().sort((a,b)=>c[b]-c[a]),k=V.k,kth=c[arr[k-1]]||0,nxt=arr.length>k?c[arr[k]]:-1;
  let acc,tie=false;
  if(kth===nxt){tie=true;acc=arr.filter(id=>c[id]>kth)}else acc=arr.slice(0,k);
  acc=acc.filter(id=>c[id]>0);
  V.res={c,acc,tie};V.phase='res';
  try{sfx.ok();vibe([60,40,60])}catch(e){}
  olxRerender()}
function olxDone(){
  const V=OLX.V;if(!V||V.phase!=='res')return;
  const acc=V.res.acc.slice();OLX.V=null;sfx.tap();
  if(V.g==='imp'){G.accused=acc;revealRes()}
  else if(V.g==='spy'){S.accused=acc;spyReveal()}
  else if(V.g==='not'){X.acc=acc;notReveal()}
  else{X.acc=acc[0]||'__none';try{fauRpStop()}catch(e){}fauReveal()}}
function olxForce(){const V=OLX.V;if(!V||V.phase!=='vote')return;confirmBox('Terminer le vote sans attendre ceux qui n\'ont pas validé ?','Terminer',()=>{if(OLX.V===V&&V.phase==='vote')olxClose(V)})}
function olxResHtml(V){
  const r=V.res,rows=V.cand.slice().sort((a,b)=>r.c[b]-r.c[a]);
  return `${r.tie?`<div class="olxtie">⚖️ Égalité ! ${r.acc.length?'Seuls les mieux placés sont désignés.':'Personne n\'est désigné : les intrus s\'en sortent.'}</div>`:''}`
    +rows.map(id=>{const p=playerById(id);if(!p)return '';const vs=V.voters.filter(v=>(V.picks[v]||[]).includes(id)).map(v=>(playerById(v)||{}).name||'?');
      return `<div class="olxres ${r.acc.includes(id)?'acc':''}">${olxAv(p,40)}<div class="nm">${olxEsc(p.name)}${r.acc.includes(id)?' 🔍':''}<small>${vs.length?olxEsc(vs.join(', ')):'aucun vote'}</small></div><div class="n">${r.c[id]}</div></div>`}).join('')}
function olxHostVoteHtml(V){
  const done=V.voters.filter(id=>V.ok[id]).length;
  return `<div class="top"><button class="iconb" onclick="back()">✕</button><h2>Le vote</h2></div>
  <div class="hint center" style="margin-top:0"><b>Tout le monde vote en même temps</b>, chacun sur son téléphone. On peut changer d'avis tant que tous n'ont pas validé.</div>
  <div class="olxw">${V.warn}</div>
  <div class="sec">${V.voters.map(id=>{const p=playerById(id);if(!p)return '';const on=olxOnline(id),ok=V.ok[id];
    return `<div class="olxrow">${av(p,38)}<div class="nm">${esc(p.name)}</div>${ok?'<span class="st ok">✅ Validé</span>':on?'<span class="st">⏳ Il vote…</span>':`<button class="btn ghost" onclick="olxLocal('${id}')">🗳️ Voter ici</button>`}</div>`}).join('')}</div>
  <div class="olxr">${done}/${V.voters.length} ont validé</div>
  ${done<V.voters.length?'<button class="btn ghost small" onclick="olxForce()">⏭️ Terminer sans attendre</button>':''}`}
function olxHostResHtml(V){
  return `<div class="top"><h2>Le vote est terminé</h2></div><div class="hint center" style="margin-top:0">Voici qui a voté pour qui :</div>${olxResHtml(V)}<button class="btn" onclick="olxDone()">▶ Révéler</button>`}
function olxHostBox(g){
  if(OL.role!=='host')return false;
  const st=olxSt(g);if(!st)return false;
  const ph=st.phase;
  if(ph!=='vote'){if(OLX.V&&OLX.V.g===g)OLX.V=null;return false}
  const V=olxVote(g);if(!V)return false;
  const b=$(g==='imp'?'#gameBox':g==='spy'?'#spyBox':'#nxBox');if(!b)return false;
  b.innerHTML=V.phase==='res'?olxHostResHtml(V):olxHostVoteHtml(V);return true}
/* voter sur le téléphone de l'hôte (hôte lui-même, ou joueur sans téléphone connecté) */
function olxLocal(pid){
  const V=OLX.V;if(!V||V.phase!=='vote')return;const p=playerById(pid);if(!p)return;
  openModal(`<h3>🗳️ Vote de ${esc(p.name)}</h3><p>${V.hint} · les autres ne regardent pas 🙈<br><b>${V.warn}</b></p>
  <div class="vgrid">${V.cand.filter(id=>id!==pid).map(id=>{const q=playerById(id);return `<button class="vp ${(V.picks[pid]||[]).includes(id)?'on':''}" onclick="olxLPick('${pid}','${id}')">${av(q,52)}${esc(q.name)}</button>`}).join('')}</div>
  <button class="btn" ${(V.picks[pid]||[]).length===V.k?'':'disabled'} onclick="olxLOk('${pid}')">✅ Valider mon vote</button>`)}
function olxLPick(pid,id){const V=OLX.V;if(!V||V.phase!=='vote')return;olxPick(V,pid,id);sfx.tap();olxLocal(pid)}
function olxLOk(pid){const V=OLX.V;if(!V||V.phase!=='vote')return;if((V.picks[pid]||[]).length!==V.k)return;V.ok[pid]=true;closeModal();sfx.ok();olxCheck(V);olxRerender()}

/* ---------- ce que reçoit chaque téléphone ---------- */
function olxView(c,pid){
  const g=c.g,ph=c.ph,V=OLX.V;
  if(ph==='vote'&&V&&V.g===g&&V.voters.includes(pid)){
    if(V.phase==='res')return {view:{k:'html',h:`<div class="olxv"><h3>🗳️ Résultat du vote</h3>${olxResHtml(V)}<div class="olxr">L'hôte va révéler…</div></div>`},full:1};
    const done=V.voters.filter(id=>V.ok[id]).length;
    const v={k:'vote',vid:V.id,t:V.title,hint:V.hint,warn:V.warn,n:V.k,d:done,tot:V.voters.length,
      cand:V.cand.filter(id=>id!==pid).map(id=>{const p=playerById(id);return [id,p?p.name:'?',p?(p.emoji||'😎'):'😎',p?p.color:'#888']}),
      me:V.picks[pid]||[],ok:!!V.ok[pid]};
    if(g==='fau')v.cv=X.strokes.map(olxFlat);
    return {view:v,full:1}}
  if(g==='fau'&&ph==='draw'&&X.seq){
    const id=X.seq[X.k],p=playerById(id);
    return {view:{k:'draw',t:X.hid?'Thème secret':X.th.name,who:[p?p.name:'?',p?(p.emoji||'😎'):'😎'],mine:id===pid,col:p?p.color:'#fff',i:X.k+1,tot:X.seq.length,
      cv:X.strokes.map(olxFlat),cur:X.cur?olxFlat(X.cur):null,dk:X.k},full:1}}
  return null}
function olxBuild(pid){
  const c=olxGame();if(!c||!(olxSt(c.g).ids||[]).includes(pid))return null;
  const o={},card=olxCard(c,pid);if(card)o.card=card;
  const v=olxView(c,pid);if(v){o.view=v.view;if(v.full)o.full=1}
  return o.card||o.view?o:null}
function olxSync(){
  const c=olxGame();
  if(!c){OLX.V=null;return}
  olxCacheSec();
  if(c.ph==='vote'&&(c.g==='imp'||c.g==='spy'||c.g==='not'||c.g==='fau')){const had=!!OLX.V;olxVote(c.g);if(!had&&OLX.V)olxRerender()}else if(OLX.V)OLX.V=null}
function olxTick(){
  if(OL.role!=='host')return;
  try{olxSync()}catch(e){}
  const now=Date.now();
  Object.entries(OL.mem).forEach(([mid,me])=>{
    if(!me.on||!me.pid)return;let px=null;
    try{px=olxBuild(me.pid)}catch(e){px=null}
    const s=px?JSON.stringify(px):'';
    if(s!==OLX.last[mid]||(s&&now-(OLX.at[mid]||0)>8000)){
      OLX.last[mid]=s;OLX.at[mid]=now;
      olSend(olT('p/'+mid),px?Object.assign({t:'px',x:++OLX.seq},px):{t:'pxoff',x:++OLX.seq},false,me.z)}})}
{const _t=olTick;olTick=function(){const r=_t.apply(this,arguments);try{olxTick()}catch(e){}return r}}

/* ---------- actions reçues des téléphones ---------- */
function olxAct(pid,m){
  const a=m.a,d=m.d||{},V=OLX.V;
  if(a==='vote'||a==='vok'){
    if(!V||V.phase!=='vote'||!V.voters.includes(pid))return;
    V.picks[pid]=olxClean(V,pid,d.p);V.ok[pid]=a==='vok'&&V.picks[pid].length===V.k;
    olxRerender();olxCheck(V);return}
  if(!X||X.g!=='fau'||X.phase!=='draw'||!X.seq||X.seq[X.k]!==pid)return;
  const col=(playerById(pid)||{}).color||'#fff',pts=olxPts(d.p);
  if(a==='dlive'&&pts){OLX.live={k:X.k,c:col,pts};const cv=$('#fauCv');if(cv)fauPaint(cv,olxLiveFor());
    Object.entries(OL.mem).forEach(([mid,me])=>{if(me.on&&me.pid&&me.pid!==pid)olSend(olT('p/'+mid),{t:'dl',k:X.k,c:col,p:d.p},false,me.z)});return}
  if(a==='dstroke'&&pts){if(!X.cur)X.cur={c:col,p:pts,id:pid};OLX.live=null;sfx.tap();renderNx();return}
  if(a==='dredo'){X.cur=null;OLX.live=null;renderNx();return}
  if(a==='dok'){if(!X.cur&&pts)X.cur={c:col,p:pts,id:pid};OLX.live=null;if(X.cur&&X.cur.id===pid)fauNext();return}}
{const _h=olHostMsg;olHostMsg=function(m){
  if(m&&m.mid&&(m.t==='act')&&OL.mem[m.mid]){
    const me=OL.mem[m.mid];me.last=Date.now();if(!me.on){me.on=true;olRefresh()}
    try{if(me.pid)olxAct(me.pid,m)}catch(e){console.error(e)}return}
  if(m&&m.t==='hello')OLX.last[m.mid]='';
  return _h.apply(this,arguments)}}

/* ---------- distribution simultanée : on saute les joueurs connectés ---------- */
{const _g=renderGame;renderGame=function(){
  let t=false;
  if(OL.role==='host'&&G&&G.phase==='pass'){let n=0;
    while(G.phase==='pass'&&olxSk(G.ids,G.ids[G.i])&&n++<60){if(G.i<G.ids.length-1)G.i++;else{G.phase='play';G.left=impCfg.timer||0;t=!!impCfg.timer}}}
  if(olxHostBox('imp'))return;
  const r=_g.apply(this,arguments);if(t)try{toggleTimer()}catch(e){}return r}}
{const _s=renderSpy;renderSpy=function(){
  if(OL.role==='host'&&S&&S.phase==='pass'){let n=0;
    while(S.phase==='pass'&&olxSk(S.ids,S.ids[S.i])&&n++<60){if(S.i<S.n-1)S.i++;else{S.phase='ask';S.prev=null}}}
  if(olxHostBox('spy'))return;
  return _s.apply(this,arguments)}}
{const _n=renderNx;renderNx=function(){
  if(OL.role==='host'&&X&&olxSecG(X.g)){
    olxCacheSec();
    if(X.phase==='pass'&&X.secret){let n=0;
      while(X.phase==='pass'&&X.secret&&olxSk(X.ids,X.ids[X.i])&&n++<60){if(X.i<X.ids.length-1)X.i++;else X.afterDeal()}}
    if(X.phase==='vote'&&olxHostBox(X.g))return;
    if(X.g==='fau'&&X.phase==='draw'&&X.seq){const id=X.seq[X.k];if(olxOnline(id)){olxFauHost(id);return}}
    if(X.phase!=='vote'&&OLX.V&&OLX.V.g===X.g)OLX.V=null}
  return _n.apply(this,arguments)}}
/* les autres appels « renders.nx » passent par renderNx() : rien d'autre à brancher */

/* ================================================================ JOUEUR À DISTANCE (téléphone, iPhone compris) */
const olxSend=m=>olSend(olT('c'),Object.assign({mid:OL.mid},m),false,false);
{const _p=olMemPriv;olMemPriv=function(m){
  if(m&&(m.t==='px'||m.t==='pxoff')){
    if(typeof m.x==='number'){if(m.x<=OLX.mx)return;OLX.mx=m.x}
    OL.px=m.t==='px'?m:null;olrSchedule();return}
  if(m&&m.t==='dl'){olxLive(m);return}
  return _p.apply(this,arguments)}}
{const _j=olJoin;olJoin=async function(code){
  const same=OL.role==='member'&&OL.code===String(code||'').toUpperCase();
  if(!same){OLX.mx=0;OL.px=null}
  const r=await _j.apply(this,arguments);
  if(OL.role==='member'&&OL.code){store.set('sv_olres',{c:OL.code,t:Date.now()})}
  return r}}
{const _l=olLeave;olLeave=function(){OL.px=null;OLX.mx=0;store.set('sv_olres',null);return _l.apply(this,arguments)}}
{const _r=olrRender;olrRender=function(){const r=_r.apply(this,arguments);try{olxInject()}catch(e){console.error(e)}return r};renders.olr=olrRender}

function olxInject(){
  const b=$('#olrBox');if(!b)return;let box=$('#olxBox');
  const stage=$('#olpStage'),ok=OL.role==='member'&&OL.px&&b.dataset.mode==='pub'&&stage;
  if(!ok){if(box)box.remove();if(stage)stage.style.display='';OLXM.d=null;return}
  if(!box){box=document.createElement('div');box.id='olxBox';box.innerHTML='<div id="olxCard"></div><div id="olxView"></div>';b.insertBefore(box,stage)}
  const px=OL.px;stage.style.display=px.full?'none':'';
  olxCardRender($('#olxCard'),px.card);olxViewRender($('#olxView'),px.view)}

function olxCardRender(el,card,quiet){
  if(!card){if(el._h){el._h='';el._had=false;el.innerHTML=''}return}
  const h=JSON.stringify(card);if(el._h===h)return;if(el._hold){el._pend=true;return}
  const first=!el._had&&!quiet;el._h=h;el._had=true;
  el.innerHTML=`<div class="reveal olxcard ${card.imp?'imp':''}" ${quiet?'':'id="rev"'}><div class="hc"><span>🤫</span>Maintiens le doigt pour voir ${olxEsc(card.lbl)}</div><div class="sc">${card.h}</div></div>`;
  const r=el.firstChild,on=e=>{e.preventDefault();r.classList.add('show');el._hold=true},off=()=>{r.classList.remove('show');el._hold=false;if(el._pend){el._pend=false;olxCardRender(el,OL.px&&OL.px.card)}};
  r.addEventListener('pointerdown',on);['pointerup','pointerleave','pointercancel'].forEach(ev=>r.addEventListener(ev,off));r.addEventListener('contextmenu',e=>e.preventDefault());
  if(first){try{sfx.ok();vibe([60,40,60]);toast('🤫 Ton secret est arrivé !')}catch(e){}}}

function olxViewRender(el,v){
  if(!v){if(el._k){el._k='';el._h='';el._vid='';el.innerHTML=''}OLXM.d=null;if(OLXM.rp){clearInterval(OLXM.rp);OLXM.rp=null}return}
  if(v.k==='html'){if(el._k!=='html'||el._h!==v.h){el._k='html';el._h=v.h;el.innerHTML=v.h}OLXM.d=null;return}
  if(v.k==='vote')return olxVoteView(el,v);
  if(v.k==='draw')return olxDrawView(el,v)}

/* ----- vote ----- */
function olxVoteView(el,v){
  if(el._k!=='vote'||el._vid!==v.vid){
    el._k='vote';el._vid=v.vid;el._h='';OLXM.picks=v.me.slice();OLXM.ok=v.ok;OLXM.edit=0;OLXM.d=null;
    el.innerHTML=`<div class="olxv"><h3></h3><div class="hint center olxhint" style="margin:0"></div><div class="olxw"></div><div class="olxcvw"></div><div class="vgrid"></div><button class="btn" id="olxOk"></button><div class="olxr"></div></div>`;
    el.onclick=e=>{const b=e.target.closest('.vp[data-id]');if(b){olxVPick(b.dataset.id);return}if(e.target.closest('#olxOk'))olxVOk()}}
  el._v=v;if(Date.now()-OLXM.edit>1800){OLXM.picks=v.me.slice();OLXM.ok=v.ok}
  olxVoteDraw(el)}
function olxVoteDraw(el){
  const v=el._v;if(!v)return;const q=s=>el.querySelector(s),pk=OLXM.picks;
  q('h3').textContent=v.t;q('.olxhint').textContent=v.hint+' · tu peux changer tant que tout le monde n\'a pas validé';q('.olxw').textContent=v.warn;
  const g=q('.vgrid'),gh=v.cand.map(c=>`<button class="vp ${pk.includes(c[0])?'on':''}" data-id="${olxEsc(c[0])}">${olxAvT(c[0],c[2],c[3],54)}${olxEsc(c[1])}</button>`).join('');
  if(g._h!==gh){g._h=gh;g.innerHTML=gh}
  const ok=q('#olxOk');ok.disabled=pk.length!==v.n||OLXM.ok;
  ok.textContent=OLXM.ok?'✅ Vote validé · change si tu veux':`✅ Valider mon vote (${pk.length}/${v.n})`;
  q('.olxr').textContent=`${v.d}/${v.tot} ont validé`;
  const w=q('.olxcvw');
  if(v.cv){
    if(!w.firstChild){w.innerHTML='<canvas class="fcv small"></canvas><button class="btn ghost small" style="width:auto;margin:6px auto 0">🎬 Revoir les tracés</button>';
      w.querySelector('button').onclick=()=>olxReplay(w.querySelector('canvas'),(el._v||{}).cv||[])}
    if(!OLXM.rp)olxPaint(w.querySelector('canvas'),v.cv)}
  else if(w.firstChild)w.innerHTML=''}
function olxVPick(id){
  const el=$('#olxView'),v=el&&el._v;if(!v||!v.cand.some(c=>c[0]===id))return;
  const a=OLXM.picks.slice(),i=a.indexOf(id);
  if(i>=0)a.splice(i,1);else{if(v.n===1)a.length=0;else if(a.length>=v.n)a.shift();a.push(id)}
  OLXM.picks=a;OLXM.ok=false;OLXM.edit=Date.now();sfx.tap();olxVoteDraw(el);
  olxSend({t:'act',a:'vote',d:{p:a}})}
function olxVOk(){
  const el=$('#olxView'),v=el&&el._v;if(!v||OLXM.picks.length!==v.n)return;
  OLXM.ok=true;OLXM.edit=Date.now();sfx.ok();vibe(30);olxVoteDraw(el);
  olxSend({t:'act',a:'vok',d:{p:OLXM.picks}})}

/* ----- dessin ----- */
function olxPaint(cv,list){
  if(!cv)return;const r=cv.getBoundingClientRect();if(!r.width)return;
  const dpr=window.devicePixelRatio||1,w=Math.max(10,Math.round(r.width*dpr));if(cv.width!==w){cv.width=cv.height=w}
  const ctx=cv.getContext('2d');ctx.clearRect(0,0,w,w);ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=w*.014;
  list.forEach(s=>{if(!s||!s.p||s.p.length<4)return;ctx.strokeStyle=s.c;ctx.shadowColor=s.c;ctx.shadowBlur=w*.012;ctx.beginPath();
    for(let i=0;i<s.p.length;i+=2){const x=s.p[i]/1000*w,y=s.p[i+1]/1000*w;if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)}ctx.stroke()})}
function olxReplay(cv,strokes){
  if(!cv)return;if(OLXM.rp){clearInterval(OLXM.rp);OLXM.rp=null}
  let si=0,pi=2;const done=[];
  OLXM.rp=setInterval(()=>{
    const s=strokes[si];if(!s){clearInterval(OLXM.rp);OLXM.rp=null;olxPaint(cv,strokes);return}
    pi+=6;if(pi>=s.p.length){done.push(s);si++;pi=2;olxPaint(cv,done);return}
    olxPaint(cv,done.concat([{c:s.c,p:s.p.slice(0,pi)}]))},40)}
function olxDrawView(el,v){
  if(el._k!=='draw'){
    el._k='draw';el._h='';el._vid='';
    el.innerHTML=`<div class="olxd"><div class="olxdh"></div><div class="hint center olxdt" style="margin:0"></div><canvas class="fcv" id="olxCv"></canvas><div class="olxdb"></div></div>`;
    const cv=el.querySelector('canvas'),pos=e=>{const b=cv.getBoundingClientRect();return [Math.min(1,Math.max(0,(e.clientX-b.left)/b.width)),Math.min(1,Math.max(0,(e.clientY-b.top)/b.height))]};
    const flat=pts=>{let a=pts;if(a.length>260)a=a.filter((_,i)=>i%2===0||i===a.length-1);const f=[];a.forEach(q=>f.push(Math.round(q[0]*1000),Math.round(q[1]*1000)));return f};
    const mineNow=()=>{const d=OLXM.d;return d&&d.mine&&!d.cur&&!d.pend};
    cv.onpointerdown=e=>{if(!mineNow()||OLXM.pts)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}OLXM.pts=[pos(e)];OLXM.lt=0};
    cv.onpointermove=e=>{if(!OLXM.pts)return;e.preventDefault();OLXM.pts.push(pos(e));olxDrawPaint();
      const now=Date.now();if(now-OLXM.lt>140){OLXM.lt=now;olxSend({t:'act',a:'dlive',d:{p:flat(OLXM.pts)}})}};
    cv.onpointerup=cv.onpointercancel=()=>{if(!OLXM.pts)return;const p=OLXM.pts;OLXM.pts=null;if(p.length<2)p.push([Math.min(1,p[0][0]+.003),Math.min(1,p[0][1]+.003)]);
      const d=OLXM.d;if(!d)return;const f=flat(p);d.pend={c:d.col,p:f};vibe(20);olxSend({t:'act',a:'dstroke',d:{p:f}});olxDrawUI();olxDrawPaint()};
    el.onclick=e=>{const b=e.target.closest('button[data-d]');if(!b)return;const d=OLXM.d;if(!d)return;
      if(b.dataset.d==='redo'){d.pend=null;d.cur=null;OLXM.pend=null;sfx.tap();olxSend({t:'act',a:'dredo'});olxDrawUI();olxDrawPaint()}
      else if(b.dataset.d==='ok'){const s=d.cur||d.pend;if(!s)return;sfx.ok();olxSend({t:'act',a:'dok',d:{p:s.p}});d.sent=true;olxDrawUI()}}}
  const old=OLXM.d;
  const d=OLXM.d={mine:v.mine,col:v.col,cv:v.cv,cur:v.cur,who:v.who,i:v.i,tot:v.tot,t:v.t,dk:v.dk,
    pend:old&&old.dk===v.dk&&!v.cur?old.pend:null,sent:old&&old.dk===v.dk&&v.cur?old.sent:false};
  if(!old||old.dk!==v.dk){OLXM.live=null;OLXM.pts=null}
  if(v.cur&&!(old&&old.dk===v.dk&&old.cur))OLXM.live=null;
  olxDrawUI();olxDrawPaint()}
function olxDrawUI(){
  const el=$('#olxView'),d=OLXM.d;if(!el||!d)return;
  const h=el.querySelector('.olxdh'),t=el.querySelector('.olxdt'),bt=el.querySelector('.olxdb');if(!h)return;
  h.textContent=d.mine?'✏️ À toi de dessiner !':`${d.who[1]} ${d.who[0]} dessine…`;
  t.textContent=d.mine?`UN seul trait, sans lever le doigt · trait ${d.i}/${d.tot}`:`Trait ${d.i}/${d.tot} · ${d.t}`;
  const has=d.cur||d.pend;
  const html=d.mine&&has&&!d.sent?'<button class="btn ghost small" data-d="redo">↩️ Refaire</button><button class="btn cy small" data-d="ok">✅ Valider</button>':d.mine&&d.sent?'<div class="hint center" style="width:100%">✅ Envoyé !</div>':d.mine?'<div class="hint center" style="width:100%">Dessine ton trait dans le cadre 👆</div>':'';
  if(bt._h!==html){bt._h=html;bt.innerHTML=html}}
function olxDrawPaint(){
  const d=OLXM.d,cv=$('#olxCv');if(!d||!cv)return;
  const list=(d.cv||[]).slice();
  if(d.cur)list.push(d.cur);else if(d.pend)list.push(d.pend);
  if(d.mine&&OLXM.pts){const f=[];OLXM.pts.forEach(q=>f.push(Math.round(q[0]*1000),Math.round(q[1]*1000)));list.push({c:d.col,p:f})}
  else if(!d.mine&&OLXM.live&&OLXM.live.k===d.dk&&!d.cur)list.push({c:OLXM.live.c,p:OLXM.live.p});
  olxPaint(cv,list)}
function olxLive(m){OLXM.live={k:m.k,c:m.c,p:m.p};if(OLXM.d&&!OLXM.d.mine)olxDrawPaint()}

/* ================================================================ CRÉER / REJOINDRE EN UN TAP */
function olxResume(){const r=store.get('sv_olres',null);return r&&r.c&&Date.now()-r.t<6*3600e3&&olCodeOk(r.c)?r.c:''}
function olxJoinIn(el){el.value=el.value.toUpperCase().replace(/[^A-Z0-9]/g,'');if(olCodeOk(el.value))olJoin(el.value)}
{const _o=renders.ol;renders.ol=function(){
  const b=$('#olBox');if(!b)return _o.apply(this,arguments);
  if(OL.role==='member'||(OL.role==='host'&&OL.busy))return _o.apply(this,arguments);
  if(OL.role!=='host'){
    const rs=olxResume();
    b.innerHTML=`<div class="olsec" style="padding:22px 10px 8px"><div class="big">🌐</div><b>Chacun joue sur son téléphone</b>
      <div class="hint center">Wi-Fi ou 4G, chacun chez soi ou tous ensemble. iPhone compris, sans rien installer.</div></div>
      <button class="btn cy olxbig" onclick="olCreate()">➕ Créer une partie</button>
      ${rs?`<button class="btn vi" onclick="olJoin('${rs}')">↩️ Reprendre la partie ${rs}</button>`:''}
      <div class="sec"><h4>Rejoindre une partie</h4>
        <div class="hint" style="margin:0 0 8px">Scanne le QR de l'hôte avec l'appareil photo, ou tape son code :</div>
        <input class="f" id="olJoinIn" maxlength="6" autocomplete="off" autocapitalize="characters" placeholder="Code (ex : KPRTW1)" oninput="olxJoinIn(this)" style="text-transform:uppercase;letter-spacing:3px;font-weight:900;text-align:center">
        <button class="btn vi" onclick="olJoin($('#olJoinIn').value)">📲 Rejoindre</button></div>`;return}
  const link=olLink(),qr=qrUrl(link),ms=Object.entries(OL.mem).filter(([,m])=>m.pid),nOn=ms.filter(([,m])=>m.on).length;
  b.innerHTML=`<div class="sec" style="text-align:center"><h4 style="justify-content:center">Scannez pour rejoindre</h4>
    ${qr?`<img class="olqr" src="${qr}" alt="QR" style="width:230px;height:230px">`:''}
    <div class="hint center" style="margin:0">ou tapez le code dans l'appli (🌐 En ligne → Rejoindre)</div><div class="olcode">${esc(OL.code)}</div>
    <button class="btn cy" onclick="olShare()">📤 Inviter (WhatsApp, SMS…)</button>
    <div class="hint center">${OL.up?'🟢 Relais connecté':'🟠 Reconnexion au relais…'}</div></div>
  <div class="sec"><h4>Connectés (${nOn})</h4>${ms.length?ms.map(([mid,m])=>{const p=playerById(m.pid);return `<div class="olm"><span class="oldot ${m.on?'on':''}"></span>${p?av(p,34):''}<div class="nm">${esc(p?p.name:m.name)}${OL.holder===mid?' <span class="st">· 📲 a la main</span>':''}</div><button class="iconb" onclick="olKick('${mid}')">✕</button></div>`}).join(''):'<div class="hint" style="margin:0">Personne pour l\'instant… Montre le QR ou envoie le lien !</div>'}</div>
  <button class="btn" onclick="stack=['home'];show('home')">🎮 Choisir un jeu</button>
  <div class="sec"><h4>Moi, sur ce téléphone, c'est…</h4><div class="chips">${players.map(p=>`<button class="chip ${OL.me===p.id?'on':''}" onclick="olSetMe('${p.id}')">${av(p,28)}${esc(p.name)}</button>`).join('')||'<span class="hint">Ajoute-toi dans Joueurs.</span>'}</div>
    <div class="hint">Chaque joueur connecté reçoit son mot, vote et dessine sur SON téléphone. Toi, et ceux qui ne sont pas connectés, jouez sur celui-ci.</div></div>
  <button class="btn ghost small" onclick="confirmBox('Fermer le salon ? Les autres seront déconnectés.','Fermer',olClose)">⏹ Fermer le salon</button>`}}

/* ================================================================ RESTER CONNECTÉ EN CHANGEANT D'APPLI */
/* service Android au premier plan tant qu'on est dans un salon (l'hôte surtout : c'est lui qui fait tourner le jeu) */
{let ka=false;setInterval(()=>{const on=!!OL.role;if(on===ka)return;ka=on;try{if(window.SV&&SV.keepAlive)SV.keepAlive(on)}catch(e){}},1500)}

/* ================================================================ NOTES DE MISE À JOUR */
if(typeof PATCH!=='undefined'){let e=PATCH.find(p=>p[0]==='1.35');if(!e){e=['1.35','19 décembre 2026',[]];PATCH.unshift(e)}
  e[1]='19 décembre 2026';e[2].push("🌐 En ligne : chacun joue sur SON téléphone (iPhone compris). Dans L'Imposteur, L'Infiltré, L'Imposteur sur 10 et L'Imposteur dessin, le mot ou le rôle arrive en même temps chez tous : plus besoin de se passer un téléphone.",
    "🗳️ Vote de tous, en même temps, sur son téléphone. On peut changer d'avis tant que tout le monde n'a pas validé, les votes sont révélés d'un coup. Attention : en cas d'égalité, les imposteurs gagnent !",
    "🎨 Imposteur dessin : tu dessines ton trait sur ton téléphone et les autres le voient apparaître en direct sur le leur.",
    "⚡ Créer une partie en un tap, scanner le QR pour rejoindre, ou taper le code en secours. Bouton « Reprendre la partie » si l'appli s'est fermée.",
    "📶 Changer d'appli ne déconnecte plus : une notification « Salon en ligne » garde la connexion.");
  try{const vn=v=>String(v).split('.').map(Number);PATCH.sort((a,b)=>{const x=vn(a[0]),y=vn(b[0]);for(let i=0;i<Math.max(x.length,y.length);i++){const d=(y[i]||0)-(x[i]||0);if(d)return d}return 0})}catch(err){}}