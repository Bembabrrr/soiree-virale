/* ==================== Soirée Virale : TIER LIST (données) ====================
   Une sous-catégorie = une liste d'éléments à ranger (un par ligne). À chaque manche, l'appli en tire quelques-uns.
   TIER_TREE = catégories, TIER_SUBS = [id, catégorie, emoji, nom], TIER_RAW = les éléments.
   Les sous-catégories de la catégorie « ani » sont cachées dans le volet « Sans animés ». */
const TIER_TREE=[
 ['ani','🎌 Animés & mangas',[['x','']]],
 ['mus','🎤 Rap & musique',[['x','']]],
 ['foot','⚽ Foot & sport',[['x','']]],
 ['jv','🎮 Jeux vidéo',[['x','']]],
 ['food','🍕 Bouffe & boissons',[['x','']]],
 ['film','🎬 Films & séries',[['x','']]],
 ['vie','😎 Vie de tous les jours',[['x','']]]];
const TIER_SUBS=[
 ['t_shp','ani','⚔️','Persos de shōnen de combat'],['t_ser','ani','📺','Séries cultes'],['t_vil','ani','😈','Méchants'],
 ['t_fem','ani','💃','Persos féminins'],['t_old','ani','📼','Vieux animés des années 90-2000'],['t_nic','ani','💎','Animés moins connus'],
 ['t_ops','ani','🎶','Openings cultes'],['t_pok','ani','⚡','Pokémon'],
 ['t_rfr','mus','🇫🇷','Rappeurs français'],['t_rus','mus','🇺🇸','Rappeurs US'],['t_chf','mus','🎙️','Chanteurs & chanteuses français'],
 ['t_kpo','mus','🇰🇷','Groupes de K-pop'],['t_int','mus','🌎','Stars internationales'],
 ['t_fjo','foot','⚽','Légendes du foot'],['t_fcl','foot','🏟️','Clubs européens'],['t_spo','foot','🏅','Sports'],
 ['t_jvx','jv','🕹️','Jeux cultes'],['t_jvc','jv','🎮','Consoles & plateformes'],['t_jvp','jv','🍄','Persos de jeux vidéo'],
 ['t_ff','food','🍔','Fast-foods'],['t_piz','food','🍕','Garnitures de pizza'],['t_sna','food','🍫','Snacks & bonbons'],
 ['t_boi','food','🥤','Boissons'],['t_pla','food','🍝','Plats du quotidien'],['t_sau','food','🥫','Sauces'],
 ['t_mar','film','🦸','Films Marvel'],['t_dis','film','🏰','Films Disney & Pixar'],['t_ser2','film','📺','Séries cultes'],['t_sag','film','⭐','Sagas de films'],
 ['t_eco','vie','🎒','Matières à l\'école'],['t_res','vie','📱','Réseaux & applis'],['t_ani','vie','🐾','Animaux'],
 ['t_pay','vie','🌍','Pays où partir en vacances'],['t_rel','vie','😤','Trucs qui énervent'],['t_sor','vie','🎉','Activités de soirée']];
const TIER_RAW={
t_shp:`Goku
Vegeta
Naruto
Sasuke
Luffy
Zoro
Ichigo
Gojo
Sukuna
Tanjiro
Saitama
Deku
All Might
Itadori
Kakashi
Madara
Gon
Killua
Asta
Natsu
Levi
Eren
Meliodas
Yoriichi`,
t_ser:`Naruto
One Piece
Dragon Ball Z
Bleach
Death Note
L'Attaque des Titans
Demon Slayer
Jujutsu Kaisen
Hunter x Hunter
My Hero Academia
Fullmetal Alchemist
One Punch Man
Fairy Tail
Tokyo Ghoul
Fairy Tail
Black Clover
Cowboy Bebop
Code Geass
Pokémon
Sword Art Online
Chainsaw Man
Spy x Family`,
t_vil:`Freezer
Cell
Majin Buu
Madara
Pain
Orochimaru
Aizen
Light Yagami
Griffith
Muzan
Sukuna
Kaido
Barbe Noire
Doflamingo
Dio
Reze
Johan Liebert
Meruem
Hisoka
Shigaraki
Acnologia
Toji
Esdeath
Dabi`,
t_fem:`Nami
Robin
Hinata
Sakura
Mikasa
Bulma
Erza
Nezuko
Zero Two
Rias
Yor Forger
Makima
Power
Marin Kitagawa
Anya
Violet Evergarden
Lucy
Asuna
Tsunade
Boa Hancock
Maki
Nobara
Orihime
Android 18`,
t_old:`Dragon Ball
Dragon Ball Z
Cowboy Bebop
Saint Seiya
Sailor Moon
Yu-Gi-Oh!
Digimon
Naruto
Bleach
Ken le survivant
Les Chevaliers du Zodiaque
Evangelion
Détective Conan
Pokémon
City Hunter
Gundam Wing
Samurai Champloo
Trigun
FLCL
Inuyasha
Hokuto no Ken
Great Teacher Onizuka`,
t_nic:`Mob Psycho 100
Vinland Saga
Kaiji
Monster
Gintama
Hajime no Ippo
Haikyuu!!
Kuroko no Basket
Steins;Gate
Mushishi
Violet Evergarden
Ranking of Kings
Dorohedoro
Hell's Paradise
Dandadan
Frieren
Kaguya-sama
Made in Abyss
Land of the Lustrous
Odd Taxi
Ping Pong
Great Pretender
Welcome to the NHK
Cyberpunk Edgerunners`,
t_ops:`Guren no Yumiya (Attaque des Titans)
Gurenge (Demon Slayer)
Unravel (Tokyo Ghoul)
Blue Bird (Naruto Shippuden)
We Are ! (One Piece)
Cha-La Head-Cha-La (Dragon Ball Z)
Again (Fullmetal Alchemist Brotherhood)
Peace Sign (My Hero Academia)
Kaikai Kitan (Jujutsu Kaisen)
Silhouette (Naruto Shippuden)
Tank! (Cowboy Bebop)
Black Catcher (Black Clover)
Sign (Naruto Shippuden)
Colors (Code Geass)
Ride on Shooting Star (FLCL)
Departure! (Hunter x Hunter)
Uninstall (Jujutsu Kaisen)
Idol (Oshi no Ko)
Specialz (Jujutsu Kaisen)
The Hero!! (One Punch Man)
Crossing Field (Sword Art Online)
Kick Back (Chainsaw Man)`,
t_pok:`Pikachu
Dracaufeu
Salamèche
Carapuce
Bulbizarre
Évoli
Mewtwo
Ronflex
Lucario
Gengar
Rayquaza
Tortank
Florizarre
Dracolosse
Mimiqui
Magicarpe
Léviator
Ectoplasma
Arcanin
Métamorph
Zoroark
Greninja
Miaouss
Psykokwak`,
t_rfr:`Booba
Jul
Nekfeu
PNL
Damso
Orelsan
SCH
Ninho
Gims
Niska
Lomepal
Vald
Kaaris
Maes
Soprano
Alonzo
Freeze Corleone
Jok'Air
Leto
Tiakola
Gazo
Hamza`,
t_rus:`Eminem
Kendrick Lamar
Drake
Travis Scott
Kanye West
Jay-Z
2Pac
Notorious B.I.G.
50 Cent
Snoop Dogg
Nas
Lil Wayne
J. Cole
Future
Lil Baby
Post Malone
A$AP Rocky
Tyler, The Creator
Playboi Carti
Dr. Dre
Cardi B
Nicki Minaj`,
t_chf:`Aya Nakamura
Stromae
Angèle
Indila
Louane
Kendji Girac
Vianney
Zaz
Soprano
Clara Luciani
Christine and the Queens
Julien Doré
Patrick Bruel
Johnny Hallyday
Céline Dion
Mylène Farmer
Jean-Jacques Goldman
Édith Piaf
Charles Aznavour
Dadju
Slimane
Black M`,
t_kpo:`BTS
BLACKPINK
Stray Kids
Seventeen
TWICE
NewJeans
EXO
ATEEZ
Red Velvet
ITZY
aespa
(G)I-DLE
MONSTA X
TXT
ENHYPEN
Big Bang
Girls' Generation
IVE
LE SSERAFIM
NCT 127
SHINee
TREASURE`,
t_int:`Taylor Swift
Beyoncé
Rihanna
The Weeknd
Ed Sheeran
Billie Eilish
Bruno Mars
Dua Lipa
Ariana Grande
Harry Styles
Justin Bieber
Adele
Lady Gaga
Michael Jackson
Madonna
Shakira
Coldplay
Imagine Dragons
Queen
Daft Punk
Olivia Rodrigo
Sabrina Carpenter`,
t_fjo:`Lionel Messi
Cristiano Ronaldo
Zinédine Zidane
Ronaldinho
Neymar
Kylian Mbappé
Pelé
Maradona
Thierry Henry
Ronaldo (le Phénomène)
Karim Benzema
Erling Haaland
Kevin De Bruyne
Luka Modrić
Xavi
Iniesta
Antoine Griezmann
Paul Pogba
Eden Hazard
Zlatan Ibrahimović
Johan Cruyff
Cantona`,
t_fcl:`Real Madrid
FC Barcelone
Paris Saint-Germain
Manchester City
Manchester United
Liverpool
Bayern Munich
Juventus
AC Milan
Inter Milan
Chelsea
Arsenal
Atlético de Madrid
Borussia Dortmund
Olympique de Marseille
Olympique Lyonnais
AS Monaco
Ajax
Tottenham
Naples`,
t_spo:`Football
Basket
Tennis
Rugby
Handball
Natation
Boxe
MMA
Judo
Volley
Cyclisme
Formule 1
Golf
Ping-pong
Athlétisme
Ski
Badminton
Hockey sur glace
Escalade
Pétanque`,
t_jvx:`Minecraft
Fortnite
GTA V
Zelda : Breath of the Wild
Mario Kart
Super Smash Bros
The Witcher 3
Red Dead Redemption 2
Pokémon Rouge / Bleu
FIFA / EA FC
Call of Duty
League of Legends
Valorant
Among Us
Rocket League
Elden Ring
Dark Souls
Animal Crossing
Fall Guys
Tetris
Super Mario Bros
God of War`,
t_jvc:`PlayStation 5
PlayStation 4
PlayStation 2
PlayStation 1
Xbox Series X
Xbox 360
Nintendo Switch
Wii
Game Boy
Nintendo DS
Super Nintendo
Nintendo 64
PC Gaming
Steam Deck
Mobile
Dreamcast
Mega Drive
Game Cube`,
t_jvp:`Mario
Luigi
Link
Sonic
Pikachu
Kirby
Donkey Kong
Bowser
Samus
Pac-Man
Lara Croft
Steve (Minecraft)
Kratos
Master Chief
Geralt
Ezio
Cloud
Yoshi
Peach
Crash Bandicoot
Spyro
Mega Man`,
t_ff:`McDonald's
Burger King
KFC
Quick
Subway
Domino's Pizza
Pizza Hut
O'Tacos
Five Guys
Taco Bell
Starbucks
Paul
Tacos Avenue
Popeyes
Brioche Dorée
Chipotle`,
t_piz:`Fromage
Jambon
Champignons
Ananas
Pepperoni
Chorizo
Olives
Poivrons
Oignons
Merguez
Thon
Anchois
Œuf
Lardons
Chèvre
Miel
Bœuf haché
Poulet
Saumon
Crème fraîche`,
t_sna:`Chips
Kinder Bueno
Oreo
Haribo
Nutella
M&M's
Pringles
Snickers
Twix
Kit Kat
Cacahuètes
Pop-corn
Chamallows
Bonbons acidulés
Biscuits Lu
Doritos
Cookies
Mars
Tagada
Crêpes`,
t_boi:`Coca-Cola
Pepsi
Fanta
Sprite
Ice Tea
Oasis
Red Bull
Monster
Orangina
Eau gazeuse
Jus d'orange
Café
Thé
Lait
Chocolat chaud
Limonade
Milkshake
Smoothie
Schweppes
Capri-Sun`,
t_pla:`Pâtes bolognaise
Pizza
Burger
Kebab
Sushis
Tacos
Lasagnes
Couscous
Poulet rôti
Raclette
Crêpes
Gratin dauphinois
Steak frites
Croque-monsieur
Ramen
Hot-dog
Paella
Quiche
Pâtes carbonara
Salade César`,
t_sau:`Ketchup
Mayonnaise
Moutarde
Samouraï
Algérienne
Barbecue
Harissa
Sauce blanche
Andalouse
Biggy
Sauce burger
Sauce tomate
Pesto
Sauce soja
Sriracha
Sauce fromagère
Aïoli
Curry`,
t_mar:`Iron Man
Avengers
Avengers : Infinity War
Avengers : Endgame
Captain America : Civil War
Black Panther
Thor : Ragnarok
Les Gardiens de la Galaxie
Doctor Strange
Spider-Man : No Way Home
Captain Marvel
Ant-Man
Thor : Dark World
Hulk
Black Widow
Shang-Chi
Eternals
Deadpool
Wandavision
Loki`,
t_dis:`Le Roi Lion
La Reine des neiges
Aladdin
La Belle et la Bête
Toy Story
Vice-Versa
Coco
Vaiana
Là-haut
Wall-E
Les Indestructibles
Ratatouille
Cars
Raiponce
Mulan
Tarzan
Le Bossu de Notre-Dame
Zootopie
Encanto
Les Aristochats
Le Livre de la jungle`,
t_ser2:`Breaking Bad
Game of Thrones
Stranger Things
La Casa de Papel
Friends
Squid Game
The Witcher
Peaky Blinders
Narcos
Prison Break
Dark
The Office
Kaamelott
Les Simpson
South Park
Vikings
Lupin
Dix pour cent
Black Mirror
Sherlock
How I Met Your Mother
Wednesday`,
t_sag:`Harry Potter
Star Wars
Le Seigneur des anneaux
Pirates des Caraïbes
Fast & Furious
Jurassic Park
Matrix
Hunger Games
Twilight
Mission Impossible
James Bond
Retour vers le futur
Rocky
Taxi
Les Tuche
Astérix
Transformers
Shrek
Spider-Man
Batman
Alien
Indiana Jones`,
t_eco:`Maths
Français
Histoire-géo
Anglais
Sport (EPS)
SVT
Physique-chimie
Arts plastiques
Musique
Technologie
Philosophie
Espagnol
Informatique
Économie
Latin
Allemand`,
t_res:`Instagram
TikTok
Snapchat
WhatsApp
YouTube
Twitter / X
Facebook
Netflix
Spotify
Discord
Twitch
Pinterest
LinkedIn
Reddit
BeReal
Google Maps
Vinted
Uber Eats
Amazon
Wikipédia`,
t_ani:`Chien
Chat
Cheval
Lapin
Dauphin
Lion
Panda
Singe
Loup
Éléphant
Requin
Tortue
Perroquet
Hamster
Renard
Serpent
Koala
Pingouin
Girafe
Aigle`,
t_pay:`France
Espagne
Italie
Maroc
Turquie
Japon
États-Unis
Thaïlande
Grèce
Portugal
Égypte
Mexique
Canada
Dubaï
Algérie
Tunisie
Brésil
Islande
Maldives
Australie`,
t_rel:`Les gens qui mâchent la bouche ouverte
Le wifi qui coupe
Les spoilers
Les retardataires
Les gens qui parlent au cinéma
Les embouteillages
Le réveil le lundi
La batterie à 1 %
Les notifications
Les pubs YouTube
Les files d'attente
Les chaussettes mouillées
Les messages vocaux de 5 minutes
Le vu sans réponse
Les bruits de stylo
Les gens qui doublent dans la queue`,
t_sor:`Jeux de société
Karaoké
Blind test
Soirée film
Barbecue
Soirée jeux vidéo
Cartes (Uno, poker…)
Cache-cache
Soirée dansante
Cuisiner ensemble
Escape game
Bowling
Karting
Soirée pyjama
Piscine
Feu de camp`
};
