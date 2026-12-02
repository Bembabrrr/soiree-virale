/* Code Couleur : « niveau|Nom|Univers|bandes » rangés par catégorie.
   Bandes de HAUT en BAS (cheveux, visage, tenue, jambes, chaussures) : code[:hauteur] séparés par des virgules. Codes : COL_C (couleur.js). */
const COL_RAW={
a_top:`
1|Naruto Uzumaki|Naruto|y:2,n:0.6,sk:2,o:2,b:0.6,o:2,n
1|Monkey D. Luffy|One Piece|be,r:0.5,k,sk:2,r:3,y:0.7,b:2,sk
1|Son Goku|Dragon Ball|k:3,sk:2,o:2,b:0.7,o:2,n
1|Pikachu|Pokémon|k:0.7,y:3,r:0.8,y:3,br:0.5,y
1|Sasuke Uchiha|Naruto|n:2,sk:2,cr:3,p:1,n:2
1|Vegeta|Dragon Ball|k:3,sk:2,w:1.5,go:0.8,b:3,w
1|Roronoa Zoro|One Piece|g:1.5,sk:2,dg:3,r:0.8,k:2
1|Piccolo|Dragon Ball|w:1.5,g:2,p:3,lb:0.7,p:1.5,br
2|Kakashi Hatake|Naruto|sg:2,n:0.7,sk:0.6,n:1,kh:3,n:2
2|Sakura Haruno|Naruto|pk:2,sk:2,r:3,w,n
2|Nami|One Piece|o:3,sk:3,w:1.5,sk,b:2
2|Sanji|One Piece|bl:2,sk:2,k:4,k
1|Tanjiro Kamado|Demon Slayer|dr:2,sk:2,g,k,g,k:2,w
2|Zenitsu Agatsuma|Demon Slayer|y:2,o:0.6,sk:2,y:1.5,w:0.6,y,k
2|Inosuke Hashibira|Demon Slayer|gr:2,pk:0.5,sk:4,n:2,gr
2|Nezuko Kamado|Demon Slayer|k:2,o,sk:1.5,g:0.6,pk:3,k
1|Eren Jäger|L'Attaque des Titans|br:2,sk:2,br,w,be:0.5,br,w:2,br
2|Livaï|L'Attaque des Titans|k:2,sk:2,w:0.7,br:2,w:2,br
1|Saitama|One Punch Man|sk:3,w:1,y:3,r:0.8,y,r
2|Genos|One Punch Man|bl:2,sk:2,k:2,sg:2,gr
2|Satoru Gojo|Jujutsu Kaisen|w:2.5,k:0.8,sk:1.5,n:4,k
2|Yuji Itadori|Jujutsu Kaisen|pk:2,k:0.4,sk:2,r:0.8,n:4,r
2|Izuku Midoriya|My Hero Academia|dg:2,sk:2,g:3,w:0.5,g,r
2|Katsuki Bakugo|My Hero Academia|bl:2.5,sk:2,k:2,o,k:2,o
3|Shoto Todoroki|My Hero Academia|w,r,sk:2,n:4,w
2|Light Yagami|Death Note|br:2,sk:2,w,r:0.6,be:2,br
1|L|Death Note|k:2.5,w:0.4,sk:2,w:3,b:3,sk
2|Ichigo Kurosaki|Bleach|o:2,sk:2,k:4,w:0.7,k
2|Natsu Dragneel|Fairy Tail|pk:2,sk:2,w:1.2,k,sk,w,k
2|Gon Freecss|Hunter x Hunter|k:2,dg,sk:2,g:3,sk,g
2|Killua Zoldyck|Hunter x Hunter|sg:2.5,sk:2,w:0.7,n:2,lb,p
1|Sailor Moon|Sailor Moon|bl:2,sk:2,w:1,r:0.7,b:1.5,sk,r:1.5
`,
a_sh:`
2|Asta|Black Clover|sg:2,k:0.5,sk:2,k:3,r:0.5,k:2
3|Yuno|Black Clover|k:2,sk:2,y:0.7,k:3,br
2|Edward Elric|Fullmetal Alchemist|go:2,sk:2,k,r:3,k:2
3|Roy Mustang|Fullmetal Alchemist|k:2,sk:2,b:4,go:0.5,k
2|Denji|Chainsaw Man|bl:2,sk:2,w:2,k:0.5,k:2.5,br
2|Power|Chainsaw Man|r:0.5,y:3,sk:2,n:2,w,k:2
3|Gintoki Sakata|Gintama|sg:2,sk:2,w:2,lb:1,k:2,br
2|Meliodas|Seven Deadly Sins|bl:2,sk:2,w:1.5,k,r:0.5,k:2
3|Escanor|Seven Deadly Sins|o:2,sk:2,k:0.5,w:3,br:2
3|Yusuke Urameshi|Yu Yu Hakusho|k:2,sk:2,g:3,y:0.5,g:2,br
3|Hiei|Yu Yu Hakusho|k:3,w:0.5,sk:2,k:4,k
3|Kurapika|Hunter x Hunter|bl:2,sk:2,n:2,r:0.7,w:2,k
2|Hisoka|Hunter x Hunter|r:2,w:2,p,w,pk,p:2,pk
2|Itachi Uchiha|Naruto|k:2,sk:2,k:2,r,k:2,n
2|Gaara|Naruto|dr:2,sk:2,be,br:3,k
2|Rock Lee|Naruto|k:2,sk:2,g:4,o,n
3|Shikamaru Nara|Naruto|k:3,sk:2,kh:2,br,k:2
2|Trafalgar Law|One Piece|w:2,k:0.5,sk:2,k:1,y,k,b:2
3|Portgas D. Ace|One Piece|o:0.7,k,sk:4,r:0.5,k:2,br
3|Jinbe|One Piece|k:1.5,lb:3,dr:2,y:0.6,k
2|Tony Tony Chopper|One Piece|pk:2,w:0.5,br:3,b:0.5,pk,br
2|Broly|Dragon Ball|lg:3,sk2:3,go:0.6,r,w:2,go
2|Freezer|Dragon Ball|p:1.5,w:2,p:1,w:2,lp,w
3|Trunks|Dragon Ball|lp:2,sk:2,n:2,k:2,go
2|Cell|Dragon Ball|g:2,w:2,g:2,k:1,g:2,o:0.5
2|Majin Boo|Dragon Ball|pk:5,y:0.5,w:2,k,y
3|Sukuna|Jujutsu Kaisen|pk:2,sk,k:0.3,sk,w:3,k:2
3|Megumi Fushiguro|Jujutsu Kaisen|k:3,sk:2,n:4,br
3|Giyu Tomioka|Demon Slayer|k:2,sk:2,dr,g,y,k:2,w
3|Kyojuro Rengoku|Demon Slayer|y:1.5,r:0.7,y,sk:2,w:2,o,k:2
2|All Might|My Hero Academia|y:2,sk:2,b:1.5,r,w:0.5,b,r:2
2|Sung Jinwoo|Solo Leveling|k:2,sk:1,lb:0.4,sk,k:4,k
3|Frieren|Frieren|w:3,sk:2,w:2,go:0.5,k,w
3|Anya Forger|Spy x Family|pk:2,sk:2,k:2,w:0.5,k,w
3|Yor Forger|Spy x Family|k:2,go:0.5,sk:2,k:3,r:0.5,k
`,
a_old:`
3|Seiya|Saint Seiya|br:2,sk:2,w:1.5,r:2,w:1.5,r
3|Shiryu|Saint Seiya|k:3,sk:2,g:2,sg,g:2
3|Ken le Survivant|Hokuto no Ken|br:2,sk:2,n:2,r:0.6,n:2,br
3|Joseph Joestar|JoJo's Bizarre Adventure|br:2,g:0.5,sk:2,g,y,br:2
2|Jotaro Kujo|JoJo's Bizarre Adventure|k:2,go:0.5,sk:2,n:3,g:0.5,n:2,k
2|Dio|JoJo's Bizarre Adventure|y:2,g:0.5,sk:2,y:3,k:0.5,y:2,g
3|Nicky Larson|City Hunter|k:2,sk:2,r:1,b:2,w:2,br
3|Ranma (fille)|Ranma ½|r:2,sk:2,r:2,y:0.5,k:2
2|Olivier Atton|Olive et Tom|k:2,sk:2,w:2.5,b:1,sk,w,k
3|Mark Evans|Inazuma Eleven|br:2,o:0.8,sk:2,y:2.5,b,sk,w,k
3|Axel Blaze|Inazuma Eleven|bl:3,sk2:2,y:2,b,sk2,w,k
3|Jude Sharp|Inazuma Eleven|br:3,gr:0.6,sk:2,r:2,y:2,b,k
3|Arion Sherwind|Inazuma Eleven GO|br:3,sk:2,y:2,b,sk,w
3|Allen Walker|D.Gray-man|w:2,r:0.5,sk:2,k:4,k
3|Yoh Asakura|Shaman King|br:2,o:0.6,sk:2,w:2,k,sk,br
3|Inuyasha|Inuyasha|w:3,sk:2,r:5,sk
3|Kenshin Himura|Kenshin le vagabond|r:2.5,sk:2,dr:3,w:3,br
3|Hanamichi Sakuragi|Slam Dunk|r:2,sk2:2,r:2.5,k:0.5,sk2,r,w
3|Spike Spiegel|Cowboy Bebop|dg:3,sk:2,y:0.8,n:3,k
3|Astro, le petit robot|Astro Boy|k:3,sk:4,k,g:0.5,sk,r:2
3|Albator|Albator|br:3,sk:2,k:2,w:0.8,k:3
3|Actarus (Goldorak)|Goldorak|br:1,r:1,y:0.5,k:1,w:2,r:2
3|Kuroko Tetsuya|Kuroko's Basket|lb:2,sk:2,w:2,k:1,sk,w,k
3|Shoyo Hinata|Haikyu!!|o:2,sk:2,k:2,o:0.5,k,sk,w
3|Yoichi Isagi|Blue Lock|n:2,sk:2,k:2,b:0.6,k,sk,lg
3|Jack Atlas|Yu-Gi-Oh! 5D's|bl:2,sk:2,w:4,p,w
2|Yugi / Yami|Yu-Gi-Oh!|p:1,k:1,y,sk:2,b:3,n,k
3|Kirito|Sword Art Online|k:2,sk:2,k:5,gr:0.4,k
3|Subaru Natsuki|Re:Zero|k:2,sk:2,w:0.7,k:1,o:0.6,k,gr,o
3|Zeno Zoldyck|Hunter x Hunter|w:2,sk:2,p:4,k
`,
a_pk:`
1|Bulbizarre|Pokémon|dg:2,g:1.5,t:3,r:0.4,t
1|Salamèche|Pokémon|o:3,cr:2,o:1.5,r:0.5,y
1|Carapuce|Pokémon|lb:3,br:1,y:2,br:0.5,lb
1|Rondoudou|Pokémon|pk:2,t:0.6,w:0.3,pk:3,dr:0.5
2|Miaouss|Pokémon|k:0.6,cr:1,y:0.8,cr:4,br
2|Ronflex|Pokémon|n:2,cr:2,n:0.8,cr:3,n
2|Évoli|Pokémon|br:3,dbr:0.5,br,cr:2,br:2
2|Mewtwo|Pokémon|lp:5,p:2,lp
2|Dracaufeu|Pokémon|o:3,cr:2,t:1,o,y:0.5
2|Ectoplasma|Pokémon|p:3,r:0.8,w:0.6,p:3
3|Lucario|Pokémon|b:2,k:1,b,cr:2,k,b
3|Mew|Pokémon|pk:6,lb:0.3,pk
2|Sacha|Pokémon|r:1,w:0.5,k:1,sk:2,b:1,w,k:0.6,b:2,k
2|Jessie (Team Rocket)|Pokémon|dr:3,sk:2,w:2.5,r:0.5,w,k:2
3|James (Team Rocket)|Pokémon|lp:2,sk:2,w:3,r:0.5,w,k:2
`,
c_toon:`
1|Shrek|Shrek|lg:3,br,cr:2,br:0.5,cr,kh:2
1|Homer Simpson|Les Simpson|y:3,br:0.8,w:2.5,b:2,gr
1|Bart Simpson|Les Simpson|y:3,r:2,b:2,w,b:0.5
1|Marge Simpson|Les Simpson|b:5,y:2,lg:3,r
2|Lisa Simpson|Les Simpson|y:3,w:0.5,r:3,y,r
1|Bob l'éponge|Bob l'éponge|y:5,w:1,r:0.3,br:1.5,y,k
2|Patrick Étoile|Bob l'éponge|pk:5,lg:1.5,p:0.4,pk
2|Carlo (Squidward)|Bob l'éponge|t:5,br:3,t
1|Mickey Mouse|Disney|k:2.5,cr:2,k,r:2.5,w:0.4,y:1.5
2|Donald Duck|Disney|b:1,w:2,o:1,b:2.5,r:0.5,w,o
2|Dingo|Disney|g:1,k:1,cr:1.5,o:2,y:0.5,b:2,br
1|Winnie l'ourson|Winnie l'ourson|y:3,r:3,y:2
2|Stitch|Lilo & Stitch|b:2,n:0.5,b:2,lb:2,b:2
1|Elsa|La Reine des neiges|bl:2,sk:2,lb:4,w:0.5,lb
2|Anna|La Reine des neiges|o:2,sk:2,k:1,n:2,p,k
2|Olaf|La Reine des neiges|br:0.7,w:2,o:0.8,w:1,k:0.4,w:2,k:0.4,w
2|Blanche-Neige|Disney|k:2,r:0.5,sk:2,b:1.5,y:3,br
2|Ariel|La Petite Sirène|r:3,sk:2.5,p:1,sk,g:3
2|Aladdin|Aladdin|r:1,k:1,sk2:2,p:1,sk2,w:3,sk2
2|Jasmine|Aladdin|k:2.5,sk2:2,t:1,sk2,t:3,go
2|Le Génie|Aladdin|k:0.5,b:5,r:1,b:2
2|Simba|Le Roi lion|br:2,go:3,cr:1,go:2
2|Buzz l'Éclair|Toy Story|p:1,sk:2,w:2,g:2,p:0.5,w:2
2|Woody|Toy Story|br:2,sk:2,y:2,r:0.5,w,br:0.4,b:3,br
3|Mike Wazowski|Monstres & Cie|cr:0.5,lg:2,w:1,g:1,w:0.6,lg:3
3|Sully|Monstres & Cie|cr:0.5,t:3,p:0.5,t:2,p:0.5,t
1|Les Minions|Moi, moche et méchant|y:2,k:0.4,gr:1,y:1.5,b:3,k
1|Le Grinch|Le Grinch|r:2,w:0.7,lg:2,g:0.7,lg:2,r,w:0.7,k
2|Les Dalton (Averell)|Lucky Luke|k:1,sk:2,y:0.7,k:0.7,y:0.7,k:0.7,y:0.7,k:2
2|Lucky Luke|Lucky Luke|w:0.5,k:1,sk:2,r:0.5,y:2,k,b:2,br
2|Obélix|Astérix|o:2,sk:3,b:0.7,w:2,go:0.5,k
2|Astérix|Astérix|w:1,y:1.5,sk:2,k:1.5,go:0.5,r:2,br
2|Tintin|Les Aventures de Tintin|o:1.5,sk:2,lb:3,br:2,k:0.5
2|Capitaine Haddock|Les Aventures de Tintin|k:1.5,sk:1,k:1,n:3,k:2
2|Titeuf|Titeuf|bl:3,sk:2,b:2.5,br:2,w
2|Les Schtroumpfs|Les Schtroumpfs|w:2,b:4,w:2
2|Tom (chat)|Tom et Jerry|gr:3,y:0.5,gr:1,w:2,gr
3|Scooby-Doo|Scooby-Doo|br:3,t:0.6,br:2,k:0.4,br
2|Bugs Bunny|Looney Tunes|gr:3,w:2,gr:2,w
3|Titi|Looney Tunes|y:6,o
2|Peppa Pig|Peppa Pig|pk:3,r:3,pk,k
2|Dora|Dora l'exploratrice|dbr:2.5,sk2:2,pk:2,o:1.5,sk2,w,pk:0.5
2|Raiponce|Raiponce|bl:3,sk:2,lp:3,p:1.5,sk
3|Vaiana|Vaiana|dbr:3,sk2:2,r:1.5,sk2,cr:2,sk2
3|Ben 10|Ben 10|br:2,sk:2,w:1,k:1,g:0.4,kh:2,w:0.7,k
3|Finn|Adventure Time|w:2,sk:2,lb:2,b:1.5,g,k
3|Gumball|Le Monde incroyable de Gumball|lb:3,br:2,gr:2,lb
2|Panthère rose|La Panthère rose|pk:5,cr:1.5,pk:2
`,
c_jv:`
1|Mario|Super Mario|r:2,sk:1.5,dbr:0.7,r,b:3,y:0.3,br
1|Luigi|Super Mario|g:2,sk:1.5,dbr:0.7,g,n:3,br
2|Peach|Super Mario|go:0.7,bl:1.5,sk:2,pk:5,r:0.4
2|Wario|Super Mario|y:2,sk:1.5,k:0.7,y,p:3,g
3|Waluigi|Super Mario|p:2,sk:1.5,k:0.7,p,k:3,o
2|Yoshi|Super Mario|r:0.7,g:3,w:2,r:0.7,o
2|Bowser|Super Mario|r:1,go:2,g:2,cr:1.5,go
2|Toad|Super Mario|w:1,r:1,w,sk:1.5,b:1.5,w,br
1|Sonic|Sonic|b:3,sk:1.5,b,sk,b,w:0.5,r:1.5
2|Tails|Sonic|o:3,w:2,o:1.5,w:0.5,r
2|Knuckles|Sonic|r:3,sk:1,w,r:2,g,y
2|Link|Zelda|g:1.5,bl:1,sk:2,g:3,br:0.5,w,br:2
3|Zelda|Zelda|bl:2,go:0.4,sk:2,pk:2,w,pk:2
2|Kirby|Kirby|pk:6,r:2
2|Donkey Kong|Donkey Kong|br:3,be:2,r:1,br:2
2|Pac-Man|Pac-Man|y:6
2|Steve|Minecraft|dbr:1.5,sk2:2,t:3,n:2.5,gr:0.5
2|Creeper|Minecraft|g:1,k:1,g,lg,k,g:2,dg
3|Crash Bandicoot|Crash Bandicoot|o:3,sk:1,o:1.5,b:2.5,br:0.5,r
3|Lara Croft|Tomb Raider|br:2,sk:2,t:2.5,br,sk,br:1.5
3|Kratos|God of War|sg:0.3,w:2,r:0.5,w:2,br:2,w,br
3|Ryu|Street Fighter|br:1,r:0.5,sk:2,w:3,k:0.6,w:2,sk
3|Ken Masters|Street Fighter|bl:1.5,sk:2,r:3,k:0.6,r:2,sk
3|Chun-Li|Street Fighter|br:1.5,w:0.5,sk:2,b:2.5,w:0.5,b,br,w
3|Cloud Strife|Final Fantasy VII|bl:3,sk:2,n:4,br
2|Samus|Metroid|o:2,g:0.7,o:1,r:2,y:1.5,r
3|Amongus (rouge)|Among Us|r:2,lb:1.5,r:3
`,
c_hero:`
1|Spider-Man|Marvel|r:3,b:0.5,r:2,b:2.5,r
1|Superman|DC|k:1,sk:1.5,b:2,r:0.6,y:0.4,b:2,r:1.5
1|Batman|DC|k:2,sk:0.7,gr:2.5,y:0.6,gr:1.5,k:2
1|Hulk|Marvel|k:1,g:4,p:3,g
2|Iron Man|Marvel|r:2,go:1.5,r:1,lb:0.4,r:2,go,r:1.5
2|Captain America|Marvel|b:2,sk:0.7,b:1,w:0.4,r:1,w:0.5,r:1,b:2,r
2|Wolverine|Marvel|k:1,y:1.5,sk:1,y:2,b:2.5,y,b
2|Deadpool|Marvel|r:3,k:0.5,r:2,k:0.8,r:2,k
2|Flash|DC|r:2,sk:0.7,r:2,y:0.5,r:2,y
2|Wonder Woman|DC|k:2,go:0.4,sk:2,r:2,go:0.5,b:2,sk,r
2|Joker|DC|g:2,w:2,r:0.5,p:4,k
3|Robin|DC|k:2,sk:1.5,r:2,y:0.4,g,sk,g
3|Black Panther|Marvel|k:4,sg:0.4,k:4
3|Thanos|Marvel|p:4,go:2,n:2.5,go
3|Thor|Marvel|bl:2,sk:2,gr:1.5,k:1,r:0.7,k:2
3|Groot|Marvel|br:4,g:0.4,br:3,dbr
3|Catwoman|DC|k:2,sk:1,k:6
2|Les Tortues Ninja (Leonardo)|Tortues Ninja|g:1,b:0.7,g:1.5,cr:2,br:0.5,g:2
2|Les Tortues Ninja (Raphael)|Tortues Ninja|g:1,r:0.7,g:1.5,cr:2,br:0.5,g:2
3|Violette / Les Indestructibles|Les Indestructibles|k:3,sk:1.5,r:3,k:0.6,r,k
`,
c_film:`
1|Père Noël|Noël|r:1.5,w:0.5,sk:1,w:1.5,r:2,k:0.6,r,k
2|Harry Potter|Harry Potter|k:2,sk:1,r:0.2,sk,k:2,r:0.5,y:0.3,k:2
3|Hermione Granger|Harry Potter|br:3,sk:2,r:0.5,k:4,br
3|Voldemort|Harry Potter|w:3,k:4,dg:0.5,k
2|Dark Vador|Star Wars|k:3,gr:0.6,k:1,r:0.2,k:4
2|Yoda|Star Wars|g:3,be:2,br:2,g:0.5
3|Chewbacca|Star Wars|br:3,dbr:1,br,sg:0.3,br:3
2|Jack Sparrow|Pirates des Caraïbes|r:0.7,dbr:1.5,sk2:2,cr:2,dr:0.7,k:1,br:2
2|Charlie Chaplin|Cinéma muet|k:1.5,w:1,k:0.3,w,k:5
3|Michael Jackson (Thriller)|Musique|k:2,sk2:2,r:2.5,k:0.4,r:2,w,k
3|Mr Bean|Mr Bean|dbr:1.5,sk:2,w:0.4,r:0.4,br:2.5,k:2
3|Forrest Gump|Forrest Gump|br:1,sk:2,w:3,be:3,w:0.5
2|Freddy Krueger|Les Griffes de la nuit|br:1,pk:2,r:0.5,g:0.5,r:0.5,g:0.5,br:2
3|Squid Game (garde)|Squid Game|k:2,w:0.4,k,pk:5,k
2|Squid Game (joueur)|Squid Game|k:1,sk:2,t:2,w:0.4,t:3,w
3|La Casa de Papel|La Casa de Papel|k:0.7,w:1.5,k:0.4,r:6,k
3|Mercredi Addams|Mercredi|k:2,w:2,w:0.4,k:5
3|Oompa Loompa|Charlie et la chocolaterie|g:2,o:2,br:2,w:2,br
2|E.T.|E.T. l'extraterrestre|br:3,lb:0.3,br:3,r:0.3,br
3|Beetlejuice|Beetlejuice|g:1.5,w:2,k:0.5,w:0.5,k:0.5,w:0.5,k:0.5,w:0.5,k
`
};
