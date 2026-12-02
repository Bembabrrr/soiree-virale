/* ===== v1.29 : FOOTBALL + RAP FR dans TOUS les jeux (chargé après le script principal) =====
   Les univers (Imposteur, Mon perso est celui qui…, Classement aveugle, Combien tu peux en citer, Devine la règle,
   Mot de passe, Devine le perso, Alphabet, Sur le front, L'Imposteur sur 10, L'Imposteur dessin) viennent de footrap_data.js.
   Ici : Quiz, Infiltré, Mon perso est celui qui…, Estimation, Draft, Jauge, Qui de nous, Trouve le lien + photos. */
(function(){
'use strict';
const S=s=>s.split('|').map(x=>x.trim()).filter(Boolean);
const safe=(f,n)=>{try{f()}catch(e){console.warn('footrap '+n,e)}};

/* ------------------------------ PHOTOS (planches drsheet1NN.jpg, géométrie de la Draft) ------------------------------ */
const IMG=typeof FR_IMG!=='undefined'?FR_IMG:{};
const [CW,CH,GG,COLS,ROWS]=(typeof FR_GEO!=='undefined'?FR_GEO:[160,240,3,10,10]),SW=(CW+2*GG)*COLS,SH=(CH+2*GG)*ROWS;
const nrm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/\s*\(.*?\)\s*/g,' ').replace(/[^a-z0-9]+/g,' ').trim();
const BYN={};Object.keys(IMG).forEach(n=>{BYN[nrm(n)]=n});
safe(()=>{if(typeof DR_IMG!=='undefined')Object.keys(IMG).forEach(n=>{if(!(n in DR_IMG))DR_IMG[n]=IMG[n]})},'drimg');
function frPic(name,w,cls){const k=IMG[BYN[nrm(name)]];if(!k)return '';
  const col=k[1]%COLS,row=Math.floor(k[1]/COLS),ox=col*(CW+2*GG)+GG,oy=row*(CH+2*GG)+GG;
  return `<span class="frp ${cls||''}" style="width:${w}px;height:${Math.round(w*1.5)}px;background-image:url(drsheet${k[0]}.jpg);background-size:${(SW/CW*100).toFixed(3)}% ${(SH/CH*100).toFixed(3)}%;background-position:${(ox/(SW-CW)*100).toFixed(4)}% ${(oy/(SH-CH)*100).toFixed(4)}%"></span>`}
window.frPic=frPic;
{const st=document.createElement('style');st.textContent=`.frp{display:inline-block;flex:none;border-radius:14px;background-repeat:no-repeat;background-color:#1a1a2e;box-shadow:0 2px 14px #0009;border:2px solid #ffffff30;vertical-align:middle}.frwrap{display:flex;justify-content:center;margin:2px 0 8px}.frw .frwrap{margin:0 0 6px}`;document.head.appendChild(st)}
/* le contexte de la partie doit être football / rap FR pour qu'un nom soit illustré (évite « Leto » de Dune, etc.) */
const FRU=id=>/^(u_)?(f_|r_)/.test(id||'')||['foot','legfoot','rap','rapfr','mixfoot','mixrapfr','u_mixfoot','u_mixrapfr','u_foot','u_legfoot','u_rap'].includes(id);
function frCtx(scr){
  try{
    if(scr==='game'&&typeof G!=='undefined'&&G){const t=String(G.theme||'')+' '+String(G.real||'');return /Foot|football|Rap FR|Ligue 1|Bleus|⚽|🎤|Ballons|Mix Rap|Mix Foot/i.test(t)}
    if(scr==='men'){return menCfg.src==='theme'?FRU(menCfg.theme):/^(ft|rp)\d/.test(menCfg.group||'')||menCfg.src==='secret'}
    if(scr==='nx'&&typeof X!=='undefined'&&X){
      if(X.u&&FRU(X.u.id))return true;
      if(X.uOf&&Object.values(X.uOf).some(u=>u&&FRU(u.id||u)))return true;
      if(X.cands&&X.cands.some(u=>FRU(u.id)))return true;
      const th=X.wth||X.th;if(th&&FRU(th.id))return true;
      if(X.u&&X.u.id==='mix')return true}
  }catch(e){}
  return false}
function scanFR(){
  document.querySelectorAll('#rev .sc .w:not([data-fr]), .frword:not([data-fr])').forEach(el=>{
    el.setAttribute('data-fr','1');
    const word=(el.textContent||'').trim();if(!word||/spoiler/i.test(word)||word.length>40)return;
    if(!BYN[nrm(word)])return;
    const prev=el.previousElementSibling;if(prev&&/pvwrap|frwrap/.test(prev.className||''))return;
    const scrEl=el.closest('.screen'),scr=scrEl&&scrEl.id;if(!frCtx(scr))return;
    const fr=el.classList.contains('frword');
    el.insertAdjacentHTML('beforebegin',`<div class="frwrap">${frPic(word,fr?96:120)}</div>`)});
  /* Quiz : « Qui est ce joueur / rappeur ? » */
  document.querySelectorAll('.qzq:not([data-frq])').forEach(el=>{el.setAttribute('data-frq','1');
    try{const s=X&&X.q&&X.q.src;if(s&&s.frp&&IMG[s.frp])el.insertAdjacentHTML('beforebegin',`<div class="frwrap">${frPic(s.frp,150)}</div>`)}catch(e){}})}
{let q=0;new MutationObserver(()=>{if(!q){q=1;setTimeout(()=>{q=0;scanFR()},0)}}).observe(document.body,{childList:true,subtree:true})}

/* ------------------------------ QUIZ ------------------------------ */
const QZ_FOOT=`1|Quel pays a gagné la Coupe du monde 2018 ?|France|Croatie|Belgique|Brésil
1|Quel pays a gagné la Coupe du monde 1998 ?|France|Brésil|Italie|Allemagne
1|Quel pays a gagné la Coupe du monde 2022 ?|Argentine|France|Croatie|Maroc
1|Combien de joueurs un club aligne-t-il sur le terrain au football ?|11|9|10|12
1|Combien de temps dure un match de foot sans prolongation ?|90 minutes~90 min|80 minutes|100 minutes|120 minutes
1|De quelle couleur est le maillot de l'équipe de France ?|Bleu|Rouge|Blanc|Vert
1|Dans quelle ville joue le PSG ?|Paris|Lyon|Marseille|Lille
1|Quel club joue au Stade Vélodrome ?|L'OM~Olympique de Marseille~OM|Le PSG|L'OL|Le LOSC
1|Quel club joue au Parc des Princes ?|Le PSG~Paris Saint-Germain~PSG|L'OM|Monaco|Nice
1|Qui a remporté le Ballon d'or en 2022 ?|Karim Benzema~Benzema|Lionel Messi|Kylian Mbappé|Luka Modrić
1|Qui a remporté le Ballon d'or en 2018 ?|Luka Modrić~Modrić|Kylian Mbappé|Antoine Griezmann|Cristiano Ronaldo
1|Quel joueur est surnommé « La Pulga » ?|Lionel Messi~Messi|Cristiano Ronaldo|Neymar|Diego Maradona
1|Quel joueur est surnommé « CR7 » ?|Cristiano Ronaldo~Ronaldo|Lionel Messi|Karim Benzema|Neymar
1|Dans quel club Kylian Mbappé a-t-il débuté chez les pros ?|Monaco~AS Monaco|PSG|Lyon|Marseille
1|Quel pays a organisé la Coupe du monde 2022 ?|Qatar|Russie|Brésil|Arabie saoudite
1|Quel est le seul club français à avoir gagné la Ligue des champions avant 2025 ?|L'OM~Marseille|Le PSG|Monaco|Lyon
2|Qui a remporté le Ballon d'or en 2024 ?|Rodri|Vinícius Jr|Jude Bellingham|Kylian Mbappé
2|Qui a remporté le Ballon d'or féminin en 2024 ?|Aitana Bonmatí~Bonmatí|Alexia Putellas|Ada Hegerberg|Lucy Bronze
2|Quel club a gagné la Ligue des champions en 2025 ?|PSG~Paris Saint-Germain|Inter Milan|Arsenal|Bayern Munich
2|En quelle année l'OM a-t-il gagné la Ligue des champions ?|1993|1991|1996|1998
2|Qui est le meilleur buteur de l'histoire de la Coupe du monde ?|Miroslav Klose~Klose|Ronaldo Nazário|Just Fontaine|Pelé
2|Combien de buts Just Fontaine a-t-il marqués à la Coupe du monde 1958 ?|13|10|11|15
2|Quel joueur a marqué un triplé en finale de la Coupe du monde 2022 ?|Kylian Mbappé~Mbappé|Lionel Messi|Olivier Giroud|Ángel Di María
2|Qui a marqué le but de la « main de Dieu » en 1986 ?|Diego Maradona~Maradona|Pelé|Lionel Messi|Zico
2|Qui a donné un coup de boule en finale de la Coupe du monde 2006 ?|Zinédine Zidane~Zidane|Thierry Henry|Franck Ribéry|Patrick Vieira
2|Quels pays organisent la Coupe du monde 2026 ?|États-Unis, Canada et Mexique~Etats-Unis Canada Mexique|Espagne et Portugal|Maroc et Espagne|Argentine et Uruguay
2|Qui était le sélectionneur des Bleus champions du monde 2018 ?|Didier Deschamps~Deschamps|Aimé Jacquet|Raymond Domenech|Laurent Blanc
2|Qui était le sélectionneur des Bleus champions du monde 1998 ?|Aimé Jacquet~Jacquet|Michel Hidalgo|Roger Lemerre|Gérard Houllier
2|Quel club anglais est surnommé « The Gunners » ?|Arsenal|Chelsea|Liverpool|Tottenham
2|Quel club est surnommé « Les Merengues » ?|Real Madrid|FC Barcelone|Atlético de Madrid|Valence
2|Quel club est surnommé « La Vieille Dame » ?|Juventus|AC Milan|Inter Milan|AS Roma
2|Quel club joue à Anfield ?|Liverpool|Everton|Manchester United|Newcastle
2|Quel club joue à Old Trafford ?|Manchester United|Manchester City|Liverpool|Leeds
2|Quel club joue au Camp Nou ?|FC Barcelone~Barça~FC Barcelona|Real Madrid|Valence|Séville
2|Quel club joue au Santiago Bernabéu ?|Real Madrid|Atlético de Madrid|FC Barcelone|Real Sociedad
2|Quel gardien a gagné la Coupe du monde 2018 avec la France ?|Hugo Lloris~Lloris|Steve Mandanda|Alphonse Areola|Mike Maignan
2|Quel club détient le record de victoires en Ligue des champions ?|Real Madrid|AC Milan|Bayern Munich|Liverpool
2|Quel club français a remporté la Ligue 1 en 2025 ?|PSG~Paris Saint-Germain|Marseille|Monaco|Nice
3|Combien de Ballons d'or Lionel Messi a-t-il remportés ?|8|7|6|9
3|Combien de Ballons d'or Cristiano Ronaldo a-t-il remportés ?|5|4|6|3
3|Combien de Coupes du monde le Brésil a-t-il gagnées ?|5|4|3|6
3|Quel pays a gagné la toute première Coupe du monde en 1930 ?|Uruguay|Brésil|Argentine|Italie
3|En quelle année a eu lieu la première Coupe du monde ?|1930|1920|1934|1950
3|Combien de buts Thierry Henry a-t-il marqués avec l'équipe de France ?|51|44|57|38
3|Quel club a fini la saison 2003-2004 de Premier League invaincu ?|Arsenal|Chelsea|Manchester United|Liverpool
3|Quelle équipe a créé la surprise en remportant la Premier League en 2016 ?|Leicester City|Tottenham|Everton|Southampton
3|Quel pays a remporté l'Euro 2004 ?|Grèce|Portugal|République tchèque|Danemark
3|Quel pays a remporté l'Euro 2016 ?|Portugal|France|Allemagne|Pays de Galles
3|Quel pays a remporté l'Euro 2020 (joué en 2021) ?|Italie|Angleterre|Espagne|Belgique
3|Quel pays a remporté l'Euro 2024 ?|Espagne|Angleterre|France|Allemagne
3|Quelle équipe a battu le Brésil 7-1 en demi-finale de la Coupe du monde 2014 ?|Allemagne|Pays-Bas|Argentine|Espagne
3|Qui a marqué le but de la victoire de l'Espagne en finale de la Coupe du monde 2010 ?|Andrés Iniesta~Iniesta|Xavi|David Villa|Fernando Torres
3|Quel club a gagné la Ligue Europa en 2025 ?|Tottenham|Manchester United|Athletic Bilbao|Bodø/Glimt`;
const QZ_RAP=`1|Quel rappeur a sorti l'album « Trône » ?|Booba|Kaaris|Rohff|Jul
1|Quel rappeur marseillais est connu pour « Tchikita » ?|Jul|SCH|Soso Maness|Alonzo
1|Quel duo de frères rappe sous le nom PNL ?|Ademo et N.O.S~Ademo et NOS|Bigflo et Oli|Kaaris et Booba|Nekfeu et Sneazzy
1|Quel rappeur se fait appeler « B2O » ?|Booba|Kaaris|Rohff|Niska
1|Quel groupe de rap marseillais a sorti « Je danse le Mia » ?|IAM|NTM|Fonky Family|Psy 4 de la Rime
1|Quel groupe de rap a chanté « Pose ton gun » ?|Suprême NTM~NTM|IAM|Assassin|Sniper
2|Quel rappeur a sorti l'album « Le Chant des sirènes » ?|Orelsan|Nekfeu|Lomepal|Vald
2|Quel rappeur a sorti l'album « Batterie faible » ?|Damso|Hamza|Roméo Elvis|Isha
2|Quel rappeur a sorti l'album « Feu » en 2015 ?|Nekfeu|Orelsan|Alpha Wann|Lomepal
2|Quel rappeur est à l'origine du label 92i ?|Booba|Rohff|Kaaris|La Fouine
2|Qui chante « Mwaka Moon » avec Damso ?|Kalash|Booba|Niska|Ninho
2|Qui a chanté « Bouge de là » ?|MC Solaar~Solaar|Oxmo Puccino|Passi|Doc Gynéco
2|Qui chante « Caroline » ?|MC Solaar~Solaar|Oxmo Puccino|IAM|Doc Gynéco
2|Dans quelle ville est né le rappeur Jul ?|Marseille|Paris|Lyon|Toulouse
2|Quel groupe a sorti « Wati by night » ?|Sexion d'Assaut|113|Mafia K'1 Fry|Sniper
2|Quel rappeur a un titre « DKR » ?|Booba|Rohff|Kaaris|Lacrim
2|Quel est le vrai prénom du frère de Bigflo ?|Oli|Alonzo|Lefa|Zed
3|Quelle radio a lancé l'émission « Planète Rap » ?|Skyrock|Générations|Mouv'|NRJ
3|En quelle année est sorti l'album « Ouest Side » de Booba ?|2006|2004|2008|2010
3|En quelle année est sorti « Dans la légende » de PNL ?|2016|2015|2017|2019
3|En quelle année est sorti « Civilisation » d'Orelsan ?|2021|2019|2020|2022
3|Quel rappeur a sorti l'album « Cyborg » ?|Nekfeu|Orelsan|Vald|Alpha Wann
3|Quel rappeur a sorti l'album « Ipséité » ?|Damso|Hamza|Isha|Caballero
3|Quel rappeur a sorti l'album « Futur » en 2012 ?|Booba|Rohff|Kaaris|La Fouine
3|Quel rappeur est surnommé « Le Duc de Boulogne » ?|Booba|Kaaris|Rohff|Niska
3|Quel est le vrai prénom de Booba ?|Élie|Mohamed|Kevin|Alain
3|Dans quelle ville a grandi Orelsan ?|Caen|Rouen|Lille|Rennes
3|De quelle ville de Seine-Saint-Denis vient Kaaris ?|Sevran|Bobigny|Saint-Denis|Montreuil
3|En quelle année est sorti « Le Monde Chico » de PNL ?|2015|2014|2016|2017`;
safe(()=>{
  const at=QZ_CATS.findIndex(x=>x[0]==='mine');
  QZ_CATS.splice(at<0?QZ_CATS.length:at,0,['foot','⚽','Football'],['rapfr','🎤','Rap FR']);
  QZ_PAR.foot='ftb';QZ_PAR.rapfr='rpf';
  QZ_TREE.push(['ftb','⚽ Football',CT1],['rpf','🎤 Rap FR',CT1]);
  [['foot',QZ_FOOT],['rapfr',QZ_RAP]].forEach(([c,raw])=>raw.trim().split('\n').forEach(l=>{const p=l.split('|');if(p.length!==6)return;QZ_Q.push({c,l:+p[0],q:p[1].trim(),a:qzAlts(p[2]),w:p.slice(3).map(s=>s.trim())})}));
},'quiz');
/* « Qui est ce joueur / rappeur ? » avec la photo (pas en mode QR « tous en même temps ») */
safe(()=>{const _pk=qzPick;qzPick=function(){
  const c=qzC();if(!(X&&X.mode==='live')&&Object.keys(IMG).length){
    const cs=c.qzCats.filter(k=>k==='foot'||k==='rapfr');
    if(cs.length&&Math.random()<.3){const k=rnd(cs),kind=k==='foot'?'foot':'rap',names=Object.keys(IMG).filter(n=>(typeof FR_KIND!=='undefined'?FR_KIND[n]:'foot')===kind);
      if(names.length>10){const n=rnd(names),w=shuffle(names.filter(x=>x!==n&&IMG[x].join()!==IMG[n].join())).slice(0,3),lv=c.qzLv.length?rnd(c.qzLv):2;
        const s={c:k,l:lv,q:(k==='foot'?'Qui est ce joueur ?':'Qui est cet artiste ?')+'⁠'.repeat(1+names.indexOf(n)%80)+'​'.repeat(1+Math.floor(names.indexOf(n)/80)),a:[n],w,gen:1,frp:n};
        if(!X.asked.has(s.q)){X.asked.add(s.q);return s}}}}
  return _pk.apply(this,arguments)}},'quizphoto');

/* ------------------------------ ESTIMATION (+ âges) ------------------------------ */
safe(()=>{
  EST_SUBS.splice(EST_SUBS.findIndex(s=>s[0]==='foot'),1,['ffoot','⚽','Football : chiffres & dates','ftb'],['foot','⚽','Foot (général)','ftb'],['frap','🎤','Rap FR : dates & chiffres','rpf']);
  EST_TREE.push(['ftb','⚽ Football',CT1],['rpf','🎤 Rap FR',CT1]);
  const Y=(q,a,s)=>[q,a,'','g','y',s],N=(q,a,u,s)=>[q,a,u,'g','',s];
  EST_Q.push(
   Y('En quelle année a eu lieu la première Coupe du monde ?',1930,'ffoot'),Y('En quelle année la France a-t-elle gagné sa première Coupe du monde ?',1998,'ffoot'),
   Y('En quelle année Zidane a-t-il donné son coup de boule en finale de Coupe du monde ?',2006,'ffoot'),Y('En quelle année Maradona a-t-il marqué « la main de Dieu » ?',1986,'ffoot'),
   Y('En quelle année l\'OM a-t-il gagné la Ligue des champions ?',1993,'ffoot'),Y('En quelle année le PSG a-t-il gagné sa première Ligue des champions ?',2025,'ffoot'),
   Y('En quelle année Leicester a-t-il été champion d\'Angleterre ?',2016,'ffoot'),Y('En quelle année Messi a-t-il gagné son premier Ballon d\'or ?',2009,'ffoot'),
   Y('En quelle année Zidane a-t-il gagné le Ballon d\'or ?',1998,'ffoot'),Y('En quelle année Benzema a-t-il gagné le Ballon d\'or ?',2022,'ffoot'),
   Y('En quelle année Modrić a-t-il gagné le Ballon d\'or ?',2018,'ffoot'),Y('En quelle année Ronaldinho a-t-il gagné le Ballon d\'or ?',2005,'ffoot'),
   Y('En quelle année le PSG a-t-il été créé ?',1970,'ffoot'),Y('En quelle année l\'OM a-t-il été créé ?',1899,'ffoot'),Y('En quelle année l\'OL a-t-il été créé ?',1950,'ffoot'),
   Y('En quelle année le FC Barcelone a-t-il été créé ?',1899,'ffoot'),Y('En quelle année le Real Madrid a-t-il été créé ?',1902,'ffoot'),
   Y('En quelle année Manchester United a-t-il été créé (sous le nom Newton Heath) ?',1878,'ffoot'),Y('En quelle année la Juventus a-t-elle été créée ?',1897,'ffoot'),Y('En quelle année le Bayern Munich a-t-il été créé ?',1900,'ffoot'),
   Y('En quelle année la Grèce a-t-elle gagné l\'Euro ?',2004,'ffoot'),Y('En quelle année l\'Espagne a-t-elle gagné sa première Coupe du monde ?',2010,'ffoot'),Y('En quelle année l\'Allemagne a-t-elle battu le Brésil 7-1 ?',2014,'ffoot'),
   N('Combien de Ballons d\'or Messi a-t-il remportés ?',8,'Ballons d\'or','ffoot'),N('Combien de Ballons d\'or Cristiano Ronaldo a-t-il remportés ?',5,'Ballons d\'or','ffoot'),
   N('Combien de Coupes du monde le Brésil a-t-il gagnées ?',5,'Coupes du monde','ffoot'),N('Combien de buts Miroslav Klose a-t-il marqués en Coupe du monde ?',16,'buts','ffoot'),
   N('Combien de buts Just Fontaine a-t-il marqués à la Coupe du monde 1958 ?',13,'buts','ffoot'),N('Combien de buts Thierry Henry a-t-il marqués avec les Bleus ?',51,'buts','ffoot'),
   N('Combien de buts Zidane a-t-il marqués avec les Bleus ?',31,'buts','ffoot'),N('Combien de sélections Hugo Lloris a-t-il avec les Bleus ?',145,'sélections','ffoot'),
   N('Combien de sélections Lilian Thuram a-t-il avec les Bleus ?',142,'sélections','ffoot'),N('Combien de buts Messi a-t-il marqués avec le Barça (toutes compétitions) ?',672,'buts','ffoot'),
   N('Combien de buts Cristiano Ronaldo a-t-il marqués avec le Real Madrid ?',450,'buts','ffoot'),N('Combien de Ligues des champions le Real Madrid a-t-il gagnées jusqu\'en 2025 ?',15,'titres','ffoot'),
   N('Combien de Ligues des champions l\'AC Milan a-t-il gagnées ?',7,'titres','ffoot'),N('Combien de Ligues des champions le Bayern Munich a-t-il gagnées ?',6,'titres','ffoot'),
   N('Combien d\'équipes participent à la Coupe du monde 2026 ?',48,'équipes','ffoot'),N('Combien d\'équipes différentes ont gagné la Coupe du monde (jusqu\'en 2022) ?',8,'pays','ffoot'),
   N('Combien de titres de champion de France le PSG avait-il gagnés fin 2025 ?',13,'titres','ffoot'),N('Combien de titres de champion de France l\'OM compte-t-il ?',9,'titres','ffoot'),
   N('Combien de titres de champion de France l\'OL compte-t-il ?',7,'titres','ffoot'),N('Combien de titres de champion de France Saint-Étienne compte-t-il ?',10,'titres','ffoot'),
   N('Combien de matchs sans défaite Arsenal a-t-il enchaînés (record des Invincibles) ?',49,'matchs','ffoot'),N('Combien de Coupes d\'Europe (Euro) l\'Espagne avait-elle gagnées après 2024 ?',4,'titres','ffoot'),
   N('Combien de places compte le Stade de France (environ) ?',80000,'places','ffoot'),N('Combien de places compte Wembley ?',90000,'places','ffoot'),
   N('Combien de millions d\'euros le PSG a-t-il payés pour Neymar en 2017 ?',222,'millions d\'euros','ffoot'),
   /* rap FR */
   Y('En quelle année est sorti « Ouest Side » de Booba ?',2006,'frap'),Y('En quelle année est sorti « Temps mort » de Booba ?',2002,'frap'),Y('En quelle année est sorti « Trône » de Booba ?',2017,'frap'),
   Y('En quelle année est sorti « Futur » de Booba ?',2012,'frap'),Y('En quelle année est sorti « Le Monde Chico » de PNL ?',2015,'frap'),Y('En quelle année est sorti « Dans la légende » de PNL ?',2016,'frap'),
   Y('En quelle année est sorti « Deux frères » de PNL ?',2019,'frap'),Y('En quelle année est sorti « Le Chant des sirènes » d\'Orelsan ?',2011,'frap'),Y('En quelle année est sorti « La fête est finie » d\'Orelsan ?',2017,'frap'),
   Y('En quelle année est sorti « Civilisation » d\'Orelsan ?',2021,'frap'),Y('En quelle année est sorti « Feu » de Nekfeu ?',2015,'frap'),Y('En quelle année est sorti « Cyborg » de Nekfeu ?',2016,'frap'),
   Y('En quelle année est sorti « Batterie faible » de Damso ?',2016,'frap'),Y('En quelle année est sorti « Ipséité » de Damso ?',2017,'frap'),Y('En quelle année est sorti « Lithopédion » de Damso ?',2018,'frap'),
   Y('En quelle année est sorti « Je trouve pas le sommeil » de Jul ?',2015,'frap'),Y('En quelle année est sorti « L\'École du micro d\'argent » d\'IAM ?',1997,'frap'),
   Y('En quelle année est sorti « Ombre est lumière » d\'IAM ?',1993,'frap'),Y('En quelle année est sorti « Paris sous les bombes » de NTM ?',1995,'frap'),
   Y('En quelle année est sorti « Qui sème le vent récolte le tempo » de MC Solaar ?',1991,'frap'),Y('En quelle année est sorti « Gravé dans la roche » de Sniper ?',2003,'frap'),
   Y('En quelle année est sorti « L\'École des points vitaux » de Sexion d\'Assaut ?',2010,'frap'),Y('En quelle année est sorti « Or noir » de Kaaris ?',2013,'frap'),
   Y('En quelle année est sorti « Dans ma bulle » de Diam\'s ?',2006,'frap'),Y('En quelle année est née la radio Skyrock sous ce nom ?',1986,'frap'),
   Y('En quelle année a eu lieu la bagarre entre Booba et Kaaris à Orly ?',2018,'frap'),Y('En quelle année est né Booba ?',1976,'frap'),Y('En quelle année est né Orelsan ?',1982,'frap')
  );
  /* âges (au jour près, comme les autres célébrités) */
  [['Antoine Griezmann','1991-03-21','footballeur'],['Neymar','1992-02-05','footballeur'],['Erling Haaland','2000-07-21','footballeur'],['Karim Benzema','1987-12-19','footballeur'],['Paul Pogba','1993-03-15','footballeur'],
   ['N\'Golo Kanté','1991-03-29','footballeur'],['Luka Modrić','1985-09-09','footballeur'],['Robert Lewandowski','1988-08-21','footballeur'],['Mohamed Salah','1992-06-15','footballeur'],['Lamine Yamal','2007-07-13','footballeur'],
   ['Jude Bellingham','2003-06-29','footballeur'],['Vinícius Jr','2000-07-12','footballeur'],['Ousmane Dembélé','1997-05-15','footballeur'],['Olivier Giroud','1986-09-30','footballeur'],['Hugo Lloris','1986-12-26','footballeur'],
   ['Thierry Henry','1977-08-17','légende du foot'],['Zlatan Ibrahimović','1981-10-03','footballeur'],['Raphaël Varane','1993-04-25','footballeur'],['Harry Kane','1993-07-28','footballeur'],['Kevin De Bruyne','1991-06-28','footballeur'],
   ['Sadio Mané','1992-04-10','footballeur'],['Achraf Hakimi','1998-11-04','footballeur'],['Marquinhos','1994-05-14','footballeur'],['Gianluigi Buffon','1978-01-28','gardien légendaire'],['Andrés Iniesta','1984-05-11','légende du foot'],
   ['Ronaldinho','1980-03-21','légende du foot'],['Kaká','1982-04-22','légende du foot'],['Didier Deschamps','1968-10-15','entraîneur'],['Pep Guardiola','1971-01-18','entraîneur'],['Carlo Ancelotti','1959-06-10','entraîneur'],
   ['José Mourinho','1963-01-26','entraîneur'],['Arsène Wenger','1949-10-22','entraîneur'],['Aitana Bonmatí','1998-01-18','footballeuse'],['Rodri','1996-06-22','footballeur'],['Pedri','2002-11-25','footballeur'],
   ['Florian Wirtz','2003-05-03','footballeur'],['Jamal Musiala','2003-02-26','footballeur'],['Vitinha','2000-02-13','footballeur'],['Bradley Barcola','2002-09-02','footballeur'],['Désiré Doué','2005-06-03','footballeur'],
   ['Michael Olise','2001-12-12','footballeur'],['Eduardo Camavinga','2002-11-10','footballeur'],['Aurélien Tchouaméni','2000-01-27','footballeur'],['Warren Zaïre-Emery','2006-03-08','footballeur'],['Rayan Cherki','2003-08-17','footballeur'],
   ['Booba','1976-12-09','rappeur'],['Orelsan','1982-08-21','rappeur'],['Gims','1986-05-06','rappeur et chanteur'],['Damso','1992-05-10','rappeur'],['Stromae','1985-03-12','chanteur'],['Diam\'s','1980-02-25','rappeuse']
  ].forEach(([n,d,w])=>{if(!AGES.some(a=>a.n===n))AGES.push({n,d,w})});
},'estimation');

/* ------------------------------ L'INFILTRÉ (Espion) ------------------------------ */
safe(()=>{
  const foot=SPY_CATS.find(c=>c.id==='foot');
  if(foot)foot.groups=[...new Set(foot.groups.concat(S("Les Bleus de 98|Les Bleus de 2018|Le PSG de la Ligue des champions 2025|Le Barça de Guardiola|Les Galactiques du Real|Les Invincibles d'Arsenal|Le Brésil de 1970|L'OM de 1993|Les Citizens|Les Reds|Le Bayern Munich|Les Rossoneri|La Juventus|Les Lions de l'Atlas|Les Lions indomptables|Les Éléphants|Les Pharaons|Les Super Eagles|Les Diables rouges|Les Oranje|La Seleção|La Albiceleste|Les Bleues|Les commentateurs|Les agents de joueurs|Les recruteurs|Le staff médical|Les capitaines|Les remplaçants")))];
  SPY_CATS.push(
   {id:'footclub',name:'Foot : stades & lieux',emoji:'🏟️',groups:S("Le Parc des Princes|Le Vélodrome|Anfield|Old Trafford|San Siro|Le Camp Nou|Le Santiago Bernabéu|Wembley|Le Maracanã|La Bombonera|L'Allianz Arena|Le Signal Iduna Park|Le Stade de France|Le Groupama Stadium|Le Stade Louis II|Stamford Bridge|L'Etihad Stadium|L'Emirates Stadium|Le Stadio Olimpico|La Johan Cruijff ArenA|Le centre d'entraînement du PSG|Le centre de formation|Le vestiaire|Le tunnel d'entrée|Le banc de touche|La tribune présidentielle|Le virage des ultras|La salle de presse|La zone mixte|Le salon VIP")},
   {id:'footjob',name:'Foot : métiers & rôles',emoji:'📋',groups:S("Les arbitres|Les gardiens de but|Les attaquants|Les défenseurs|Les milieux de terrain|Les entraîneurs|Les ramasseurs de balles|Les kinés|Les supporters ultras|Les présidents de club|Les capitaines|Les gardiens de but remplaçants|La VAR|Les stadiers|Les jardiniers de la pelouse|Les journalistes sportifs|Les consultants télé|Les recruteurs|Les préparateurs physiques|Les joueurs en fin de contrat")},
   {id:'rapfr',name:'Rap FR : groupes & collectifs',emoji:'🎤',groups:S("IAM|Suprême NTM|113|Sexion d'Assaut|Mafia K'1 Fry|Fonky Family|Psy 4 de la Rime|Lunatic|PNL|Bigflo & Oli|L'Entourage|1995|Sniper|Saïan Supa Crew|Bande Organisée|S-Crew|Alliance Ethnik|Ministère A.M.E.R.|Assassin|Secteur Ä|La Cliqua|Casseurs Flowters|Columbine|Les Sages Poètes de la Rue|Le 92i|Les Rap Contenders|Les rappeurs marseillais|Les rappeurs du 93|Les rappeurs belges|Les rappeurs québécois|Les rappeuses")},
   {id:'rapfr2',name:'Rap FR : scènes & coulisses',emoji:'🎧',groups:S("Un concert à Bercy|Un concert au Stade de France|Planète Rap sur Skyrock|Un freestyle au Cercle|Un feat entre deux rappeurs|Un clip tourné à Marseille|Un studio d'enregistrement|Une battle de rap|Un disque de diamant|Un beatmaker|Un clash entre rappeurs|Un concert au Zénith|Un festival de rap|Un featuring avec un chanteur|Un album surprise|Un premier couplet|Une interview chez OKLM|Un shooting photo|Un tournage de clip dans le métro|Un showcase privé")}
  );
  SPY_PAR.foot='ftb';SPY_PAR.footclub='ftb';SPY_PAR.footjob='ftb';SPY_PAR.rapfr='rpf';SPY_PAR.rapfr2='rpf';
  SPY_TREE.push(['ftb','⚽ Football',CT1],['rpf','🎤 Rap FR',CT1]);
  SPY_CATS.forEach(c=>c.groups.forEach(g=>{if(!SPY_CAT_OF[g])SPY_CAT_OF[g]=c.id}));
  if(!spyCfg.v129){['footclub','footjob','rapfr','rapfr2'].forEach(id=>{if(!spyCfg.cats.includes(id))spyCfg.cats.push(id)});spyCfg.v129=1;saveSpyCfg()}
},'spy');

/* ------------------------------ MON PERSO EST CELUI QUI… (Mentaliste) ------------------------------ */
safe(()=>{
  [['Champions du monde 98 (Bleus)','🇫🇷',"Zinédine Zidane|Fabien Barthez|Lilian Thuram|Marcel Desailly|Laurent Blanc|Bixente Lizarazu|Didier Deschamps|Emmanuel Petit|Christian Karembeu|Youri Djorkaeff|Stéphane Guivarc'h|Thierry Henry|David Trezeguet|Robert Pirès|Patrick Vieira|Christophe Dugarry"],
   ['Champions du monde 2018 (Bleus)','⭐',"Hugo Lloris|Benjamin Pavard|Raphaël Varane|Samuel Umtiti|Lucas Hernandez|N'Golo Kanté|Paul Pogba|Blaise Matuidi|Antoine Griezmann|Kylian Mbappé|Olivier Giroud|Ousmane Dembélé|Corentin Tolisso|Nabil Fekir|Steve Mandanda"],
   ['Ballons d\'or français','🏆',"Raymond Kopa|Michel Platini|Jean-Pierre Papin|Zinédine Zidane|Karim Benzema|Ousmane Dembélé"],
   ['Le Real des Galactiques','👑',"Zinédine Zidane|Luís Figo|Ronaldo Nazário|David Beckham|Raúl|Roberto Carlos|Iker Casillas|Claude Makélélé|Michael Owen"],
   ['Le Barça de Guardiola','🔵🔴',"Lionel Messi|Xavi|Andrés Iniesta|Sergio Busquets|Carles Puyol|Gerard Piqué|Dani Alves|David Villa|Samuel Eto'o|Thierry Henry|Zlatan Ibrahimović|Éric Abidal|Javier Mascherano|Cesc Fàbregas"],
   ['Anciens du PSG et de Barcelone','🔁',"Lionel Messi|Neymar|Ronaldinho|Dani Alves|Zlatan Ibrahimović|Thiago Motta|Ousmane Dembélé"],
   ['Gardiens légendaires','🧤',"Gianluigi Buffon|Iker Casillas|Manuel Neuer|Oliver Kahn|Lev Yachine|Peter Schmeichel|Fabien Barthez|Hugo Lloris|Thibaut Courtois|Jan Oblak|Alisson|Dino Zoff"],
   ['Entraîneurs stars','🧢',"Pep Guardiola|Carlo Ancelotti|José Mourinho|Jürgen Klopp|Arsène Wenger|Alex Ferguson|Zinédine Zidane|Didier Deschamps|Diego Simeone|Antonio Conte|Thomas Tuchel|Mikel Arteta"],
   ['Footballeurs africains stars','🌍',"Sadio Mané|Mohamed Salah|Didier Drogba|Samuel Eto'o|George Weah|Yaya Touré|Achraf Hakimi|Riyad Mahrez|Victor Osimhen|Roger Milla|Jay-Jay Okocha|Kalidou Koulibaly"],
   ['Légendes sud-américaines','🌎',"Pelé|Diego Maradona|Lionel Messi|Neymar|Ronaldo Nazário|Ronaldinho|Garrincha|Zico|Gabriel Batistuta|Luis Suárez|Edinson Cavani|Cafu"]
  ].forEach(([name,emoji,chars],k)=>GROUPS.push({id:'ft'+k,name:name+' (Foot)',emoji,chars:S(chars)}));
  [['Les membres d\'IAM','🏛️',"Akhenaton|Shurik'n|Kheops|Imhotep|Freeman|Kephren"],
   ['Sexion d\'Assaut','🦅',"Maître Gims|Black M|Lefa|Barack Adama|JR O Crom|Doomams|Maska|Dry|Sultan"],
   ['La Fonky Family','🚀',"Le Rat Luciano|Don Choa|Sat|Menzo|Fel"],
   ['Rappeurs marseillais','⚓',"Jul|SCH|Soso Maness|Naps|Alonzo|Akhenaton|Shurik'n|Soprano|Le Rat Luciano|Keny Arkana"],
   ['Rappeurs belges','🇧🇪',"Damso|Roméo Elvis|Hamza|Caballero|JeanJass|Isha|Shay|Scylla|Stromae|Lord Esperanza"],
   ['Rappeurs québécois','🍁',"Loud|Koriass|Manu Militari|Souldia|Dramatik|Samian|Alaclair Ensemble"],
   ['Rappeuses','👩‍🎤',"Diam's|Keny Arkana|Casey|Shay|Lala &ce|Meryl|Davinhor|Le Juiice|Princess Aniès|Chilla"],
   ['Rappeurs devenus acteurs','🎬',"Joey Starr|Orelsan|Gringe|Kool Shen|Disiz"],
   ['Pionniers du rap FR','📼',"MC Solaar|Dee Nasty|Lionel D|Joey Starr|Kool Shen|Akhenaton|Doc Gynéco|Passi|Stomy Bugsy|Oxmo Puccino"],
   ['Les stars des années 2020','🔥',"Ninho|Jul|Gazo|Tiakola|Werenoi|Freeze Corleone|Hamza|Josman|Leto|Zola|SDM|Timal"]
  ].forEach(([name,emoji,chars],k)=>GROUPS.push({id:'rp'+k,name:name+' (Rap FR)',emoji,chars:S(chars)}));
},'mentaliste');

/* ------------------------------ DRAFT ------------------------------ */
safe(()=>{
  const ADD=[
   ['Football : légendes','🏆',"Pelé:1|Diego Maradona:1|Lionel Messi:1|Johan Cruyff:1|Zinédine Zidane:1|Ronaldo Nazário:1|Cristiano Ronaldo:1|Franz Beckenbauer:1|Michel Platini:2|Ronaldinho:2|Marco van Basten:2|Paolo Maldini:2|Thierry Henry:2|Xavi:2|Andrés Iniesta:2|Gerd Müller:2|Eusébio:2|Alfredo Di Stéfano:2|Kaká:2|Roberto Baggio:2|Luis Figo:3|Andrea Pirlo:3|Francesco Totti:3|Gianluigi Buffon:3|Iker Casillas:3|Didier Drogba:3|Zlatan Ibrahimović:3|Raúl:3|Dennis Bergkamp:3|Patrick Vieira:3|Lilian Thuram:3|Marcel Desailly:3|Fabien Barthez:4|Éric Cantona:3|Jean-Pierre Papin:3|Just Fontaine:3|Raymond Kopa:3|David Beckham:4|Steven Gerrard:3|Frank Lampard:3|Roberto Carlos:3|Cafu:3|Claude Makélélé:4|Didier Deschamps:4|Laurent Blanc:4|Bixente Lizarazu:4|Emmanuel Petit:4|Christian Karembeu:4"],
   ['Football : stars actuelles','⚽',"Kylian Mbappé:1|Erling Haaland:1|Lamine Yamal:1|Vinícius Jr:1|Jude Bellingham:1|Ousmane Dembélé:1|Rodri:1|Mohamed Salah:1|Harry Kane:1|Kevin De Bruyne:1|Lautaro Martínez:2|Florian Wirtz:2|Jamal Musiala:2|Pedri:2|Bukayo Saka:2|Phil Foden:2|Federico Valverde:2|Antoine Griezmann:2|Raphinha:2|Robert Lewandowski:2|Victor Osimhen:2|Rafael Leão:2|Achraf Hakimi:2|Vitinha:2|Bradley Barcola:2|Désiré Doué:2|William Saliba:2|Virgil van Dijk:2|Marquinhos:2|Thibaut Courtois:2|Gianluigi Donnarumma:2|Aurélien Tchouaméni:3|Eduardo Camavinga:3|N'Golo Kanté:3|Olivier Giroud:3|Marcus Thuram:3|Michael Olise:3|Rayan Cherki:3|Warren Zaïre-Emery:3|Mike Maignan:3|Jules Koundé:3|Dayot Upamecano:3|Ibrahima Konaté:3|Manu Koné:4|Randal Kolo Muani:4|Youssouf Fofana:4|Adrien Rabiot:3|Kingsley Coman:3|Hugo Lloris:4"],
   ['Rap FR : légendes','🎤',"Booba:1|Jul:1|PNL:1|Nekfeu:1|Orelsan:1|Damso:1|Ninho:1|SCH:1|MC Solaar:2|Akhenaton:2|Joey Starr:2|Kool Shen:2|Oxmo Puccino:2|Rohff:2|Kery James:2|Lacrim:2|Kaaris:2|Niska:2|Gazo:2|Tiakola:2|Werenoi:2|Freeze Corleone:2|Alpha Wann:2|Vald:2|Lomepal:2|Hamza:2|Soprano:3|Gims:3|Maes:3|Naps:3|Dinos:3|Laylow:3|Josman:3|Sofiane:3|Koba LaD:3|Leto:3|Zola:3|Heuss l'Enfoiré:3|Shurik'n:3|Doc Gynéco:3|Diam's:3|Youssoupha:3|Médine:3|Disiz:3|La Fouine:3|Rim'K:3|Black M:4|Bigflo & Oli:3|Georgio:4|Roméo Elvis:3|Stromae:3|Keny Arkana:3|Casey:4"]
  ];
  const DRN=typeof DR_NEW!=='undefined'?DR_NEW:null;
  ADD.forEach(([u,e,s])=>{if(DR_UNIV.some(x=>x[0]===u))return;DR_UNIV.push([u,e,s]);if(DRN)DRN.push(u);s.split('|').forEach(x=>{const i=x.lastIndexOf(':');DR_CH.push({n:x.slice(0,i),t:x.slice(i+1),u,e})})});
  if(typeof DR_CK!=='undefined'){DR_CK['Football : légendes']='legfoot';DR_CK['Football : stars actuelles']='foot';DR_CK['Rap FR : légendes']='rap'}
},'draft');

/* ------------------------------ JAUGE ------------------------------ */
safe(()=>{
  const JD=[
   ['ecr','ftb','⚽','Football & footballeurs',"Nul|Ballon d'or;Joueur de quartier|Joueur de Ligue des champions;Défenseur|Attaquant;Joueur propre|Plongeur;Jeu physique|Jeu technique;Banc de touche|Titulaire indiscutable;Pas de flair|Flair de renard;Peur du ballon|Roi du dribble;Fait pleurer ses supporters|Fait rêver ses supporters;Mentalité de perdant|Mentalité de gagnant;Discret|Chambreur;Équipe de Ligue 2|Équipe de Ligue des champions;Stade vide|Stade en feu;Arbitre invisible|Arbitre qui gâche le match;Penalty facile|Penalty impossible;But gag|But du siècle;Gardien de but|Buteur;Joueur de 20 ans|Joueur de 38 ans;Pépite|Vieux briscard"],
   ['ecr','rpf','🎤','Rap FR',"Inconnu|Légende;Old school|Nouvelle vague;Rap conscient|Rap de rue;Punchlines|Mélodies;Voix grave|Voix aiguë;Freestyle|Album travaillé;Marseille|Paris;Rappeur|Chanteur;Flow lent|Flow mitraillette;Texte simple|Texte énigmatique;Underground|Mainstream;Clip fauché|Clip à gros budget;Concert intimiste|Stade de France;Feat inattendu|Feat attendu;Humble|Egotrip;Disque d'or|Disque de diamant;Rime facile|Rime impossible;Autotune|Sans autotune"]
  ];
  JD.forEach(([p,id,e,name,s])=>JAU_LEAF.push({p,id:'j_'+id,emoji:e,name,s:s.split(';').map(x=>x.split('|'))}));
},'jauge');

/* ------------------------------ QUI DE NOUS ------------------------------ */
safe(()=>{
  const FRQ=S("serait le meilleur gardien de but|marquerait le but de la victoire en finale|se ferait expulser le premier|chambrerait le plus ses adversaires|simulerait une faute dans la surface|pleurerait si son club descendait|connaît tous les effectifs de Ligue 1|a déjà été supporter ultra|serait le capitaine de l'équipe|serait le plus mauvais dans un match de foot|ferait le meilleur entraîneur|arbitrerait le plus mal|refuserait de jouer remplaçant|jouerait au PSG|jouerait à l'OM|rêve de jouer au Real Madrid|critique l'arbitre à chaque match|ne comprend rien au hors-jeu|a une chaîne foot sur YouTube|serait le meilleur commentateur de match|connaît toutes les paroles d'un rap FR|ferait un feat avec Booba|serait le meilleur rappeur du groupe|aurait un flow de dingue en freestyle|écrirait les meilleures punchlines|irait à un concert de rap chaque semaine|pourrait rapper un couplet de PNL par cœur|aurait un nom de scène ridicule|se ferait tatouer un couplet de rap|se prendrait pour un rappeur marseillais");
  const _q=quiSubOf;quiSubOf=function(q,lv){if(typeof q==='string'&&FRQ.includes(q))return 's_fr';return _q.apply(this,arguments)};
  QUI_SOFT.push(...FRQ);
  QUI_SUBS.splice(QUI_SUBS.findIndex(s=>s[0]==='e_love'),0,['s_fr','⚽','Foot & rap FR','soft']);
},'quidenous');

/* ------------------------------ TROUVE LE LIEN ------------------------------ */
safe(()=>{
  if(typeof LIE_SUBS==='undefined'||typeof LIE_RAW==='undefined')return;
  LIE_TREE.push(['ftb','⚽ Football',CT1],['rpf','🎤 Rap FR',CT1]);
  LIE_SUBS.push(['ft_pal','ftb','🏆','Palmarès & trophées'],['ft_club','ftb','🔁','Clubs & transferts'],['ft_nat','ftb','🌍','Nationalités'],['ft_poste','ftb','🧤','Postes & styles'],['ft_staff','ftb','🧢','Entraîneurs'],['ft_fem','ftb','👩','Foot féminin'],['ft_fun','ftb','😅','Foot : liens drôles'],
    ['rp_gp','rpf','👥','Groupes & collectifs'],['rp_ville','rpf','📍','Villes & pays'],['rp_vie','rpf','🎬','Rappeurs : parcours & métiers']);
  LIE_RAW+=`
ft_pal|Ont gagné la Coupe du monde 1998|Zinédine Zidane;Fabien Barthez;Lilian Thuram;Marcel Desailly;Didier Deschamps;Thierry Henry;Emmanuel Petit;Youri Djorkaeff|Équipe de France
ft_pal|Ont gagné la Coupe du monde 2018|Hugo Lloris;Kylian Mbappé;Antoine Griezmann;Paul Pogba;N'Golo Kanté;Raphaël Varane;Olivier Giroud;Benjamin Pavard|Équipe de France
ft_pal|Ont gagné la Coupe du monde 2022 avec l'Argentine|Lionel Messi;Ángel Di María;Emiliano Martínez;Julián Álvarez;Enzo Fernández;Alexis Mac Allister;Rodrigo De Paul;Lautaro Martínez
ft_pal|Ont gagné le Ballon d'or|Lionel Messi;Cristiano Ronaldo;Karim Benzema;Luka Modrić;Zinédine Zidane;Michel Platini;Ronaldinho;Kaká;Rodri;Ousmane Dembélé
ft_pal|Ont gagné la Ligue des champions avec le Real Madrid|Cristiano Ronaldo;Karim Benzema;Luka Modrić;Toni Kroos;Sergio Ramos;Casemiro;Iker Casillas
ft_pal|Ont gagné la Ligue des champions 2025 avec le PSG|Ousmane Dembélé;Vitinha;Marquinhos;Achraf Hakimi;Gianluigi Donnarumma;Bradley Barcola;Désiré Doué;Nuno Mendes;Willian Pacho;João Neves|Finale 5-0 contre l'Inter
ft_club|Ont joué au PSG et au Real Madrid|Kylian Mbappé;Sergio Ramos;Keylor Navas;Ángel Di María;Achraf Hakimi;David Beckham
ft_club|Ont joué au Barça et au PSG|Lionel Messi;Neymar;Ronaldinho;Dani Alves;Zlatan Ibrahimović;Thiago Motta;Ousmane Dembélé
ft_club|Ont joué à Arsenal et au Barça|Thierry Henry;Cesc Fàbregas;Alexis Sánchez;Emmanuel Petit;Marc Overmars;Alex Song;Pierre-Emerick Aubameyang
ft_nat|Footballeurs sénégalais|Sadio Mané;Édouard Mendy;Kalidou Koulibaly;Idrissa Gueye;Ismaïla Sarr;El Hadji Diouf;Papa Bouba Diop;Nicolas Jackson;Pape Matar Sarr;Cheikhou Kouyaté
ft_nat|Footballeurs marocains|Achraf Hakimi;Hakim Ziyech;Yassine Bounou;Sofyan Amrabat;Youssef En-Nesyri;Noussair Mazraoui;Brahim Díaz;Azzedine Ounahi;Nayef Aguerd;Bilal El Khannouss
ft_nat|Footballeurs algériens (ou d'origine)|Riyad Mahrez;Ismaël Bennacer;Youcef Atal;Islam Slimani;Aïssa Mandi;Mohamed Amoura;Zinédine Zidane=d'origine kabyle;Karim Benzema=d'origine algérienne
ft_nat|Footballeurs ivoiriens|Didier Drogba;Yaya Touré;Kolo Touré;Franck Kessié;Sébastien Haller;Simon Adingra;Nicolas Pépé;Serge Aurier;Wilfried Zaha;Gervinho
ft_nat|Footballeurs camerounais|Samuel Eto'o;Roger Milla;André Onana;Vincent Aboubakar;Rigobert Song;Eric Maxim Choupo-Moting;Bryan Mbeumo;Karl Toko Ekambi;Geremi
ft_nat|Footballeurs nigérians|Victor Osimhen;Ademola Lookman;Alex Iwobi;Samuel Chukwueze;Jay-Jay Okocha;Nwankwo Kanu;Wilfred Ndidi;Taribo West
ft_nat|Footballeurs égyptiens|Mohamed Salah;Mohamed Aboutrika;Omar Marmoush;Trezeguet;Mostafa Mohamed
ft_nat|Footballeurs brésiliens légendaires|Pelé;Ronaldo Nazário;Ronaldinho;Kaká;Rivaldo;Romário;Roberto Carlos;Cafu;Zico;Garrincha;Neymar
ft_nat|Footballeurs argentins|Lionel Messi;Diego Maradona;Gabriel Batistuta;Ángel Di María;Sergio Agüero;Carlos Tevez;Javier Zanetti;Juan Román Riquelme;Julián Álvarez;Emiliano Martínez
ft_nat|Footballeurs portugais|Cristiano Ronaldo;Luís Figo;Eusébio;Bernardo Silva;Bruno Fernandes;Rúben Dias;Rui Costa;Deco;Pepe;João Félix;Rafael Leão;João Neves;Vitinha
ft_poste|Gardiens de but|Gianluigi Buffon;Iker Casillas;Manuel Neuer;Thibaut Courtois;Hugo Lloris;Fabien Barthez;Peter Schmeichel;Oliver Kahn;Lev Yachine;Gianluigi Donnarumma
ft_poste|Numéros 9 mythiques|Ronaldo Nazário;Gabriel Batistuta;Marco van Basten;Karim Benzema;Robert Lewandowski;Erling Haaland;Harry Kane;Luis Suárez;Zlatan Ibrahimović;Filippo Inzaghi
ft_poste|Génies du milieu de terrain|Zinédine Zidane;Andrés Iniesta;Xavi;Luka Modrić;Andrea Pirlo;Kevin De Bruyne;Toni Kroos;Michel Platini;Juan Román Riquelme
ft_poste|Latéraux légendaires|Roberto Carlos;Cafu;Dani Alves;Marcelo;Philipp Lahm;Paolo Maldini;Bixente Lizarazu;Patrice Evra;Achraf Hakimi;Trent Alexander-Arnold
ft_staff|Entraîneurs de légende|Alex Ferguson;Arsène Wenger;Pep Guardiola;José Mourinho;Carlo Ancelotti;Jürgen Klopp;Rinus Michels;Johan Cruyff;Arrigo Sacchi;Zinédine Zidane
ft_staff|Joueurs devenus entraîneurs|Zinédine Zidane;Pep Guardiola;Didier Deschamps;Xavi;Mikel Arteta;Vincent Kompany;Thierry Henry;Frank Lampard;Steven Gerrard;Luis Enrique
ft_staff|Ont joué puis entraîné le Barça|Pep Guardiola;Luis Enrique;Ronald Koeman;Xavi;Johan Cruyff
ft_fem|Ballons d'or féminins|Aitana Bonmatí;Alexia Putellas;Ada Hegerberg;Megan Rapinoe
ft_fem|Joueuses de l'équipe de France|Wendie Renard;Eugénie Le Sommer;Amandine Henry;Sakina Karchaoui;Marie-Antoinette Katoto;Delphine Cascarino;Kadidiatou Diani;Grace Geyoro;Selma Bacha
ft_fun|Ont raté un tir au but en finale de Coupe du monde|Roberto Baggio;Franco Baresi;Daniele Massaro;Kingsley Coman;Aurélien Tchouaméni;David Trezeguet|Finales 1994, 2006 et 2022
ft_fun|Coiffures iconiques|David Beckham;Carlos Valderrama;Ronaldo Nazário;Neymar;Marouane Fellaini
rp_gp|Membres d'IAM|Akhenaton;Shurik'n;Kheops;Imhotep;Freeman;Kephren
rp_gp|Membres de Sexion d'Assaut|Maître Gims;Black M;Lefa;Barack Adama;JR O Crom;Doomams;Maska;Dry;Sultan
rp_gp|Membres de la Fonky Family|Le Rat Luciano;Don Choa;Sat;Menzo;Fel
rp_ville|Rappeurs marseillais|Jul;SCH;Soso Maness;Naps;Alonzo;Akhenaton;Shurik'n;Soprano;Le Rat Luciano;Keny Arkana
rp_ville|Rappeurs belges|Damso;Roméo Elvis;Hamza;Caballero;JeanJass;Isha;Shay;Scylla;Stromae;Lord Esperanza
rp_ville|Rappeurs québécois|Loud;Koriass;Manu Militari;Souldia;Dramatik;Samian;Alaclair Ensemble
rp_vie|Rappeurs devenus acteurs|Joey Starr;Orelsan;Gringe;Kool Shen;Disiz
rp_vie|Rappeuses|Diam's;Keny Arkana;Casey;Shay;Lala &ce;Meryl;Davinhor;Le Juiice;Princess Aniès;Chilla
`;
  if(typeof FR_LIE!=='undefined'&&typeof LIE_IMG!=='undefined')FR_LIE.forEach(k=>LIE_IMG.add(k));
  LIE_DB=null;
},'lien');

/* ------------------------------ LIENS ENTRE MOTS (L'Imposteur, Infiltré…) : familles « proches » ------------------------------
   « ! » = très proche. Sans ça, le mot de l'imposteur serait juste un autre mot de la même grande liste. */
safe(()=>{
  FAM.push(
   "!Messi|Lionel Messi|Cristiano Ronaldo|Ronaldo|Ronaldo (R9)","!Mbappé|Kylian Mbappé|Haaland|Erling Haaland|Neymar|Vinícius Jr","!Zidane|Zinédine Zidane|Platini|Michel Platini|Cantona|Éric Cantona",
   "!Thierry Henry|Griezmann|Antoine Griezmann|Giroud|Olivier Giroud|Benzema|Karim Benzema","!Kanté|N'Golo Kanté|Pogba|Paul Pogba|Matuidi|Blaise Matuidi|Makélélé|Claude Makélélé",
   "!Xavi|Iniesta|Andrés Iniesta|Busquets|Sergio Busquets|Pedri|Gavi","!Puyol|Carles Puyol|Piqué|Gerard Piqué|Sergio Ramos|Ramos|Varane|Raphaël Varane",
   "!Buffon|Gianluigi Buffon|Casillas|Iker Casillas|Neuer|Manuel Neuer|Kahn|Oliver Kahn|Courtois|Thibaut Courtois|Lloris|Hugo Lloris|Barthez|Fabien Barthez",
   "!Ronaldinho|Kaká|Rivaldo|Ronaldo Nazário|Romário|Neymar","!Pelé|Maradona|Diego Maradona|Cruyff|Johan Cruyff|Beckenbauer|Franz Beckenbauer",
   "!Maldini|Paolo Maldini|Baresi|Franco Baresi|Nesta|Alessandro Nesta|Cannavaro|Fabio Cannavaro","!Thuram|Lilian Thuram|Desailly|Marcel Desailly|Blanc|Laurent Blanc|Lizarazu|Bixente Lizarazu",
   "!Salah|Mohamed Salah|Mané|Sadio Mané|Mahrez|Riyad Mahrez","!Drogba|Didier Drogba|Eto'o|Samuel Eto'o|Yaya Touré|Weah|George Weah","!Modrić|Luka Modrić|Kroos|Toni Kroos|Casemiro",
   "!Bellingham|Jude Bellingham|Camavinga|Eduardo Camavinga|Tchouaméni|Aurélien Tchouaméni|Valverde|Federico Valverde",
   "!Dembélé|Ousmane Dembélé|Barcola|Bradley Barcola|Doué|Désiré Doué|Vitinha|Hakimi|Achraf Hakimi|Marquinhos|Donnarumma|Gianluigi Donnarumma",
   "!Lamine Yamal|Pedri|Gavi|Raphinha|Lewandowski|Robert Lewandowski","!Kane|Harry Kane|Son Heung-min|Saka|Bukayo Saka|Foden|Phil Foden|Rodri|De Bruyne|Kevin De Bruyne",
   "!Ibrahimović|Zlatan Ibrahimović|Cavani|Edinson Cavani|Di María|Ángel Di María","!Ancelotti|Carlo Ancelotti|Mourinho|José Mourinho|Guardiola|Pep Guardiola|Klopp|Jürgen Klopp|Wenger|Arsène Wenger|Ferguson|Alex Ferguson",
   "!Deschamps|Didier Deschamps|Jacquet|Aimé Jacquet|Domenech|Raymond Domenech","!Jean-Michel Aulas|Nasser Al-Khelaïfi|Pablo Longoria|Bernard Tapie|Florentino Pérez|Joan Laporta",
   "!Le Parc des Princes|Parc des Princes|Stade Vélodrome|Groupama Stadium|Stade de France|Stade Pierre-Mauroy","!Anfield|Old Trafford|Emirates Stadium|Stamford Bridge|Etihad Stadium|Wembley",
   "!Camp Nou|Spotify Camp Nou|Santiago Bernabéu|Wanda Metropolitano","!San Siro|Stadio Olimpico|Allianz Stadium","!Allianz Arena|Signal Iduna Park|Olympiastadion Berlin|Veltins-Arena",
   "!Ligue des champions|Ligue Europa|Ligue Conférence|Supercoupe de l'UEFA","!Coupe du monde|Euro|Copa América|CAN","!Premier League|LaLiga|Serie A|Bundesliga|Ligue 1",
   "!Ballon d'or|Soulier d'or|Trophée Kopa|Trophée Yachine","!Les Reds|Les Red Devils|Les Gunners|Les Blues|Les Citizens|Les Spurs","!Les Merengues|Les Blaugranas|Les Colchoneros",
   "!Les Bianconeri|Les Rossoneri|Les Nerazzurri","!Les Gones|Les Parisiens|Les Olympiens|Les Phocéens","!La Seleção|La Albiceleste|La Roja|La Mannschaft|La Celeste",
   "!FIFA|EA Sports FC 25|FC 24|Pro Evolution Soccer|eFootball|Football Manager","!Ultimate Team|FUT Draft|FUT Champions|Mode Carrière|Pro Clubs",
   "!Thierry Roland|Jean-Michel Larqué|Grégoire Margotton|Pierre Ménès|Daniel Riolo|Jérôme Rothen","!Clément Turpin|Stéphanie Frappart|François Letexier|Pierluigi Collina|Howard Webb",
   "!Aitana Bonmatí|Alexia Putellas|Ada Hegerberg|Wendie Renard|Eugénie Le Sommer","!France|Belgique|Croatie|Pays-Bas","!Brésil|Argentine|Uruguay|Colombie","!Maroc|Sénégal|Algérie|Tunisie|Égypte","!Cameroun|Côte d'Ivoire|Nigeria|Ghana",
   "!Neymar au PSG (222 M€)|Mbappé au PSG (180 M€)|Messi au PSG (libre)|Mbappé au Real Madrid (libre)","!Cristiano au Real (94 M€)|Cristiano à la Juventus (100 M€)|Cristiano à Al-Nassr",
   "!Dembélé au Barça (135 M€)|Coutinho au Barça (135 M€)|Griezmann au Barça (120 M€)","!Jude Bellingham au Real (103 M€)|Gareth Bale au Real (100 M€)|Hazard au Real (115 M€)",
   "!Declan Rice à Arsenal (116 M€)|Moisés Caicedo à Chelsea (115 M€)|Enzo Fernández à Chelsea (121 M€)|Jack Grealish à City (117 M€)",
   "!France-Brésil 1998|France-Italie 2006|France-Argentine 2022|France-Croatie 2018","!Barça-PSG 6-1 (Remontada)|PSG-Barça 4-0|Real Madrid-Liverpool 2022",
   "!El Clásico|Classique OM-PSG|Derby Lyon-Saint-Étienne|Derby de Manchester|Old Firm|Superclásico|Merseyside Derby|North London Derby|Der Klassiker|Derby della Madonnina",
   "!Le coup de boule de Zidane|La main de Dieu|La main de Henry|Le but du siècle de Maradona","!La remontada du Barça|La remontada du PSG|Le but à la 93e d'Agüero",
   /* rap FR */
   "!Booba|Kaaris|Rohff|La Fouine|Lacrim","!Jul|SCH|Sch|Naps|Soso Maness|Alonzo|Sofiane (Fianso)|Sofiane|Fianso|Soprano",
   "!Ninho|Niska|Gazo|Tiakola|Werenoi|Koba LaD|Zola|Leto|SDM|Timal|Favé|Heuss l'Enfoiré|Maes|Kalash Criminel|Hornet La Frappe","!PNL|Ademo|N.O.S|Freeze Corleone|Laylow|Hamza|Josman",
   "!Nekfeu|Orelsan|Lomepal|Vald|Alpha Wann|Dinos|Georgio|Hugo TSR","!Damso|Roméo Elvis|Isha|Caballero|JeanJass|Hamza","!IAM|Suprême NTM|NTM|MC Solaar|Oxmo Puccino|Kery James|Akhenaton|Shurik'n|Joey Starr|Kool Shen|Doc Gynéco",
   "!113|Sexion d'Assaut|Mafia K'1 Fry|Rim'K|Mokobé|Ali|Sniper","!Bigflo & Oli|Bigflo|Oli|Casseurs Flowters|Gringe","!Diam's|Keny Arkana|Casey|Shay|Lala &ce|Princess Aniès",
   "!Gims|Maître Gims|Black M|Soolking|Dadju|Lefa","!Youssoupha|Médine|Disiz|Abd Al Malik","!Ouest Side|Temps mort|Panthéon|Trône|Futur|Nero Nemesis","!Dans la légende|Le Monde Chico|Deux frères|Naha|Onizuka|Au DD|Le monde ou rien",
   "!Feu|Cyborg|Les Étoiles vagabondes","!Le Chant des sirènes|Perdu d'avance|La fête est finie|Civilisation","!Batterie faible|Ipséité|Lithopédion|QALF","!Je danse le Mia|Demain c'est loin|Petit frère",
   "!Ma Benz|Pose ton gun|Laisse parler les p'tits papiers|La fièvre|Seine-Saint-Denis style","!Bouge de là|Caroline|Nouveau western|Victime de la mode","!Skyrock|Planète Rap|Générations|Mouv'|OKLM|Booska-P",
   "!Skread|Kore|DJ Mehdi|Therapy|Ikaz Boi|Pyroman","!Bercy|Accor Arena|Stade de France|Zénith","!Frais-Vallon|La Castellane|La Savine|Air Bel|Plan d'Aou|La Joliette","!Sevran|Aulnay-sous-Bois|Clichy-sous-Bois|Bondy|La Courneuve|Saint-Denis",
   "!Le 92|Le 93|Le 94|Le 95|Le 91|Le 78|Le 77");
  SPY_FAM.push(["Le Parc des Princes","Le Vélodrome","Le Groupama Stadium","Le Stade de France"],["Anfield","Old Trafford","Stamford Bridge","L'Emirates Stadium","L'Etihad Stadium"],["Le Camp Nou","Le Santiago Bernabéu"],
   ["Les arbitres","La VAR","Les stadiers"],["Les gardiens de but","Les défenseurs","Les milieux de terrain","Les attaquants"],["Les entraîneurs","Les présidents de club","Les capitaines","Les recruteurs","Les préparateurs physiques"],
   ["Les journalistes sportifs","Les consultants télé","Les commentateurs"],["Le vestiaire","Le tunnel d'entrée","Le banc de touche","La zone mixte","La salle de presse"],["La tribune présidentielle","Le salon VIP","Le virage des ultras"],
   ["IAM","Suprême NTM","Assassin","Ministère A.M.E.R.","Secteur Ä"],["113","Sexion d'Assaut","Mafia K'1 Fry","Psy 4 de la Rime","Sniper"],["PNL","Bigflo & Oli","L'Entourage","1995","S-Crew","Columbine"],
   ["Les rappeurs marseillais","Les rappeurs du 93","Les rappeurs belges","Les rappeurs québécois"],["Un concert à Bercy","Un concert au Stade de France","Un concert au Zénith","Un festival de rap"],
   ["Un freestyle au Cercle","Planète Rap sur Skyrock","Une interview chez OKLM"],["Un clip tourné à Marseille","Un tournage de clip dans le métro","Un shooting photo"],["Un feat entre deux rappeurs","Un featuring avec un chanteur","Un clash entre rappeurs"]);
},'familles');

/* ------------------------------ L'IMPOSTEUR DESSIN : univers dessinables ------------------------------ */
safe(()=>{['f_stades','f_fifa','f_surnoms','f_coupes'].forEach(id=>FAU_DRAW.add(id))},'dessin');

/* ------------------------------ migrations : les nouveautés sont cochées d'office dans les réglages déjà enregistrés ------------------------------ */
safe(()=>{
  const run=()=>{
    const add=(c,key,ids)=>{if(Array.isArray(c[key]))ids.forEach(id=>{if(!c[key].includes(id))c[key].push(id)})};
    ['qz','est','jau','qui','lie','men','dra'].forEach(g=>{try{
      if(!nxCfg[g]||nxCfg[g].fr129)return;const c=nxCfg[g];c.fr129=1;
      if(g==='qz')add(c,'qzCats',['foot','rapfr']);
      if(g==='est')add(c,'estSub',['ffoot','frap']);
      if(g==='jau')add(c,'jauCats',['j_ftb','j_rpf']);
      if(g==='qui')add(c,'quiSub',['s_fr']);
      if(g==='lie')add(c,'lieCats',['ft_pal','ft_club','ft_nat','ft_poste','ft_staff','ft_fem','ft_fun','rp_gp','rp_ville','rp_vie']);
      if(g==='dra')add(c,'drU',['Football : légendes','Football : stars actuelles','Rap FR : légendes']);
    }catch(e){}});
    /* univers (cla, enc, reg, mdp, per, alp, fro, not, obj…) */
    Object.keys(nxCfg).forEach(g=>{const c=nxCfg[g];if(!c||c.frU129||!Array.isArray(c.univ))return;c.frU129=1;
      try{const nw=FR_ALL.map(u=>u.id);c.univ=[...new Set(c.univ.concat(nxUnivs(g).filter(u=>nw.includes(u.id)).map(u=>u.id)))]}catch(e){}});
    if(typeof impCfg!=='undefined'&&!impCfg.fr129){impCfg.fr129=1;impCfg.themes=[...new Set(impCfg.themes.concat(['mixfoot','mixrapfr'].filter(id=>themeById(id))))];try{saveCfg()}catch(e){}}
  };
  const _ns=renders.nxSetup;renders.nxSetup=function(){run();return _ns.apply(this,arguments)};
  const _is=renders.impSetup;if(_is)renders.impSetup=function(){run();return _is.apply(this,arguments)};
},'migr');

/* ------------------------------ notes de mise à jour ------------------------------ */
safe(()=>{
  let e=PATCH.find(p=>p[0]==='1.29');if(!e){e=['1.29','2 décembre 2026',[]];PATCH.unshift(e)}
  e[2].push('🔊 Bruitages dans toute l\'appli : clics, menus, retour, fenêtres, victoire, erreur… + vibrations. Deux interrupteurs séparés dans Réglages (Bruitages / Vibrations) pour les couper.',
   '⚽ Nouvelle catégorie Football : Ligue 1, Premier League, Liga, Serie A, Bundesliga, Bleus, Ballons d\'or, entraîneurs, gardiens, stades, compétitions, matchs cultes, transferts, foot féminin, foot & jeux vidéo… avec sous-catégories, dans tous les jeux.',
   '🎤 Nouvelle catégorie Rap FR : old school, années 2000, nouvelle vague, drill/trap, Marseille, Île-de-France, rap belge/québécois, rappeuses, groupes, albums, titres et coulisses. Les listes déjà existantes (Foot, Légendes, Clubs, Rap FR) sont fusionnées sans doublon.',
   '📸 Photos des joueurs et des rappeurs dans les jeux (zone secrète, Sur le front, Draft) et Quiz « Qui est ce joueur / cet artiste ? ».');
  const vn=v=>String(v).split('.').map(Number);PATCH.sort((a,b)=>{const x=vn(a[0]),y=vn(b[0]);for(let i=0;i<Math.max(x.length,y.length);i++){const d=(y[i]||0)-(x[i]||0);if(d)return d}return 0});
},'patch');
})();
