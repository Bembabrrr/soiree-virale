/* ================== v1.25 : DRAFT D'ÉQUIPE ÉTOFFÉE ==================
   Fichier à part (chargé après lien.js) pour limiter les conflits entre sessions.
   - beaucoup plus de persos (univers existants rallongés + nouveaux univers)
   - anti-répétition durable (sv_drseen) : on ne revoit un perso qu'une fois tout le reste passé
   - photos des persos : planches drsheetN.jpg (générées par draft\photos.py), index DR_IMG dans draftimg.js
   Niveau caché : 1 = monstre … 4 = faible, n = non-combattant. */
var DR_NEW2=[];
(function(){
const ADD=[
/* ---- univers existants : persos en plus ---- */
['One Piece','🏴‍☠️','Big Mom:1|Garp:1|Gol D. Roger:1|Imu:1|Dragon:1|Rayleigh:2|Kizaru:2|Aokiji:2|Fujitora:2|Ryokugyu:2|Sengoku:2|Marco:2|Sabo:2|Yamato:2|Eustass Kid:2|Kozuki Oden:2|Bartholomew Kuma:2|Boa Hancock:3|Enel:3|Rob Lucci:3|Smoker:3|Coby:3|King (Kaido):2|Gecko Moria:3|Kaku:3|Cavendish:3|Bartolomeo:3|Killer:3|Carrot:4|Bellamy:4|Arlong:4|Kuro:4|Wapol:4|Hody Jones:4|Caesar Clown:4|Perona:4|Foxy:4|Iceburg:n|Momonosuke:n|Vegapunk:n|Laboon:n'],
['Naruto','🍥','Hashirama:1|Isshiki:1|Momoshiki:1|Kyubi (Kurama):1|Tobirama:2|Hiruzen:2|Orochimaru:2|Kabuto:2|Killer Bee:2|Raikage (A):2|Gai:2|Shisui:2|Kakuzu:3|Hidan:3|Deidara:3|Sasori:3|Konan:3|Onoki:3|Asuma:3|Temari:3|Zabuza:3|Danzo:3|Boruto:3|Kawaki:3|Sarada:3|Haku:4|Kurenai:4|Choji:4|Ino:4|Shino:4|Kankuro:4|Iruka:4|Mitsuki:4|Tazuna:n'],
['Dragon Ball','🐉','Whis:1|Zeno:1|Vegito:1|Gogeta:1|Champa:1|Goku Black:2|Zamasu:2|Hit:2|Gotenks:2|Cooler:2|Janemba:2|Toppo:2|Kale:2|C-21:2|Granolah:2|Moro:2|C-18:3|C-16:3|Bardock:3|Goten:3|Caulifla:3|Uub:3|Raditz:4|Nappa:4|Ginyu:4|Zarbon:4|Dodoria:4|Pan:4|Videl:4|Tortue Géniale:4|Chichi:4|Kaio:n|Dendé:n|Mr. Popo:n'],
['Jujutsu Kaisen','🌀','Kenjaku:1|Yuki Tsukumo:2|Hakari:2|Kashimo:2|Ryu Ishigori:2|Yorozu:2|Higuruma:3|Choso:3|Jogo:3|Hanami:3|Dagon:3|Uraume:3|Mei Mei:3|Naoya:3|Panda:4|Inumaki:4|Yaga:4|Mai:4|Miwa:4|Mechamaru:4|Utahime:4|Takaba:4|Shoko:n'],
['Demon Slayer','🗡️','Tengen:2|Sanemi:2|Muichiro:2|Mitsuri:3|Obanai:3|Gyutaro:3|Hantengu:3|Gyokko:3|Kanao:3|Urokodaki:3|Daki:4|Rui:4|Genya:4|Enmu:4|Murata:4|Yushiro:4|Tamayo:n|Kagaya:n'],
['Bleach','⚔️','Ichibe:1|Unohana:2|Shunsui:2|Gin:2|Urahara:2|Yoruichi:2|Isshin:2|Starrk:2|Barragan:2|Haschwalth:2|Ukitake:3|Toshiro:3|Mayuri:3|Soi Fon:3|Tosen:3|Shinji:3|Harribel:3|Nnoitra:3|Ikkaku:4|Yumichika:4|Nel:4|Szayelaporro:4|Kon:n'],
['My Hero Academia','💥','Star and Stripe:2|Gigantomachia:2|Mirio:3|Overhaul:3|Stain:3|Tokoyami:3|Best Jeanist:3|Mirko:3|Lady Nagant:3|Kirishima:4|Toga:4|Twice:4|Iida:4|Momo Yaoyorozu:4|Tsuyu:4|Kaminari:4|Sir Nighteye:4|Gran Torino:4|Shinso:4|Present Mic:4|Eri:n|Recovery Girl:n'],
['L\'Attaque des Titans','🧱','Ymir la fondatrice:1|Bertolt:3|Kenny Ackerman:3|Grisha:3|Lara Tybur:3|Pieck:4|Porco:4|Ymir:4|Connie:4|Floch:4|Gabi:4|Falco:4|Magath:4|Keith Shadis:4|Onyankopon:n|Willy Tybur:n'],
['Hunter x Hunter','🎣','Alluka (Nanika):1|Ging:2|Silva:2|Zeno Zoldyck:2|Illumi:2|Uvogin:2|Biscuit:2|Youpi:2|Feitan:3|Nobunaga:3|Phinks:3|Machi:3|Kite:3|Morel:3|Pouf:3|Wing:3|Razor:3|Genthru:3|Knuckle:4|Shoot:4|Shalnark:4|Kalluto:4|Mito:n|Tonpa:n|Pariston:n'],
['One Punch Man','👊','Boros:1|Blast:1|Orochi:2|Atomic Samurai:2|Flashy Flash:2|Watchdog Man:2|Psykos:2|Metal Bat:3|Sonic:3|Fubuki:3|Zombieman:3|Drive Knight:3|Suiryu:3|Gouketsu:3|Child Emperor:4|Puri-Puri Prisoner:4'],
['Chainsaw Man','🪚','Pochita:1|Le Démon des Ténèbres:1|Le Démon des Armes à feu:2|Yoru:2|Santa Claus:2|Kishibe:3|Quanxi:3|Kobeni:4|Himeno:4|Angel Devil:4|Asa Mitaka:4|Beam:4'],
['Fullmetal Alchemist','⚗️','Hohenheim:1|Pride:2|Greed:3|Envy:3|Lust:3|Sloth:3|Olivier Armstrong:3|Izumi Curtis:3|Ling Yao:3|Kimblee:3|Gluttony:4|Riza Hawkeye:4|Lan Fan:4|May Chang:4|Maes Hughes:n'],
['Death Note','📓','Near:n|Mello:n|Rem:n|Matsuda:n|Soichiro Yagami:n|Mikami:n'],
['Pokémon','⚡','Mew:1|Rayquaza:1|Lugia:1|Lucario:2|Carchacrok:2|Amphinobi:2|Ectoplasma:3|Évoli:4|Rondoudou:4|Psykokwak:4|Miaouss:4|Ondine:n|Pierre:n'],
['JoJo','⭐','Kars:1|Pucci:1|Kira Yoshikage:2|Diavolo:2|Johnny Joestar:2|Esidisi:2|Wamuu:2|Funny Valentine:2|Jolyne:3|Gyro Zeppeli:3|Bucciarati:3|Jonathan Joestar:3|Avdol:3|Kakyoin:3|Okuyasu:3|Rohan Kishibe:3|Narancia:4|Mista:4|Iggy:4|Koichi:4|Speedwagon:n'],
['Black Clover','🍀','Lucifero:1|Mereoleona:2|Nacht:2|Dante:2|Liebe:2|Fuegoleon:3|Zora:4|Gauche:4|Vanessa:4|Sister Lily:n'],
['Fairy Tail','🧚','Mirajane:2|Jellal:2|Makarov:2|Gajeel:3|Juvia:4'],
['Kaiju n°8 & Sakamoto Days','🦖','Takamura (Sakamoto Days):1|Narumi:2|Isao Shinomiya:2|Uzuki:2|Kanaguri:3|Gaku:3|Kaiju n°10:3|Reno Ichikawa:4|Heisuke:4'],
/* ---- nouveaux univers ---- */
['Solo Leveling','🗡️','Antares:1|Igris:2|Beru:2|Thomas Andre:2|Go Gun-hee:2|Cha Hae-in:3|Baek Yoonho:3|Choi Jong-in:3|Yoo Jinho:n'],
['Tokyo Ghoul','🎭','Arima:1|Eto:1|Juuzou:2|Uta:2|Yoshimura:2|Touka:3|Amon:3|Rize:3|Tsukiyama:3|Jason (Yamori):3|Hide:n'],
['Fire Force','🔥','Benimaru Shinmon:1|Shinra:2|Arthur Boyle:2|Joker:2|Haumea:2|Sho Kusakabe:2|Obi:4|Tamaki:4|Iris:n'],
['Mob Psycho 100','🧠','Toichiro Suzuki:1|Teru:3|Ritsu:3|Sho Suzuki:3|Dimple:4|Reigen:n'],
['Tokyo Revengers','🏍️','Draken:3|Baji:3|Izana:3|Kakucho:3|Sanzu:3|Hanma:3|Taiju Shiba:3|Chifuyu:4|Mitsuya:4|Kisaki:n'],
['Vinland Saga','🪓','Thorkell:2|Thors:2|Canute:4|Einar:4|Bjorn:4|Floki:4'],
['Berserk','🌑','Zodd:1|Le Chevalier Squelette:1|Femto:1|Casca:3|Serpico:3|Schierke:3|Judeau:4|Pippin:4|Puck:n'],
['Seven Deadly Sins','🐷','Merlin:1|Le Roi Démon:1|Ban:2|Harlequin (King):2|Estarossa:2|Zeldris:2|Diane:3|Gowther:3|Elizabeth:n|Hawk:n'],
['Isekai','🌀','Milim:1|Veldora:1|Reinhard:1|Orsted:1|Albedo:2|Shalltear:2|Cocytus:2|Demiurge:2|Benimaru (Slime):2|Ruijerd:2|Kirito:2|Emilia:3|Rem (Re:Zero):3|Beatrice:3|Shion:3|Megumin:3|Naofumi:3|Raphtalia:3|Rudeus:3|Roxy:3|Asuna:3|Subaru:4|Kazuma:4|Aqua:4|Darkness:4'],
['Frieren','🧝','Serie:1|Himmel:2|Eisen:2|Aura:2|Macht:2|Flamme:2|Fern:3|Stark:3|Übel:3|Denken:3|Wirbel:3|Linie:3|Heiter:4|Sein:4'],
['Spy x Family','🥜','Yuri Briar:4|Fiona Frost:4|Bond:n|Damian:n|Franky Franklin:n'],
['Dandadan','👽','Turbo Granny:3|Seiko:3|Serpo:3|Momo Ayase:4|Jiji:4|Aira:4|Kinta:n'],
['Gintama','🍓','Utsuro:1|Kamui:2|Umibozu:2|Hosen:2|Kagura:3|Hijikata:3|Okita:3|Takasugi:3|Shinpachi:4|Kondo:4|Katsura:4|Sadaharu:4'],
['Evangelion & Code Geass','🤖','Kaworu:2|Shinji Ikari:3|Asuka:3|Rei Ayanami:3|Suzaku:3|Kallen:3|Gendo Ikari:n|Misato:n|C.C.:n'],
['Inuyasha','🐕','Sesshomaru:1|Naraku:1|Inuyasha:2|Miroku:3|Sango:3|Koga:3|Kikyo:3|Kagome:4|Shippo:n'],
['Hellsing','🧛','Alucard:1|Anderson:2|Seras Victoria:3|Integra:n'],
['Kenshin le vagabond','🌸','Hiko Seijuro:1|Shishio:2|Saito Hajime:2|Enishi:2|Sanosuke:3|Aoshi:3|Yahiko:4|Kaoru Kamiya:n'],
['Shaman King','👻','Hao:1|Yoh:2|Ren Tao:3|Anna Kyoyama:3|Faust VIII:3|Horohoro:4|Manta:n'],
['Mashle','💪','Mash:1|Innocent Zero:1|Rayne Ames:2|Lance Crown:3|Dot Barrett:4|Finn Ames:n'],
['Blue Exorcist','😈','Satan:1|Mephisto:1|Rin Okumura:2|Amaimon:2|Yukio Okumura:3|Shiemi:n'],
['Hajime no Ippo','🥊','Takamura Mamoru:2|Ricardo Martinez:2|Ippo:3|Miyata:3|Sendo:3|Mashiba:3|Bryan Hawk:3|Date Eiji:3|Kamogawa:4'],
['Akame ga Kill','🗡️','Esdeath:1|Akame:2|Tatsumi:3|Leone:3|Mine:3'],
['Toriko','🍖','Acacia:1|Midora:1|Toriko:2|Zebra:2|Coco:2|Sunny:3|Komatsu:n'],
['Kingdom','🏯','Ou Ki:1|Hyou Kou:1|Ren Pa:1|Shin (Kingdom):2|Kyou Kai:2|Kanki:2|Mou Ten:3|Ou Hon:3|Ri Boku:n|Ei Sei:n'],
['Record of Ragnarok','⚡','Zeus:1|Poseidon:1|Adam:1|Lu Bu:1|Bouddha:1|Qin Shi Huang:1|Hercule:1|Sasaki Kojiro:2|Jack l\'Éventreur:2|Raiden Tameemon:2'],
['Golden Kamuy','🐻','Sugimoto:3|Ogata:3|Tsurumi:3|Ushiyama:3|Hijikata Toshizo:3|Asirpa:n'],
['Assassination Classroom','🐙','Koro-sensei:1|Karma:4|Nagisa:4'],
['Gachiakuta','🗑️','Engine:2|Rudo:3|Zanka:3'],
['Classiques des années 80-90','📺','Arale:1|Goldorak (Actarus):2|Ryo Saeba:3|Cobra:3|Albator:3|Ranma:3|Yugi:n|Kaiba:n|Olive (Tsubasa):n|Benji:n'],
['Sport (non-combattants)','🏆','Rin Itoshi:n|Nagi:n|Bachira:n|Barou:n|Ego Jinpachi:n|Kageyama:n|Oikawa:n|Bokuto:n|Sakuragi:n|Akashi:n']
];
DR_CH.forEach(p=>{if(p.u==='Reborn!'&&p.n==='Yamamoto')p.n='Yamamoto (Reborn!)'});
const have=new Set(DR_CH.map(p=>p.n)),univ=new Set(DR_UNIV.map(u=>u[0]));
ADD.forEach(([u,e,s])=>{
  const neu=!univ.has(u);
  if(neu){DR_UNIV.push([u,e,'']);univ.add(u);DR_NEW2.push(u)}
  s.split('|').forEach(x=>{const i=x.lastIndexOf(':'),n=x.slice(0,i);if(have.has(n))return;have.add(n);DR_CH.push({n,t:x.slice(i+1),u,e})});
});
/* Rangement dans l'arbre des catégories : univers sans équivalent dans UNIV = « Animés divers » */
try{DR_NEW2.forEach(u=>{if(!(u in DR_CK)){const id=drCk(u);DR_CK[u]=id||''}})}catch(e){}
/* Les nouveaux univers sont cochés d'office dans les réglages déjà enregistrés */
try{const c=nxCfg.dra;if(c&&Array.isArray(c.drU)&&!c.v125){c.drU=[...new Set(c.drU.concat(DR_NEW2))];c.v125=1;saveNx()}}catch(e){}
})();

/* ---------- Anti-répétition durable ---------- */
function drSeen(){return store.get('sv_drseen',[])}
function draPick(){
  const c=nc('dra');let base=DR_CH.filter(p=>(c.drU||[]).includes(p.u)&&!X.used.includes(p.n));
  if(!base.length)base=DR_CH.filter(p=>!X.used.includes(p.n));
  let seen=new Set(drSeen()),fresh=base.filter(p=>!seen.has(p.n));
  /* tout a été vu dans les univers cochés : on recommence un tour complet */
  if(fresh.length<Math.max(3,X.ids?X.ids.length:3)){const bn=new Set(base.map(p=>p.n));seen=new Set([...seen].filter(n=>!bn.has(n)));fresh=base}
  const non=fresh.filter(p=>p.t==='n'),fig=fresh.filter(p=>p.t!=='n');let l;
  if(non.length&&(Math.random()<.12||!fig.length))l=non;else{const t=String(1+Math.floor(Math.random()*4));l=fig.filter(p=>p.t===t);if(!l.length)l=fig}
  const p=rnd(l.length?l:DR_CH);seen.add(p.n);store.set('sv_drseen',[...seen]);return p}

/* ---------- Photos ---------- */
var DR_IMG=window.DR_IMG||{};   /* nom → [planche, case] (rempli par draftimg.js) */
/* Géométrie des planches (draftimg.js) : case CW×CH entourée d'une marge G, COLS×ROWS cases */
const [DR_CW,DR_CH0,DR_G,DR_COLS,DR_ROWS]=window.DR_GEO||[160,240,3,10,10],DR_SW=(DR_CW+2*DR_G)*DR_COLS,DR_SH=(DR_CH0+2*DR_G)*DR_ROWS;
function drPic(m,w,cls){const k=DR_IMG[m.n];
  if(!k)return `<span class="drpe ${cls||''}" style="width:${w}px;height:${Math.round(w*1.5)}px;font-size:${Math.round(w*.55)}px">${m.e}</span>`;
  const col=k[1]%DR_COLS,row=Math.floor(k[1]/DR_COLS),ox=col*(DR_CW+2*DR_G)+DR_G,oy=row*(DR_CH0+2*DR_G)+DR_G;
  return `<span class="drp ${cls||''}" style="width:${w}px;height:${Math.round(w*1.5)}px;background-image:url(drsheet${k[0]}.jpg);background-size:${(DR_SW/DR_CW*100).toFixed(3)}% ${(DR_SH/DR_CH0*100).toFixed(3)}%;background-position:${(ox/(DR_SW-DR_CW)*100).toFixed(4)}% ${(oy/(DR_SH-DR_CH0)*100).toFixed(4)}%"></span>`}
(function(){const s=document.createElement('style');s.textContent=`
.drp{display:inline-block;flex:none;border-radius:12px;background-repeat:no-repeat;background-color:#1a1a2e;box-shadow:0 2px 10px #0008;vertical-align:middle}
.drpe{display:inline-flex;align-items:center;justify-content:center;flex:none;border-radius:12px;background:#ffffff10;vertical-align:middle}
.drc .drp.big,.drc .drpe.big{border-radius:18px;border:2px solid #ffffff30;box-shadow:0 0 30px #a855f766}
.tmc .pp.ph{align-items:center}.tmc .pp.ph>span:first-child{display:flex;align-items:center;gap:10px}
.tmc .pp.ph .drp,.tmc .pp.ph .drpe{border-radius:8px}
.drk{display:flex;gap:4px;flex-wrap:wrap;margin-top:6px}`;document.head.appendChild(s)})();

/* Équipe : une ligne par perso avec sa miniature */
function drTeam(id,win){const p=playerById(id),spent=nc('dra').drBudget-X.budget[id];
  return `<div class="tmc ${win?'win':''}"><div class="th2">${av(p,34)}${esc(p.name)}${win?' 👑':''}<span class="hint" style="margin:0 0 0 auto">💰 ${spent} dépensés</span></div>${X.team[id].map(m=>`<div class="pp ph"><span>${drPic(m,34)}<span>${esc(m.n)}<small style="display:block;opacity:.55;font-weight:600;font-size:11.5px">${m.e} ${esc(m.u)}</small></span></span><span>${m.price} 💰</span></div>`).join('')||'<div class="hint">Équipe vide</div>'}</div>`}

/* Écran d'enchère : grande photo à la place de l'emoji ; petites photos de l'équipe sous chaque joueur */
const _draRender0=draRender;
draRender=function(b){_draRender0(b);
  if(X.phase==='dauc'&&X.cur){const e=b.querySelector('.drc .dre');if(e){e.outerHTML=`<div class="dre" style="font-size:0">${drPic(X.cur,150,'big')}</div>`}
    b.querySelectorAll('button.grp').forEach(bt=>{const m=(bt.getAttribute('onclick')||'').match(/draSel\('([^']+)'\)/);if(!m||!X.team[m[1]]||!X.team[m[1]].length)return;
      const sm=bt.querySelector('small'),d=sm&&sm.parentNode;if(d)d.insertAdjacentHTML('beforeend',`<div class="drk">${X.team[m[1]].map(t=>drPic(t,22)).join('')}</div>`)})}
};

/* Notes de mise à jour */
try{if(typeof PATCH!=='undefined'&&!PATCH.some(p=>p[0]==='1.25'))PATCH.unshift(['1.25','29 novembre 2026',['🥊 Draft d\'équipe : photos des persos (enchère, équipes, vote, résultats)','➕ Des centaines de persos en plus et de nouveaux univers (Solo Leveling, Tokyo Ghoul, Frieren, Isekai, Kingdom, Record of Ragnarok…)','🔁 Fini les mêmes persos d\'une partie à l\'autre : l\'appli attend d\'avoir montré tous les autres']])}catch(e){}
