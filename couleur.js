/* ==================== Soirée Virale : CODE COULEUR ====================
   D'après la vidéo TikTok @basseandgo « Devine le perso » : un perso résumé en bandes de couleurs, de la tête aux pieds.
   - Mode 'pres' (comme la vidéo) : chacun son tour devine, un autre tient le téléphone, voit la réponse en cachette et juge.
   - Mode 'race' : bandes affichées à tous (télé), le premier qui trouve marque.
   Points = niveau du perso (1 à 3), −1 par indice (minimum 1), vol = +1. Données : couleur_data.js ; persos des joueurs : sv_colmine.
   Chargé APRÈS index.html : réutilise ses fonctions (nc, catTree, tmBuild, addPts, bagPick…). */
document.querySelector('style').insertAdjacentText('beforeend',`
.g-col{background:linear-gradient(135deg,#ffd60a,#d40000 45%,#1f55c0 75%,#2e9e44);box-shadow:0 12px 34px #ff7a0040}
.colfr{background:#cfe6fb;border-radius:22px;padding:22px;width:min(230px,66vw);margin:12px auto;box-shadow:0 0 26px #6cc6f244}
.colst{display:flex;flex-direction:column;height:min(300px,40vh);border:3px solid #111;overflow:hidden}
.colst i{display:block;min-height:0}
.colfr.mini{width:96px;padding:8px;border-radius:12px;margin:6px auto}.colfr.mini .colst{height:130px;border-width:2px}
.colnm{text-align:center;font-size:28px;font-weight:900;color:var(--cy);line-height:1.15;margin:6px 0}
.colhint{text-align:center;font-weight:900;color:#facc15;margin:4px 0}
.colrev .reveal{height:auto;min-height:84px;margin-top:6px;padding:10px}
.colrev .reveal .hc{font-size:15px}.colrev .reveal .hc span{font-size:24px;margin-bottom:2px}.colrev .reveal .sc{font-size:24px;font-weight:900;color:var(--cy)}
.colsw{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin:8px 0}
.colsw button{aspect-ratio:1;border-radius:9px;border:2px solid #ffffff55;padding:0}
`);
const COL_C={k:'#151515',w:'#ffffff',gr:'#85868c',sg:'#cdd0d6',r:'#d40a0a',dr:'#8c1020',o:'#f26a0f',y:'#ffd60a',go:'#d8a51d',bl:'#f6d674',lg:'#9fe014',g:'#2e9e44',dg:'#1f5a30',kh:'#5a5a22',t:'#19a9a0',lb:'#74c8f4',b:'#1f55c0',n:'#16245c',p:'#7436a8',lp:'#c3a0d8',pk:'#ff86b8',br:'#74451f',dbr:'#43260f',be:'#d9b988',cr:'#f7e8cc',sk:'#f8c69c',sk2:'#c98a55'};
const COL_SUBS=[['a_top','anime','⭐','Animés ultra connus'],['a_sh','anime','⚔️','Shōnen & animés connus'],['a_old','anime','🏯','Vieux & moins connus'],['a_pk','anime','⚡','Pokémon'],
  ['c_toon','gen','🧸','Dessins animés & BD'],['c_jv','gen','🎮','Jeux vidéo'],['c_hero','gen','🦸','Super-héros'],['c_film','gen','🎬','Films, séries & stars']];
const COL_TREE=[['anime','🎌 Animés & mangas',CT1],['gen','🌍 Dessins animés, jeux, films',CT1]];
const colNA=()=>typeof NA!=='undefined'&&!!NA&&!!NA.on;
const colStripes=s=>String(s).split(',').map(x=>{const [c,h]=x.split(':');return [c,+h||1]});
let COL_DB=null;
function colDB(){if(COL_DB)return COL_DB;const L=[];
  Object.keys(COL_RAW).forEach(s=>COL_RAW[s].trim().split('\n').forEach(l=>{const p=l.split('|');if(p.length===4)L.push({s,l:+p[0],n:p[1],u:p[2],b:colStripes(p[3])})}));
  store.get('sv_colmine',[]).forEach(m=>{if(m&&m.n&&m.b&&m.b.length>1)L.push({s:'mine',l:2,n:m.n,u:'Perso créé par vous',b:m.b})});
  return COL_DB=L}
const colHtml=(b,cls)=>`<div class="colfr ${cls||''}"><div class="colst">${b.map(([c,h])=>`<i style="flex:${h} 1 0;background:${COL_C[c]||'#000'}"></i>`).join('')}</div></div>`;
function colItems(){const db=colDB(),na=colNA();
  return COL_SUBS.filter(s=>!(na&&s[1]==='anime')).map(([id,p,e,name])=>({id,p,emoji:e,name,n:db.filter(x=>x.s===id).length}))
    .concat([{id:'mine',p:'mine',emoji:'✍️',name:'Mes persos',n:db.filter(x=>x.s==='mine').length}]).filter(i=>i.n)}

/* ---------------------------------------------------------------- réglages */
function colExtra(c){const d={colMode:'pres',colLvl:'up',colPer:3,colN:10};Object.keys(d).forEach(k=>{if(c[k]===undefined)c[k]=d[k]});
  const items=colItems();selFix(c,'colCats',items);const pres=c.colMode==='pres';
  return `<div class="sec"><h4>Comment on joue ?</h4>${nxSeg('colMode',[['pres','🎤 Présentateur'],['race','🏁 Course']])}
    <div class="hint">${pres?"Comme la vidéo : un joueur devine, le suivant dans l'ordre tiré au sort tient le téléphone, voit la réponse en cachette et juge.":"Les couleurs sont montrées à tout le monde (téléphone ou télé) : le premier qui trouve marque."}</div></div>
  <div class="sec"><h4>Difficulté</h4>${nxSeg('colLvl',[['up','📈 De + en + dur'],['mix','🎲 Mélangée'],['1','Facile'],['2','Moyen'],['3','Dur']])}<div class="hint">Facile = 1 point, moyen = 2, dur = 3.</div></div>
  <div class="sec"><h4>${pres?'Persos à deviner par '+(c.tm?'équipe':'joueur'):'Nombre de persos'}</h4>${pres?nxSeg('colPer',[[1,'1'],[3,'3'],[5,'5'],[8,'8']]):nxSeg('colN',[[5,'5'],[10,'10'],[15,'15'],[25,'25']])}</div>
  <div class="sec"><h4>Persos (${selTot(c,'colCats',items)})</h4>${catTree('col',items,{tree:COL_TREE,mineLabel:'✍️ Mes persos',path:treePath,sel:()=>nc('col').colCats,set:a=>{nc('col').colCats=a},min1:1,rr:()=>renders.nxSetup(),chip:i=>chipA('colCats',i)})}
    <div class="row"><button class="btn ghost small" onclick="colEdit()">🎨 Créer mon perso en couleurs</button></div></div>`}

/* ---------------------------------------------------------------- créer son perso */
let colNew=[];
function colEdit(keep){if(!keep)colNew=[];const nm=keep&&$('#colNm')?$('#colNm').value:'';
  openModal(`<h3>🎨 Mon perso en couleurs</h3><p>Touche les couleurs de la tête aux pieds. Retouche la même couleur pour agrandir la bande.</p>
    ${colNew.length?colHtml(colNew,'mini'):''}<div class="colsw">${Object.keys(COL_C).map(k=>`<button style="background:${COL_C[k]}" aria-label="${k}" onclick="colAdd('${k}')"></button>`).join('')}</div>
    <input class="f" id="colNm" maxlength="40" autocomplete="off" placeholder="Nom du perso" value="${esc(nm)}">
    <div class="row"><button class="btn ghost small" onclick="colNew.pop();colEdit(1)">⬅️ Effacer la dernière</button><button class="btn ghost small" onclick="colDel()">🗑️ Mes persos</button></div>
    <button class="btn" onclick="colSave()">✅ Enregistrer</button><button class="btn ghost" onclick="closeModal()">Fermer</button>`)}
function colAdd(k){const l=colNew[colNew.length-1];if(l&&l[0]===k)l[1]=Math.min(6,l[1]+1);else if(colNew.length<14)colNew.push([k,1]);sfx.tap();colEdit(1)}
function colSave(){const n=$('#colNm').value.trim();if(!n){toast('Donne un nom au perso');return}if(colNew.length<2){toast('Au moins 2 bandes');return}
  const m=store.get('sv_colmine',[]).filter(x=>x.n.toLowerCase()!==n.toLowerCase());m.unshift({n,b:colNew});store.set('sv_colmine',m.slice(0,200));COL_DB=null;
  const c=nc('col');if(Array.isArray(c.colCats)&&!c.colCats.includes('mine'))c.colCats.push('mine');closeModal();sfx.ok();toast('Perso enregistré');renders.nxSetup()}
function colDel(i){const m=store.get('sv_colmine',[]);if(i!==undefined){m.splice(i,1);store.set('sv_colmine',m);COL_DB=null}
  openModal(`<h3>🗑️ Mes persos</h3>${m.length?`<div class="chips">${m.map((x,k)=>`<button class="chip" onclick="colDel(${k})">✕ ${esc(x.n)}</button>`).join('')}</div>`:'<p>Aucun perso créé.</p>'}<button class="btn" onclick="closeModal();renders.nxSetup()">OK</button>`)}

/* ---------------------------------------------------------------- partie */
function colStart(){const c=nc('col');X.mode=c.colMode;X.lvl=c.colLvl;X.per=c.colPer;X.cats=c.colCats.slice();X.R=X.mode==='pres'?X.ids.length*X.per:c.colN;X.r=0;X.tot={};X.used=[];colRound()}
const colTurn=()=>X.mode==='pres'?Math.floor((X.r-1)/X.ids.length):X.r-1;
function colDraw(){const db=colDB(),na=colNA(),ok=x=>!(na&&x.s.indexOf('a_')===0);
  let pool=db.filter(x=>X.cats.includes(x.s)&&ok(x));if(!pool.length)pool=db.filter(ok);
  const turns=X.mode==='pres'?X.per:X.R,lv=X.lvl==='up'?(turns<2?1:1+Math.round(colTurn()*2/(turns-1))):+X.lvl||0;
  let p=lv?pool.filter(x=>x.l===lv):pool;if(!p.length)p=pool;
  const free=p.filter(x=>!X.used.includes(x.n));if(free.length)p=free;
  const it=bagPick('col'+(lv||'m'),p,x=>x.n);X.used.push(it.n);return it}
function colRound(){X.r++;X.P=colDraw();X.hint=0;X.win=null;X.rp={};X.stolen=false;
  if(X.mode==='pres'){X.guess=X.ids[(X.r-1)%X.ids.length];X.host=X.ids[X.r%X.ids.length];X.phase='kpass'}else X.phase='kplay'}
const colPts=()=>Math.max(1,X.P.l-X.hint);
/* indice 1 = l'univers, sauf s'il contient le nom du perso (Shrek, Sonic, Mario…) : alors on donne la catégorie */
const colWords=s=>String(s).normalize('NFD').replace(/\p{Mn}/gu,'').toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>2&&!['les','the','des'].includes(w));
function colUniv(P){const n=colWords(P.n);if(!colWords(P.u).some(w=>n.includes(w)))return P.u;const s=COL_SUBS.find(x=>x[0]===P.s);return s?s[3]:'Perso créé par vous'}
function colOther(){X.P=colDraw();X.hint=0;sfx.tap();toast('🔄 Autre perso');renderNx()}
function colGive(id,pts){if(id){addPts(id,pts);X.rp[id]=pts;X.tot[id]=(X.tot[id]||0)+pts;X.win=id;sfx.win();vibe([60,40,60])}else sfx.bad();X.phase='kres';renderNx()}
function colFail(){const others=X.ids.filter(id=>id!==X.guess&&id!==X.host);if(!others.length){colGive(null);return}
  openModal(`<h3>❌ Raté ! Quelqu'un peut voler (+1)</h3><div class="chips" style="justify-content:center">${others.map(id=>{const p=playerById(id);return `<button class="chip" onclick="closeModal();X.stolen=true;colGive('${id}',1)">${av(p,28)}${esc(p.name)}</button>`}).join('')}</div><button class="btn ghost" onclick="closeModal();colGive(null)">Personne</button>`)}
function colNext(){sfx.tap();if(X.r>=X.R){X.phase='kend';sfx.win()}else colRound();renderNx()}
function colRender(b){
  const pres=X.mode==='pres',g=pres?playerById(X.guess):null,h=pres?playerById(X.host):null;
  const tag=`<div class="hint center" style="margin:0">Perso ${X.r}/${X.R} · ${'⭐'.repeat(X.P.l)}${pres?` · 🎯 <b>${esc(g.name)}</b> devine`:''}</div>`;
  if(X.phase==='kpass'){
    b.innerHTML=`${topBar('🎨 Perso '+X.r+'/'+X.R)}<div class="pass"><div class="lbl">Passe le téléphone à</div>${av(h,120)}<div class="who">${esc(h.name)}</div>
      <div class="hint center" style="font-weight:800">C'est ${esc(g.name)} qui devine${tmMembers(X.guess,'')?' ('+tmMembers(X.guess,'')+')':''}.</div></div>
      <button class="btn cy" onclick="X.phase='kplay';sfx.tap();renderNx()">C'est moi 👀</button>`;return}
  if(X.phase==='kplay'){const hints=[X.hint>0?'📺 '+esc(colUniv(X.P)):'',X.hint>1?'🔤 Commence par « '+esc(initial(X.P.n)||X.P.n[0])+' »':''].filter(Boolean);
    b.innerHTML=`${topBar('🎨 Code Couleur')}${tag}${colHtml(X.P.b)}${hints.length?`<div class="colhint">${hints.join('<br>')}</div>`:''}
      ${pres?`<div class="colrev tvhide">${holdHtml(`${esc(X.P.n)}<div class="hint" style="margin:0">${esc(X.P.u)}</div>`,esc(h.name)+' : maintiens pour voir la réponse')}</div>
        <button class="btn" onclick="colGive(X.guess,colPts())">✅ Trouvé (+${colPts()})</button>
        <div class="row">${X.hint<2?`<button class="btn ghost small" onclick="X.hint++;sfx.tap();renderNx()">💡 Indice</button>`:''}<button class="btn ghost small" onclick="colFail()">❌ Raté</button><button class="btn ghost small" onclick="colOther()">🔄 Autre</button></div>`
      :`<div class="hint center">Qui est-ce ? Criez vos réponses ! Quand quelqu'un trouve (ou que vous donnez votre langue au chat), révélez.</div>
        <button class="btn" onclick="X.phase='kres';sfx.tap();renderNx()">👁️ Révéler la réponse</button>
        <div class="row">${X.hint<2?`<button class="btn ghost small" onclick="X.hint++;sfx.tap();renderNx()">💡 Indice (−1 pt)</button>`:''}<button class="btn ghost small" onclick="colOther()">🔄 Autre</button></div>`}`;
    if(pres)bindHold();return}
  if(X.phase==='kres'){const pick=!pres&&X.win===null&&!X.picked;
    b.innerHTML=`${topBar('🎨 Perso '+X.r+'/'+X.R)}<div class="hint center" style="margin:6px 0 0">C'était</div><div class="colnm">${esc(X.P.n)}</div><div class="hint center" style="margin:0">${esc(X.P.u)}</div>${colHtml(X.P.b)}
      ${pick?`<div class="hint center" style="font-weight:800">Qui avait trouvé en premier ? (+${colPts()})</div><div class="chips tvhide" style="justify-content:center">${X.ids.map(id=>{const p=playerById(id);return `<button class="chip" onclick="X.picked=1;colGive('${id}',colPts())">${av(p,28)}${esc(p.name)}</button>`}).join('')}</div><button class="btn ghost small" onclick="X.picked=1;colGive(null);">😶 Personne</button>`
      :`<div class="banner">${X.win?(X.stolen?'🦝 Volé par ':'🎉 ')+esc(playerById(X.win).name)+' : +'+X.rp[X.win]:"😶 Personne n'a trouvé"}</div>
      <button class="btn" onclick="X.picked=0;colNext()">${X.r>=X.R?'🏁 Voir le classement':'➡️ Perso suivant'}</button>`}`;return}
  if(X.phase==='kend'){const list=X.ids.slice().sort((a,b)=>(X.tot[b]||0)-(X.tot[a]||0)),top=X.tot[list[0]]||0,win=list.filter(id=>(X.tot[id]||0)===top);
    b.innerHTML=`${topBar('🏁 Classement')}<div class="banner">${!top?'😶 Aucun perso trouvé !':win.length>1?'🤝 Égalité !':'🏆 Victoire de '+esc(playerById(win[0]).name)+' !'}</div>
      ${list.map((id,k)=>{const p=playerById(id),s=X.tot[id]||0;return `<div class="res" style="animation-delay:${k*.07}s">${av(p,44)}<div class="rt"><b>${top&&s===top?'🏆 ':''}${esc(p.name)}</b>${tmMembers(id,'')?`<span class="hint" style="margin:0">${tmMembers(id,'')}</span>`:''}</div><div class="pts">${s} pt${s>1?'s':''}</div></div>`}).join('')}
      ${nxEndBtns('🔁 Nouvelle partie','colStart();renderNx()')}`}
}

/* ---------------------------------------------------------------- branchements */
NX.col={t:'Code Couleur',e:'🎨',min:2,free:1,ok:()=>false};
NX_RULES.col=`Un perso est résumé en <b>bandes de couleurs</b>, de la tête aux pieds : cheveux, peau, tenue, chaussures. Ex : vert, brun, crème, kaki… c'est <b>Shrek</b> !<br><br><b>🎤 Présentateur</b> : chacun son tour devine, un autre tient le téléphone, voit la réponse en cachette et valide. Raté ? Les autres peuvent voler (+1).<br><b>🏁 Course</b> : tout le monde cherche en même temps, le premier marque.<br><br><b>Points</b> : facile 1, moyen 2, dur 3. Un indice (l'univers, puis la première lettre) coûte 1 point.<br>Vous pouvez aussi <b>créer vos persos</b> avec 🎨. En équipes, la télé et le téléphone suffisent.`;
GAME_INFO.col=[2,'~10 min'];
TM_GAMES.push('col');
TV_PUB.col=['kplay','kres','kend'];TV_REV.col=['kres','kend'];
TV_MSG['col:kpass']='Le présentateur prend le téléphone…';
VIDS.m_col=['m_col','anim','Code Couleur expliqué en vidéo'];
{const _x8=nxExtra8;nxExtra8=function(c){return NG==='col'?colExtra(c):_x8.apply(this,arguments)}}
{const _rn=renderNx;renderNx=function(){if(X&&X.g==='col'){colRender($('#nxBox'));return}return _rn.apply(this,arguments)}}
{const _ns=nxStart;nxStart=function(){if(NG!=='col')return _ns.apply(this,arguments);
  const c=nc(),ids=players.filter(p=>c.sel.includes(p.id)).map(p=>p.id);
  if(ids.length<2){toast('Il faut au moins 2 joueurs');return}
  if(c.tm&&!tmOk(c)){toast('Équipes incomplètes');return}
  nxStop();X={g:'col',ids:shuffle(ids),gain:{}};if(c.tm)tmBuild(c);colStart();
  if(stack[stack.length-1]!=='nx'){stack.push('nx');show('nx')}else renderNx()}}
if(typeof NA_TXT!=='undefined')NA_TXT.col=["Un perso résumé en bandes de couleurs. Shrek, Mario, Spider-Man… tu le reconnais ?"];
{const ref=document.querySelector('#home .gcard.g-lie')||document.querySelector('#home .gcard.g-mdp');if(ref)ref.insertAdjacentHTML('afterend',
  `<button data-cat="ded" class="gcard g-col" onclick="nxOpen('col')"><span class="badge">NOUVEAU</span><div class="ge">🎨</div><div><h3>Code Couleur</h3><p>Un perso résumé en bandes de couleurs, de la tête aux pieds. Qui est-ce ?</p></div></button>`)}
if(typeof PATCH!=='undefined'){let e=PATCH.find(p=>p[0]==='1.30');if(!e){e=['1.30','2 décembre 2026',[]];PATCH.unshift(e)}
  e[2].push("🎨 Nouveau jeu : Code Couleur ! Reconnaissez un perso à ses bandes de couleurs (animés connus et moins connus, dessins animés, jeux vidéo, héros, films). Mode présentateur ou course, équipes, indices, et créez vos propres persos.")}
if(typeof renders!=='undefined'&&renders.home)renders.home();
