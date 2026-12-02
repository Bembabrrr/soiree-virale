/* ==================== Soirée Virale : TROUVE LE LIEN ====================
   D'après la vidéo TikTok @localsaiyans « Trouve le lien !!!! » : on montre des persos, il faut deviner leur point commun caché.
   - À chaque manche, un arbitre (chacun son tour, ou une équipe) : il découvre le lien tiré par l'appli en cachette,
     OU il écrit lui-même ses persos et son lien (bouton 💡 Idée). Les autres proposent à voix haute, l'arbitre juge.
   - Affichage : tous les persos d'un coup (trouvé = +2) OU un par un (trouvé avec 1 perso = +N, puis −1 par perso en plus).
   - Base LIE_RAW : « sous-catégorie|lien|perso;perso;…|explication facultative ». Les liens écrits par les arbitres
     sont gardés dans sv_liemine (« ✍️ Mes liens »). Volet « Sans animés » (online.js) : les liens animés sont retirés.
   Chargé APRÈS index.html (et online.js) : il réutilise leurs fonctions (nc, catTree, tmBuild, addPts, bagPick…). */

const LIE_PATCH_VER='1.24',LIE_PATCH_VER2='1.26';
document.head.insertAdjacentHTML('beforeend',`<style>
.g-lie{background:linear-gradient(135deg,#22d3ee,#6366f1 50%,#831843);box-shadow:0 12px 34px #22d3ee40}
.lihd{text-align:center;margin:6px 0 4px}
.lihd .q{font-size:26px;font-weight:900;line-height:1.12;background:linear-gradient(90deg,#25F4EE,#FE2C55);-webkit-background-clip:text;background-clip:text;color:transparent}
.ligrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}
.licard{min-height:88px;border-radius:18px;background:var(--card);border:2px solid #25f4ee66;display:flex;align-items:center;justify-content:center;text-align:center;padding:10px;font-weight:900;font-size:19px;line-height:1.15;box-shadow:0 0 16px #25f4ee22;animation:lipop .45s cubic-bezier(.2,1.6,.4,1) both;word-break:break-word}
.licard.hid{border-style:dashed;border-color:#ffffff26;color:var(--mu);font-size:34px;box-shadow:none;animation:none}
.licard.one{grid-column:1/-1}
.lians{text-align:center;margin:14px 0 4px}.lians .t{font-size:13px;color:var(--mu);font-weight:800;letter-spacing:.08em;text-transform:uppercase}
.lians .v{font-size:28px;font-weight:900;color:var(--cy);margin-top:6px;line-height:1.15;animation:lipop .5s cubic-bezier(.2,1.6,.4,1)}
.lipts{text-align:center;font-weight:900;color:#facc15;margin:4px 0}
.lirev .reveal{height:auto;min-height:88px;margin-top:8px;padding:12px}
.lirev .reveal .hc{font-size:15px}.lirev .reveal .hc span{font-size:26px;margin-bottom:4px}
.lirev .reveal .sc{font-size:22px;font-weight:900;color:var(--cy)}
.lisec{font-size:26px;font-weight:900;margin:6px 0;line-height:1.15}
.licard.pic{flex-direction:column;justify-content:flex-start;gap:6px;padding:6px 6px 9px;font-size:16px}
.licard img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:13px;display:block;background:#0006}
.licard.one img{width:52%}
.licard small{display:block;font-size:12px;color:var(--mu);font-weight:700;margin-top:-2px}
.ligrid.g3{grid-template-columns:repeat(3,1fr);gap:8px}.ligrid.g3 .licard.pic{font-size:13.5px;padding:5px 5px 7px}.ligrid.g3 .licard.one{grid-column:auto}.ligrid.g3 .licard.one img{width:100%}
@keyframes lipop{from{transform:scale(.4);opacity:0}to{transform:scale(1);opacity:1}}
</style>`);

/* ---------------------------------------------------------------- catégories */
const LIE_SUBS=[
 ['a_top','anime','⭐','Animés ultra connus'],['a_sh','anime','⚔️','Shōnen de combat'],['a_old','anime','🏯','Vieux shōnen & moins connus'],
 ['a_dark','anime','🩸','Seinen, SF & isekai'],['a_fact','anime','🧠','Anecdotes (noms cachés, inspirations…)'],
 ['f_ani','fun','😂','Drôles : animés'],['f_gen','fun','🤣','Drôles : films, séries & vraie vie'],
 ['m_mix','mix','🔀','Animés × vie réelle'],
 ['a_new','anime','🆕','Animés récents'],['a_spo','anime','🏐','Animés de sport'],
 ['g_film','gen','🎬','Films & séries'],['g_kids','gen','🧸','Dessins animés & Disney'],['g_marv','gen','🦸','Super-héros'],['g_foot','gen','⚽','Foot'],['g_spo','gen','🏅','Autres sports'],
 ['g_mus','gen','🎵','Musique & rap'],['g_kpop','gen','💜','K-pop'],['g_jv','gen','🎮','Jeux vidéo & Pokémon'],['g_hist','gen','📜','Histoire & mythes'],['g_web','gen','⭐','Stars & Internet']];
const LIE_TREE=[['anime','🎌 Animés & mangas',CT1],['fun','😂 Liens drôles',CT1],['mix','🔀 Mélanges',CT1],['gen','🌍 Culture générale',CT1]];
const LIE_ANI=new Set(['a_top','a_sh','a_old','a_dark','a_fact','a_new','a_spo','f_ani','m_mix']);
const LIE_NEW125=['a_new','a_spo','g_marv','g_kpop'];

/* ---------------------------------------------------------------- base de liens : voir lien_data.js (LIE_RAW) et lien_img.js (LIE_IMG) */
let LIE_DB=null;
/* perso = « Nom{aide photo}=note » → {n: nom affiché, k: clé de la photo, o: note}. Même clé que photos\lien_photos.py (lie_key) */
const LIE_TOK=/^([^{=]*)(\{[^}]*\})?\s*(?:=(.*))?$/;
function lieSlug(s){return String(s).normalize('NFD').replace(/\p{Mn}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_+|_+$/g,'').slice(0,60).replace(/^_+|_+$/g,'')}
function lieTok(t){t=String(t).trim();const m=t.match(LIE_TOK);if(!m)return {n:t,k:lieSlug(t),o:''};
  const n=m[1].trim(),br=m[2]?m[2].slice(1,-1):'',bare=n.replace(/^⚠️\s*Spoiler[^:]*:\s*/,'');return {n,k:lieSlug(bare+(br?' '+br:'')),o:(m[3]||'').trim()}}
const lieImg=p=>p&&p.k&&typeof LIE_IMG!=='undefined'&&LIE_IMG.has(p.k)?'lie/'+p.k+'.jpg':'';
function lieDB(){if(LIE_DB)return LIE_DB;const L=[];
  (typeof LIE_RAW==='string'?LIE_RAW:'').trim().split('\n').forEach(l=>{const p=l.split('|');if(p.length<3)return;const c=p[2].split(';').map(x=>x.trim()).filter(Boolean).map(lieTok);if(c.length>=3)L.push({s:p[0].trim(),t:p[1].trim(),c,i:(p[3]||'').trim()})});
  store.get('sv_liemine',[]).forEach(m=>{if(m&&m.t&&m.c&&m.c.length>=3)L.push({s:'mine',t:m.t,c:m.c.map(x=>({n:x,k:lieSlug(x),o:''})),i:'',mine:1})});
  return LIE_DB=L}
const lieNA=()=>typeof NA!=='undefined'&&!!NA&&!!NA.on;
function lieItems(){const db=lieDB(),na=lieNA();
  return LIE_SUBS.filter(s=>!(na&&LIE_ANI.has(s[0]))).map(([id,p,e,name])=>({id,p,emoji:e,name,n:db.filter(x=>x.s===id).length}))
    .concat([{id:'mine',p:'mine',emoji:'✍️',name:'Mes liens',n:db.filter(x=>x.mine).length}]).filter(i=>i.n)}

/* ---------------------------------------------------------------- réglages */
function lieCfg(c){const d={lieSrc:'app',lieShow:'all',lieN:4,lieTours:1,liePic:'both'};Object.keys(d).forEach(k=>{if(c[k]===undefined)c[k]=d[k]});
  if(!c.lie125){c.lie125=1;if(Array.isArray(c.lieCats))LIE_NEW125.forEach(id=>{if(!c.lieCats.includes(id))c.lieCats.push(id)})}return c}
function lieExtra(c){lieCfg(c);const items=lieItems();selFix(c,'lieCats',items);
  return `<div class="sec"><h4>Qui choisit les persos ?</h4>${nxSeg('lieSrc',[['app',"🤖 L'appli"],['player',"✍️ L'arbitre"]])}
    <div class="hint">${c.lieSrc==='app'?"À chaque manche, l'appli tire un lien secret et ses persos. L'arbitre de la manche voit la réponse en cachette et juge les propositions.":"À chaque manche, l'arbitre écrit ses persos et son lien (bouton 💡 pour une idée). Il gagne +1 si quelqu'un trouve."}</div></div>
  <div class="sec"><h4>Affichage des persos</h4>${nxSeg('lieShow',[['all',"👀 Tous d'un coup"],['one','☝️ Un par un']])}
    <div class="hint">${c.lieShow==='all'?'Tous les persos visibles direct, comme dans la vidéo. Trouvé = +2.':`Un perso de plus à chaque essai raté. Trouvé avec 1 perso = +${c.lieN}, avec 2 = +${c.lieN-1}… avec tous = +1.`}</div></div>
  <div class="sec"><h4>Photos des persos</h4>${nxSeg('liePic',[['both','🖼️ Photo + nom'],['pic','🕵️ Photo seule']])}
    <div class="hint">${c.liePic==='pic'?"Plus dur : on ne voit que la photo, il faut d'abord reconnaître le perso. Les noms s'affichent à la fin (et quand un perso n'a pas de photo).":'Chaque perso a sa photo et son nom.'}</div></div>
  <div class="sec"><h4>Persos par lien</h4><div class="stepper"><button onclick="nxStep('lieN',-1,3,6)">−</button><b>${c.lieN}</b><button onclick="nxStep('lieN',1,3,6)">＋</button><span class="hint" style="margin:0">moins si le lien n'en a pas assez</span></div></div>
  <div class="sec"><h4>Tours de table</h4>${nxSeg('lieTours',[[1,'1'],[2,'2'],[3,'3'],[5,'5']])}<div class="hint">${c.tm?'Chaque équipe':'Chacun'} est l'arbitre ${c.lieTours} fois.</div></div>
  <div class="sec"><h4>Liens (${selTot(c,'lieCats',items)})</h4>${catTree('lie',items,{tree:LIE_TREE,mineLabel:'✍️ Mes liens',path:treePath,sel:()=>nc('lie').lieCats,set:a=>{nc('lie').lieCats=a},min1:1,rr:()=>renders.nxSetup(),chip:i=>chipA('lieCats',i)})}
    <div class="hint">${c.lieSrc==='app'?'':'💡 Les idées de l\'arbitre sont tirées dans ces catégories. '}Liens sérieux, anecdotes et liens drôles (« gros pervers », « mythos professionnels »…). Les liens écrits par les arbitres sont gardés dans « ✍️ Mes liens ».</div></div>`}

/* ---------------------------------------------------------------- partie */
function liePool(){const c=nc('lie'),db=lieDB(),na=lieNA(),sel=c.lieCats||[],ok=x=>!(na&&LIE_ANI.has(x.s));
  let p=db.filter(x=>sel.includes(x.s)&&ok(x));if(!p.length)p=db.filter(ok);return p.length?p:db}
/* Anti-répétition : bagPick fait tourner tous les liens avant d'en revoir un ; sv_lieseen garde les 500 derniers persos montrés.
   On préfère le lien qui a le plus de persos pas vus, puis ses persos pas vus, puis les plus anciens. */
const lieId=p=>p.k||p.n;
function lieDraw(){const pool=liePool(),arr=store.get('sv_lieseen',[]),seen=new Set(arr),N=X.N||4;
  const fresh=L=>L.c.reduce((s,p)=>s+(seen.has(lieId(p))?0:1),0);
  const L=bagPick('lie',pool,x=>x.t,f=>{let best=f[0],bs=-1;for(let i=0;i<12;i++){const x=rnd(f),s=Math.min(fresh(x),N)+Math.random()*.9;if(s>bs){bs=s;best=x}}return best});
  const n=Math.min(N,L.c.length),pos=id=>arr.lastIndexOf(id);
  const a=shuffle(L.c.filter(p=>!seen.has(lieId(p)))),b=L.c.filter(p=>seen.has(lieId(p))).sort((x,y)=>pos(lieId(x))-pos(lieId(y)));
  const c=shuffle(a.concat(b).slice(0,n));store.set('sv_lieseen',arr.filter(id=>!c.some(p=>lieId(p)===id)).concat(c.map(lieId)).slice(-500));
  return {t:L.t,i:L.i,s:L.s,c}}
function lieStart(){const c=lieCfg(nc('lie'));X.r=0;X.R=X.ids.length*c.lieTours;X.src=c.lieSrc;X.show=c.lieShow;X.N=c.lieN;X.pic=c.liePic;X.tot={};lieRound()}
function lieRound(){X.r++;X.arb=X.ids[(X.r-1)%X.ids.length];X.L=null;X.k=1;X.win=null;X.rp={};X.seen=false;X.draft=null;X.phase='lpass'}
function lieMe(){sfx.tap();if(X.src==='app'){X.L=lieDraw();X.seen=false;X.phase='lsee'}else X.phase='lwrite';renderNx()}
function lieOther(fromPlay){X.L=lieDraw();X.seen=false;X.k=1;X.phase='lsee';sfx.tap();toast(fromPlay?"🔄 Nouveau lien : l'arbitre regarde à nouveau":'🔄 Nouveau lien');renderNx()}
function lieIdea(){const L=lieDraw();X.draft={t:L.t,c:L.c.map(p=>p.n.replace(/^⚠️\s*Spoiler[^:]*:\s*/,''))};sfx.tap();renderNx()}
function lieWrite(){const t=($('#liT').value||'').trim(),c=[];for(let k=0;k<X.N;k++){const e=$('#liP'+k),v=e?e.value.trim():'';if(v)c.push(v)}
  if(!t){toast('Écris le lien secret');return}if(c.length<3){toast('Au moins 3 persos');return}
  X.L={t,c:c.map(x=>({n:x,k:lieSlug(x),o:''})),i:'',own:1};X.draft=null;
  const m=store.get('sv_liemine',[]).filter(x=>x.t.toLowerCase()!==t.toLowerCase());m.unshift({t,c});store.set('sv_liemine',m.slice(0,300));LIE_DB=null;
  X.k=1;X.phase='lplay';sfx.ok();renderNx()}
const liePts=()=>X.show==='all'?2:Math.max(1,X.L.c.length-X.k+1);
const lieGuess=()=>X.ids.filter(id=>id!==X.arb);
function lieFound(){const g=lieGuess();if(g.length===1){lieWin(g[0]);return}
  openModal(`<h3>✅ Qui a trouvé en premier ?</h3><div class="chips" style="justify-content:center">${g.map(id=>{const p=playerById(id);return `<button class="chip" onclick="closeModal();lieWin('${id}')">${av(p,28)}${esc(p.name)}</button>`}).join('')}</div><button class="btn ghost" onclick="closeModal()">Annuler</button>`)}
function lieWin(id){const pts=liePts();X.rp={};X.win=id||null;
  if(id){addPts(id,pts);X.rp[id]=pts;X.tot[id]=(X.tot[id]||0)+pts;
    if(X.src==='player'){addPts(X.arb,1);X.rp[X.arb]=(X.rp[X.arb]||0)+1;X.tot[X.arb]=(X.tot[X.arb]||0)+1}sfx.win();vibe([60,40,60])}else sfx.bad();
  X.phase='lres';renderNx()}
function lieNext(){sfx.tap();if(X.r>=X.R){X.phase='lend';sfx.win()}else lieRound();renderNx()}
/* mode : 'play' (les autres cherchent : en « photo seule », pas de nom) · 'see' / 'res' (noms + petites notes) */
function lieCards(shown,mode){const c=X.L.c,n=c.length;
  return c.map((p,k)=>{if(k>=shown)return `<div class="licard hid${n%2&&k===n-1?' one':''}">?</div>`;
    const im=lieImg(p),noName=mode==='play'&&X.pic==='pic'&&im;
    return `<div class="licard${im?' pic':''}${n%2&&k===n-1?' one':''}" style="animation-delay:${k*.08}s">${im?`<img src="${im}" alt="" onerror="this.remove()">`:''}${noName?'':`<b>${esc(p.n)}</b>`}${mode!=='play'&&p.o?`<small>${esc(p.o)}</small>`:''}</div>`}).join('')}
const lieGrid=()=>`ligrid${X.L&&X.L.c.length>4&&X.L.c.some(lieImg)?' g3':''}`;
function lieRender(b){
  const arb=playerById(X.arb),an=esc(arb.name),tm=tmMembers(X.arb,'');
  const tag=`<div class="hint center" style="margin:0 0 4px">Manche ${X.r}/${X.R} · ⚖️ Arbitre : <b>${an}</b>${tm?' ('+tm+')':''}</div>`;
  if(X.phase==='lpass'){
    b.innerHTML=`${topBar('🔗 Manche '+X.r+'/'+X.R)}<div class="pass"><div class="lbl">Passe le téléphone à l'arbitre</div>${av(arb,130)}<div class="who">${an}</div>${tm?`<div class="hint center" style="font-weight:800">${tm} : regardez ensemble</div>`:''}
      <div class="hint center">${X.src==='app'?"Il va découvrir le lien secret.":"Il va écrire ses persos et son lien."} Les autres, on ne regarde pas 🙈</div></div>
      <button class="btn cy" onclick="lieMe()">C'est moi 👀</button>`;return}
  if(X.phase==='lsee'){
    b.innerHTML=`${topBar(an,av(arb,40))}${holdHtml(`<div class="hint" style="margin:0;font-weight:800">🔗 LE LIEN SECRET</div><div class="lisec">${esc(X.L.t)}</div>${X.L.i?`<div class="hint" style="margin:0">${esc(X.L.i)}</div>`:''}`,'Maintiens le doigt appuyé<br>pour voir le lien secret')}
      <div class="hint center" style="margin-top:12px">Les persos que les autres vont voir :</div><div class="${lieGrid()}">${lieCards(X.L.c.length,'see')}</div>
      <div class="row"><button class="btn ghost small" onclick="lieOther()">🔄 Je connais pas, autre lien</button></div>
      <button class="btn" id="nextBtn" ${X.seen?'':'disabled'} onclick="X.phase='lplay';X.k=1;sfx.tap();renderNx()">J'ai vu, on montre aux autres ➜</button>`;
    bindHold(()=>{if(!X.seen){X.seen=true;const nb=$('#nextBtn');if(nb)nb.disabled=false;vibe(25)}});return}
  if(X.phase==='lwrite'){const v=X.draft||{t:'',c:[]};
    b.innerHTML=`${topBar(an,av(arb,40))}<div class="say">✍️ <div><b>Choisis tes persos et leur point commun caché</b><span class="hint" style="margin:0">Des persos d'univers différents, c'est plus dur. Un lien drôle (« gros pervers »), ça marche aussi !</span></div></div>
      <input class="f" id="liT" maxlength="80" autocomplete="off" placeholder="Le lien secret, ex : ont tous perdu un bras" value="${esc(v.t)}">
      ${Array.from({length:X.N},(_,k)=>`<input class="f" id="liP${k}" maxlength="50" autocomplete="off" placeholder="Perso ${k+1}${k>=3?' (facultatif)':''}" value="${esc(v.c[k]||'')}">`).join('')}
      <div class="row"><button class="btn ghost small" onclick="lieIdea()">💡 Idée</button></div>
      <button class="btn" onclick="lieWrite()">✅ Valider et montrer aux autres</button>`;return}
  if(X.phase==='lplay'){const n=X.L.c.length,one=X.show==='one',shown=one?X.k:n,pts=liePts(),g=lieGuess();
    b.innerHTML=`${topBar('🔗 Trouve le lien')}${tag}<div class="lihd"><div class="q">Trouve le lien entre ${one&&shown<n?'ces persos':'ces '+n+' persos'} !</div></div>
      <div class="${lieGrid()}">${lieCards(shown,'play')}</div>
      <div class="lipts">${g.length>1?'Le premier qui trouve : ':'Trouvé : '}+${pts} pt${pts>1?'s':''}${one&&shown<n?' · un perso de plus coûte 1 pt':''}</div>
      <div class="hint center">Proposez vos réponses à voix haute, ${an} juge.</div>
      <div class="lirev tvhide">${holdHtml(esc(X.L.t),'⚖️ Arbitre : maintiens pour revoir le lien')}</div>
      <button class="btn" onclick="lieFound()">✅ Quelqu'un a trouvé !</button>
      ${one&&shown<n?`<button class="btn vi" onclick="X.k++;sfx.tap();renderNx()">➕ Perso suivant (+${Math.max(1,pts-1)} pt${pts-1>1?'s':''} ensuite)</button>`:''}
      <div class="row"><button class="btn ghost small" onclick="lieWin(null)">🏳️ Personne ne trouve</button>${X.src==='app'?`<button class="btn ghost small" onclick="lieOther(1)">🔄 On connaît pas ces persos</button>`:''}</div>`;
    bindHold();return}
  if(X.phase==='lres'){
    b.innerHTML=`${topBar('🔗 Manche '+X.r+'/'+X.R)}<div class="lians"><div class="t">Le lien était</div><div class="v">${esc(X.L.t)}</div>${X.L.i?`<div class="hint center" style="margin-top:6px">${esc(X.L.i)}</div>`:''}</div>
      <div class="${lieGrid()}">${lieCards(X.L.c.length,'res')}</div>
      <div class="banner">${X.win?'🎉 '+esc(playerById(X.win).name)+' : +'+X.rp[X.win]:"😶 Personne n'a trouvé"}</div>
      ${X.win&&X.src==='player'?`<div class="hint center">+1 pour ${an}, l'arbitre (bon lien !)</div>`:''}
      <button class="btn" onclick="lieNext()">${X.r>=X.R?'🏁 Voir le classement':'➡️ Manche suivante'}</button>`;return}
  if(X.phase==='lend'){const list=X.ids.slice().sort((a,b)=>(X.tot[b]||0)-(X.tot[a]||0)),top=X.tot[list[0]]||0,win=list.filter(id=>(X.tot[id]||0)===top);
    b.innerHTML=`${topBar('🏁 Classement')}<div class="banner">${!top?'😶 Aucun lien trouvé !':win.length>1?'🤝 Égalité !':'🏆 Victoire de '+esc(playerById(win[0]).name)+' !'}</div>
      ${list.map((id,k)=>{const p=playerById(id),s=X.tot[id]||0;return `<div class="res" style="animation-delay:${k*.07}s">${av(p,44)}<div class="rt"><b>${top&&s===top?'🏆 ':''}${esc(p.name)}</b>${tmMembers(id,'')?`<span class="hint" style="margin:0">${tmMembers(id,'')}</span>`:''}</div><div class="pts">${s} pt${s>1?'s':''}</div></div>`}).join('')}
      ${nxEndBtns('🔁 Nouvelle partie','lieStart();renderNx()')}`}
}

/* ---------------------------------------------------------------- branchements */
NX.lie={t:'Trouve le lien',e:'🔗',min:2,free:1,ok:()=>false};
NX_RULES.lie=`1. À chaque manche, un <b>arbitre</b> (chacun son tour). L'appli lui montre en cachette un <b>lien secret</b>, ex : <b>Ont tous perdu un bras</b>.<br>2. Les autres voient seulement les persos : <b>Shanks, Guts, Edward Elric, Naruto</b>… et proposent à voix haute.<br>3. L'arbitre juge : le premier qui trouve marque.<br><br><b>Affichage</b> : tous les persos d'un coup (trouvé = +2), ou un par un (trouvé avec 1 perso = +4, puis 1 point de moins par perso en plus).<br><b>L'arbitre peut écrire ses propres persos</b> (réglage « ✍️ L'arbitre ») : il gagne +1 si quelqu'un trouve.<br><br>Liens sérieux, anecdotes (les Saiyans ont des noms de légumes !) et liens drôles (« gros pervers », « mythos professionnels »…). En équipes : une équipe arbitre, les autres cherchent.<br><br>🖼️ Chaque perso a sa <b>photo</b>. Réglage « Photo seule » : il faut d'abord reconnaître les persos ! Plus de 600 liens, et l'appli évite de remontrer les mêmes persos.`;
GAME_INFO.lie=[2,'~10 min'];
TM_GAMES.push('lie');
TV_PUB.lie=['lplay','lres','lend'];TV_REV.lie=['lres','lend'];
Object.assign(TV_MSG,{'lie:lpass':"L'arbitre va découvrir le lien secret…",'lie:lsee':"L'arbitre regarde le lien secret… 🤫",'lie:lwrite':"L'arbitre prépare ses persos… 🤫"});
VIDS.m_lie=['m_lie','anim','Trouve le lien expliqué en vidéo'];
{const _x8=nxExtra8;nxExtra8=function(c){return NG==='lie'?lieExtra(c):_x8.apply(this,arguments)}}
{const _tms=tmSec;tmSec=function(c){const h=_tms.apply(this,arguments);return NG==='lie'&&c.tm?h.replace(/<\/div>$/,`<div class="hint">À chaque manche, une équipe est l'arbitre (elle découvre ou écrit le lien) et les autres équipes cherchent : la première qui trouve marque.</div></div>`):h}}
{const _rn=renderNx;renderNx=function(){if(X&&X.g==='lie'){lieRender($('#nxBox'));return}return _rn.apply(this,arguments)}}
{const _ns=nxStart;nxStart=function(){if(NG!=='lie')return _ns.apply(this,arguments);
  const c=nc(),d=NX.lie,ids=players.filter(p=>c.sel.includes(p.id)).map(p=>p.id);
  if(ids.length<d.min){toast(`Il faut au moins ${d.min} joueurs`);return}
  if(c.tm&&!tmOk(c)){toast('Équipes incomplètes');return}
  nxStop();X={g:'lie',ids:shuffle(ids),gain:{}};if(c.tm)tmBuild(c);lieStart();
  if(stack[stack.length-1]!=='nx'){stack.push('nx');show('nx')}else renderNx()}}
if(typeof NA_TXT!=='undefined')NA_TXT.lie=["Napoléon, Néron, Charlemagne… C'est quoi leur point commun ? Le premier qui trouve marque !"];

/* carte sur l'accueil (Déduction, après Mot de passe) */
{const ref=document.querySelector('#home .gcard.g-mdp');if(ref&&!document.querySelector('#home .g-lie'))ref.insertAdjacentHTML('afterend',
  `<button data-cat="ded" class="gcard g-lie" onclick="nxOpen('lie')"><span class="badge">NOUVEAU</span><div class="ge">🔗</div><div><h3>Trouve le lien</h3><p>Vegeta, Piccolo, Gaara, Robin… C'est quoi leur point commun ? Le premier qui trouve marque !</p></div></button>`)}

/* notes de mise à jour */
if(typeof PATCH!=='undefined'&&!PATCH.some(p=>p[0]===LIE_PATCH_VER))PATCH.unshift([LIE_PATCH_VER,'29 novembre 2026',[
  "🔗 Nouveau jeu : Trouve le lien ! Des persos s'affichent, trouvez leur point commun caché. L'arbitre juge, le premier qui trouve marque.",
  "🤖 L'appli tire le lien (plus de 150 : animés connus et moins connus, anecdotes, foot, films, musique, histoire…) ou ✍️ l'arbitre écrit le sien.",
  "😂 Des liens drôles aussi : « gros pervers », « mythos professionnels », « perdus sans GPS »…",
  "☝️ Persos tous d'un coup, ou un par un avec plus de points si vous trouvez tôt. Se joue en équipes, avec la vidéo explicative animée et sur la télé."]]);
if(typeof PATCH!=='undefined'&&!PATCH.some(p=>p[0]===LIE_PATCH_VER2))PATCH.unshift([LIE_PATCH_VER2,'29 novembre 2026',[
  "🖼️ Trouve le lien : chaque perso a maintenant sa photo ! Nouveau réglage « Photo seule » pour corser le jeu : il faut d'abord reconnaître les persos.",
  "🔗 Plus de 600 liens (avant : 180), avec 6 à 14 persos possibles par lien : l'appli en tire quelques-uns au hasard.",
  "🔁 Fini les mêmes persos : l'appli se souvient des 500 derniers persos montrés et choisit d'abord ceux que vous n'avez pas vus.",
  "🆕 Nouvelles catégories : Animés récents (Solo Leveling, Frieren, Dandadan…), Animés de sport, Super-héros, K-pop (MONSTA X, ATEEZ, VIXX, B.A.P…), Pokémon, et plein de liens drôles en plus."]]);
if(typeof PATCH!=='undefined'&&typeof APP_VER!=='undefined'){let e=PATCH.find(p=>p[0]===APP_VER);if(!e){e=[APP_VER,'30 novembre 2026',[]];PATCH.unshift(e)}if(APP_VER==='1.28')e[2].push("🖼️ Trouve le lien : 600 photos de persos en plus (K-pop, jeux vidéo, histoire, youtubeurs, Marvel…) : presque tous les persos ont maintenant leur photo.")}
/* notes rangées de la plus récente à la plus ancienne (draft.js ajoute les siennes après ce fichier) */
setTimeout(()=>{try{const v=s=>s.split('.').map(Number);PATCH.sort((a,b)=>{const x=v(a[0]),y=v(b[0]);for(let i=0;i<3;i++){const d=(y[i]||0)-(x[i]||0);if(d)return d}return 0})}catch(e){}},0);
if(typeof renders!=='undefined'&&renders.home)renders.home();
