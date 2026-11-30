/* ================== v1.26 : PHOTOS DES PERSOS DANS LES JEUX ==================
   Planches pvsheetN.jpg + index PV_IMG (« idUnivers|nom » -> [planche, case]) générés par draft/persos_photos.py (persoimg.js).
   Une photo s'ajoute toute seule (MutationObserver) :
   - dans la zone secrète #rev (.sc .w) : L'Imposteur, L'Infiltré, Mon perso est celui qui…, Devine le perso, Mot de passe,
     L'Imposteur dessin… → visible seulement par celui qui maintient le doigt (la télé retire .reveal)
   - sous le mot de Sur le front (.frword)
   Le perso est retrouvé par son nom + l'univers de la partie (pour ne pas confondre « Panda » de JJK avec l'animal). */
(function(){
if(typeof PV_IMG==='undefined')return;
const [CW,CH,GG,COLS,ROWS]=window.PV_GEO||[120,180,2,10,10],SW=(CW+2*GG)*COLS,SH=(CH+2*GG)*ROWS;
const nrm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/\s*\(.*?\)\s*/g,' ').replace(/[^a-z0-9]+/g,' ').trim();
const BY={};Object.keys(PV_IMG).forEach(k=>{const i=k.indexOf('|'),u=k.slice(0,i),n=nrm(k.slice(i+1));(BY[n]=BY[n]||[]).push({u,k})});
const ANI=UNIV.filter(u=>u.anime);
/* univers cités dans un texte (« 🍥 Naruto », « 🎲 Naruto, Bleach +2 »…) */
function uidsIn(t){t=String(t||'');return ANI.filter(u=>u.name&&t.includes(u.name)).map(u=>u.id)}
const tid=id=>id&&/^u_/.test(id)?id.slice(2):null;
const ANIME_TH=/^(anime|mix(anime|sh)|animclass|objanime)$/;
/* Contexte de la partie en cours : liste d'ids d'univers (null = inconnu), any = on accepte un nom unique parmi les animés */
function ctx(scr,word,extra){
  const r={ids:[],any:false};const add=a=>a&&a.forEach(x=>x&&r.ids.push(x));
  try{
    if(scr==='game'&&typeof G!=='undefined'&&G){const t=word===G.impWord?(G.impReal||G.real):G.real;add(uidsIn(t));add(uidsIn(G.theme));if(/animé|anime\b|shōnen|shonen/i.test(String(t||'')+String(G.theme||'')))r.any=true}
    else if(scr==='men'){if(menCfg.src==='theme'){const u=tid(menCfg.theme);if(u)add([u]);else if(ANIME_TH.test(menCfg.theme))r.any=true}else r.any=true}
    else if(scr==='spy')r.any=true;
    else if(scr==='nx'&&typeof X!=='undefined'&&X){
      if(X.u&&X.u.id&&X.u.id!=='mix')add([X.u.id]);
      if(X.uOf)add(Object.values(X.uOf).map(u=>u&&(u.id||u)));
      if(X.cands)add(X.cands.map(u=>u.id));
      const th=X.wth||X.th;if(th&&th.id){const u=tid(th.id);if(u)add([u]);else if(ANIME_TH.test(th.id))r.any=true}
    }
  }catch(e){}
  add(uidsIn(extra));
  return r}
function find(word,c){const l=BY[nrm(word)];if(!l)return null;
  const m=l.find(x=>c.ids.includes(x.u));if(m)return m.k;
  if(c.any)return l[0].k;
  return null}
window.pvPic=function(key,w,cls){const k=PV_IMG[key];if(!k)return '';const col=k[1]%COLS,row=Math.floor(k[1]/COLS),ox=col*(CW+2*GG)+GG,oy=row*(CH+2*GG)+GG;
  return `<span class="pvp ${cls||''}" style="width:${w}px;height:${Math.round(w*1.5)}px;background-image:url(pvsheet${k[0]}.jpg);background-size:${(SW/CW*100).toFixed(3)}% ${(SH/CH*100).toFixed(3)}%;background-position:${(ox/(SW-CW)*100).toFixed(4)}% ${(oy/(SH-CH)*100).toFixed(4)}%"></span>`};
window.pvFind=function(word,uids){return find(word,{ids:uids||[],any:!uids})};
const st=document.createElement('style');st.textContent=`
.pvp{display:inline-block;flex:none;border-radius:14px;background-repeat:no-repeat;background-color:#1a1a2e;box-shadow:0 2px 14px #0009;border:2px solid #ffffff30;vertical-align:middle}
.pvwrap{display:flex;justify-content:center;margin:2px 0 8px}
.frw .pvwrap{margin:0 0 6px}`;document.head.appendChild(st);
function scan(){
  document.querySelectorAll('#rev .sc .w:not([data-pv]), .frword:not([data-pv])').forEach(el=>{
    el.setAttribute('data-pv','1');
    const word=(el.textContent||'').trim();if(!word||/spoiler/i.test(word)||word.length>40)return;
    const scrEl=el.closest('.screen'),scr=scrEl&&scrEl.id;
    const box=el.closest('.sc')||el.closest('.frw');const extra=box?Array.from(box.querySelectorAll('.t,.frth')).map(e=>e.textContent).join(' '):'';
    const key=find(word,ctx(scr,word,extra));if(!key)return;
    const fr=el.classList.contains('frword');
    el.insertAdjacentHTML('beforebegin',`<div class="pvwrap">${pvPic(key,fr?96:120)}</div>`);
  })}
/* ---------- Quiz : « Qui est ce perso ? » avec la photo (pas en mode QR « tous en même temps » : la page des joueurs n'a pas les images) ---------- */
function pvQz(cat,lv){
  const us=qzGenUnivs().filter(u=>(cat==='sh')===isShU(u)),lvOf=i=>i<6?1:i<16?2:3;if(!us.length)return null;
  for(let t=0;t<30;t++){
    const u=rnd(us),ok=u.chars.map((c,i)=>[c,i]).filter(x=>qzCharOk(x[0])&&PV_IMG[u.id+'|'+x[0]]);if(ok.length<4)continue;
    const [ch,i]=rnd(ok);if(!lv.includes(lvOf(i)))continue;
    const key=u.id+'|'+ch,same=PV_IMG[key].join();
    const w=shuffle(u.chars.filter((c,j)=>j<40&&c!==ch&&qzCharOk(c)&&!(PV_IMG[u.id+'|'+c]&&PV_IMG[u.id+'|'+c].join()===same))).slice(0,3);if(w.length<3)continue;
    /* caractères invisibles : la question reste unique pour l'anti-répétition du quiz */
    return {c:cat,l:lvOf(i),q:`Qui est ce perso de ${u.name} ?`+'⁠'.repeat(1+i%60)+'​'.repeat(1+Math.floor(i/60)),a:[ch],w,gen:1,pv:key}}
  return null}
if(typeof qzGen==='function'){const _g=qzGen;qzGen=function(cat,lv){if(!(typeof X!=='undefined'&&X&&X.mode==='live')&&Math.random()<.35){const r=pvQz(cat,lv);if(r)return r}return _g(cat,lv)}}
function scanQz(){document.querySelectorAll('.qzq:not([data-pv])').forEach(el=>{el.setAttribute('data-pv','1');
  try{const s=X&&X.q&&X.q.src;if(s&&s.pv&&PV_IMG[s.pv])el.insertAdjacentHTML('beforebegin',`<div class="pvwrap">${pvPic(s.pv,150)}</div>`)}catch(e){}})}
const _scan=scan;scan=function(){_scan();scanQz()};
/* notes de MAJ : ajoutées à la version en cours (APP_VER), pour ne pas gêner les autres fichiers qui écrivent aussi leurs notes */
try{if(typeof PATCH!=='undefined'){let e=PATCH.find(p=>p[0]===APP_VER);if(!e){e=[APP_VER,'30 novembre 2026',[]];PATCH.unshift(e)}e[2].push(...[`📸 Photos des persos dans les jeux : ${new Set(Object.values(PV_IMG).map(String)).size} persos d'animés illustrés`,'🤫 Quand on te donne un perso (L\'Imposteur, L\'Infiltré, Mon perso est celui qui…, Devine le perso, Mot de passe, L\'Imposteur dessin…), sa photo s\'affiche dans ta zone secrète','🙆 Sur le front : la photo du perso s\'affiche sous le nom','🧠 Le Quiz : nouvelle question « Qui est ce perso ? » avec la photo (sauf en mode QR « tous en même temps »)'])}
  /* plusieurs fichiers ajoutent leurs notes : on remet les versions dans l'ordre (la plus récente en haut) */
  const vn=v=>String(v).split('.').map(Number);PATCH.sort((a,b)=>{const x=vn(a[0]),y=vn(b[0]);for(let i=0;i<Math.max(x.length,y.length);i++){const d=(y[i]||0)-(x[i]||0);if(d)return d}return 0})}catch(e){}
let q=0;new MutationObserver(()=>{if(!q){q=1;setTimeout(()=>{q=0;scan()},0)}}).observe(document.body,{childList:true,subtree:true});
})();
