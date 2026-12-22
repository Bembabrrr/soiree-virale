/* ==================== Soirée Virale : BLIND TEST (données) ====================
   Une ligne = une musique. Les alias d'une même réponse sont séparés par « ~ ».
   Chansons : Artiste~alias|Titre~alias|pays iTunes (facultatif : us, fr, jp, gb…)
   Openings / endings : Anime~alias~alias|numéro|Titre~alias|Artiste~alias
   Le son vient d'extraits en ligne (iTunes, Deezer) : rien n'est embarqué dans l'appli. */
const BT_TREE=[
 ['rapfr','🎤 Rap FR',[['x','']]],
 ['rapus','🇺🇸 Rap US',[['x','']]],
 ['genus','🌎 Général US / international',[['x','']]],
 ['genfr','🇫🇷 Général FR',[['x','']]],
 ['kpop','🇰🇷 K-pop',[['x','']]],
 ['op','🎌 Openings d\'animés',[['x','']]],
 ['ed','🌙 Endings d\'animés',[['x','']]],
 ['mix','🔀 Tout mélangé',[['x','']]]];
/* [id, catégorie, emoji, nom] */
const BT_SUBS=[
 ['rf_old','rapfr','📼','Classiques 90s - 2000s'],['rf_new','rapfr','🔥','2010s - aujourd\'hui'],
 ['ru_old','rapus','📼','Old school & années 90'],['ru_00','rapus','💿','Années 2000'],['ru_new','rapus','🔥','2010s - aujourd\'hui'],
 ['gu_90','genus','📼','80s - 90s'],['gu_00','genus','💿','Années 2000'],['gu_10','genus','🎧','Années 2010'],['gu_20','genus','🔥','Années 2020'],
 ['gf_old','genfr','📼','Classiques'],['gf_00','genfr','💿','Années 2000'],['gf_10','genfr','🔥','2010s - aujourd\'hui'],
 ['kp_old','kpop','📼','1ère & 2e génération'],['kp_3g','kpop','⭐','3e génération'],['kp_4g','kpop','🔥','4e génération'],['kp_solo','kpop','🎤','Solos & duos'],['kp_niche','kpop','💎','Moins connus'],
 ['op_sh','op','⚔️','Shōnen de combat'],['op_cu','op','🏆','Cultes & anciens'],['op_re','op','🔥','Récents'],['op_au','op','💎','Autres genres & moins connus'],
 ['ed_sh','ed','⚔️','Shōnen de combat'],['ed_cu','ed','🏆','Cultes & anciens'],['ed_au','ed','💎','Autres genres & moins connus'],
 ['mx_all','mix','🔀','Tout (rap, général, K-pop, openings…)'],['mx_rap','mix','🎤','Mix rap (FR + US)'],['mx_song','mix','🎵','Mix chansons (général + K-pop)'],
 ['mx_ani','mix','🎌','Mix animés (openings + endings)'],['mx_fr','mix','🇫🇷','Mix français (rap + général)']];
/* sous-catégories « virtuelles » du mélange : liste des catégories qu'elles contiennent */
const BT_MIX={mx_all:null,mx_rap:['rapfr','rapus'],mx_song:['genus','genfr','kpop'],mx_ani:['op','ed'],mx_fr:['rapfr','genfr']};
const BT_RAW={
rf_old:`IAM~I.A.M|Je danse le mia
IAM|Demain c'est loin
Suprême NTM~NTM~Supreme NTM|Ma Benz
Suprême NTM~NTM|Seine-Saint-Denis Style
Suprême NTM~NTM|That's My People
MC Solaar|Bouge de là
MC Solaar|Caroline
MC Solaar|Nouveau western
MC Solaar|Victime de la mode
Doc Gynéco|Dans ma rue
Doc Gynéco|Né ici
Doc Gynéco|Viens voir le docteur
Passi|Je zappe et je mate
Booba|Boulbi
Lunatic|Mauvais œil
Sniper|Gravé dans la roche
Diam's|DJ
Diam's|La Boulette
Diam's|Jeune demoiselle
Diam's|Marine
Kery James|Banlieusards
113|Tonton du bled
113|Ma mère
Fonky Family|Art de rue
Oxmo Puccino|Mama Lova
Oxmo Puccino|L'enfant seul
Alliance Ethnik|Sincérité
Ärsenik|Boxe avec les mots
Disiz La Peste~Disiz|J'pète les plombs
Les Nubians|Makeda
La Fouine|Du ferme`,
rf_new:`Booba|DKR
Booba|92i Veyron
Booba|Validée
Booba|Pinocchio
Booba|Tout le monde?
Jul|Wesh alors
Jul|Tchikita
Jul|My World
Jul|Bimbo
Nekfeu|On verra
Nekfeu|Cheese
Nekfeu|Tricheur
Orelsan|Basique
Orelsan|La terre est ronde
Orelsan|San
Orelsan|Suicide social
Orelsan|L'odeur de l'essence
Orelsan|Jour meilleur
PNL|Le monde ou rien
PNL|Naha
PNL|Dans la légende
PNL|Au DD
PNL|Bené
Damso|Macarena
Damso|Dix
Damso|Mosaïque solitaire
Damso|Bruxelles vie
Damso|Kin la belle
Kaaris|Zoo
Kaaris|Tchoin
Gims~Maître Gims|Sapés comme jamais
Gims~Maître Gims|Bella
Gims~Maître Gims|Est-ce que tu m'aimes
Black M|Sur ma route
Soprano|Mon précieux
Soprano|Roule
Vald|Bonjour
Vald|Désaccordé
SCH|Champs-Élysées
SCH|Marché noir
Niska|Réseaux
Niska|Médicament
Ninho|Goutte d'eau
Ninho|Putana
Ninho|Jefe
Gradur|Sheguey
MHD|Afro Trap Part. 3
Bigflo & Oli|Dommage
Bigflo & Oli|Promesses
Lomepal|Trop beau
Roméo Elvis|Bruxelles arrive
Naps|La kiffance
Soolking|Suavemente
Soolking|Dalida
Kalash|Mwaka Moon
Dosseh|Habitué
Werenoi|Pyramide
Tiakola|Mélo`,
ru_old:`2Pac~Tupac~2Pac Shakur|California Love
2Pac~Tupac|Changes
2Pac~Tupac|Hit 'Em Up
2Pac~Tupac|Dear Mama
The Notorious B.I.G.~Biggie~Notorious BIG|Juicy
The Notorious B.I.G.~Biggie|Hypnotize
The Notorious B.I.G.~Biggie|Big Poppa
Dr. Dre~Dr Dre|Still D.R.E.~Still Dre
Dr. Dre~Dr Dre|Nuthin' but a G Thang
Snoop Dogg~Snoop Doggy Dogg|Gin and Juice
Wu-Tang Clan~Wu Tang|C.R.E.A.M.~Cream
Nas|N.Y. State of Mind
Nas|If I Ruled the World
Jay-Z~Jay Z|Hard Knock Life
Coolio|Gangsta's Paradise
Naughty by Nature|O.P.P.~OPP
Run-DMC~Run DMC|It's Tricky
Public Enemy|Fight the Power
Mobb Deep|Shook Ones Part II~Shook Ones
Warren G|Regulate
Ice Cube|It Was a Good Day
House of Pain|Jump Around
Fugees~The Fugees|Killing Me Softly
Missy Elliott|The Rain
Bone Thugs-N-Harmony~Bone Thugs|Tha Crossroads~Crossroads
DMX|Ruff Ryders' Anthem
Busta Rhymes|Woo Hah!! Got You All in Check~Woo Hah`,
ru_00:`Eminem|Lose Yourself
Eminem|Without Me
Eminem|The Real Slim Shady~Real Slim Shady
Eminem|Stan
Eminem|Mockingbird
50 Cent~Fifty Cent|In da Club
50 Cent~Fifty Cent|Candy Shop
Kanye West~Kanye|Gold Digger
Kanye West~Kanye|Stronger
Kanye West~Kanye|Jesus Walks
Jay-Z~Jay Z|99 Problems
Jay-Z~Jay Z|Empire State of Mind
Lil Wayne|A Milli
Lil Jon & The East Side Boyz~Lil Jon|Get Low
Ludacris|Stand Up
T.I.~TI|Whatever You Like
Snoop Dogg|Drop It Like It's Hot
Nelly|Hot in Herre
Chingy|Right Thurr
Flo Rida|Low
OutKast~Outkast|Hey Ya!~Hey Ya
OutKast~Outkast|Ms. Jackson~Miss Jackson
Dr. Dre~Dr Dre|Forgot About Dre
Missy Elliott|Get Ur Freak On
Cam'ron|Oh Boy
Young Jeezy|Put On
Nas|Made You Look
The Game|How We Do
Akon|Smack That
Black Eyed Peas|Where Is the Love?`,
ru_new:`Kendrick Lamar~Kendrick|HUMBLE.~Humble
Kendrick Lamar~Kendrick|Alright
Kendrick Lamar~Kendrick|Not Like Us
Kendrick Lamar~Kendrick|DNA.~DNA
Drake|Hotline Bling
Drake|God's Plan
Drake|One Dance
Travis Scott|SICKO MODE~Sicko Mode
Travis Scott|goosebumps
Post Malone|rockstar~Rockstar
Cardi B|Bodak Yellow
Cardi B|WAP
Megan Thee Stallion|Savage
Lil Nas X|Old Town Road
Future|Mask Off
Migos|Bad and Boujee
21 Savage|a lot
Juice WRLD|Lucid Dreams
XXXTENTACION|SAD!~Sad
Lil Uzi Vert|XO Tour Llif3~XO Tour Life
J. Cole~J Cole|No Role Modelz
Nicki Minaj|Super Bass
Nicki Minaj|Anaconda
Macklemore & Ryan Lewis~Macklemore|Thrift Shop
Lil Baby|Drip Too Hard
Roddy Ricch|The Box
Pop Smoke|Dior
A$AP Rocky|Fkin' Problems~F**kin' Problems
Tyler, The Creator~Tyler the Creator|EARFQUAKE
Eminem|Rap God
Eminem|Venom
Jack Harlow|First Class
Lil Tecca|Ransom
DaBaby|Suge
Doja Cat|Say So`,
gu_90:`Michael Jackson|Billie Jean
Michael Jackson|Thriller
Michael Jackson|Beat It
Madonna|Like a Virgin
Madonna|Vogue
Prince|Purple Rain
Whitney Houston|I Wanna Dance with Somebody~I Wanna Dance with Somebody (Who Loves Me)
Queen|Bohemian Rhapsody|gb
a-ha~A-ha|Take On Me
Guns N' Roses~Guns N Roses|Sweet Child o' Mine~Sweet Child O Mine
Nirvana|Smells Like Teen Spirit
Bon Jovi|Livin' on a Prayer
Survivor|Eye of the Tiger
Journey|Don't Stop Believin'~Dont Stop Believin
Toto|Africa
Cyndi Lauper|Girls Just Want to Have Fun
Backstreet Boys|I Want It That Way
Britney Spears~Britney|...Baby One More Time~Baby One More Time
Spice Girls|Wannabe|gb
TLC|No Scrubs
Céline Dion~Celine Dion|My Heart Will Go On
Oasis|Wonderwall|gb
Aqua|Barbie Girl
Eiffel 65|Blue (Da Ba Dee)~Blue~Da Ba Dee
Red Hot Chili Peppers|Under the Bridge
Mariah Carey|All I Want for Christmas Is You
Alanis Morissette|Ironic
*NSYNC~NSYNC~N Sync|Bye Bye Bye
Aerosmith|I Don't Want to Miss a Thing
Ace of Base|The Sign
Right Said Fred|I'm Too Sexy
Bon Jovi|It's My Life
Meat Loaf|I'd Do Anything for Love
Dire Straits|Sultans of Swing|gb`,
gu_00:`Beyoncé~Beyonce|Crazy in Love
Beyoncé~Beyonce|Single Ladies~Single Ladies (Put a Ring on It)
Rihanna|Umbrella
Rihanna|Disturbia
Britney Spears~Britney|Toxic
Christina Aguilera|Beautiful
Justin Timberlake|SexyBack
Black Eyed Peas|I Gotta Feeling
Usher|Yeah!~Yeah
Maroon 5|This Love
Maroon 5|She Will Be Loved
Coldplay|Yellow|gb
Coldplay|Viva la Vida|gb
The Killers|Mr. Brightside~Mr Brightside
Green Day|Boulevard of Broken Dreams
Linkin Park|In the End
Evanescence|Bring Me to Life
Avril Lavigne|Complicated
Kelly Clarkson|Since U Been Gone
Lady Gaga|Poker Face
Lady Gaga|Just Dance
Katy Perry|I Kissed a Girl
Shakira|Hips Don't Lie
Amy Winehouse|Rehab|gb
Gnarls Barkley|Crazy
Daft Punk|One More Time|fr
Muse|Supermassive Black Hole|gb
The White Stripes~White Stripes|Seven Nation Army
Gorillaz|Feel Good Inc.~Feel Good Inc|gb
Fall Out Boy|Sugar, We're Goin Down~Sugar We're Goin Down
My Chemical Romance|Welcome to the Black Parade~Black Parade
Panic! at the Disco~Panic at the Disco|I Write Sins Not Tragedies
P!nk~Pink|Get the Party Started
Nelly Furtado|Say It Right`,
gu_10:`Adele|Rolling in the Deep|gb
Adele|Someone Like You|gb
Adele|Hello|gb
Ed Sheeran|Shape of You|gb
Ed Sheeran|Thinking Out Loud|gb
Bruno Mars|Uptown Funk
Bruno Mars|Just the Way You Are
Bruno Mars|Locked Out of Heaven
The Weeknd|Blinding Lights
The Weeknd|Can't Feel My Face
Taylor Swift|Shake It Off
Taylor Swift|Blank Space
Katy Perry|Roar
Katy Perry|Firework
Lady Gaga|Bad Romance
Lady Gaga|Shallow
Pharrell Williams|Happy
Justin Bieber|Sorry
Justin Bieber|Love Yourself
Sia|Chandelier
Imagine Dragons|Radioactive
Imagine Dragons|Believer
Imagine Dragons|Thunder
Twenty One Pilots|Stressed Out
Shawn Mendes|Stitches
Camila Cabello|Havana
Dua Lipa|New Rules
Billie Eilish|bad guy~Bad Guy
Lorde|Royals
Gotye|Somebody That I Used to Know
Passenger|Let Her Go
Calvin Harris|Summer
Avicii|Wake Me Up
Avicii|Levels
Rihanna|We Found Love
Rihanna|Diamonds
Rihanna|Work
Carly Rae Jepsen|Call Me Maybe
Lewis Capaldi|Someone You Loved|gb
Coldplay|Hymn for the Weekend|gb
Mark Ronson|Uptown Funk`,
gu_20:`Dua Lipa|Levitating
Dua Lipa|Don't Start Now
Olivia Rodrigo|drivers license~Drivers License
Olivia Rodrigo|good 4 u~Good 4 U
Harry Styles|As It Was
Harry Styles|Watermelon Sugar
Taylor Swift|Anti-Hero
Taylor Swift|Cruel Summer
Miley Cyrus|Flowers
SZA|Kill Bill
Sabrina Carpenter|Espresso
Billie Eilish|What Was I Made For?~What Was I Made For
Billie Eilish|BIRDS OF A FEATHER~Birds of a Feather
Chappell Roan|Good Luck, Babe!~Good Luck Babe
Lizzo|About Damn Time
Doja Cat|Paint the Town Red
Glass Animals|Heat Waves|gb
Lil Nas X|MONTERO (Call Me By Your Name)~Montero
Tate McRae|greedy~Greedy
Benson Boone|Beautiful Things
Lady Gaga~Bruno Mars|Die with a Smile
Teddy Swims|Lose Control
Tones and I|Dance Monkey
Måneskin~Maneskin|Beggin'~Beggin
The Weeknd|Save Your Tears
Ariana Grande|Thank U, Next~Thank U Next
Ariana Grande|7 rings
Ariana Grande|positions
Bad Bunny|Tití Me Preguntó~Titi Me Pregunto
Bad Bunny|Me Porto Bonito
Shakira|Bzrp Music Sessions Vol. 53~Bzrp 53
Harry Styles|Late Night Talking
Sabrina Carpenter|Please Please Please
Charli XCX|360
Ed Sheeran|Bad Habits|gb
Doechii|Anxiety`,
gf_old:`Édith Piaf~Edith Piaf|La Vie en rose
Édith Piaf~Edith Piaf|Non, je ne regrette rien~Non je ne regrette rien
Jacques Brel|Ne me quitte pas
Charles Aznavour|La Bohème~La Boheme
Joe Dassin|Les Champs-Élysées~Champs-Elysees
Joe Dassin|Et si tu n'existais pas
Michel Sardou|Les Lacs du Connemara~Lacs du Connemara
Johnny Hallyday~Johnny|Allumer le feu
Johnny Hallyday~Johnny|Que je t'aime
Claude François~Claude Francois|Comme d'habitude
Dalida|Gigi l'amoroso
Dalida~Alain Delon|Paroles, paroles~Paroles paroles
France Gall|Ella, elle l'a~Ella elle l'a
Serge Gainsbourg~Jane Birkin|Je t'aime... moi non plus~Je t'aime moi non plus
Jean-Jacques Goldman~Goldman|Là-bas~La-bas
Jean-Jacques Goldman~Goldman|Quand la musique est bonne
Jean-Jacques Goldman~Goldman|Né en 17 à Leidenstadt~Ne en 17 a Leidenstadt
Daniel Balavoine|Sauver l'amour
Daniel Balavoine|L'Aziza
Francis Cabrel|Je l'aime à mourir~Je l'aime a mourir
Renaud|Mistral gagnant
Alain Souchon|Foule sentimentale
Indochine|L'Aventurier~L'aventurier
Téléphone~Telephone|Un autre monde
Michel Polnareff|Goodbye Marylou
Gilbert Bécaud~Gilbert Becaud|Et maintenant
Yves Montand|Les Feuilles mortes
Georges Brassens|Les Copains d'abord
Mylène Farmer~Mylene Farmer|Libertine
Mylène Farmer~Mylene Farmer|Désenchantée~Desenchantee
Vanessa Paradis|Joe le taxi
Kaoma|Lambada
Début de Soirée~Debut de Soiree|Nuit de folie
Images|Les démons de minuit~Les demons de minuit
Gold|Plus près des étoiles~Plus pres des etoiles
Étienne Daho~Etienne Daho|Week-end à Rome~Week end a Rome
Niagara|Pendant que les champs brûlent`,
gf_00:`Zaz|Je veux
Christophe Maé~Christophe Mae|On s'attache
Christophe Maé~Christophe Mae|Dingue dingue dingue
Superbus|Butterfly
Superbus|Travel the World
Tryo|L'Hymne de nos campagnes
Cali|C'est quand le bonheur
Mickey 3D|Respire
BB Brunes|Dis-moi
Coeur de Pirate~Cœur de Pirate|Comme des enfants
Pascal Obispo|Fan
Calogero|Face à la mer~Face a la mer
Calogero|En apesanteur
Kyo|Le chemin
Kyo|Dernière danse
M. Pokora~M Pokora|Elle me contrôle~Elle me controle
Amel Bent|Ma philosophie
Jenifer|Au soleil
Nolwenn Leroy|Cassé~Casse
Magic System|Premier Gaou
Magic System|Magic in the Air
Bénabar~Benabar|Le Dîner~Le diner
Bénabar~Benabar|Y a une fille qu'habite chez moi
Raphaël~Raphael|Caravane
Yannick Noah|Saga Africa
Lorie|Près de moi~Pres de moi
Priscilla|Comme avant`,
gf_10:`Stromae|Alors on danse
Stromae|Papaoutai
Stromae|Formidable
Stromae|Tous les mêmes~Tous les memes
Stromae|L'enfer
Angèle~Angele|Balance ton quoi
Angèle~Angele|Tout oublier
Aya Nakamura|Djadja
Aya Nakamura|Pookie
Indila|Dernière danse~Derniere danse
Indila|S.O.S~SOS
Louane|Jour 1
Louane|Avenir
Vianney|Pas là~Pas la
Kendji Girac|Andalouse
Kendji Girac|Color Gitano
Clara Luciani|La Grenade
Clara Luciani|Respire encore
Juliette Armanet|L'amour en solitaire
Christine and the Queens~Christine & The Queens|Tilted
Christine and the Queens~Christine & The Queens|Saint Claude
Julien Doré~Julien Dore|Le lac
Julien Doré~Julien Dore|Nous
Zaho de Sagazan|La symphonie des éclairs~La symphonie des eclairs
Tayc|Le temps
Tayc|N'y pense plus
Dadju|Reine
Imany|Don't Be So Shy
David Guetta|Titanium
Daft Punk|Get Lucky
Daft Punk|Around the World
Justice|D.A.N.C.E.~Dance
Phoenix|1901
Air|Sexy Boy
Kids United|On écrit sur les murs~On ecrit sur les murs
Patrick Bruel|Casser la voix
Lilly Wood and The Prick~Lilly Wood & The Prick|Prayer in C
Feder|Lordly
Slimane|Viens on s'aime
Gims|Belle`,
kp_old:`Psy|Gangnam Style
Psy|Gentleman
BIGBANG~Big Bang|Fantastic Baby
BIGBANG~Big Bang|Bang Bang Bang
BIGBANG~Big Bang|Haru Haru
2NE1|I Am the Best~I Am The Best
2NE1|Fire
Girls' Generation~SNSD|Gee
Girls' Generation~SNSD|Genie
Girls' Generation~SNSD|I Got a Boy
Super Junior|Sorry, Sorry~Sorry Sorry
Wonder Girls|Nobody
SHINee|Ring Ding Dong
SHINee|Lucifer
EXO|Growl
EXO|Overdose
EXO|Love Me Right
f(x)~F(x)|Electric Shock
f(x)~F(x)|Pinocchio
2PM|Heartbeat
2PM|Hands Up
T-ara|Roly-Poly
KARA~Kara|Mister
KARA~Kara|Lupin
SISTAR~Sistar|Touch My Body
miss A|Bad Girl Good Girl
4Minute|Hot Issue
BEAST~B2ST|Fiction
Brown Eyed Girls|Abracadabra
Apink|Mr. Chu~Mr Chu
INFINITE~Infinite|Be Mine
BoA|No.1~No 1`,
kp_3g:`BTS|Dynamite
BTS|Boy With Luv
BTS|Fake Love
BTS|DNA
BTS|Blood Sweat & Tears~Blood Sweat and Tears
BTS|Butter
BTS|Spring Day
BTS|IDOL~Idol
BTS|Fire
BTS|Mic Drop
BLACKPINK~Black Pink|DDU-DU DDU-DU~Ddu du ddu du
BLACKPINK~Black Pink|Kill This Love
BLACKPINK~Black Pink|How You Like That
BLACKPINK~Black Pink|As If It's Your Last
BLACKPINK~Black Pink|BOOMBAYAH~Boombayah
TWICE|Cheer Up
TWICE|TT
TWICE|LIKEY~Likey
TWICE|What Is Love?~What Is Love
TWICE|FANCY~Fancy
TWICE|Feel Special
Red Velvet|Red Flavor
Red Velvet|Psycho
Red Velvet|Bad Boy
Red Velvet|Russian Roulette
MAMAMOO~Mamamoo|HIP~Hip
MAMAMOO~Mamamoo|Starry Night
MAMAMOO~Mamamoo|Egotistic
MAMAMOO~Mamamoo|Um Oh Ah Yeh
GOT7|Hard Carry
GOT7|Just Right
GOT7|If You Do
SEVENTEEN~Seventeen|Very Nice
SEVENTEEN~Seventeen|Don't Wanna Cry
SEVENTEEN~Seventeen|HOME;RUN~Home Run
SEVENTEEN~Seventeen|Super~Super (손오공)
Stray Kids|God's Menu~Gods Menu
Stray Kids|Back Door
Stray Kids|MIROH~Miroh
Stray Kids|Thunderous
ITZY|DALLA DALLA~Dalla Dalla
ITZY|WANNABE~Wannabe
ITZY|Not Shy
NCT 127|Kick It
NCT 127|Cherry Bomb
NCT DREAM~NCT Dream|Chewing Gum
ATEEZ|Wonderland
ATEEZ|Say My Name
ATEEZ|Guerrilla
MONSTA X~Monsta X|Shoot Out
MONSTA X~Monsta X|Love Killa
MONSTA X~Monsta X|Alligator
MONSTA X~Monsta X|Dramarama
MONSTA X~Monsta X|Beautiful
MONSTA X~Monsta X|Follow
MONSTA X~Monsta X|Jealousy
MONSTA X~Monsta X|Hero
MONSTA X~Monsta X|Fantasia
MONSTA X~Monsta X|Gambler
(G)I-DLE~G I-DLE~Gidle|Tomboy
(G)I-DLE~G I-DLE~Gidle|LATATA~Latata
(G)I-DLE~G I-DLE~Gidle|HANN~Hann (Alone in Winter)
(G)I-DLE~G I-DLE~Gidle|Oh my god
(G)I-DLE~G I-DLE~Gidle|Senorita
EXID|Up & Down~Up and Down
Oh My Girl|Dolphin
TXT~Tomorrow X Together|Crown
TXT~Tomorrow X Together|Blue Hour
TREASURE~Treasure|BOY~Boy
TREASURE~Treasure|JIKJIN~Jikjin`,
kp_4g:`NewJeans|Hype Boy
NewJeans|Ditto
NewJeans|OMG
NewJeans|Super Shy
NewJeans|Attention
NewJeans|How Sweet
IVE~Ive|LOVE DIVE~Love Dive
IVE~Ive|After LIKE~After Like
IVE~Ive|I AM~I Am
IVE~Ive|ELEVEN~Eleven
LE SSERAFIM~Le Sserafim|ANTIFRAGILE~Antifragile
LE SSERAFIM~Le Sserafim|UNFORGIVEN~Unforgiven
LE SSERAFIM~Le Sserafim|FEARLESS~Fearless
LE SSERAFIM~Le Sserafim|Easy
aespa~Aespa|Next Level
aespa~Aespa|Black Mamba
aespa~Aespa|Spicy
aespa~Aespa|Savage
aespa~Aespa|Supernova
STAYC~Stayc|ASAP~Asap
STAYC~Stayc|Teddy Bear
STAYC~Stayc|STEREOTYPE~Stereotype
ENHYPEN~Enhypen|Given-Taken~Given Taken
ENHYPEN~Enhypen|Fever
ENHYPEN~Enhypen|Polaroid Love
ENHYPEN~Enhypen|Bite Me
ENHYPEN~Enhypen|Drunk-Dazed~Drunk Dazed
ZEROBASEONE~ZB1|In Bloom
BOYNEXTDOOR|One and Only
RIIZE~Riize|Get a Guitar
RIIZE~Riize|Love 119
BABYMONSTER~Babymonster|SHEESH~Sheesh
BABYMONSTER~Babymonster|BATTER UP~Batter Up
ILLIT~Illit|Magnetic
ILLIT~Illit|Lucky Girl Syndrome
KISS OF LIFE~Kiss of Life|Sticky
NMIXX~Nmixx|O.O~OO
NMIXX~Nmixx|DICE~Dice
FIFTY FIFTY~Fifty Fifty|Cupid
KATSEYE~Katseye|Gnarly
KATSEYE~Katseye|Gabriela`,
kp_solo:`IU|Good Day
IU|Blueming
IU|Celebrity
IU|Through the Night
IU|Palette
Taeyeon~TAEYEON|I
Taeyeon~TAEYEON|Fine
JENNIE~Jennie|SOLO~Solo
LISA~Lisa|LALISA~Lalisa
LISA~Lisa|MONEY~Money
ROSÉ~Rosé~Rose|On The Ground
ROSÉ~Rosé~Rose|APT.~Apt
JISOO~Jisoo|Flower
Jung Kook~Jungkook|Seven
Jung Kook~Jungkook|Standing Next to You
Jimin|Like Crazy
V|Slow Dancing
V|Love Me Again
Agust D~SUGA~Suga|Daechwita
Jin|The Astronaut
RM|Wild Flower
j-hope~J-Hope|Arson
G-DRAGON~G-Dragon~GD|Crooked
G-DRAGON~G-Dragon~GD|Untitled, 2014~Untitled 2014
G-DRAGON~G-Dragon~GD|Heartbreaker
TAEMIN~Taemin|Move
ZICO~Zico|Any Song
HEIZE~Heize|Don't Know You
CRUSH~Crush|Beautiful
DEAN~Dean|Instagram
Jessi|Zoom
HyunA~Hyuna|Bubble Pop!~Bubble Pop
Lee Hi~LEE HI|Breathe
AKMU~Akmu|Give Love
Jay Park|Mommae
Sunmi|Gashina
Hwasa~HWASA|Maria
CHUNGHA~Chungha|Gotta Go
CHUNGHA~Chungha|Stay Tonight`,
kp_niche:`Dreamcatcher|Piri
Dreamcatcher|Scream
Dreamcatcher|Deja Vu
Dreamcatcher|BOCA~Boca
PENTAGON~Pentagon|Shine
PENTAGON~Pentagon|Humph!~Humph
VIXX|Error
VIXX|Shangri-La~Shangri La
BTOB|Missing You
CLC|Me
Weki Meki|Crush
Lovelyz|Ah-Choo~Ah Choo
MOMOLAND~Momoland|BBoom BBoom~Bboom Bboom
CRAVITY~Cravity|Break All the Rules
ONF|Why
The Rose|Red
DAY6~Day6|You Were Beautiful
DAY6~Day6|Time of Our Life
DAY6~Day6|Congratulations
N.Flying|Rooftop
EVERGLOW~Everglow|DUN DUN~Dun Dun
LOONA~Loona|Butterfly
LOONA~Loona|Hi High
Kep1er|WA DA DA~Wa Da Da
Brave Girls|Rollin'~Rollin
Purple Kiss|Zombie
Xdinary Heroes|Happy Death Day
Apink|Eung Eung
CIX|Cinema
Golden Child|Wanna Be
AB6IX|Blind for Love
ONEUS|Valkyrie
Victon|What I Said`,
op_sh:`Naruto|1|Rocks|Hound Dog
Naruto|2|Haruka Kanata|Asian Kung-Fu Generation~ASIAN KUNG-FU GENERATION
Naruto|4|Go!!!~Go|FLOW~Flow
Naruto Shippuden~Naruto Shippuuden~Naruto Shippûden|1|Hero's Come Back!!~Heroes Come Back|nobodyknows+~Nobodyknows
Naruto Shippuden~Naruto Shippuuden~Naruto Shippûden|3|Blue Bird|Ikimono-gakari~Ikimonogakari~Ikimonogakari
Naruto Shippuden~Naruto Shippuuden~Naruto Shippûden|4|Closer|Joe Inoue~Inoue Joe
Naruto Shippuden~Naruto Shippuuden~Naruto Shippûden|6|Lovers|7!! Seven Oops~Seven Oops
Naruto Shippuden~Naruto Shippuuden~Naruto Shippûden|16|Silhouette|KANA-BOON~Kana Boon
Bleach|1|Asterisk|ORANGE RANGE~Orange Range
Bleach|2|Ichirin no Hana|HIGH and MIGHTY COLOR~High and Mighty Color
One Piece|1|We Are!~We Are|Hiroshi Kitadani~Kitadani Hiroshi
One Piece|2|Believe|Folder5~Folder 5
One Piece|3|Hikari e~Hikari he|The Babystars~Babystars
One Piece|4|Bon Voyage!~Bon Voyage|Bon-Bon Blanco~Bonbon Blanco
One Piece|5|Kokoro no Chizu|Boystyle~BOYSTYLE
One Piece|6|Brand New World|D-51~D51
One Piece|7|Fight Together|Namie Amuro~Amuro Namie
Dragon Ball Z~DBZ~Dragon Ball|1|Cha-La Head-Cha-La~Cha La Head Cha La|Hironobu Kageyama~Kageyama Hironobu
Dragon Ball Z~DBZ~Dragon Ball|2|We Gotta Power|Hironobu Kageyama~Kageyama Hironobu
Dragon Ball GT~DBGT|1|Dan Dan Kokoro Hikareteku~Dan Dan Kokoro Hikarete ku|Field of View~FIELD OF VIEW
Dragon Ball Super~DBS|1|Chozetsu Dynamic!~Choozetsu Dynamic|Kazuya Yoshii~Yoshii Kazuya
Dragon Ball Super~DBS|2|Limit-Break x Survivor~Limit Break x Survivor|Kiyoshi Hikawa~Hikawa Kiyoshi
Hunter x Hunter~HxH~Hunter Hunter|1|Departure!~Departure|Masatoshi Ono~Ono Masatoshi
Hunter x Hunter~HxH~Hunter Hunter|2|Just Awake|Fear, and Loathing in Las Vegas~Fear and Loathing in Las Vegas
Fullmetal Alchemist Brotherhood~Fullmetal Alchemist~FMA~FMAB|1|Again|YUI~Yui
Fullmetal Alchemist Brotherhood~Fullmetal Alchemist~FMA~FMAB|2|Hologram|NICO Touches the Walls~Nico Touches the Walls
Fullmetal Alchemist Brotherhood~Fullmetal Alchemist~FMA~FMAB|3|Golden Time Lover|Sukima Switch
Fullmetal Alchemist Brotherhood~Fullmetal Alchemist~FMA~FMAB|4|Period|CHEMISTRY~Chemistry
Shingeki no Kyojin~L'Attaque des Titans~Attack on Titan~AOT~SNK|1|Guren no Yumiya~Gurenno Yumiya|Linked Horizon
Shingeki no Kyojin~L'Attaque des Titans~Attack on Titan~AOT~SNK|2|Jiyuu no Tsubasa~Jiyu no Tsubasa|Linked Horizon
Kimetsu no Yaiba~Demon Slayer|1|Gurenge|LiSA~Lisa
Kimetsu no Yaiba Mugen Ressha-hen~Demon Slayer Mugen Train|1|Akeboshi|LiSA~Lisa
Black Clover|3|Black Rover|Vickeblanka
Black Clover|10|Black Catcher|Vickeblanka
Fairy Tail|1|Snow Fairy|FUNKIST~Funkist
Fairy Tail|2|Masayume Chasing|BoA
Seven Deadly Sins~Nanatsu no Taizai|1|Netsujou no Spectrum~Netsujo no Spectrum|Ikimono-gakari~Ikimonogakari
Yu Yu Hakusho~YuYu Hakusho|1|Hohoemi no Bakudan|Matsuko Mawatari~Mawatari Matsuko
Rurouni Kenshin~Kenshin le vagabond~Samurai X|1|Sobakasu|Judy and Mary~JUDY AND MARY
Inuyasha~InuYasha|1|Change the World|V6
Saint Seiya~Les Chevaliers du Zodiaque|1|Pegasus Fantasy~Pegasus Fantasy|Make-Up~MAKE-UP
Soul Eater|1|Resonance|T.M.Revolution~TM Revolution
Parasyte~Parasyte the Maxim~Kiseiju|1|Let Me Hear|Fear, and Loathing in Las Vegas~Fear and Loathing in Las Vegas
Akame ga Kill!~Akame ga Kill|1|Skyreach|Sora Amamiya~Amamiya Sora
Haikyuu!!~Haikyu!!~Haikyuu|1|Imagination|SPYAIR~Spyair
Mob Psycho 100~Mob Psycho|1|99|MOB CHOIR~Mob Choir
One Punch Man~OPM|1|The Hero!! ~Ikareru Kobushi ni Hi wo Tsukero~~The Hero|JAM Project~Jam Project
Tokyo Ghoul|1|Unravel|TK from Ling tosite sigure~TK~Ling Tosite Sigure
Sword Art Online~SAO|1|Crossing Field|LiSA~Lisa
Sword Art Online~SAO|2|Innocence|Eir Aoi~Aoi Eir
Fate Zero~Fate/Zero|1|oath sign|LiSA~Lisa
Fate Zero~Fate/Zero|2|to the beginning|Kalafina
Fate stay night Unlimited Blade Works~Fate/stay night UBW|1|Brave Shine|Aimer
Fate stay night Unlimited Blade Works~Fate/stay night UBW|2|Ideal White|Mashiro Ayano~Ayano Mashiro
Death Note|1|The WORLD~The World|Nightmare
Death Note|2|What's up, people?!~What's up people|Maximum the Hormone~MAXIMUM THE HORMONE
JoJo's Bizarre Adventure~JoJo|1|Sono Chi no Sadame~JoJo Sono Chi no Sadame|Tomohisa Sako~Sako Tomohisa
JoJo's Bizarre Adventure Battle Tendency~JoJo Battle Tendency|1|Bloody Stream|Coda
JoJo's Bizarre Adventure Stardust Crusaders~JoJo Stardust Crusaders|1|Stand Proud|Jin Hashimoto~Hashimoto Jin
JoJo's Bizarre Adventure Golden Wind~JoJo Golden Wind~Vento Aureo|1|Fighting Gold|Coda`,
op_cu:`Neon Genesis Evangelion~Evangelion~NGE|1|A Cruel Angel's Thesis~Cruel Angel's Thesis~Zankoku na Tenshi no Thesis|Yoko Takahashi~Takahashi Yoko
Cowboy Bebop|1|Tank!~Tank|The Seatbelts~Seatbelts~Yoko Kanno
Sailor Moon~Sailor Moon|1|Moonlight Densetsu~Moonlight Legend|DALI~Dali
Digimon Adventure~Digimon|1|Butter-Fly~Butterfly|Kōji Wada~Koji Wada~Wada Koji
Pokémon~Pokemon|1|Mezase Pokémon Master~Mezase Pokemon Master~Gotta Catch Em All|Rika Matsumoto~Matsumoto Rika
Dragon Ball|1|Makafushigi Adventure!~Makafushigi Adventure|Hiroki Takahashi~Takahashi Hiroki
Trigun|1|H.T.~HT|Tsuneo Imahori~Imahori Tsuneo
FLCL~Fooly Cooly|1|Ride on Shooting Star|The Pillows~Pillows
Samurai Champloo|1|Battlecry|Nujabes~Shing02
Gurren Lagann~Tengen Toppa Gurren Lagann|1|Sorairo Days|Shoko Nakagawa~Nakagawa Shoko
Suzumiya Haruhi no Yuuutsu~Haruhi Suzumiya~The Melancholy of Haruhi Suzumiya|1|Bouken Desho Desho?~Bouken Desho Desho|Aya Hirano~Hirano Aya
Lucky Star|1|Motteke! Sailor Fuku~Motteke Sailor Fuku|Aya Hirano~Hirano Aya~Emiri Katou~Kaori Fukuhara~Aya Endo
K-On!~K-On|1|Cagayake! GIRLS~Cagayake Girls|Hōkago Tea Time~Houkago Tea Time~Ho-kago Tea Time
Code Geass|1|Colors|FLOW~Flow
Initial D|1|Deja Vu|Dave Rodgers`,
op_re:`Jujutsu Kaisen~JJK|1|Kaikai Kitan|Eve
Jujutsu Kaisen Saison 2~Jujutsu Kaisen 2~JJK 2~Jujutsu Kaisen Season 2|1|Ao no Sumika|Tatsuya Kitani~Kitani Tatsuya
Chainsaw Man|1|KICK BACK~Kick Back|Kenshi Yonezu~Yonezu Kenshi~米津玄師
Oshi no Ko~[Oshi no Ko]|1|Idol|YOASOBI~Yoasobi
Sousou no Frieren~Frieren~Frieren Beyond Journey's End|1|Yuusha~Yusha|YOASOBI~Yoasobi
Spy x Family~Spy Family|1|Mixed Nuts|Official HIGE DANdism~Official Hige Dandism
Spy x Family~Spy Family|2|Souvenir|BUMP OF CHICKEN~Bump of Chicken
Dandadan|1|Otonoke|Creepy Nuts
Mashle|1|Bling-Bang-Bang-Born~Bling Bang Bang Born|Creepy Nuts
Solo Leveling~Ore dake Level Up na Ken|1|LEveL|SawanoHiroyuki[nZk]~Sawano Hiroyuki
Kimetsu no Yaiba Yuukaku-hen~Demon Slayer Entertainment District Arc|1|Zankyou Sanka|Aimer
Kimetsu no Yaiba Katanakaji no Sato-hen~Demon Slayer Swordsmith Village Arc|1|Kizuna no Kiseki|MAN WITH A MISSION~Man with a Mission~milet
Kimetsu no Yaiba Hashira Geiko-hen~Demon Slayer Hashira Training Arc|1|Mugen|MY FIRST STORY~My First Story~HYDE
Shingeki no Kyojin The Final Season~Attack on Titan Final Season|1|My War|Shinsei Kamattechan~Shinsei Kamattechan
Kaiju No. 8~Kaiju No 8|1|Abyss|YUNGBLUD~Yungblud
Tokyo Revengers|1|Cry Baby|Official HIGE DANdism~Official Hige Dandism
Vinland Saga|1|MUKANJYO~Mukanjyo|Survive Said The Prophet
Vinland Saga|2|Dark Crow|MAN WITH A MISSION~Man with a Mission
Fire Force~Enen no Shouboutai|1|Inferno|Mrs. GREEN APPLE~Mrs Green Apple
Kaguya-sama Love is War~Kaguya-sama wa Kokurasetai~Kaguya-sama|1|Love Dramatic|Masayuki Suzuki~Suzuki Masayuki
Violet Evergarden|1|Sincerely|TRUE~True
Re:Zero~Re Zero~Re:Zero kara Hajimeru Isekai Seikatsu|1|Redo|Konomi Suzuki~Suzuki Konomi
Re:Zero~Re Zero~Re:Zero kara Hajimeru Isekai Seikatsu|2|Paradisus-Paradoxum~Paradisus Paradoxum|MYTH & ROID~Myth and Roid
Dr. Stone~Dr Stone|1|Good Morning World!~Good Morning World|BURNOUT SYNDROMES~Burnout Syndromes
Haikyuu!!~Haikyu!!~Haikyuu|2|Fly High!!~Fly High|BURNOUT SYNDROMES~Burnout Syndromes
Boku no Hero Academia~My Hero Academia~MHA~BNHA|1|The Day|Porno Graffitti
Boku no Hero Academia~My Hero Academia~MHA~BNHA|2|Peace Sign|Kenshi Yonezu~Yonezu Kenshi~米津玄師
The Promised Neverland~Yakusoku no Neverland|1|Touch Off|UVERworld~Uverworld`,
op_au:`Steins;Gate~Steins Gate|1|Hacking to the Gate|Kanako Itō~Kanako Ito~Ito Kanako
Konosuba~Kono Subarashii Sekai ni Shukufuku wo!|1|Fantastic Dreamer|Machico
Death Parade|1|Flyers|BRADIO~Bradio
Your Lie in April~Shigatsu wa Kimi no Uso|1|Hikaru Nara|Goose house~Goose House
Your Lie in April~Shigatsu wa Kimi no Uso|2|Nanairo Symphony|Coalamode.~Coalamode
Madoka Magica~Puella Magi Madoka Magica|1|Connect|ClariS~Claris
Angel Beats!~Angel Beats|1|My Soul, Your Beats!~My Soul Your Beats|Lia
Toradora!~Toradora|1|Pre-Parade~Preparade|Rie Kugimiya~Kugimiya Rie
Hyouka|1|Yasashisa no Riyuu|ChouCho~Choucho
Kill la Kill|1|Before My Body Is Dry|Hiroyuki Sawano~Sawano Hiroyuki~Mika Kobayashi
Kill la Kill|2|Sirius|Eir Aoi~Aoi Eir
Psycho-Pass~Psycho Pass|1|Abnormalize|Ling tosite sigure~Ling Tosite Sigure~凛として時雨
Overlord|1|Clattanoia|OxT~Oxt
Noragami|1|Goya no Machiawase|Hello Sleepwalkers
Bungo Stray Dogs~Bungou Stray Dogs|1|Trash Candy|GRANRODEO~Granrodeo
Durarara!!~Durarara|1|Uragiri no Yuuyake|Theatre Brook
Blue Exorcist~Ao no Exorcist|1|Core Pride|UVERworld~Uverworld
Sword Art Online II~SAO II|1|Ignite|Eir Aoi~Aoi Eir
Sword Art Online Alicization~SAO Alicization|1|Adamas|LiSA~Lisa
Nisekoi|1|Click|ClariS~Claris`,
ed_sh:`Naruto|1|Wind|Akeboshi
Bleach|1|Life Is Like a Boat|Rie fu~Rie Fu
One Piece|1|Memories|Maki Otsuki~Otsuki Maki
Dragon Ball Z~DBZ~Dragon Ball|1|Detekoi Tobikiri ZENKAI Power!~Detekoi Tobikiri Zenkai Power|Hironobu Kageyama~Kageyama Hironobu
Fullmetal Alchemist Brotherhood~Fullmetal Alchemist~FMA~FMAB|1|Uso|SID~Sid
Fullmetal Alchemist Brotherhood~Fullmetal Alchemist~FMA~FMAB|3|Let It Out|Miho Fukuhara~Fukuhara Miho
Shingeki no Kyojin~L'Attaque des Titans~Attack on Titan~AOT~SNK|1|Utsukushiki Zankoku na Sekai~Utsukushiki Zankoku na Sekai|Yuko Ando~Ando Yuko
Shingeki no Kyojin~L'Attaque des Titans~Attack on Titan~AOT~SNK|2|Great Escape|cinema staff~Cinema Staff
Shingeki no Kyojin The Final Season~Attack on Titan Final Season|1|Akuma no Ko|Ai Higuchi~Higuchi Ai
Kimetsu no Yaiba~Demon Slayer|1|from the edge|FictionJunction feat. LiSA~FictionJunction~LiSA
Jujutsu Kaisen~JJK|1|Lost in Paradise|ALI feat. AKLO~ALI~AKLO
Jujutsu Kaisen~JJK|2|give it back|Cö shu Nie~Co shu Nie~Cö Shu Nie
Inuyasha~InuYasha|1|My Will|dream~Dream
Death Note|1|Alumina|Nightmare
Spy x Family~Spy Family|1|Comedy|Gen Hoshino~Hoshino Gen`,
ed_cu:`Berserk|1|Waiting So Long|Silver Fins
Cowboy Bebop|1|The Real Folk Blues|The Seatbelts~Seatbelts~Yoko Kanno
Neon Genesis Evangelion~Evangelion~NGE|1|Fly Me to the Moon|Claire~Claire Littley
K-On!~K-On|1|Don't say "lazy"~Don't say lazy|Hōkago Tea Time~Houkago Tea Time
Toradora!~Toradora|1|Vanilla Salt|Yui Horie~Horie Yui
Suzumiya Haruhi no Yuuutsu~Haruhi Suzumiya~The Melancholy of Haruhi Suzumiya|1|Hare Hare Yukai|Aya Hirano~Hirano Aya
Madoka Magica~Puella Magi Madoka Magica|1|Magia|Kalafina
Angel Beats!~Angel Beats|1|Brave Song|Aoi Tada~Tada Aoi
Violet Evergarden|1|Michishirube|Minori Chihara~Chihara Minori
Your Lie in April~Shigatsu wa Kimi no Uso|1|Orange|7!! Seven Oops~Seven Oops
Re:Zero~Re Zero~Re:Zero kara Hajimeru Isekai Seikatsu|1|Stay Alive|Rie Takahashi~Takahashi Rie
Konosuba~Kono Subarashii Sekai ni Shukufuku wo!|1|Chiisana Boukensha~Chiisana Bokensha|Machico~Sora Amamiya~Rie Takahashi`,
ed_au:`Sword Art Online~SAO|1|Overfly|Luna Haruna~Haruna Luna
Sword Art Online~SAO|2|Yume Sekai|Haruka Tomatsu~Tomatsu Haruka
Fate Zero~Fate/Zero|1|Memoria|Kalafina
Code Geass|1|Mosaic Kakera|SunSet Swish~Sunset Swish~Sayuri
Clannad|1|Dango Daikazoku|Chata
Erased~Boku dake ga Inai Machi|1|Sore wa Chiisana Hikari no You na~Sore wa Chiisana Hikari no Youna|Sachika Misawa~Misawa Sachika
Noragami|1|Heart Realize|Tia`
};
