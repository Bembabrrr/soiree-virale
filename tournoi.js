/* ================== TOURNOI (v1.37) ==================
   Enchaîne plusieurs jeux avec un classement cumulé.
   - « Je choisis » : on coche les jeux, dans l'ordre voulu.
   - « Aléatoire »  : l'appli tire N jeux jouables avec les joueurs présents.
   Les points viennent des jeux eux-mêmes (scores globaux) : le tournoi mesure ce qui a été gagné depuis son départ.
   Un jeu se lance en « cliquant » sa carte de l'accueil ; le bouton retour ramène à l'écran du tournoi. */
(()=>{
let TOUR=store.get('sv_tour',null);
let setup=store.get('sv_tourcfg',{mode:'pick',picked:[],n:5,short:true});
const save=()=>store.set('sv_tour',TOUR);
const saveCfg=()=>store.set('sv_tourcfg',setup);

const gid=c=>{const k=[...c.classList].find(x=>x.indexOf('g-')===0);return k?k.slice(2):''};
function catalog(){
  return [...document.querySelectorAll('#home .gcard[data-cat]')].map(c=>{
    const id=gid(c);if(!id)return null;
    if(typeof NA!=='undefined'&&NA.on&&typeof naHidden==='function'&&naHidden(id==='perso'?'men':id))return null;
    const inf=(typeof GAME_INFO!=='undefined'&&GAME_INFO[id])||null,m=inf&&/(\d+)\s*min/.exec(inf[1]);
    return{id,emoji:c.querySelector('.ge').textContent,name:c.querySelector('h3').textContent,few:c.classList.contains('few'),min:inf?inf[0]:2,mins:m?(/\/\s*(tour|question)/.test(inf[1])?5:+m[1]):5,card:c};
  }).filter(Boolean);
}
const byId=id=>catalog().find(g=>g.id===id);
const gain=id=>(scores[id]||0)-(TOUR&&TOUR.base&&TOUR.base[id]||0);
function ranking(){return players.map(p=>({p,g:gain(p.id)})).sort((a,b)=>b.g-a.g)}

function rankHtml(){
  const r=ranking();let rk=0,last=null,shown=0;
  return `<div class="lb plist">${r.map((x,i)=>{if(x.g!==last){rk=i+1;last=x.g}return `<div class="pl"><div class="rank">${['🥇','🥈','🥉'][rk-1]||rk}</div>${av(x.p,48)}<div class="nm">${esc(x.p.name)}</div><div class="sc2">${x.g}</div></div>`}).join('')||'<div class="empty"><span>👥</span>Ajoute des joueurs pour faire un tournoi.</div>'}</div>`;
}

/* ----- écran ----- */
function draw(){
  const box=document.getElementById('tourBox');if(!box)return;
  if(!TOUR||TOUR.phase==='setup')return drawSetup(box);
  if(TOUR.phase==='end')return drawEnd(box);
  drawRun(box);
}
function drawSetup(box){
  const cat=catalog(),few=cat.filter(g=>g.few).length;
  const isPick=setup.mode==='pick';
  const pool=cat.filter(g=>!g.few&&(!setup.short||g.mins<=10));
  const n=Math.min(setup.n,pool.length);
  box.innerHTML=`<div class="row" style="margin:6px 0 12px"><button class="btn ${isPick?'':'ghost'} small" onclick="tourMode('pick')">✋ Je choisis les jeux</button><button class="btn ${isPick?'ghost':''} small" onclick="tourMode('rand')">🎲 Aléatoire</button></div>`
  +(isPick?`<div class="hint" style="margin-top:0">Touche les jeux dans l'ordre où tu veux les jouer. Touche encore pour retirer.</div>
    <div id="tourPick">${cat.map(g=>{const k=setup.picked.indexOf(g.id);return `<button class="gcard" style="margin:6px 0;padding:12px 14px;background:${k>=0?'var(--cy,#2dd4bf)':'var(--card,#1d1740)'};color:${k>=0?'#06261f':'inherit'};${g.few?'opacity:.55':''}" onclick="tourTog('${g.id}')"><div class="ge" style="font-size:30px;animation:none">${g.emoji}</div><div style="flex:1"><h3 style="font-size:17px">${esc(g.name)}</h3><p style="font-size:12px">👥 ${g.min}+ · ~${g.mins} min${g.few?' · pas assez de joueurs':''}</p></div><b style="font-size:22px">${k>=0?k+1:''}</b></button>`}).join('')}</div>
    <button class="btn" ${setup.picked.length<2?'disabled':''} onclick="tourStart()">🚀 Lancer le tournoi (${setup.picked.length} jeux)</button>`
  :`<div class="hint" style="margin-top:0">L'appli tire des jeux différents, jouables avec ${players.length||'vos'} joueur${players.length>1?'s':''}${few?` (${few} jeu${few>1?'x':''} écarté${few>1?'s':''} : trop peu de joueurs)`:''}.</div>
    <div class="secTitle">Nombre de jeux</div>
    <div class="row">${[3,5,7,10].map(k=>`<button class="btn ${setup.n===k?'':'ghost'} small" onclick="tourN(${k})">${k}</button>`).join('')}</div>
    <div class="tog" onclick="tourShort()">⚡ Jeux courts seulement (10 min max)<div class="sw ${setup.short?'on':''}"></div></div>
    <div class="hint">${pool.length} jeux possibles${n<setup.n?` : le tournoi n'en aura que ${n}`:''}.</div>
    <button class="btn" ${n<2?'disabled':''} onclick="tourStart()">🎲 Tirer ${n} jeux et lancer</button>`);
}
function drawRun(box){
  const cur=TOUR.list[TOUR.i],g=byId(cur)||{emoji:'🎮',name:cur};
  const next=TOUR.list.slice(TOUR.i+1).map(id=>{const x=byId(id);return x?x.emoji+' '+esc(x.name):esc(id)});
  box.innerHTML=`<div class="banner">Jeu ${TOUR.i+1} / ${TOUR.list.length}</div>
    <div class="gcard" style="background:linear-gradient(135deg,#7c3aed,#db2777);margin:10px 0;cursor:default"><div class="ge">${g.emoji}</div><div><h3>${esc(g.name)}</h3><p>${TOUR.launched?'Partie lancée : à la fin, reviens ici (bouton ←) puis valide.':'Prêts ? Choisissez les réglages du jeu, puis jouez.'}</p></div></div>
    ${TOUR.launched
      ?`<button class="btn" onclick="tourNext()">✅ Jeu terminé : ${TOUR.i<TOUR.list.length-1?'jeu suivant':'voir le classement final'}</button><div class="row"><button class="btn ghost small" onclick="tourLaunch()">🔁 Rouvrir le jeu</button></div>`
      :`<button class="btn" onclick="tourLaunch()">🚀 Lancer ${esc(g.name)}</button><div class="row">${TOUR.mode==='rand'?`<button class="btn ghost small" onclick="tourReroll()">🎲 Autre jeu</button>`:''}<button class="btn ghost small" onclick="tourNext()">⏭ Passer</button></div>`}
    <div class="secTitle">🏆 Classement du tournoi</div>${rankHtml()}
    ${next.length?`<div class="hint">À suivre : ${next.join(' → ')}</div>`:''}
    <div class="row" style="margin-top:8px"><button class="btn ghost small" onclick="tourStop()">🛑 Arrêter le tournoi</button></div>`;
}
function drawEnd(box){
  const r=ranking(),top=r.length&&r[0].g,win=r.filter(x=>x.g===top&&top>0);
  box.innerHTML=`<div class="banner">🏁 Tournoi terminé !</div>
    ${win.length?`<div class="center" style="margin:10px 0"><div class="hint">${win.length>1?'Égalité en tête':'Vainqueur'}</div>${win.map(x=>`<div style="display:inline-block;margin:4px 8px">${av(x.p,90)}<div class="who" style="font-weight:900;font-size:20px">${esc(x.p.name)}</div></div>`).join('')}</div>`:''}
    <div class="hint">${TOUR.list.length} jeu${TOUR.list.length>1?'x':''} joués.</div>${rankHtml()}
    <button class="btn" onclick="tourNew()">🔁 Nouveau tournoi</button><button class="btn ghost" onclick="tourClose()">Fermer</button>`;
}

/* ----- actions ----- */
window.tourOpen=()=>{go('tour')};
window.tourMode=m=>{setup.mode=m;saveCfg();sfx.tap();draw()};
window.tourN=k=>{setup.n=k;saveCfg();sfx.tap();draw()};
window.tourShort=()=>{setup.short=!setup.short;saveCfg();sfx.tap();draw()};
window.tourTog=id=>{const k=setup.picked.indexOf(id);if(k>=0)setup.picked.splice(k,1);else setup.picked.push(id);saveCfg();sfx.tap();draw()};
window.tourStart=()=>{
  if(players.length<2){toast('Ajoute au moins 2 joueurs');return}
  const cat=catalog();let list;
  if(setup.mode==='pick')list=setup.picked.filter(id=>cat.some(g=>g.id===id));
  else list=shuffle(cat.filter(g=>!g.few&&(!setup.short||g.mins<=10))).slice(0,setup.n).map(g=>g.id);
  if(list.length<2){toast('Il faut au moins 2 jeux');return}
  TOUR={phase:'run',mode:setup.mode,list,i:0,launched:false,base:Object.assign({},scores)};save();sfx.tap();draw();
};
window.tourLaunch=()=>{
  const g=byId(TOUR.list[TOUR.i]);if(!g){toast('Jeu introuvable');return}
  TOUR.launched=true;save();g.card.click();
};
window.tourReroll=()=>{
  const used=new Set(TOUR.list),cat=catalog().filter(g=>!g.few&&!used.has(g.id)&&(!setup.short||g.mins<=10));
  if(!cat.length){toast('Plus d\'autre jeu possible');return}
  TOUR.list[TOUR.i]=rnd(cat).id;save();sfx.tap();draw();
};
window.tourNext=()=>{
  TOUR.i++;TOUR.launched=false;if(TOUR.i>=TOUR.list.length){TOUR.phase='end';TOUR.i=TOUR.list.length-1}
  save();sfx.tap();draw();
};
window.tourStop=()=>confirmBox('Arrêter le tournoi et voir le classement ?','Arrêter',()=>{TOUR.phase='end';save();draw()});
window.tourNew=()=>{TOUR=null;save();draw()};
window.tourClose=()=>{TOUR=null;save();back()};

/* ----- branchement dans l'appli ----- */
const scr=document.createElement('div');scr.className='screen';scr.id='tour';
scr.innerHTML='<div class="top"><button class="iconb" onclick="back()">←</button><h2>🏆 Tournoi</h2></div><div id="tourBox"></div>';
const ref=document.getElementById('scores');ref.parentNode.insertBefore(scr,ref);
renders.tour=draw;
const row=document.querySelector('#home .row');
if(row){const b=document.createElement('button');b.className='btn ghost small';b.id='tourBtn';b.onclick=()=>tourOpen();row.appendChild(b)}
const lab=()=>{const b=document.getElementById('tourBtn');if(b)b.textContent=TOUR&&TOUR.phase==='run'?'🏆 Tournoi en cours':'🏆 Tournoi'};
lab();const _hr=renders.home;renders.home=()=>{_hr();lab()};

// ----- Tournoi sur la télé et en ligne : l'écran « tour » est publié comme un écran d'attente avec le classement du tournoi -----
const tourInfo=()=>{
  if(!TOUR||TOUR.phase==='setup')return '🏆 Tournoi : préparation';
  if(TOUR.phase==='end'){const r=ranking(),top=r.length?r[0].g:0,w=r.filter(x=>x.g===top&&top>0).map(x=>x.p.name);return '🏁 Tournoi terminé'+(w.length?' · '+(w.length>1?'égalité : ':'vainqueur : ')+w.join(', '):'')}
  const g=byId(TOUR.list[TOUR.i]);return '🏆 Tournoi · jeu '+(TOUR.i+1)+'/'+TOUR.list.length+' : '+(g?g.emoji+' '+g.name:TOUR.list[TOUR.i]);
};
const onTour=()=>{const sc=document.querySelector('.screen.active');return !!sc&&sc.id==='tour'};
// Pendant un jeu du tournoi : bandeau « Tournoi · jeu i/N » et points du tournoi à la place des scores totaux
const tourRun=()=>!!TOUR&&TOUR.phase==='run';
const tourTag=()=>{const g=byId(TOUR.list[TOUR.i]);return '🏆 Jeu '+(TOUR.i+1)+'/'+TOUR.list.length};
const gainByName=n=>{const p=players.find(x=>x.name===n);return p?gain(p.id):null};
function tourWrap(st,arr){
  if(!st||!tourRun()||onTour())return st;
  if(st.t)st.t=tourTag()+' · '+st.t;
  if(st.m==='idle'&&st.next)st.next=tourTag()+' · '+st.next;
  if(st.board)st.board=st.board.map(b=>{
    if(arr){const g=gainByName(b[0]);return g==null?b:[b[0],b[1],b[2],g,b[4]]}
    const g=gainByName(b.n);if(g==null)return b;const o=Object.assign({},b);o.s=g;return o}).sort((a,b)=>arr?b[3]-a[3]:b.s-a.s);
  return st;
}if(typeof tvState==='function'){const _ts=tvState;tvState=function(){
  if(onTour()){return {m:'idle',next:tourInfo(),board:ranking().map(x=>{const o=tvPl(x.p.id,{});o.s=x.g;o.g=x.g;return o}).sort((a,b)=>b.s-a.s)}}
  return tourWrap(_ts.apply(this,arguments),false)}}
if(typeof olScreen==='function'){const _os=olScreen;olScreen=function(){
  if(onTour()){return {m:'idle',next:tourInfo(),board:ranking().map(x=>[x.p.name,x.p.emoji||'😎',x.p.color,x.g,x.g]).sort((a,b)=>b[3]-a[3])}}
  return tourWrap(_os.apply(this,arguments),true)}}})();
