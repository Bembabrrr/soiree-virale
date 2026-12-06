/* ==================== Soirée Virale : CODENAMES (cn) et CODENAMES ANIMÉ (cna) ====================
   Grille 5×5 : 9 mots pour l'équipe qui commence, 8 pour l'autre, 7 neutres, 1 assassin.
   Les chefs voient la clé : QR code (page cle.html servie par TvServer), bouton à maintenir, ou, en ligne,
   directement sur leur écran. Données : codenames_data.js. Chargé APRÈS index.html et online.js. */
document.querySelector('style').insertAdjacentText('beforeend',`
.g-cn{background:linear-gradient(135deg,#e0364c,#7c2f8f 50%,#2563d8);box-shadow:0 12px 34px #e0364c40}
.g-cna{background:linear-gradient(135deg,#ff7a1a,#c0267a 50%,#3b3fd0);box-shadow:0 12px 34px #ff7a1a40}
.cngrid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;margin:10px 0}
.cnc{aspect-ratio:1/.92;display:flex;align-items:center;justify-content:center;text-align:center;padding:2px;border-radius:9px;border:2px solid transparent;
  background:#e9dcc3;color:#231c10;font-weight:800;font-size:clamp(8.5px,2.65vw,13px);line-height:1.1;overflow:hidden;overflow-wrap:anywhere;hyphens:auto;font-family:inherit}
.cnc.l{font-size:clamp(8px,2.35vw,12px)}.cnc.xl{font-size:clamp(7px,2vw,11px);letter-spacing:-.2px}
.cntm{font-size:22px;font-weight:900;padding:4px 10px;border-radius:10px;background:#ffffff14}.cntm.low{color:#ff6b7f}
.cnc.sel{border-color:#fff;box-shadow:0 0 0 3px var(--cy);transform:scale(1.04)}
.cnc.r{background:#d92d45;color:#fff}.cnc.b{background:#1f66d6;color:#fff}.cnc.n{background:#8b8478;color:#fff}.cnc.x{background:#0b0b0d;color:#fff;border-color:#ff3b3b}
.cnc.done{opacity:.55}
.cnc.dim{opacity:.4}
.cnc.key.r,.cnc.key.b{box-shadow:inset 0 0 0 2px #ffffff88}
.cnsc{display:flex;gap:8px;margin:6px 0}
.cnsc>div{flex:1;border-radius:14px;padding:8px;text-align:center;border:2px solid transparent;background:#ffffff10;font-weight:800}
.cnsc>div b{display:block;font-size:26px;line-height:1.1}
.cnsc .r{color:#ff6b7f}.cnsc .b{color:#6ea8ff}.cnsc .on.r{border-color:#d92d45;background:#d92d4526}.cnsc .on.b{border-color:#1f66d6;background:#1f66d633}
.cnrev .reveal{height:auto;min-height:110px;padding:8px}.cnrev .reveal .sc{width:100%}.cnrev .reveal .cngrid{margin:0}
.cnqr{display:block;width:min(230px,62vw);margin:8px auto;border-radius:12px;background:#fff;padding:6px}
.cnteam{border:2px solid;border-radius:14px;padding:8px;margin:6px 0}
.cnteam .tn2{font-weight:900;margin-bottom:6px;display:flex;justify-content:space-between;gap:8px}
#cnRemote{position:fixed;left:0;right:0;bottom:0;top:0;z-index:60;background:#0f0d16;overflow-y:auto;padding:14px 10px 30px;color:#fff}
#cnMini{position:fixed;right:12px;bottom:14px;z-index:61;border:0;border-radius:99px;padding:12px 16px;font-weight:800;background:#d92d45;color:#fff}
`);

const CN_COL={r:['Rouges','🔴','#d92d45'],b:['Bleus','🔵','#1f66d6']};
const cnOther=t=>t==='r'?'b':'r';
const CN_DIFF=[['f','Facile'],['m','Moyen'],['d','Difficile']];
const CN_DIFF_TXT={f:'Des mots bien différents : presque aucun lien dans la grille.',
  m:'Quelques liens : des paires ou petits groupes, parfois dans le même camp, parfois pas.',
  d:'Beaucoup de mots proches répartis entre les camps, et des pièges à côté de l\'assassin.'};
const isCn=g=>g==='cn'||g==='cna';
/* les mots longs sont écrits plus petit pour ne pas être coupés au milieu */
const cnSz=w=>{const n=Math.max(...String(w).split(/[ \-']/).map(x=>x.length));return n>10?'xl':n>7?'l':''};

/* ---------- familles ---------- */
function cnItems(g){
  if(g==='cna')return CN_ANIME.map(([id,p,emoji,name,w])=>({id,p,emoji,name,n:w.split('|').length}));
  return CN_CLASSIC.map(([id,emoji,name,t])=>({id,p:'cat',emoji,name,n:t.trim().split('\n').reduce((s,l)=>s+l.split('|').length,0)}));
}
const cnTree=g=>g==='cna'?CN_AGROUPS.map(([id,n])=>[id,n,CT1]):[['cat','📚 Catégories',CT1]];
function cnFamilies(g,cats){
  if(g==='cna')return CN_ANIME.filter(s=>cats.includes(s[0])).map(s=>({k:s[0],w:s[4].split('|')}));
  return CN_CLASSIC.filter(c=>cats.includes(c[0])).flatMap(c=>c[3].trim().split('\n').map((l,i)=>({k:c[0]+i,w:l.split('|')})));
}

/* ---------- grille ---------- */
function cnBuild(g,cats,diff,first){
  let fams=cnFamilies(g,cats);
  const count=f=>new Set(f.flatMap(x=>x.w)).size;
  if(count(fams)<25)fams=cnFamilies(g,cnItems(g).map(i=>i.id));
  /* ordre des familles : les moins vues d'abord (anti-répétition durable) */
  const seen=store.get('sv_cnseen',[]),age=w=>{const i=seen.indexOf(w);return i<0?-1:i};
  const order=shuffle(fams.slice());
  const used=new Set(),words=[],clusters=[];
  const take=(f,n)=>{const free=shuffle(f.w.filter(w=>!used.has(w))).sort((a,b)=>age(a)-age(b)).slice(0,n);free.forEach(w=>{used.add(w);words.push(w)});return free};
  const PLAN={cn:{f:[0,0],m:[5,2],d:[7,3]},cna:{f:[0,0],m:[5,3],d:[5,5]}}[g][diff];
  const rest=order.slice();
  for(let i=0;i<PLAN[0]&&rest.length;i++){const f=rest.shift(),got=take(f,Math.min(PLAN[1],25-words.length));if(got.length>1)clusters.push(got)}
  /* le reste : un mot par famille encore inutilisée, puis on repasse si nécessaire */
  const pool=rest.length?rest:order;
  let guard=0;
  while(words.length<25&&guard++<60){
    for(const f of shuffle(pool.slice())){if(words.length>=25)break;take(f,1)}
    if(guard>2&&words.length<25)for(const f of shuffle(order.slice())){if(words.length>=25)break;take(f,1)}
  }
  store.set('sv_cnseen',seen.filter(w=>!used.has(w)).concat([...used]).slice(-500));
  /* couleurs : les groupes liés sont servis en premier */
  const bag={r:0,b:0,n:7,x:1};bag[first]=9;bag[cnOther(first)]=8;
  const col={};
  const give=(w,pref)=>{let c=pref.find(p=>bag[p]>0);
    if(!c){const all=Object.keys(bag).flatMap(k=>Array(bag[k]).fill(k));c=rnd(all)}
    bag[c]--;col[w]=c};
  clusters.forEach((cl,i)=>{
    const t=rnd(['r','b']),o=cnOther(t);
    let want;
    if(diff==='d')want=i===0?['x',t,o,'n',t]:i===1?[t,'n',o,t,o]:[t,t,o,'n',o];
    else want=i%2?[t,o,'n']:[t,t,t];
    cl.forEach((w,k)=>give(w,[want[k%want.length]]));
  });
  let left=Object.keys(bag).flatMap(k=>Array(bag[k]).fill(k));left=shuffle(left);
  words.forEach(w=>{if(!col[w])col[w]=left.pop()});
  return shuffle(words.slice()).map(w=>({w,c:col[w],o:false}));
}

/* ---------- réglages ---------- */
const CN_NEW=['foot','rapmu','pays','web','jv','films','enfance','hist','bor','knb','skd','ddd','k8','vin','mob','spy','tr','sds','msh','ac','tpn','aoex','rez','onk'];
function cnConf(g){const c=nc(g);if(!c.cnDiff)c.cnDiff='m';if(c.cnTime===undefined)c.cnTime=0;if(!c.cnT)c.cnT={};if(!c.cnTurn)c.cnTurn=[0,0];
  /* v1.33 : les nouveaux thèmes sont cochés d'office si tout l'ancien choix l'était */
  if(!c.cn133){c.cn133=1;const ids=cnItems(g).map(i=>i.id),neu=ids.filter(id=>CN_NEW.includes(id));
    if(Array.isArray(c.cnCats)&&ids.filter(id=>!neu.includes(id)).every(id=>c.cnCats.includes(id)))c.cnCats=ids}
  selFix(c,'cnCats',cnItems(g));return c}
function cnTeams(c){
  const ids=c.sel.filter(id=>playerById(id)),t={r:[],b:[]};
  ids.forEach(id=>{if(c.cnT[id]==='r'||c.cnT[id]==='b')t[c.cnT[id]].push(id)});
  ids.forEach(id=>{if(c.cnT[id]!=='r'&&c.cnT[id]!=='b'){const k=t.r.length<=t.b.length?'r':'b';c.cnT[id]=k;t[k].push(id)}});
  if(ids.length>=4&&(t.r.length<2||t.b.length<2)){t.r=[];t.b=[];ids.forEach((id,i)=>{const k=i%2?'b':'r';c.cnT[id]=k;t[k].push(id)})}
  return t}
const cnChefOf=(c,t,k)=>t[k].length?t[k][c.cnTurn[k==='r'?0:1]%t[k].length]:null;
function cnMove(id){const c=nc();c.cnT[id]=cnOther(c.cnT[id]||'r');sfx.tap();renders.nxSetup()}
function cnShuffle(){const c=nc();c.cnT={};shuffle(c.sel.filter(id=>playerById(id))).forEach((id,i)=>c.cnT[id]=i%2?'b':'r');sfx.tap();renders.nxSetup()}
function cnChefNext(k){const c=nc();c.cnTurn[k==='r'?0:1]++;sfx.tap();renders.nxSetup()}
function cnExtra(c){
  c=cnConf(NG);const t=cnTeams(c),items=cnItems(NG);
  const team=k=>{const chef=cnChefOf(c,t,k);return `<div class="cnteam" style="border-color:${CN_COL[k][2]}"><div class="tn2"><span>${CN_COL[k][1]} ${CN_COL[k][0]}</span><a onclick="cnChefNext('${k}')">👑 Changer de chef</a></div>
    <div class="chips">${t[k].map(id=>{const p=playerById(id);return `<button class="chip" onclick="cnMove('${id}')">${av(p,24)}${esc(p.name)}${id===chef?' 👑':''}</button>`}).join('')||'<span class="hint">Personne</span>'}</div></div>`};
  return `<div class="sec"><h4>👥 Équipes <a onclick="cnShuffle()">🔀 Mélanger</a></h4>${team('r')}${team('b')}<div class="hint">Touche un joueur pour le changer d'équipe. Le 👑 donne les indices. Au moins 2 joueurs par équipe.</div></div>
  <div class="sec"><h4>Difficulté</h4>${nxSeg('cnDiff',CN_DIFF)}<div class="hint">${CN_DIFF_TXT[c.cnDiff]}</div></div>
  <div class="sec"><h4>Chrono par tour</h4>${nxSeg('cnTime',[[0,'Aucun'],[60,'1 min'],[90,'1 min 30'],[120,'2 min']])}</div>
  <div class="sec"><h4>${NG==='cna'?'Animés':'Thèmes'} (${selTot(c,'cnCats',items)} mots)</h4>${catTree(NG,items,{tree:cnTree(NG),path:treePath,sel:()=>nc(NG).cnCats,set:a=>{nc(NG).cnCats=a},min1:1,rr:()=>renders.nxSetup(),chip:i=>chipA('cnCats',i)})}</div>`;
}

/* ---------- partie ---------- */
function cnNew(){
  const g=X.g,c=cnConf(g),t=cnTeams(c);
  X.teams=t;X.chef={r:cnChefOf(c,t,'r'),b:cnChefOf(c,t,'b')};X.ids=t.r.concat(t.b);X.gain={};
  X.first=rnd(['r','b']);X.turn=X.first;X.cards=cnBuild(g,c.cnCats,c.cnDiff,X.first);
  X.time=c.cnTime;X.sel=null;X.num=0;X.left=0;X.used=0;X.win=null;X.why='';X.msg='';X.qr='';X.back=null;X.phase='cnkey';
  cnQrRefresh();
}
const cnLeft=k=>X.cards.filter(x=>x.c===k&&!x.o).length;
const cnPn=id=>{const p=playerById(id);return p?esc(p.name):'?'};
const cnKeyCode=()=>X.first+X.cards.map(x=>x.c).join('');
function cnQrRefresh(){if(!X.qrOn)return;const a=window.SV&&SV.tvAddr?SV.tvAddr():'';X.qr=a?qrUrl('http://'+a+'/cle#'+cnKeyCode()):''}
function cnQr(){
  if(!(window.SV&&SV.tvStart)){toast('Le QR code marche seulement dans l\'appli');return}
  if(!tvOn)tvStart();X.qrOn=true;cnQrRefresh();
  if(!X.qr)toast('Active le Wi-Fi (ou le partage de connexion) pour le QR code');sfx.tap();renderNx()}
function cnGridKey(){return `<div class="cngrid">${X.cards.map(x=>`<div class="cnc key ${x.c} ${cnSz(x.w)} ${x.o?'done':''}">${esc(x.w)}</div>`).join('')}</div>`}
function cnGo(){sfx.tap();X.phase='cnplay';if(!X.started){X.started=true;cnTurnTimer()}else if(X.time){X.paused=false;nxRun()}renderNx()}
function cnShowKey(){sfx.tap();nxStop();X.phase='cnkey';renderNx()}
function cnTurnTimer(){nxStop();if(X.time)nxTimer(X.time,()=>{X.msg='⏰ Temps écoulé !';cnPass();renderNx()})}
function cnPass(){X.turn=cnOther(X.turn);X.sel=null;X.num=0;X.used=0;cnTurnTimer()}
function cnEndTurn(){if(!X||X.phase!=='cnplay')return;sfx.tap();X.msg='';cnPass();renderNx()}
function cnNum(n){X.num=X.num===n?0:n;sfx.tap();renderNx()}
function cnPick(i){if(!X||X.phase!=='cnplay'||X.cards[i].o)return;X.sel=X.sel===i?null:i;sfx.tap();renderNx()}
function cnReveal(i){
  if(i===undefined)i=X.sel;
  if(!X||X.phase!=='cnplay'||i===null||!X.cards[i]||X.cards[i].o)return;
  const card=X.cards[i],me=X.turn;card.o=true;X.sel=null;X.used++;
  const lbl=`« ${card.w} »`;
  if(card.c==='x'){sfx.bad();vibe([300,100,300]);return cnWin(cnOther(me),`💀 Les ${CN_COL[me][0]} ont touché l'assassin ${lbl} !`)}
  if(!cnLeft('r'))return cnWin('r','Tous les mots rouges sont trouvés !');
  if(!cnLeft('b'))return cnWin('b','Tous les mots bleus sont trouvés !');
  if(card.c===me){sfx.ok();vibe(40);X.msg=`✅ ${lbl} est à vous !`;
    if(X.num&&X.used>X.num){X.msg+=' Plus d\'essais : au tour des autres.';cnPass()}}
  else{sfx.bad();vibe([150,80,150]);X.msg=card.c==='n'?`😐 ${lbl} était neutre.`:`😱 ${lbl} était aux ${CN_COL[card.c][0]} !`;cnPass()}
  renderNx();
}
function cnWin(k,why){nxStop();X.win=k;X.why=why;X.phase='cnend';X.teams[k].forEach(id=>addPts(id,2));
  const c=nc(X.g);c.cnTurn=[c.cnTurn[0]+1,c.cnTurn[1]+1];saveNx();setTimeout(()=>sfx.win(),300);renderNx()}
function cnAgain(){const g=X.g;nxStop();X={g,gain:{},qrOn:X.qrOn};cnNew();sfx.tap();renderNx()}

function cnScores(){return `<div class="cnsc">${['r','b'].map(k=>`<div class="${k} ${X.turn===k&&X.phase==='cnplay'?'on':''}">${CN_COL[k][1]} ${CN_COL[k][0]}<b>${cnLeft(k)}</b><span class="hint" style="margin:0">👑 ${cnPn(X.chef[k])}</span></div>`).join('')}</div>`}
function cnRender(b){
  const title=X.g==='cna'?'🎴 Codenames Animé':'🗝️ Codenames';
  if(X.phase==='cnkey'){
    const online=typeof OL!=='undefined'&&OL.role==='host';
    b.innerHTML=`${topBar(title)}<div class="banner">🤫 Chefs seulement</div>
      <div class="hint center">👑 <b style="color:#ff6b7f">${cnPn(X.chef.r)}</b> (rouges) et <b style="color:#6ea8ff">${cnPn(X.chef.b)}</b> (bleus). Les ${CN_COL[X.first][0]} commencent (9 mots).</div>
      ${online?'<div class="hint center">🌐 Un chef connecté au salon voit la clé <b>directement sur son écran</b>.</div>':''}
      <div class="tvhide">${X.qr?`<img class="cnqr" src="${X.qr}" alt="QR code de la clé"><div class="hint center">Chaque chef scanne (même Wi-Fi) : il voit la grille des couleurs, dans le même ordre que les mots. Nouvelle partie = nouveau scan.</div>`
        :`<button class="btn vi small" onclick="cnQr()">📲 Afficher le QR code pour les chefs</button>`}
      <div class="cnrev">${holdHtml(cnGridKey(),'Chefs : maintenez pour voir la clé ici')}</div>
      <div class="hint center">🔴 rouge · 🔵 bleu · gris = neutre · ⚫ assassin</div></div>
      <button class="btn" onclick="cnGo()">${X.started?'↩️ Revenir à la partie':'🚀 Les chefs ont vu, on joue !'}</button>`;
    bindHold();return}
  if(X.phase==='cnplay'){
    const k=X.turn,sel=X.sel!==null?X.cards[X.sel]:null;
    b.innerHTML=`${topBar(title,X.time?`<div class="cntm" id="nxtm">${tfmt(X.left)}</div>`:'')}${cnScores()}
      <div class="say center" style="font-weight:800">Aux ${CN_COL[k][0]} : <b>${cnPn(X.chef[k])}</b> donne un mot et un nombre</div>
      ${X.msg?`<div class="hint center" style="font-weight:800">${esc(X.msg)}</div>`:''}
      <div class="cngrid">${X.cards.map((x,i)=>`<button class="cnc ${cnSz(x.w)} ${x.o?x.c+' done':''} ${X.sel===i?'sel':''}" onclick="cnPick(${i})">${esc(x.w)}</button>`).join('')}</div>
      <button class="btn" onclick="cnReveal()" ${sel?'':'disabled'}>${sel?'👆 Révéler « '+esc(sel.w)+' »':'Touchez un mot'}</button>
      <div class="hint center" style="margin:8px 0 2px">Nombre annoncé (facultatif) : ${X.num?`${Math.max(0,X.num+1-X.used)} essai(s) restant(s)`:'essais illimités'}</div>
      <div class="seg">${[1,2,3,4,5,6].map(n=>`<button class="${X.num===n?'on':''}" onclick="cnNum(${n})">${n}</button>`).join('')}</div>
      <div class="row"><button class="btn ghost small" onclick="cnEndTurn()">✋ Fin du tour</button><button class="btn ghost small tvhide" onclick="cnShowKey()">👑 Revoir la clé</button></div>`;
    return}
  if(X.phase==='cnend'){
    const k=X.win;
    b.innerHTML=`${topBar('🏁 Fin')}<div class="banner">🏆 Victoire des ${CN_COL[k][1]} ${CN_COL[k][0]} !</div><div class="hint center">${esc(X.why)}</div>
      ${cnGridKey()}${gainList(X.teams[k])}
      ${nxEndBtns('🔁 Nouvelle partie (chefs suivants)','cnAgain()')}`;}
}

/* ---------- mode en ligne : vue privée des chefs et de l'équipe qui devine ---------- */
let cnSent={},cnRemoteData=null,cnHidden=false;
function cnHostTick(){
  if(typeof OL==='undefined'||OL.role!=='host')return;
  const on=X&&isCn(X.g)&&stack.includes('nx')&&X.phase!=='cnend'&&X.cards;
  const now=Date.now();
  Object.entries(OL.mem).forEach(([mid,me])=>{
    if(!me.on)return;
    let m=null;
    if(on){
      const k=X.chef.r===me.pid?'r':X.chef.b===me.pid?'b':null;
      if(k)m={t:'cn',role:'chef',team:k,turn:X.turn,play:X.phase==='cnplay',cards:X.cards.map(x=>[x.w,x.c,x.o?1:0])};
      else if(X.phase==='cnplay'&&X.teams[X.turn].includes(me.pid))
        m={t:'cn',role:'guess',team:X.turn,msg:X.msg,cards:X.cards.map(x=>[x.w,x.o?x.c:'',x.o?1:0])};
    }
    const s=m?JSON.stringify(m):'',old=cnSent[mid];
    if(!m){if(old&&old.s){cnSent[mid]=null;olSend(olT('p/'+mid),{t:'cn',off:1},false,false)}return}
    if(!old||old.s!==s||now-old.at>7000){cnSent[mid]={s,at:now};olSend(olT('p/'+mid),m,false,false)}
  });
}
function cnRemoteRender(){
  const d=cnRemoteData;let e=$('#cnRemote'),mini=$('#cnMini');
  const alive=d&&typeof OL!=='undefined'&&OL.role==='member'&&!(OL.st&&OL.st.hold===OL.mid)&&Date.now()-d.at<20000;
  if(!alive){e&&e.remove();mini&&mini.remove();return}
  if(cnHidden){e&&e.remove();
    if(!mini){mini=document.createElement('button');mini.id='cnMini';mini.onclick=()=>{cnHidden=false;cnRemoteRender()};document.body.appendChild(mini)}
    mini.textContent=d.role==='chef'?'👑 Voir ma clé':'👆 Voir la grille';return}
  mini&&mini.remove();
  if(!e){e=document.createElement('div');e.id='cnRemote';document.body.appendChild(e)}
  const chef=d.role==='chef',mine=d.team;
  const html=`<div class="banner">${chef?'👑 Tu es le chef des':'👆 À toi de deviner :'} ${CN_COL[mine][1]} ${CN_COL[mine][0]}</div>
    <div class="hint center">${chef?'Tes mots sont en couleur vive, le ⚫ est l\'assassin. Ne montre pas ton écran.':esc(d.msg||'Écoute l\'indice de ton chef, puis touche un mot.')}</div>
    <div class="cngrid">${d.cards.map(([w,c,o],i)=>chef
      ?`<div class="cnc key ${c} ${cnSz(w)} ${o?'done':''} ${c!==mine&&c!=='x'&&!o?'dim':''}">${c==='x'?'💀 ':''}${esc(w)}</div>`
      :`<button class="cnc ${cnSz(w)} ${o?c+' done':''}" data-cn="${o?'':i}">${esc(w)}</button>`).join('')}</div>
    ${chef?`<div class="hint center">${d.play?(d.turn===mine?'C\'est ton tour : donne un mot et un nombre.':'Tour de l\'autre équipe.'):'La partie va commencer.'}</div>`:'<button class="btn ghost small" data-cn="end">✋ Fin de notre tour</button>'}
    <button class="btn ghost small" data-cn="hide">📺 Voir l'écran commun</button>`;
  if(e._h!==html){e._h=html;e.innerHTML=html}
}
document.addEventListener('click',ev=>{
  const el=ev.target.closest&&ev.target.closest('#cnRemote [data-cn]');if(!el)return;
  const v=el.dataset.cn;
  if(v==='hide'){cnHidden=true;cnRemoteRender();return}
  if(v==='end'){olSend(olT('c'),{t:'cnend',mid:OL.mid},false,false);return}
  if(v==='')return;
  /* deux appuis pour valider : évite les erreurs */
  if(el.classList.contains('sel')){olSend(olT('c'),{t:'cnpick',mid:OL.mid,i:+v},false,false);el.classList.remove('sel');sfx.tap();return}
  document.querySelectorAll('#cnRemote .sel').forEach(x=>x.classList.remove('sel'));el.classList.add('sel');sfx.tap();toast('Touche encore pour valider');
});
if(typeof olMemPriv==='function'){
  const _p=olMemPriv;olMemPriv=function(m){
    if(m&&m.t==='cn'){const fresh=!cnRemoteData;cnRemoteData=m.off?null:Object.assign({at:Date.now()},m);if(fresh&&cnRemoteData){cnHidden=false;sfx.ok();vibe([60,40,60])}cnRemoteRender();return}
    return _p.apply(this,arguments)};
  const _h=olHostMsg;olHostMsg=function(m){
    if(m&&(m.t==='cnpick'||m.t==='cnend')){
      const me=OL.mem[m.mid];if(!me)return;me.last=Date.now();
      if(!X||!isCn(X.g)||X.phase!=='cnplay'||!X.teams[X.turn].includes(me.pid)||X.chef[X.turn]===me.pid)return;
      if(m.t==='cnend')cnEndTurn();else cnReveal(Math.floor(+m.i));
      return}
    return _h.apply(this,arguments)};
  setInterval(()=>{cnHostTick();cnRemoteRender()},800);
}

/* ---------- branchements ---------- */
[['cn','Codenames','🗝️'],['cna','Codenames Animé','🎴']].forEach(([g,t,e])=>{
  NX[g]={t,e,min:4,free:1,ok:()=>false};
  NX_RULES[g]=`Deux équipes, une grille de <b>25 ${g==='cna'?'persos, techniques, objets et lieux d\'animés':'mots'}</b>. Seuls les deux <b>chefs 👑</b> savent à qui appartient chaque case (QR code, bouton à maintenir, ou leur écran en ligne).<br><br>
    À son tour, le chef donne <b>un seul mot et un nombre</b> (ex : « ${g==='cna'?'Sabre, 3':'Mer, 3'} ») pour faire deviner plusieurs cases d'un coup. Son équipe touche les cases une par une : bonne couleur, elle continue (jusqu'au nombre + 1) ; neutre ou adverse, le tour passe.<br><br>
    💀 <b>L'assassin</b> fait perdre immédiatement. La première équipe qui trouve tous ses mots gagne (+2 par joueur).<br><b>Interdit</b> : un mot écrit sur une case, ou une partie de ce mot.<br><br><b>Difficulté</b> : plus elle monte, plus la grille contient de mots liés entre eux.`;
  GAME_INFO[g]=[4,'~15 min'];
  TV_PUB[g]=['cnplay','cnend'];TV_REV[g]=['cnend'];
  TV_MSG[g+':cnkey']='Les chefs regardent la clé secrète…';
  VIDS['m_'+g]=['m_cn','anim','Codenames expliqué en vidéo'];
});
{const _x8=nxExtra8;nxExtra8=function(c){return isCn(NG)?cnExtra(c):_x8.apply(this,arguments)}}
{const _rn=renderNx;renderNx=function(){if(X&&isCn(X.g)){cnRender($('#nxBox'));return}return _rn.apply(this,arguments)}}
{const _ns=nxStart;nxStart=function(){if(!isCn(NG))return _ns.apply(this,arguments);
  const c=cnConf(NG),t=cnTeams(c);
  if(t.r.length+t.b.length<4){toast('Il faut au moins 4 joueurs');return}
  if(t.r.length<2||t.b.length<2){toast('Au moins 2 joueurs par équipe');return}
  saveNx();nxStop();X={g:NG,gain:{}};cnNew();
  if(stack[stack.length-1]!=='nx'){stack.push('nx');show('nx')}else renderNx()}}
if(typeof NA_TXT!=='undefined')NA_TXT.cn=["Deux équipes, 25 mots, un chef par équipe : un indice, un nombre, et gare à l'assassin."];
{const ref=document.querySelector('#home .gcard.g-mdp')||document.querySelector('#home .gcard.g-col');
  if(ref)ref.insertAdjacentHTML('afterend',
    `<button data-cat="ded" class="gcard g-cn" onclick="nxOpen('cn')"><span class="badge">NOUVEAU</span><div class="ge">🗝️</div><div><h3>Codenames</h3><p>Deux équipes, 25 mots, un indice… et un assassin à éviter.</p></div></button>
     <button data-cat="ded" class="gcard g-cna" onclick="nxOpen('cna')"><span class="badge">NOUVEAU</span><div class="ge">🎴</div><div><h3>Codenames Animé</h3><p>Persos, techniques, objets et lieux d'animés sur la grille.</p></div></button>`)}
if(typeof PATCH!=='undefined'){let e=PATCH.find(p=>p[0]==='1.32');if(!e){e=['1.32','6 décembre 2026',[]];PATCH.unshift(e)}
  e[2].push("🗝️ Nouveau jeu : Codenames ! Et 🎴 Codenames Animé (persos, techniques, objets, lieux). Grille 5×5, 3 niveaux de difficulté (plus c'est dur, plus les mots sont liés), clé des chefs par QR code, sur le téléphone, ou directement sur leur écran en ligne.")}
if(typeof PATCH!=='undefined'){let e=PATCH.find(p=>p[0]==='1.33');if(!e){e=['1.33','6 décembre 2026',[]];PATCH.unshift(e)}
  e[2].push("🗝️ Codenames : 8 nouveaux thèmes (Football, Rap & musique, Pays & villes, Internet, Jeux vidéo, Films & séries, Enfance 2000, Histoire & mythes). 🎴 Version animée : environ 30 mots par série et 16 nouvelles séries.")}
if(typeof renders!=='undefined'&&renders.home)renders.home();
