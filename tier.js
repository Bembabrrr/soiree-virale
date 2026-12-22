/* ==================== Soirée Virale : TIER LIST ====================
   Chaque manche : une sous-catégorie, quelques éléments tirés au hasard. Chacun (ou chaque équipe) les range en secret dans
   les paliers S / A / B / C / D (on touche un élément, puis le palier). Ensuite toutes les tier lists s'affichent (télé aussi)
   et chacun vote en secret pour la MEILLEURE ou la PIRE (au choix, ou tiré au sort à chaque manche).
   Points : meilleure = +2 pour la liste la plus votée ; pire = +1 pour tout le monde sauf la liste la plus votée.
   Bonus d'affichage : la tier list du groupe (moyenne de tous). Données : tier_data.js. Chargé APRÈS index.html. */
document.querySelector('style').insertAdjacentText('beforeend',`
.g-tier{background:linear-gradient(135deg,#ff4d6d,#ffd93d 45%,#4dabf7);box-shadow:0 12px 34px #ff4d6d45}
.trow{display:flex;align-items:stretch;gap:6px;margin:5px 0}
.tlab{flex:0 0 40px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:22px;color:#111}
.tits{flex:1;min-height:42px;display:flex;flex-wrap:wrap;gap:5px;align-items:center;background:var(--card);border-radius:12px;padding:5px}
.tchip{border:2px solid transparent;border-radius:10px;background:var(--card2);color:#fff;font-weight:800;font-size:13.5px;padding:6px 9px;line-height:1.15;text-align:left}
.tchip.on{border-color:var(--cy);background:#25f4ee30;box-shadow:0 0 12px #25f4ee66}
.tpool{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0;padding:10px;border-radius:16px;border:2px dashed #ffffff30;min-height:52px}
.tsel{position:sticky;bottom:8px;z-index:5;margin:10px 0;padding:10px;border-radius:18px;background:#14142bee;border:2px solid var(--cy);text-align:center;backdrop-filter:blur(6px)}
.tsel b{display:block;font-size:17px;margin-bottom:8px}
.tsel .tb{display:flex;gap:6px}.tsel .tb button{flex:1;border:none;border-radius:12px;font-weight:900;font-size:21px;padding:10px 0;color:#111}
.tmini{margin:12px 0;padding:10px;border-radius:18px;background:var(--card)}
.tmini .th{display:flex;align-items:center;gap:8px;font-weight:900;margin-bottom:6px}
.tmini .trow{margin:3px 0}.tmini .tlab{flex-basis:28px;font-size:16px;border-radius:8px}.tmini .tits{min-height:30px;padding:3px 5px;font-size:12.5px;font-weight:700;gap:3px 8px}
.tmini .tits span{white-space:nowrap}
.tmini.win{border:2px solid #ffd93d;box-shadow:0 0 18px #ffd93d55}
`);
const TIERS=[['S','#ff4d6d'],['A','#ff9f43'],['B','#ffd93d'],['C','#6bd968'],['D','#4dabf7']];
const TIER_PTS={S:5,A:4,B:3,C:2,D:1};
const tierNA=()=>typeof NA!=='undefined'&&!!NA&&!!NA.on;
function tierDB(){if(tierDB.c)return tierDB.c;const o={};
  Object.keys(TIER_RAW).forEach(s=>{o[s]=[...new Set(TIER_RAW[s].trim().split('\n').map(x=>x.trim()).filter(Boolean))]});return tierDB.c=o}
function tierItems(){const db=tierDB(),na=tierNA();
  return TIER_SUBS.filter(s=>!(na&&s[1]==='ani')&&db[s[0]]&&db[s[0]].length).map(([id,p,e,name])=>({id,p,emoji:e,name,n:db[id].length}))}
function tierInit(c){const d={tN:8,tR:3,tVote:'best',tTime:0};Object.keys(d).forEach(k=>{if(c[k]===undefined)c[k]=d[k]});selFix(c,'tCats',tierItems())}
function tierExtra(c){tierInit(c);const items=tierItems();
  return `<div class="sec"><h4>Éléments à ranger</h4>${nxSeg('tN',[[6,'6'],[8,'8'],[10,'10'],[12,'12']])}</div>
  <div class="sec"><h4>Nombre de manches</h4>${nxSeg('tR',[[1,'1'],[2,'2'],[3,'3'],[5,'5']])}</div>
  <div class="sec"><h4>Le vote final</h4>${nxSeg('tVote',[['best','🏆 La meilleure'],['worst','💩 La pire'],['rand','🎲 Au hasard']])}
    <div class="hint">${c.tVote==='best'?'Chacun vote en secret pour la meilleure tier list (pas la sienne) : +2 pour la plus votée.':c.tVote==='worst'?'Chacun vote en secret pour la pire tier list : tout le monde gagne +1 sauf la plus votée.':'À chaque manche, l\'appli tire au sort : meilleure ou pire.'}</div></div>
  <div class="sec"><h4>Temps pour ranger</h4>${nxSeg('tTime',[[0,'Libre'],[60,'1 min'],[120,'2 min']])}<div class="hint">Quand le temps est écoulé, ce qui n'est pas rangé tombe en C.</div></div>
  <div class="sec"><h4>Thèmes (${selTot(c,'tCats',items)} éléments)</h4>${catTree('tier',items,{tree:TIER_TREE,path:i=>[i.p,'x'],sel:()=>nc('tier').tCats,set:a=>{nc('tier').tCats=a},min1:1,rr:()=>renders.nxSetup(),chip:i=>chipA('tCats',i)})}</div>`}

/* ---------------------------------------------------------------- partie */
function tierStart(){const c=nc('tier');tierInit(c);
  Object.assign(X,{N:c.tN,R:c.tR,time:c.tTime,cats:c.tCats.slice(),vmode:c.tVote,r:0,tot:{},used:[]});tierRound()}
function tierRound(){
  X.r++;const db=tierDB(),sid=bagPick('tier',X.cats.filter(id=>db[id]),id=>id),sub=TIER_SUBS.find(s=>s[0]===sid);
  X.sub={id:sid,e:sub[2],name:sub[3]};X.items=shuffle(db[sid]).slice(0,Math.min(X.N,db[sid].length));
  X.vm=X.vmode==='rand'?(Math.random()<.5?'best':'worst'):X.vmode;
  X.L={};X.w=0;X.pl={};X.sel=null;X.votes={};X.vi=0;X.rp={};X.phase='tpass'}
const tlName=id=>esc(playerById(id).name);
const tierCount=()=>Object.keys(X.pl).length;
function tierBegin(){X.pl={};X.sel=null;X.phase='tplay';sfx.tap();renderNx();if(X.time)nxTimer(X.time,tierAuto)}
function tierSel(i){X.sel=X.sel===i?null:i;sfx.tap();renderNx()}
function tierPut(t){if(X.sel==null)return;X.pl[X.sel]=t;X.sel=null;sfx.tap();vibe(15);renderNx()}
function tierOut(){if(X.sel==null)return;delete X.pl[X.sel];X.sel=null;sfx.tap();renderNx()}
function tierReset(){X.pl={};X.sel=null;sfx.tap();renderNx()}
function tierAuto(){if(!X||X.g!=='tier'||X.phase!=='tplay')return;X.items.forEach((_,i)=>{if(!X.pl[i])X.pl[i]='C'});toast('⏰ Temps écoulé !');tierDone()}
function tierDone(){nxStop();if(tierCount()<X.items.length)return;X.L[X.ids[X.w]]=Object.assign({},X.pl);X.w++;sfx.ok();
  if(X.w<X.ids.length)X.phase='tpass';else{X.phase='tcomp';sfx.win()}renderNx()}
/* une tier list en petit : paliers et éléments */
function tierMini(id,win,extra){const L=X.L[id]||{};
  return `<div class="tmini ${win?'win':''}"><div class="th">${av(playerById(id),30)}<span>${tlName(id)}</span>${win?'<span>👑</span>':''}${extra||''}</div>
  ${TIERS.map(([t,col])=>`<div class="trow"><div class="tlab" style="background:${col}">${t}</div><div class="tits">${X.items.map((n,i)=>L[i]===t?`<span>${esc(n)}</span>`:'').join('')}</div></div>`).join('')}</div>`}
function tierVoteGo(){X.vi=0;X.votes={};X.phase='tvpass';sfx.tap();renderNx()}
function tierVote(target){X.votes[X.ids[X.vi]]=target;X.vi++;sfx.ok();vibe(20);
  if(X.vi<X.ids.length){X.phase='tvpass';renderNx();return}tierScore()}
function tierGive(id,g){if(!g)return;addPts(id,g);X.rp[id]=(X.rp[id]||0)+g;X.tot[id]=(X.tot[id]||0)+g}
function tierScore(){X.cnt={};X.ids.forEach(id=>X.cnt[id]=0);Object.values(X.votes).forEach(t=>{if(X.cnt[t]!==undefined)X.cnt[t]++});
  const mx=Math.max(...Object.values(X.cnt));X.top=mx>0?X.ids.filter(id=>X.cnt[id]===mx):[];
  if(X.vm==='best')X.top.forEach(id=>tierGive(id,2));else if(X.top.length&&X.top.length<X.ids.length)X.ids.forEach(id=>{if(!X.top.includes(id))tierGive(id,1)});
  /* tier list du groupe : moyenne des paliers */
  X.grp=X.items.map((n,i)=>{const v=X.ids.map(id=>TIER_PTS[(X.L[id]||{})[i]]||0).filter(Boolean),a=v.reduce((s,x)=>s+x,0)/(v.length||1);
    return {n,a,t:a>=4.5?'S':a>=3.5?'A':a>=2.5?'B':a>=1.5?'C':'D'}});
  X.phase='tres';X.top.length?sfx.win():sfx.tap();renderNx()}
function tierNext(){sfx.tap();if(X.r>=X.R){X.phase='tend';sfx.win()}else tierRound();renderNx()}
const tierHead=()=>`<div class="hint center" style="margin:0">Manche ${X.r}/${X.R}</div><div class="banner" style="font-size:21px">${esc(X.sub.e)} ${esc(X.sub.name)}</div>`;
const tierQ=()=>X.vm==='best'?'🏆 la MEILLEURE':'💩 la PIRE';

function tierRender(b){
  if(X.phase==='tpass'){const id=X.ids[X.w];
    b.innerHTML=`${passScr(id,'Tier list '+(X.w+1)+'/'+X.ids.length,"tierBegin()",'Tu ranges en secret, les autres ne regardent pas 🙈')}${tmMembers(id,'')?`<div class="hint center">${tmMembers(id,'')}</div>`:''}${tierHead()}`;return}
  if(X.phase==='tplay'){const id=X.ids[X.w],n=X.items.length,done=tierCount()===n;
    const chip=i=>`<button class="tchip ${X.sel===i?'on':''}" onclick="tierSel(${i})">${esc(X.items[i])}</button>`;
    const pool=X.items.map((_,i)=>i).filter(i=>!X.pl[i]);
    b.innerHTML=`${topBar(tlName(id),av(playerById(id),40))}${tierHead()}
      ${X.time?`<div class="timer" id="nxtm">${tfmt(X.left)}</div>`:''}
      <div class="hint center" style="margin:0 0 6px">Touche un élément, puis son palier. S = le top, D = le pire. (${tierCount()}/${n})</div>
      ${TIERS.map(([t,col])=>`<div class="trow"><div class="tlab" style="background:${col}">${t}</div><div class="tits">${X.items.map((_,i)=>X.pl[i]===t?chip(i):'').join('')}</div></div>`).join('')}
      <div class="tpool">${pool.map(chip).join('')||'<span class="hint" style="margin:0">Tout est rangé 👌</span>'}</div>
      ${X.sel!=null?`<div class="tsel"><b>${esc(X.items[X.sel])}</b><div class="tb">${TIERS.map(([t,col])=>`<button style="background:${col}" onclick="tierPut('${t}')">${t}</button>`).join('')}</div>${X.pl[X.sel]?'<button class="btn ghost small" style="margin-top:8px" onclick="tierOut()">↩️ Le remettre en bas</button>':''}</div>`:''}
      <button class="btn" ${done?'':'disabled'} onclick="tierDone()">✅ Valider ma tier list</button>
      <button class="btn ghost small" onclick="tierReset()">🗑️ Tout remettre en bas</button>`;return}
  if(X.phase==='tcomp'){
    b.innerHTML=`${topBar('📊 Les tier lists')}${tierHead()}${X.ids.map(id=>tierMini(id)).join('')}
      <div class="hint center">Comparez, défendez-vous… puis vote en secret pour ${tierQ()} tier list.</div>
      <button class="btn" onclick="tierVoteGo()">🗳️ Passer au vote</button>`;return}
  if(X.phase==='tvpass'){
    b.innerHTML=`<div class="prog">${X.ids.map((_,k)=>`<i class="${k<X.vi?'d':k===X.vi?'c':''}"></i>`).join('')}</div>`+passScr(X.ids[X.vi],'Vote '+(X.vi+1)+'/'+X.ids.length,"X.phase='tvote';sfx.tap();renderNx()");return}
  if(X.phase==='tvote'){const me=X.ids[X.vi];
    b.innerHTML=`${topBar(tlName(me)+' vote',av(playerById(me),40))}<div class="bigq" style="font-size:21px">Laquelle est ${tierQ()} tier list ?</div><div class="hint center">Pas la tienne 😏 · ${esc(X.sub.e)} ${esc(X.sub.name)}</div>
      ${X.ids.filter(id=>id!==me).map(id=>tierMini(id,false,`<button class="btn cy small" style="width:auto;margin:0 0 0 auto" onclick="tierVote('${id}')">👉 Voter</button>`)).join('')}`;return}
  if(X.phase==='tres'){const ids=Object.keys(X.rp);
    b.innerHTML=`${topBar('📊 Résultat')}${tierHead()}
      <div class="banner">${X.top.length?(X.vm==='best'?'🏆 Meilleure tier list : ':'💩 Pire tier list : ')+X.top.map(tlName).join(' & '):'🤷 Aucun vote'}</div>
      ${X.ids.slice().sort((a,c)=>X.cnt[c]-X.cnt[a]).map(id=>tierMini(id,X.top.includes(id),`<span class="hint" style="margin:0 0 0 auto">${X.cnt[id]} vote${X.cnt[id]>1?'s':''}</span>`)).join('')}
      <div class="tmini"><div class="th">🌍 La tier list du groupe</div>${TIERS.map(([t,col])=>`<div class="trow"><div class="tlab" style="background:${col}">${t}</div><div class="tits">${X.grp.filter(g=>g.t===t).map(g=>`<span>${esc(g.n)}</span>`).join('')}</div></div>`).join('')}</div>
      ${ids.map(id=>`<div class="res">${av(playerById(id),40)}<div class="rt"><b>${tlName(id)}</b></div><div class="pts">+${X.rp[id]}</div></div>`).join('')}
      <button class="btn" onclick="tierNext()">${X.r>=X.R?'🏁 Voir le classement':'➡️ Manche suivante'}</button>`;return}
  if(X.phase==='tend'){const list=X.ids.slice().sort((a,c)=>(X.tot[c]||0)-(X.tot[a]||0)),top=X.tot[list[0]]||0,win=list.filter(id=>(X.tot[id]||0)===top);
    b.innerHTML=`${topBar('🏁 Classement')}<div class="banner">${!top?'🤷 Personne n\'a marqué !':win.length>1?'🤝 Égalité !':'🏆 Maître des tier lists : '+tlName(win[0])+' !'}</div>
      ${list.map((id,k)=>{const v=X.tot[id]||0;return `<div class="res" style="animation-delay:${k*.07}s">${av(playerById(id),44)}<div class="rt"><b>${top&&v===top?'🏆 ':''}${tlName(id)}</b>${tmMembers(id,'')?`<span class="hint" style="margin:0">${tmMembers(id,'')}</span>`:''}</div><div class="pts">${v} pt${v>1?'s':''}</div></div>`}).join('')}
      ${nxEndBtns('🔁 Nouvelle partie','tierStart();renderNx()')}`}
}

/* ---------------------------------------------------------------- branchements */
NX.tier={t:'Tier List',e:'📊',min:3,free:1,ok:()=>false};
NX_RULES.tier=`1. Un thème s'affiche (ex : <b>Fast-foods</b>) avec quelques éléments tirés au hasard.<br>2. Chacun les range <b>en secret</b> dans les paliers <b>S, A, B, C, D</b> (S = le top, D = le pire) : on touche un élément, puis son palier.<br>3. On affiche toutes les tier lists, on se chambre, on se défend.<br>4. Chacun vote en secret pour <b>la meilleure</b> ou <b>la pire</b> tier list (réglable, ou tiré au sort), jamais la sienne.<br><b>Points</b> : meilleure = +2 pour la plus votée. Pire = +1 pour tout le monde sauf la plus votée. À la fin de chaque manche, l'appli montre aussi la tier list du groupe.`;
GAME_INFO.tier=[3,'~15 min'];
TM_GAMES.push('tier');
TV_PUB.tier=['tcomp','tres','tend'];TV_REV.tier=['tres','tend'];
Object.assign(TV_MSG,{'tier:tpass':'Le téléphone passe au suivant…','tier:tplay':'Chacun range sa tier list en secret…','tier:tvpass':'Vote secret en cours…','tier:tvote':'Vote secret en cours…'});
VIDS.m_tier=['m_tier','anim','Tier List expliquée en vidéo'];
{const _x8=nxExtra8;nxExtra8=function(c){return NG==='tier'?tierExtra(c):_x8.apply(this,arguments)}}
{const _tms=tmSec;tmSec=function(c){const h=_tms.apply(this,arguments);return NG==='tier'&&c.tm?h.replace(/<\/div>$/,`<div class="hint">Chaque équipe range ensemble une seule tier list et a une seule voix.</div></div>`):h}}
{const _rn=renderNx;renderNx=function(){if(X&&X.g==='tier'){tierRender($('#nxBox'));return}return _rn.apply(this,arguments)}}
{const _ns=nxStart;nxStart=function(){if(NG!=='tier')return _ns.apply(this,arguments);
  const c=nc(),ids=players.filter(p=>c.sel.includes(p.id)).map(p=>p.id),min=c.tm?2:3;
  if(ids.length<min){toast(`Il faut au moins ${min} joueurs`);return}
  if(c.tm&&!tmOk(c)){toast('Équipes incomplètes');return}
  nxStop();X={g:'tier',ids:shuffle(ids),gain:{}};if(c.tm)tmBuild(c);tierStart();
  if(stack[stack.length-1]!=='nx'){stack.push('nx');show('nx')}else renderNx()}}
if(typeof NA_TXT!=='undefined')NA_TXT.tier=["Range les fast-foods du S au D, puis vote pour la meilleure tier list."];
{const ref=document.querySelector('#home .gcard[data-cat="amb"]');if(ref)ref.insertAdjacentHTML('beforebegin',
  `<button data-cat="amb" class="gcard g-tier" onclick="nxOpen('tier')"><span class="badge">NOUVEAU</span><div class="ge">📊</div><div><h3>Tier List</h3><p>Range des éléments de S à D, compare avec les autres, puis vote pour la meilleure (ou la pire) tier list.</p></div></button>`)}
if(typeof PATCH!=='undefined'){let e=PATCH.find(p=>p[0]==='1.51');if(!e){e=['1.51','22 décembre 2026',[]];PATCH.unshift(e)}
  e[2].push("📊 Nouveau jeu : Tier List ! Chacun range les mêmes éléments de S à D (animés, rap, foot, jeux vidéo, bouffe, films, vie de tous les jours), puis vote pour la meilleure ou la pire tier list. Équipes et télé.")}
if(typeof renders!=='undefined'&&renders.home)renders.home();
