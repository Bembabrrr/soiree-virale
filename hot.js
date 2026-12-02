/* ==================== Soirée Virale : HOT TAKE ====================
   D'après les photos TikTok @jessogunlade (#hottakes) : chacun se lève devant la télé et défend un avis tranché.
   - Mode 'def' : un orateur (ou une équipe) défend la take avec chrono, les autres votent convaincu ou non (+1 par convaincu, +2 si majorité).
   - Mode 'pc' : vote secret Pour/Contre, la minorité se défend, puis la majorité peut changer d'avis (+1 par converti à chaque membre de la minorité).
   Les joueurs peuvent écrire des takes anonymes avant la partie (gardées dans sv_hotmine). Données : hot_data.js.
   Chargé APRÈS index.html : réutilise ses fonctions. */
document.querySelector('style').insertAdjacentText('beforeend',`
.g-hot{background:linear-gradient(135deg,#ff8a00,#ff2d55 50%,#5b0a2b);box-shadow:0 12px 34px #ff2d5545}
.hotcard{margin:14px 0;padding:24px 18px;border-radius:24px;border:2px solid #ff6a3d88;background:linear-gradient(160deg,#2a0f14,var(--card));text-align:center;font-size:27px;font-weight:900;line-height:1.22;box-shadow:0 0 30px #ff2d5533}
.hotcard small{display:block;font-size:13px;letter-spacing:.14em;color:#ff9a5a;margin-bottom:10px}
.hotpos{text-align:center;font-weight:900;font-size:30px;margin:4px 0}
.hotbars{display:flex;gap:10px;margin:12px 0}.hotbars>div{flex:1;border-radius:18px;background:var(--card);padding:10px 6px;text-align:center;font-weight:900}
.hotbars b{display:block;font-size:44px;line-height:1.1}.hotbars .nm{font-size:13px;color:var(--mu);font-weight:700}
.hotv{display:flex;align-items:center;gap:10px;margin:8px 0}.hotv .nm{flex:1;font-weight:800}.hotv button{border-radius:14px;border:2px solid #ffffff2a;background:var(--card);color:inherit;font-size:22px;padding:8px 14px}
.hotv button.on{border-color:var(--cy);background:#25f4ee30}
`);
const HOT_SUBS=[['h_food','fun','🍕','Bouffe'],['h_life','fun','😂','Vie quotidienne'],['h_couple','love','❤️','Couple'],['h_friend','love','🤝','Amitié & famille'],
  ['h_anime','pop','🎌','Animés'],['h_foot','pop','⚽','Foot & sport'],['h_rap','pop','🎤','Rap & musique'],['h_jv','pop','🎮','Jeux vidéo'],
  ['h_net','soc','📱','Réseaux & écrans'],['h_work','soc','💼','Travail, école, argent'],['h_hf','soc','⚖️','Hommes / femmes']];
const HOT_TREE=[['fun','😂 Drôles & bouffe',CT1],['love','❤️ Couple & amitié',CT1],['pop','🔥 Animés, foot, rap, jeux',CT1],['soc','🌶️ Société qui pique',CT1]];
const hotNA=()=>typeof NA!=='undefined'&&!!NA&&!!NA.on;
function hotDB(){const L=[];Object.keys(HOT_RAW).forEach(s=>HOT_RAW[s].trim().split('\n').forEach(t=>L.push({s,t:t.trim()})));
  store.get('sv_hotmine',[]).forEach(t=>L.push({s:'mine',t}));return L}
function hotItems(){const db=hotDB(),na=hotNA();
  return HOT_SUBS.filter(s=>!(na&&s[0]==='h_anime')).map(([id,p,e,name])=>({id,p,emoji:e,name,n:db.filter(x=>x.s===id).length}))
    .concat([{id:'mine',p:'mine',emoji:'✍️',name:'Vos takes',n:db.filter(x=>x.s==='mine').length}]).filter(i=>i.n)}

/* ---------------------------------------------------------------- réglages */
function hotExtra(c){const d={hotMode:'def',hotPos:'own',hotTime:60,hotVote:'hand',hotTours:1,hotN:8,hotWrite:0};Object.keys(d).forEach(k=>{if(c[k]===undefined)c[k]=d[k]});
  const items=hotItems();selFix(c,'hotCats',items);const def=c.hotMode==='def';
  return `<div class="sec"><h4>Comment on joue ?</h4>${nxSeg('hotMode',[['def','🎤 Défends-la'],['pc','⚔️ Pour / Contre']])}
    <div class="hint">${def?"Chacun son tour, on se lève et on défend une hot take. Les autres votent : convaincus ou pas ?":"Tout le monde vote en secret. La minorité se défend, puis la majorité peut changer d'avis."}</div></div>
  ${def?`<div class="sec"><h4>Le camp de l'orateur</h4>${nxSeg('hotPos',[['own','👍 Défendre la take'],['rand','🎲 Pour ou contre tiré au sort']])}</div>`:''}
  <div class="sec"><h4>Temps de parole</h4>${nxSeg('hotTime',[[30,'30 s'],[60,'1 min'],[90,'1 min 30'],[0,'Libre']])}</div>
  ${def?`<div class="sec"><h4>Vote du public</h4>${nxSeg('hotVote',[['hand','✋ À main levée'],['secret','🤫 Secret']])}<div class="hint">${c.hotVote==='hand'?'Un seul écran : on coche qui est convaincu.':'Le téléphone passe de main en main.'}</div></div>
    <div class="sec"><h4>Passages par ${c.tm?'équipe':'joueur'}</h4>${nxSeg('hotTours',[[1,'1'],[2,'2'],[3,'3']])}</div>`
  :`<div class="sec"><h4>Nombre de takes</h4>${nxSeg('hotN',[[5,'5'],[8,'8'],[12,'12'],[20,'20']])}</div>`}
  <div class="sec"><h4>✍️ Takes écrites par les joueurs</h4>${nxSeg('hotWrite',[[0,'Aucune'],[1,'1 chacun'],[2,'2'],[3,'3']])}
    <div class="hint">${c.hotWrite?"Avant de jouer, chacun écrit en secret. Elles tombent en premier, anonymes, et restent dans « Vos takes ».":"L'appli tire toutes les takes."}</div></div>
  <div class="sec"><h4>Thèmes (${selTot(c,'hotCats',items)} takes)</h4>${catTree('hot',items,{tree:HOT_TREE,mineLabel:'✍️ Vos takes',path:treePath,sel:()=>nc('hot').hotCats,set:a=>{nc('hot').hotCats=a},min1:1,rr:()=>renders.nxSetup(),chip:i=>chipA('hotCats',i)})}
    <div class="row"><button class="btn ghost small" onclick="hotDel()">🗑️ Gérer « Vos takes »</button></div></div>`}
function hotDel(i){const m=store.get('sv_hotmine',[]);if(i!==undefined){m.splice(i,1);store.set('sv_hotmine',m)}
  openModal(`<h3>🗑️ Vos takes</h3>${m.length?'<p>Touche une take pour la supprimer.</p>'+m.map((t,k)=>`<button class="btn ghost small" style="margin:4px 0" onclick="hotDel(${k})">✕ ${esc(t)}</button>`).join(''):'<p>Aucune take enregistrée.</p>'}<button class="btn" onclick="closeModal();renders.nxSetup()">OK</button>`)}

/* ---------------------------------------------------------------- partie */
function hotStart(){const c=nc('hot');
  Object.assign(X,{mode:c.hotMode,pos:c.hotPos,time:c.hotTime,vm:c.hotVote,tours:c.hotTours,wn:c.hotWrite,cats:c.hotCats.slice(),r:0,tot:{},used:[],own:[]});
  X.R=X.mode==='def'?X.ids.length*X.tours:c.hotN;
  if(X.wn){X.w=0;X.phase='hwpass'}else hotRound()}
function hotWrite(){const l=[];for(let k=0;k<X.wn;k++){const v=($('#hotW'+k).value||'').trim();if(v)l.push(v)}
  if(!l.length){toast('Écris au moins une take');return}
  l.forEach(t=>X.own.push({t,by:X.ids[X.w]}));
  const m=store.get('sv_hotmine',[]);store.set('sv_hotmine',l.filter(t=>!m.includes(t)).concat(m).slice(0,300));
  sfx.ok();X.w++;if(X.w>=X.ids.length){X.own=shuffle(X.own);hotRound()}else X.phase='hwpass';renderNx()}
function hotDraw(spk){
  const k=X.own.findIndex(o=>o.by!==spk);if(k>=0)return X.own.splice(k,1)[0];
  if(X.own.length&&!spk)return X.own.shift();
  const db=hotDB(),na=hotNA(),ok=x=>!(na&&x.s==='h_anime');let p=db.filter(x=>X.cats.includes(x.s)&&ok(x));if(!p.length)p=db.filter(ok);
  const free=p.filter(x=>!X.used.includes(x.t));if(free.length)p=free;
  const it=bagPick('hot',p,x=>x.t);X.used.push(it.t);return {t:it.t}}
function hotRound(){X.r++;X.spk=X.mode==='def'?X.ids[(X.r-1)%X.ids.length]:null;X.T=hotDraw(X.spk);X.side=X.mode==='def'&&X.pos==='rand'?(Math.random()<.5?'CONTRE':'POUR'):'POUR';
  X.v={};X.v2={};X.vi=0;X.rp={};X.phase='htake'}
function hotOther(){X.T=hotDraw(X.spk);sfx.tap();toast('🔄 Autre take');renderNx()}
function hotTalk(){X.phase='htalk';X.timeup=false;sfx.tap();renderNx();if(X.time)nxTimer(X.time,()=>{X.timeup=true;renderNx()})}
const hotVoters=()=>X.mode==='def'?X.ids.filter(id=>id!==X.spk):X.ids;
function hotEndTalk(){nxStop();sfx.tap();
  if(X.mode==='pc'){X.v2={};X.phase='hchg'}else{X.vi=0;X.phase=X.vm==='secret'?'hvpass':'hvhand'}renderNx()}
function hotAsk(){nxStop();sfx.tap();X.vi=0;X.v={};X.phase='hvpass';renderNx()}
function hotVote(val){X.v[hotVoters()[X.vi]]=val;X.vi++;sfx.tap();
  if(X.vi<hotVoters().length)X.phase='hvpass';else if(X.mode==='pc')hotSplit();else{hotScore();return}renderNx()}
function hotSplit(){const yes=X.ids.filter(id=>X.v[id]),no=X.ids.filter(id=>!X.v[id]);X.yes=yes;X.no=no;
  X.min=!yes.length||!no.length||yes.length===no.length?null:yes.length<no.length?yes:no;X.phase='hsplit';sfx.win()}
function hotGive(id,g){if(!g)return;addPts(id,g);X.rp[id]=(X.rp[id]||0)+g;X.tot[id]=(X.tot[id]||0)+g}
function hotScore(){nxStop();X.rp={};
  if(X.mode==='def'){const v=hotVoters(),n=v.filter(id=>X.v[id]).length;X.conv=n;X.maj=n*2>v.length;hotGive(X.spk,n+(X.maj?2:0))}
  else{const maj=X.min?X.ids.filter(id=>!X.min.includes(id)):[];X.conv=maj.filter(id=>X.v2[id]).length;if(X.min)X.min.forEach(id=>hotGive(id,X.conv))}
  X.phase='hres';Object.keys(X.rp).length?(sfx.win(),vibe([60,40,60])):sfx.bad();renderNx()}
function hotTog(k,id,val){X[k][id]=val;sfx.tap();renderNx()}
function hotNext(){sfx.tap();if(X.r>=X.R){X.phase='hend';sfx.win()}else hotRound();renderNx()}
const hotName=id=>esc(playerById(id).name);
const hotCard=()=>`<div class="hotcard"><small>🔥 HOT TAKE${X.T.by?' · ÉCRITE PAR UN JOUEUR':''}</small>${esc(X.T.t)}</div>`;
const hotRows=(ids,k,a,b)=>ids.map(id=>{const p=playerById(id);return `<div class="hotv">${av(p,40)}<span class="nm">${esc(p.name)}</span>
  <button class="${X[k][id]===true?'on':''}" onclick="hotTog('${k}','${id}',true)">${a}</button><button class="${X[k][id]===false?'on':''}" onclick="hotTog('${k}','${id}',false)">${b}</button></div>`}).join('');
function hotRender(b){
  const def=X.mode==='def',s=def&&X.spk?playerById(X.spk):null,tag=`<div class="hint center" style="margin:0">Take ${X.r}/${X.R}</div>`;
  if(X.phase==='hwpass'){const p=playerById(X.ids[X.w]);
    b.innerHTML=`${topBar('✍️ Vos takes')}<div class="pass"><div class="lbl">Passe le téléphone à</div>${av(p,120)}<div class="who">${esc(p.name)}</div><div class="hint center">Écris en secret, les autres ne regardent pas 🙈</div></div>
      <button class="btn cy" onclick="X.phase='hwrite';sfx.tap();renderNx()">C'est moi ✍️</button>`;return}
  if(X.phase==='hwrite'){
    b.innerHTML=`${topBar(hotName(X.ids[X.w]),av(playerById(X.ids[X.w]),40))}<div class="say">🔥 <div><b>Balance tes hot takes</b><span class="hint" style="margin:0">Drôle, tranchée, qui fait débattre. Elle restera anonyme.</span></div></div>
      ${Array.from({length:X.wn},(_,k)=>`<input class="f" id="hotW${k}" maxlength="140" autocomplete="off" placeholder="${k?'Une autre (facultatif)':'Ex : Le petit-déjeuner ne sert à rien.'}">`).join('')}
      <button class="btn" onclick="hotWrite()">✅ Valider</button>`;return}
  if(X.phase==='htake'){
    b.innerHTML=`${topBar('🔥 Hot Take')}${tag}${def?`<div class="pass" style="min-height:0">${av(s,86)}<div class="who">${esc(s.name)}</div>${tmMembers(X.spk,'')?`<div class="hint center" style="margin:0">${tmMembers(X.spk,'')}</div>`:''}</div>`:''}${hotCard()}
      ${def?`<div class="hotpos">${X.side==='POUR'?'👍 Tu défends : POUR':'👎 Tu défends : CONTRE'}</div><button class="btn" onclick="hotTalk()">🎤 Je me lève, c'est parti</button>`
        :`<div class="hint center">Réfléchissez, puis votez chacun en secret.</div><button class="btn" onclick="hotAsk()">🗳️ Passer au vote secret</button>`}
      <button class="btn ghost small" onclick="hotOther()">🔄 Autre take</button>`;return}
  if(X.phase==='htalk'){const who=def?hotName(X.spk):X.min?X.min.map(hotName).join(', '):'Tout le monde';
    b.innerHTML=`${topBar('🎤 Au micro')}${hotCard()}<div class="hotpos">${who}</div><div class="hint center">${def?'Défend : <b>'+X.side+'</b>':'Défendez votre camp : <b>'+(X.v[X.min[0]]?'POUR':'CONTRE')+'</b>'}</div>
      ${X.time?(X.timeup?'<div class="banner">⏰ Temps écoulé !</div>':`<div class="timer" id="nxtm">${tfmt(X.left||X.time)}</div>`):''}
      <button class="btn" onclick="hotEndTalk()">✅ Terminé, ${def?'on vote':'les autres décident'}</button>`;return}
  if(X.phase==='hvpass'){const p=playerById(hotVoters()[X.vi]);
    b.innerHTML=`${topBar('🗳️ Vote '+(X.vi+1)+'/'+hotVoters().length)}<div class="pass"><div class="lbl">Passe le téléphone à</div>${av(p,120)}<div class="who">${esc(p.name)}</div><div class="hint center">Vote secret 🤫</div></div>
      <button class="btn cy" onclick="X.phase='hvsec';sfx.tap();renderNx()">C'est moi 🗳️</button>`;return}
  if(X.phase==='hvsec'){const id=hotVoters()[X.vi];
    b.innerHTML=`${topBar(hotName(id),av(playerById(id),40))}${hotCard()}${def?`<div class="hint center">${hotName(X.spk)} défendait <b>${X.side}</b></div>`:''}
      <button class="btn" onclick="hotVote(true)">${def?'👍 Convaincu':'👍 POUR'}</button><button class="btn vi" onclick="hotVote(false)">${def?'👎 Pas convaincu':'👎 CONTRE'}</button>`;return}
  if(X.phase==='hvhand'){const v=hotVoters(),done=v.every(id=>X.v[id]!==undefined);
    b.innerHTML=`${topBar('✋ Convaincus ?')}${hotCard()}${hotRows(v,'v','👍','👎')}<button class="btn" ${done?'':'disabled'} onclick="hotScore()">📊 Résultat</button>`;return}
  if(X.phase==='hsplit'){const min=X.min;
    b.innerHTML=`${topBar('📊 Résultat du vote')}${hotCard()}<div class="hotbars"><div>👍 POUR<b>${X.yes.length}</b><span class="nm">${X.yes.map(hotName).join(', ')||'personne'}</span></div><div>👎 CONTRE<b>${X.no.length}</b><span class="nm">${X.no.map(hotName).join(', ')||'personne'}</span></div></div>
      ${min?`<div class="banner">🎤 La minorité se défend : ${min.map(hotName).join(', ')}</div><button class="btn" onclick="hotTalk()">🎤 C'est parti</button>`
        :`<div class="banner">${X.yes.length&&X.no.length?'🤺 Égalité ! Débattez librement.':'🤝 Tout le monde est d\'accord !'}</div><button class="btn" onclick="hotNext()">${X.r>=X.R?'🏁 Voir le classement':'➡️ Take suivante'}</button>`}`;return}
  if(X.phase==='hchg'){const maj=X.ids.filter(id=>!X.min.includes(id)),done=maj.every(id=>X.v2[id]!==undefined);
    b.innerHTML=`${topBar('🔄 Vous changez d\'avis ?')}${hotCard()}<div class="hint center">La majorité répond : convaincu par la minorité, ou je reste sur ma position.</div>${hotRows(maj,'v2','🔄 Je change','✋ Je reste')}<button class="btn" ${done?'':'disabled'} onclick="hotScore()">📊 Résultat</button>`;return}
  if(X.phase==='hres'){const ids=Object.keys(X.rp);
    b.innerHTML=`${topBar('🔥 Take '+X.r+'/'+X.R)}${hotCard()}<div class="banner">${def?(X.maj?'🎉 Salle convaincue ! ':X.conv?'😬 Pas assez convaincant. ':'💀 Personne n\'est convaincu. ')+X.conv+'/'+hotVoters().length:X.conv?'🔄 '+X.conv+' converti'+(X.conv>1?'s':'')+' !':'🧱 Personne n\'a bougé.'}</div>
      ${ids.map(id=>`<div class="res">${av(playerById(id),44)}<div class="rt"><b>${hotName(id)}</b></div><div class="pts">+${X.rp[id]}</div></div>`).join('')}
      ${X.T.by?`<div class="hint center">✍️ Take écrite par <b>${esc((playerById(X.T.by)||{}).name||'?')}</b></div>`:''}
      <button class="btn" onclick="hotNext()">${X.r>=X.R?'🏁 Voir le classement':'➡️ Take suivante'}</button>`;return}
  if(X.phase==='hend'){const list=X.ids.slice().sort((a,b)=>(X.tot[b]||0)-(X.tot[a]||0)),top=X.tot[list[0]]||0,win=list.filter(id=>(X.tot[id]||0)===top);
    b.innerHTML=`${topBar('🏁 Classement')}<div class="banner">${!top?'🧱 Personne n\'a convaincu personne !':win.length>1?'🤝 Égalité !':'🏆 Meilleur orateur : '+hotName(win[0])+' !'}</div>
      ${list.map((id,k)=>{const p=playerById(id),v=X.tot[id]||0;return `<div class="res" style="animation-delay:${k*.07}s">${av(p,44)}<div class="rt"><b>${top&&v===top?'🏆 ':''}${esc(p.name)}</b>${tmMembers(id,'')?`<span class="hint" style="margin:0">${tmMembers(id,'')}</span>`:''}</div><div class="pts">${v} pt${v>1?'s':''}</div></div>`}).join('')}
      ${nxEndBtns('🔁 Nouvelle partie','hotStart();renderNx()')}`}
}

/* ---------------------------------------------------------------- branchements */
NX.hot={t:'Hot Take',e:'🔥',min:3,free:1,ok:()=>false};
NX_RULES.hot=`Une <b>hot take</b> = un avis tranché qui fait réagir, ex : <b>« L'ananas sur la pizza, c'est excellent. »</b><br><br><b>🎤 Défends-la</b> : chacun son tour se lève et défend la take (ou le camp tiré au sort). Le public vote : +1 par personne convaincue, +2 si c'est la majorité.<br><b>⚔️ Pour / Contre</b> : vote secret, la minorité se défend, puis la majorité peut changer d'avis : +1 par converti pour chaque membre de la minorité.<br><br>✍️ Vous pouvez écrire vos propres takes anonymes avant de jouer. Mettez-la sur la télé pour faire une vraie soirée présentation !`;
GAME_INFO.hot=[3,'~15 min'];
TM_GAMES.push('hot');
TV_PUB.hot=['htake','htalk','hvhand','hsplit','hchg','hres','hend'];TV_REV.hot=['hres','hend'];
Object.assign(TV_MSG,{'hot:hwpass':'Chacun écrit sa hot take en secret…','hot:hwrite':'Chacun écrit sa hot take en secret…','hot:hvpass':'Vote secret en cours…','hot:hvsec':'Vote secret en cours…'});
VIDS.m_hot=['m_hot','anim','Hot Take expliqué en vidéo'];
{const _x8=nxExtra8;nxExtra8=function(c){return NG==='hot'?hotExtra(c):_x8.apply(this,arguments)}}
{const _tms=tmSec;tmSec=function(c){const h=_tms.apply(this,arguments);return NG==='hot'&&c.tm?h.replace(/<\/div>$/,`<div class="hint">Chaque équipe a une seule voix et se concerte. Pour « Défends-la », l'équipe choisit son orateur.</div></div>`):h}}
{const _rn=renderNx;renderNx=function(){if(X&&X.g==='hot'){hotRender($('#nxBox'));return}return _rn.apply(this,arguments)}}
{const _ns=nxStart;nxStart=function(){if(NG!=='hot')return _ns.apply(this,arguments);
  const c=nc(),ids=players.filter(p=>c.sel.includes(p.id)).map(p=>p.id),min=c.tm?2:3;
  if(ids.length<min){toast(`Il faut au moins ${min} joueurs`);return}
  if(c.tm&&!tmOk(c)){toast('Équipes incomplètes');return}
  nxStop();X={g:'hot',ids:shuffle(ids),gain:{}};if(c.tm)tmBuild(c);hotStart();
  if(stack[stack.length-1]!=='nx'){stack.push('nx');show('nx')}else renderNx()}}
if(typeof NA_TXT!=='undefined')NA_TXT.hot=["« L'ananas sur la pizza, c'est excellent. » Lève-toi et convaincs la salle !"];
{const ref=document.querySelector('#home .gcard[data-cat="amb"]');if(ref)ref.insertAdjacentHTML('beforebegin',
  `<button data-cat="amb" class="gcard g-hot" onclick="nxOpen('hot')"><span class="badge">NOUVEAU</span><div class="ge">🔥</div><div><h3>Hot Take</h3><p>Un avis qui pique, une minute pour convaincre. La salle vote.</p></div></button>`)}
if(typeof PATCH!=='undefined'){let e=PATCH.find(p=>p[0]==='1.30');if(!e){e=['1.30','2 décembre 2026',[]];PATCH.unshift(e)}
  e[2].push("🔥 Nouveau jeu : Hot Take ! Défendez un avis tranché devant la salle, ou votez Pour / Contre et retournez la majorité. Bouffe, couple, amitié, animés, foot, rap, jeux, société, et vos propres takes anonymes. Équipes et télé.")}
if(typeof renders!=='undefined'&&renders.home)renders.home();
