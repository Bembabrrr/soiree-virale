/* Codenames : mots rangés en FAMILLES (une ligne = mots liés entre eux). Les liens de la grille viennent d'elles.
   Format classique : [catégorie, emoji, nom, familles (une par ligne)] */
const CN_CLASSIC=[
['lieux','🗺️','Lieux & voyages',`Plage|Sable|Vague|Coquillage|Parasol|Mouette
Montagne|Sommet|Chalet|Avalanche|Randonnée|Falaise
Désert|Dune|Oasis|Chameau|Mirage|Cactus
Jungle|Liane|Singe|Perroquet|Explorateur|Moustique
Aéroport|Avion|Valise|Passeport|Pilote|Douane
Gare|Train|Rail|Quai|Tunnel|Wagon
Port|Bateau|Ancre|Phare|Marin|Voile
Château|Roi|Couronne|Donjon|Chevalier|Trône
École|Cartable|Cahier|Récréation|Maîtresse|Cantine
Hôpital|Infirmière|Piqûre|Ambulance|Plâtre|Brancard
Égypte|Pyramide|Momie|Pharaon|Sphinx|Nil
Paris|Tour|Métro|Louvre|Seine|Baguette
Japon|Sushi|Samouraï|Kimono|Cerisier|Manga
Cirque|Clown|Chapiteau|Jongleur|Acrobate|Dompteur
Musée|Tableau|Statue|Guide|Exposition|Gardien`],
['nature','🌿','Nature & animaux',`Ferme|Vache|Tracteur|Paille|Coq|Fermier
Océan|Requin|Baleine|Dauphin|Corail|Méduse
Savane|Lion|Girafe|Éléphant|Zèbre|Hyène
Banquise|Pingouin|Igloo|Ours|Phoque|Iceberg
Ciel|Nuage|Arc-en-ciel|Orage|Éclair|Brouillard
Espace|Fusée|Planète|Comète|Astronaute|Satellite
Forêt|Chêne|Champignon|Écureuil|Sanglier|Écorce
Jardin|Rose|Arrosoir|Pelouse|Graine|Râteau
Insecte|Abeille|Fourmi|Papillon|Coccinelle|Ruche
Reptile|Serpent|Crocodile|Tortue|Lézard|Venin
Oiseau|Aigle|Hibou|Plume|Nid|Corbeau
Volcan|Lave|Cendre|Séisme|Cratère|Magma
Rivière|Pont|Cascade|Castor|Truite|Barrage
Nuit|Lune|Étoile|Chauve-souris|Rêve|Veilleuse`],
['maison','🏠','Maison & objets',`Cuisine|Four|Casserole|Frigo|Poêle|Évier
Chambre|Lit|Oreiller|Couette|Armoire|Réveil
Salle de bain|Savon|Douche|Miroir|Serviette|Brosse
Salon|Canapé|Télé|Tapis|Coussin|Lampe
Bureau|Stylo|Agrafeuse|Imprimante|Dossier|Trombone
Outil|Marteau|Clou|Scie|Tournevis|Échelle
Porte|Clé|Serrure|Sonnette|Paillasson|Verrou
Couture|Aiguille|Fil|Bouton|Ciseaux|Tissu
Ménage|Balai|Seau|Éponge|Aspirateur|Poubelle
Informatique|Souris|Clavier|Écran|Virus|Mot de passe
Téléphone|Message|Sonnerie|Chargeur|Réseau|Selfie
Feu|Bougie|Allumette|Cheminée|Fumée|Briquet
Fête|Cadeau|Ballon|Confettis|Gâteau|Invité
Temps|Montre|Horloge|Calendrier|Sablier|Minute`],
['food','🍽️','Nourriture',`Fruit|Banane|Fraise|Ananas|Kiwi|Melon
Légume|Carotte|Tomate|Oignon|Poireau|Aubergine
Dessert|Glace|Crêpe|Tarte|Mousse|Beignet
Boulangerie|Pain|Farine|Croissant|Levure|Fournil
Boisson|Café|Thé|Jus|Soda|Limonade
Fast-food|Burger|Frites|Pizza|Kebab|Ketchup
Fromage|Lait|Beurre|Yaourt|Chèvre|Raclette
Épice|Sel|Poivre|Piment|Cannelle|Safran
Bonbon|Chocolat|Sucette|Caramel|Chewing-gum|Réglisse
Restaurant|Menu|Serveur|Addition|Pourboire|Chef
Petit-déj|Céréales|Miel|Confiture|Tartine|Bol`],
['societe','👷','Métiers & société',`Police|Menottes|Enquête|Commissaire|Prison|Voleur
Pompier|Incendie|Sirène|Lance|Casque|Secours
Justice|Juge|Avocat|Témoin|Procès|Preuve
Argent|Banque|Billet|Coffre|Pièce|Carte
Mariage|Alliance|Bouquet|Mariée|Église|Dragée
Armée|Soldat|Tank|Grenade|Uniforme|Général
Journal|Journaliste|Micro|Interview|Scoop|Caméra
Politique|Vote|Président|Discours|Drapeau|Loi
Commerce|Caissier|Chariot|Soldes|Vitrine|Ticket
Pirate|Trésor|Jambe de bois|Sabre|Île|Butin
Western|Cow-boy|Shérif|Saloon|Cheval|Lasso
Moyen Âge|Épée|Bouclier|Arc|Catapulte|Forgeron`],
['loisirs','⚽','Sport & loisirs',`Football|But|Arbitre|Penalty|Tacle|Crampon
Basket|Panier|Dribble|Dunk|Parquet|Maillot
Natation|Piscine|Plongeon|Bonnet|Palme|Maître-nageur
Ski|Neige|Bâton|Télésiège|Luge|Flocon
Boxe|Ring|Gant|Round|Champion|Uppercut
Vélo|Pédale|Guidon|Chaîne|Casque vélo|Tour de France
Voiture|Volant|Pneu|Moteur|Essence|Permis
Musique|Guitare|Piano|Tambour|Violon|Partition
Concert|Chanteur|Scène|Public|Enceinte|Refrain
Cinéma|Acteur|Pop-corn|Réalisateur|Affiche|Cascadeur
Jeux|Dé|Carte à jouer|Échecs|Puzzle|Pion
Jeu vidéo|Manette|Console|Niveau|Boss|Joystick
Pêche|Canne|Hameçon|Filet|Appât|Barque
Camping|Tente|Duvet|Boussole|Lampe torche|Feu de camp`],
['corps','🧥','Corps & vêtements',`Visage|Nez|Bouche|Oreille|Sourcil|Menton
Main|Doigt|Ongle|Poing|Bague|Paume
Santé|Cœur|Os|Cerveau|Poumon|Sang
Chaussure|Sneaker|Lacet|Talon|Botte|Chaussette
Vêtement|Chemise|Cravate|Ceinture|Poche|Col
Hiver|Écharpe|Doudoune|Manteau|Moufle|Rhume
Beauté|Parfum|Rouge à lèvres|Vernis|Perruque|Peigne
Bijou|Collier|Diamant|Or|Perle|Bracelet`],
['imaginaire','🐉','Imaginaire & culture',`Magie|Baguette magique|Sorcier|Potion|Grimoire|Sortilège
Conte|Princesse|Ogre|Fée|Grenouille|Citrouille
Horreur|Fantôme|Vampire|Zombie|Cimetière|Squelette
Super-héros|Cape|Masque|Pouvoir|Justicier|Costume
Noël|Sapin|Père Noël|Renne|Guirlande|Traîneau
Dinosaure|Fossile|T-Rex|Météorite|Préhistoire|Grotte
Robot|Laser|Futur|Machine|Clone|Puce
Dragon|Écaille|Flamme|Caverne|Licorne|Phénix
Espion|Code|Agent|Secret|Déguisement|Mission`]
];

/* Version animés : persos, techniques, objets et lieux. Une ligne = une série (donc des mots liés).
   [id, groupe, emoji, nom, mots] */
const CN_ANIME=[
['op','big','🏴‍☠️','One Piece','Luffy|Zoro|Nami|Sanji|Shanks|Gear 5|Haki|Fruit du démon|Chapeau de paille|Merry|Wano|Marineford|Berry|Log Pose|Chopper|Kaido'],
['nar','big','🍥','Naruto','Naruto|Sasuke|Kakashi|Itachi|Rasengan|Chidori|Sharingan|Kunai|Konoha|Akatsuki|Hokage|Kyûbi|Ramen Ichiraku|Gaara|Byakugan|Rouleau'],
['db','big','🐉','Dragon Ball','Goku|Vegeta|Freezer|Cell|Boo|Kamehameha|Super Saiyan|Dragon Balls|Shenron|Senzu|Scouter|Nuage magique|Piccolo|Fusion|Capsule Corp|Genkidama'],
['ble','big','⚔️','Bleach','Ichigo|Rukia|Aizen|Byakuya|Zanpakuto|Bankai|Hollow|Shinigami|Soul Society|Getsuga Tensho|Quincy|Espada|Kenpachi|Urahara|Masque Hollow|Gotei 13'],
['jjk','sh','👁️','Jujutsu Kaisen','Gojo|Yuji|Sukuna|Megumi|Nobara|Black Flash|Domaine|Doigt maudit|Fléau|Énergie occulte|Toji|Mahito|Todo|Shikigami|Bandeau|Shibuya'],
['ds','sh','🗡️','Demon Slayer','Tanjiro|Nezuko|Zenitsu|Inosuke|Muzan|Rengoku|Souffle de l\'eau|Lame Nichirin|Pilier|Lune démoniaque|Boîte en bois|Glycine|Corbeau Kasugai|Akaza|Train de l\'Infini|Hanafuda'],
['mha','sh','💥','My Hero Academia','Deku|Bakugo|All Might|Todoroki|One For All|Alter|U.A.|Endeavor|Shigaraki|Ochaco|Détroit Smash|Nomu|Eraser Head|Hawks|Symbole de la paix|Dabi'],
['hxh','sh','🎣','Hunter x Hunter','Gon|Killua|Kurapika|Leorio|Hisoka|Nen|Greed Island|Brigade Fantôme|Licence Hunter|Meruem|Netero|Yoyo|Chimera Ant|Tour Céleste|Jajanken|Zoldyck'],
['snk','sh','🧱','L\'Attaque des Titans','Eren|Mikasa|Armin|Livaï|Erwin|Titan colossal|Mur Maria|Équipement 3D|Bataillon|Mahr|Sous-sol|Nuque|Titan féminin|Reiner|Grand Terrassement|Hansi'],
['bc','sh','🍀','Black Clover','Asta|Yuno|Grimoire|Trèfle|Anti-magie|Taureaux Noirs|Yami|Noelle|Empereur-Mage|Julius|Elfe|Mana|Épée démoniaque|Liebe|Charmy|Cinq feuilles'],
['csm','sh','🪚','Chainsaw Man','Denji|Makima|Power|Aki|Pochita|Tronçonneuse|Démon pistolet|Reze|Contrat|Public Safety|Démon renard|Kobeni|Sang|Asa|Yoru|Cœur'],
['ft','sh','🔥','Fairy Tail','Natsu|Lucy|Erza|Grey|Happy|Dragon Slayer|Guilde|Clé céleste|Zeref|Acnologia|Magnolia|Armure|Wendy|Gajeel|Tartaros|Plue'],
['bl','sh','⚽','Blue Lock','Isagi|Bachira|Nagi|Barou|Rin|Ego|Égoïste|Métavision|Tir direct|Chigiri|Kunigami|Reo|Sae|Buteur|Dribble du monstre|Néo Egoist'],
['hq','sh','🏐','Haikyu!!','Hinata|Kageyama|Karasuno|Nekoma|Smash|Passeur|Libero|Nishinoya|Oikawa|Tsukishima|Bokuto|Kenma|Corbeaux|Petit Géant|Bloc|Attaque rapide'],
['dn','sh','📓','Death Note','Light|L|Ryuk|Misa|Near|Mello|Cahier|Shinigami Eyes|Pomme|Kira|Rem|Watari|Chips|Gelus|Task Force|Crise cardiaque'],
['fma','sh','⚗️','Fullmetal Alchemist','Edward|Alphonse|Roy Mustang|Alchimie|Cercle|Pierre philosophale|Automail|Homonculus|Envy|Winry|Transmutation|Scar|Armstrong|Porte de la Vérité|Ishval|Armure vide'],
['jojo','sh','🌟','JoJo','Jotaro|Dio|Joseph|Stand|Star Platinum|The World|Za Warudo|Giorno|Hamon|Masque de pierre|Josuke|Flèche|Polnareff|Menacing|Rohan|Killer Queen'],
['tg','sh','🎭','Tokyo Ghoul','Kaneki|Touka|Goule|Kagune|Quinque|Anteiku|Rize|Mille-pattes|Café noir|Jason|CCG|Juuzou|Masque|Arima|Aogiri|1000 moins 7'],
['opm','sh','👊','One Punch Man','Saitama|Genos|Coup sérieux|Chauve|Tatsumaki|King|Garou|Boros|Classe S|Association des héros|Sonic|Fubuki|Bang|Moustique géant|Soldes|Cyborg'],
['sl','sh','🌑','Solo Leveling','Jinwoo|Ombre|Arise|Igris|Beru|Portail|Donjon|Rang S|Chasseur|Système|Dague|Cha Hae-In|Île de Jeju|Boss final|Niveau|Monarque'],
['yyh','old','👻','Yu Yu Hakusho','Yusuke|Kuwabara|Hiei|Kurama|Rei Gun|Toguro|Genkai|Botan|Koenma|Tournoi des ténèbres|Dragon noir|Rose fouet|Détective spirituel|Sensui|Puu|Monde des esprits'],
['ss','old','♐','Saint Seiya','Seiya|Shiryu|Hyoga|Shun|Ikki|Athéna|Armure d\'or|Cosmos|Pégase|Sanctuaire|Chaîne d\'Andromède|Grand Pope|Hadès|Poséidon|Zodiaque|Météores'],
['hnk','old','💫','Hokuto no Ken','Kenshiro|Raoh|Toki|Rei|Hokuto|Nanto|Cicatrices|Tu es déjà mort|Points vitaux|Désert nucléaire|Julia|Shin|Souther|Bat|Lin|Jagi'],
['sk','old','👻','Shaman King','Yoh|Amidamaru|Anna|Horohoro|Faust|Hao|Fantôme|Over Soul|Shaman Fight|Casque audio|Ryu|Manta|Lyserg|Spirit of Fire|Chocolove|Sandales'],
['reb','old','🔫','Reborn!','Tsuna|Reborn|Gokudera|Yamamoto|Hibari|Mukuro|Vongola|Anneau|Flamme de la dernière volonté|Mafia|Lambo|Box|Varia|Xanxus|Tonfa|Dynamite'],
['gin','old','🍓','Gintama','Gintoki|Shinpachi|Kagura|Sadaharu|Katsura|Elizabeth|Lait fraise|Bokuto de bois|Shinsengumi|Hijikata|Mayonnaise|Yorozuya|Amanto|Takasugi|Okita|Lunettes'],
['se','old','💀','Soul Eater','Maka|Soul|Black Star|Death the Kid|Faux|Arme démoniaque|Shibusen|Maître de la mort|Stein|Médusa|Excalibur|Kishin|Symétrie|Crona|Blair|Soleil qui rit'],
['dgm','old','✝️','D.Gray-man','Allen Walker|Lenalee|Lavi|Kanda|Akuma|Innocence|Exorciste|Comte Millénaire|Arche|Noé|Timcanpy|Bras maudit|Cross|Road|Congrégation|Œil maudit'],
['magi','old','🏜️','Magi','Aladdin|Alibaba|Morgiana|Sinbad|Djinn|Flûte|Turban|Rukh|Balbadd|Kou|Ja\'far|Hakuryu|Judar|Vase métallique|Caravane|Salomon'],
['fire','old','🚒','Fire Force','Shinra|Arthur|Obi|Hinawa|Maki|Combustion|Adolla|Brigade 8|Infernal|Pieds de feu|Excalibur plasma|Joker|Benimaru|Tamaki|Évangéliste|Sourire du démon'],
['drs','old','🧪','Dr. Stone','Senku|Chrome|Kohaku|Gen|Tsukasa|Pétrification|Royaume de la science|Revival fluid|Village Ishigami|Taiju|Poudre à canon|Téléphone|Ryusui|Byakuya Ishigami|Ramen scientifique|Médaille'],
['wt','old','🛰️','World Trigger','Osamu|Yuma|Chika|Jin|Trigger|Trion|Border|Neighbor|Black Trigger|Replica|Tamakoma|Arashiyama|Bagworm|Rank Wars|Scorpion|Meteora'],
['ie','ie','⚽','Inazuma Eleven','Mark Evans|Axel Blaze|Jude Sharp|Byron Love|Shawn Frost|Main céleste|Tornade de feu|Raimon|Ray Dark|Alius|Mur imprenable|Arion|Riccardo|Capitaine|Football Frontier|Hissatsu'],
['iego','ie','⚽','Inazuma Eleven GO & Ares','Arion Sherwind|Victor Blade|Gabriel Garcia|Keshin|Pégase Arion|Mixi Max|Armure esprit|Chrono Storm|Sol Daystar|Sonny Wright|Outer Code|Cinquième Secteur|Ares|Orion|Elliot Ember|Bailong'],
['pk','div','⚡','Pokémon','Pikachu|Sacha|Pokéball|Dracaufeu|Mewtwo|Team Rocket|Évoli|Ronflex|Pokédex|Champion d\'arène|Badge|Ondine|Super Bonbon|Évolution|Miaouss|Arceus'],
['ygo','div','🃏','Yu-Gi-Oh!','Yugi|Kaiba|Puzzle du Millénium|Magicien Sombre|Dragon Blanc|Exodia|Deck|Duel|Joey|Pegasus|Carte piège|Disque de duel|Marik|Kuriboh|Atem|Cimetière'],
['sao','div','🕹️','Sword Art Online','Kirito|Asuna|Aincrad|NerveGear|Boss d\'étage|Sinon|Elucidator|Alice|Yui|Klein|Avatar|ALO|Gun Gale|Dual Blades|Déconnexion|Underworld'],
['cg','div','♟️','Code Geass','Lelouch|C.C.|Suzaku|Zero|Geass|Knightmare|Britannia|Nunnally|Kallen|Échiquier|Lancelot|Zero Requiem|Pizza|Schneizel|Chevaliers noirs|Zone 11'],
['fri','div','🧝','Frieren','Frieren|Fern|Stark|Himmel|Heiter|Eisen|Mimic|Zoltraak|Elfe mage|Aura|Examen de mage|Grimoire ancien|Serie|Übel|Bague en lotus|Roi Démon'],
['eva','div','🤖','Evangelion','Shinji|Rei Ayanami|Asuka|Misato|Gendo|Eva-01|Ange|NERV|Champ AT|LCL|Lance de Longinus|Pen-Pen|Kaworu|Cockpit|Troisième Impact|Câble'],
['con','div','🔎','Détective Conan','Conan|Shinichi|Ran|Kogoro|Agasa|Haibara|Nœud papillon|Montre anesthésiante|Organisation noire|Gin|Kaito Kid|Skateboard|APTX|Heiji|Inspecteur Megure|Lunettes traceuses']
];
const CN_AGROUPS=[['big','🔥 Les incontournables'],['sh','⚔️ Shōnen & animés connus'],['old','🏯 Vieux & moins connus'],['ie','⚽ Inazuma Eleven'],['div','🎴 Autres animés']];

/* ===== v1.33 : nouveaux thèmes ===== */
CN_CLASSIC.push(
['foot','🥅','Football',`Mbappé|Real Madrid|Bernabéu|Vinicius|Bellingham|Galactiques
Messi|Argentine|Ballon d'or|Inter Miami|Barcelone|La Masia
Ronaldo|Portugal|Siuuu|Al-Nassr|Manchester|Quintuple
PSG|Parc des Princes|Dembélé|Ultras|Qatar|Classique
Marseille|Vélodrome|Virage|OM|Droit au but|Mistral
Coupe du monde|Trophée|Mascotte|Finale|Hymne|Sélectionneur
Mercato|Transfert|Agent de joueur|Clause|Prêt|Recrue
Gardien de but|Arrêt|Poteau|Lucarne|Dégagement|Parade
Carton rouge|VAR|Hors-jeu|Sifflet|Faute|Expulsion
Dribbleur|Petit pont|Roulette|Passement de jambes|Sombrero|Virgule
Zidane|Coup de boule|Volée|Ballon rond|Brésil 98|Entraîneur
Angleterre|Liverpool|Arsenal|Anfield|Premier League|Derby
Tir au but|Corner|Coup franc|Mur|Surface|Prolongation`],
['rapmu','🎤','Rap & musique',`Jul|Signe|Claquettes-chaussettes|OVNI|Tchikita|13 organisé
Booba|Pirates|92i|Clash|Octogone|Duc
Ninho|Disque de diamant|Destin|Essonne|Millions|Certification
Studio|Beatmaker|Instru|Autotune|Mixage|Cabine
Freestyle|Punchline|Rime|Flow|Couplet|Open mic
Album|Single|Featuring|Pochette|Streaming|Vinyle
DJ|Platine|Boîte de nuit|Remix|Basses|Mix
Gims|Lunettes noires|Sexion|Bella|Sapés|Stade de France
Aya Nakamura|Djadja|Pookie|Reine|Aulnay|Copines
Hip-hop|Graffiti|Breakdance|Casquette|Baggy|Ghetto-blaster
Reggae|Jamaïque|Dreadlocks|Rasta|Marley|Sound system
Chorale|Voix|Micro d'argent|Karaoké|Mélodie|Fausse note
Tournée|Billetterie|Fosse|Première partie|Rappel|Loges`],
['pays','🧭','Pays & villes',`Italie|Rome|Gondole|Pâtes|Colisée|Vespa
Espagne|Flamenco|Taureau|Paella|Madrid|Sangria sans alcool
Angleterre royale|Londres|Big Ben|Parapluie|Bus rouge|Reine d'Angleterre
États-Unis|New York|Statue de la Liberté|Dollar|Hollywood|Taxi jaune
Chine|Muraille|Panda|Baguettes|Lanterne|Kung-fu
Brésil|Rio|Carnaval|Samba|Amazonie|Favela
Maroc|Couscous|Souk|Djellaba|Marrakech|Tajine
Algérie|Alger|Fennec|Casbah|Raï|Sahara
Sénégal|Dakar|Thiéboudienne|Teranga|Baobab|Lutteur
Mali|Bamako|Tombouctou|Boubou|Bogolan|Griot
Turquie|Istanbul|Bazar|Loukoum|Bosphore|Hammam
Inde|Taj Mahal|Curry|Sari|Gange|Éléphant sacré
Russie|Moscou|Matriochka|Kremlin|Chapka|Sibérie
Émirats|Dubaï|Gratte-ciel|Pétrole|Burj Khalifa|Yacht
Mexique|Tacos|Sombrero mexicain|Aztèque|Guacamole|Mariachi
Canada|Érable|Élan|Montréal|Caribou|Hockey`],
['web','📲','Internet & réseaux',`TikTok|Tendance|Danse virale|Pour toi|Duo|Scroll
YouTube|Abonné|Pouce|Vignette|Chaîne YouTube|Cloche
Twitch|Live|Chat en direct|Donation|Streamer|Modérateur
Snapchat|Flamme Snap|Filtre|Story|Capture d'écran|Bitmoji
Instagram|Hashtag|Like|Influenceur|Reel|Partenariat
Twitter|Tweet|Fil d'actu|Ratio|Tendances France|Oiseau bleu
WhatsApp|Groupe|Vocal|Vu|Emoji|Statut
Google|Recherche|Cookies|Navigateur|Onglet|Historique
Hacker|Piratage|Arnaque|Hameçonnage|Antivirus|Pare-feu
Mème|Troll|Buzz|Polémique|Commentaire|Bad buzz
Wifi|Box internet|Fibre|Débit|Code wifi|Bug
IA|Chatbot|Algorithme|Prompt|Robot virtuel|Deepfake
Achat en ligne|Colis|Panier d'achat|Livreur|Code promo|Retour`],
['jv','🎮','Jeux vidéo',`Mario|Champignon rouge|Plombier|Bowser|Peach|Tuyau
Minecraft|Creeper|Pioche|Bloc de terre|Ender Dragon|Redstone
Fortnite|Skin|Bus de combat|Tempête|Top 1|V-Bucks
GTA|Braquage|Los Santos|Étoiles de recherche|Cheat code|Mission secondaire
FC 26|Ultimate Team|Pack|Carte TOTY|Manette cassée|FUT Champions
Call of Duty|Sniper|Killstreak|Lobby|Réapparition|Zombies nazis
Zelda|Link|Triforce|Épée de légende|Hyrule|Rubis
Sonic|Anneaux dorés|Hérisson|Vitesse|Eggman|Tails
Tetris|Brique|Ligne|Pixel|Arcade|Game Boy
Among Us|Imposteur|Vent|Réunion d'urgence|Vaisseau|Suspect
Clash Royale|Élixir|Couronne dorée|Arène|Coffre magique|Géant
Rocket League|Voiture-fusée|But aérien|Boost|Démolition|Freestyle aérien
League of Legends|Nexus|Jungler|Champion LoL|Ranked|Tour de défense`],
['films','🎬','Films & séries',`Disney|Mickey|Château de Disney|Parc d'attractions|Dessin animé|Walt
Le Roi Lion|Simba|Scar le lion|Hakuna Matata|Timon|Rocher
La Reine des neiges|Elsa|Olaf|Libérée|Anna la princesse|Palais de glace
Aladdin|Génie|Lampe magique|Tapis volant|Jasmine|Jafar
Harry Potter|Poudlard|Cicatrice|Vif d'or|Choixpeau|Voldemort
Star Wars|Sabre laser|Dark Vador|Jedi|Yoda|La Force
Marvel|Iron Man|Thanos|Gant de l'infini|Bouclier de Captain|Hulk
Spider-Man|Araignée|Toile|Gratte-ciel new-yorkais|Piqûre radioactive|Venom
Titanic|Naufrage|Iceberg géant|Proue|Paquebot|Violoniste
Jurassic Park|Raptor|Moustique dans l'ambre|Enclos|ADN|Clôture électrique
Squid Game|Poupée géante|Survêtement vert|Biscuit|Un deux trois soleil|Cagnotte
Stranger Things|Onze|Monde à l'envers|Démogorgon|Années 80|Talkie-walkie
Money Heist|Masque Dalí|Combinaison rouge|Professeur|Hôtel de la monnaie|Otage
Pirates des Caraïbes|Jack Sparrow|Perle noire|Kraken|Rhum interdit|Boussole magique
Toy Story|Woody|Buzz l'Éclair|Jouet|Andy|Vers l'infini`],
['enfance','🧸','Enfance 2000',`Cour de récré|Billes|Marelle|Corde à sauter|Élastique|Chat perché
Beyblade|Toupie|Lanceur|Stade de toupie|Bit-beast|Tyson
Carte Pokémon|Brillante|Échange|Classeur|Booster|Doublon
Nintendo DS|Stylet|Nintendogs|PictoChat|Cartouche|Double écran
MSN|Wizz|Pseudo|Skyblog|Webcam|Déconnecté
Bonbons à 1 centime|Boulangère|Tête brûlée|Carambar|Malabar|Roudoudou
Dessin animé du matin|Gulli|Totally Spies|Titeuf|Bob l'éponge|Tartine devant la télé
Scoubidou|Tamagotchi|Yo-yo|Hand spinner|Diabolo|Mini-skate
Goûter|BN|Compote|Pom'Potes|Brique de lait|Choco
Rentrée|Trousse|Stylo quatre couleurs|Effaceur|Agenda|Blanco
Colonie de vacances|Veillée|Boum|Slow|Correspondant|Dortoir
Jeux de société|Uno|Monopoly|Docteur Maboul|Puissance 4|Qui est-ce
Téléphone à clapet|Sonnerie polyphonique|Snake|Forfait|SMS|Infrarouge`],
['hist','🏛️','Histoire & mythes',`Rome antique|César|Gladiateur|Légion|Toge|Sénat
Grèce antique|Zeus|Olympe|Athènes|Philosophe|Spartiate
Gaulois|Astérix|Menhir|Druide|Sanglier rôti|Vercingétorix
Vikings|Drakkar|Thor|Marteau de Thor|Casque à cornes|Pillage
Méduse la Gorgone|Persée|Minotaure|Labyrinthe|Cyclope|Hercule
Troie|Cheval de Troie|Achille|Talon d'Achille|Ulysse|Sirènes
Révolution|Guillotine|Bastille|Marie-Antoinette|Cocarde|Louis XVI
Napoléon|Empereur|Waterloo|Bicorne|Sainte-Hélène|Conquête
Guerre mondiale|Tranchée|Débarquement|Résistance|Bunker|Armistice
Grandes découvertes|Colomb|Caravelle|Carte au trésor|Nouveau Monde|Longue-vue
Empire du Mali|Mansa Moussa|Or du Sahel|Caravane de sel|Manden|Soundiata
Mayas|Calendrier maya|Temple|Jade|Sacrifice|Cité perdue
Âge de pierre|Mammouth|Silex|Peinture rupestre|Homme des cavernes|Massue
Archéologie|Fouille|Relique|Pinceau|Parchemin|Manuscrit`]
);

/* ===== v1.33 : plus de mots par animé ===== */
const CN_MORE={
op:'Robin|Franky|Brook|Jinbe|Usopp|Ace|Barbe Blanche|Barbe Noire|Amiral|Escargophone|Thousand Sunny|Grand Line|Prime|Dressrosa',
nar:'Minato|Jiraya|Orochimaru|Hinata Hyûga|Rock Lee|Shikamaru|Madara|Pain|Susanoo|Mode Ermite|Bandeau frontal|Multiclonage|Tsunade|Zabuza',
db:'Gohan|Trunks|Krilin|Tortue Géniale|Bulma|C-18|Beerus|Whis|Ultra Instinct|Salle du temps|Namek|Kaio-ken|Saiyan|Videl',
ble:'Orihime|Renji|Toshiro|Yoruichi|Ulquiorra|Grimmjow|Yhwach|Zangetsu|Hueco Mundo|Shunpo|Capitaine-commandant|Yamamoto Genryûsai|Kon|Arrancar',
jjk:'Nanami|Maki Zenin|Panda exorciste|Inumaki|Geto|Choso|Mahoraga|Vide infini|Sceau|Objet maudit|Lycée d\'exorcisme|Kenjaku|Yuta|Rika',
ds:'Giyu|Shinobu|Kanao|Tengen|Mitsuri|Obanai|Muichiro|Gyomei|Sanemi|Genya|Kokushibo|Doma|Masque de renard|Village des forgerons',
mha:'Kirishima|Tsuyu|Iida|Momo|Mirko|Overhaul|Toga|All For One|Costume de héros|Examen de licence|Festival sportif|Stain|Mineta|Aizawa',
hxh:'Biscuit Krueger|Feitan|Chrollo|Ging|Neferpitou|Komugi|Gungi|Hatsu|Examen Hunter|York Shin|Bungee Gum|Chaîne du jugement|Illumi|Kite',
snk:'Sasha|Jean|Conny|Historia|Annie|Bertholdt|Sieg|Gabi|Titan assaillant|Titan bestial|Éclaireurs|Serum|Paradis|Cape verte',
bc:'Luck|Magna|Vanessa|Finral|Gauche|Secre|Dante|Zenon|Vangeance|Aube Dorée|Royaume de Clover|Royaume du Diamant|Épée géante|Gordon',
csm:'Himeno|Kishibe|Angel Devil|Beam|Quanxi|Santa Claus|Démon requin|Démon du futur|Démon de la guerre|Cordon de démarrage|Primal|Katana Man|Démon obscurité|Nayuta',
ft:'Makarov|Mirajane|Jubia|Luxus|Gildarts|Jellal|Mavis|Carla|Lector|Aquarius|Loke|Grand Tournoi de magie|Salamandre|Marque de guilde',
bl:'Kaiser|Hiori|Karasu|Otoya|Aryu|Gagamaru|Raichi|Niko|Anri|Prison Blue Lock|Pied gauche|Bastard München|Ubers|Flow du buteur',
hq:'Sugawara|Daichi|Asahi|Tanaka|Yamaguchi|Ushijima|Atsumu|Hoshiumi|Shiratorizawa|Aoba Johsai|Inarizaki|Fukurodani|Service flottant|Tournoi de printemps',
dn:'Soichiro|Matsuda|Mikami|Takada|Raye Penber|Naomi|Roi Shinigami|Royaume des Shinigami|Page arrachée|Wammy\'s House|SPK|Chaîne aux poignets|Potato chips au porc|Montre piégée',
fma:'King Bradley|Gluttony|Lust|Greed|Père des homonculus|Riza|Hughes|Izumi|Hohenheim|Ling|Mei|Alchimiste d\'État|Échange équivalent|Resembool',
jojo:'Kakyoin|Avdol|Iggy|Okuyasu|Koichi|Kira Yoshikage|Bruno|Mista|Jolyne|Pucci|Gyro|Crazy Diamond|Golden Experience|Road Roller',
tg:'Hide|Amon|Nishiki|Hinami|Tsukiyama|Eto|Uta|Yomo|Yoshimura|Haise Sasaki|Qs|Rinkaku|Cellules RC|Roi borgne',
opm:'Metal Bat|Bofoy|Atomic Samurai|Puri-Puri|Drive Knight|Metal Knight|Roi des profondeurs|Mosquito Girl|Docteur Genus|Psykos|Orochi|Homme aquatique|Licence de héros|Entraînement quotidien',
sl:'Go Gun-Hee|Choi Jong-In|Baek Yoon-Ho|Thomas André|Jinah|Tusk|Greed ombre|Double donjon|Statue géante|Quête journalière|Guilde des chasseurs|Porte rouge|Marché noir des gemmes|Kamish',
yyh:'Keiko|Yukina|Younger Toguro|Itsuki|Mukuro de l\'enfer|Yomi|Raizen|Jin du vent|Chu|Rinku|Fouet végétal|Épée spirituelle|Troisième œil|Makai',
ss:'Mu|Aiolia|Shaka|Milo|Camus|Aphrodite|Deathmask|Saga|Marine|Shina|Excalibur dorée|Poussière de diamant|Chevalier de bronze|Asgard',
hnk:'Mamiya|Fudo|Juza|Ryuga|Falco|Kaioh|Hyo|Ken-Oh|Kokuoh|Sept étoiles|Cent fissures|Motard punk|Empereur|Village assoiffé',
sk:'Tamao|Jeanne|Marco|Nichrom|Silva|Kalim|Jun Tao|Ren Tao|Bason|Tokagero|Kororo|Mosuke|Furyoku|Tokyo des chamans',
reb:'Kyoko|Haru|Ryohei|Chrome Dokuro|Bianchi|Dino|Byakuran|Shoichi|Squalo|Belphegor|Arcobaleno|Balle de mort|Namimori|Combat des anneaux',
gin:'Tsukuyo|Kondo|Sacchan|Otae|Hasegawa|Otose|Catherine|Yamazaki|Kamui|Umibozu|Kabukicho|Shogun|Justaway|Joi',
se:'Tsubaki|Liz|Patty|Spirit|Sid|Marie|Asura|Chrona|Ragnarok|Free|Eruka|Résonance des âmes|Œuf de Kishin|Lune qui saigne',
dgm:'Bookman|Komui|Reever|Miranda|Krory|Tyki Mikk|Lero|Jasdero|Mugen|Marteau géant|Crown Clown|Quatorzième|Golem|Ordre noir',
magi:'Ugo|Kassim|Zagan|Amon le Djinn|Baal|Hakuei|Kougyoku|Koha|Yamraiha|Sharrkan|Masrur|Sindria|Métal vessel royal|Donjon conquis',
fire:'Iris|Vulcain|Lisa|Princesse Hibana|Burns|Leonard|Haumea|Charon|Inca|Shô|Link rapide|Tekkyo|Troisième génération|Pilier de feu',
drs:'Yuzuriha|Suika|Kinro|Ginro|Ruri|Hyoga le lancier|Minami|Francois|Ukyo|Xeno|Stanley|Acide nitrique|Perseus|Lune lointaine',
wt:'Reiji|Konami|Torimaru|Shiori|Tachikawa|Kazama|Miwa|Ninomiya|Hyuse|Kitora|Escudo|Spider|Kogetsu|Aftokrator',
ie:'Nathan Swift|Kevin Dragonfly|Jack Wallside|Bobby Shearer|Erik Eagle|Xavier Foster|Jordan Greenway|David Samford|Celia Hills|Nelly Raimon|Manchot Empereur|Frappe du Dragon|Académie Royal|Zeus Collège',
iego:'JP|Aitor Cazador|Ryoma|Skie Blue|Fei Rune|Beta|Alpha|Gamma|Hector Helio|Samguk Han|Wanda Esprit|Lancelot Keshin|El Dorado|Seconde Génération',
pk:'Salamèche|Carapuce|Bulbizarre|Lucario|Rayquaza|Magicarpe|Léviator|Ectoplasma|Pierre|Professeur Chen|Ligue Pokémon|Attaque tonnerre|Méga-évolution|Hautes herbes',
ygo:'Téa|Tristan|Bakura|Mai|Dartz|Magicienne des Ténèbres|Dragon Noir aux yeux rouges|Slifer|Obélisque|Râ|Polymérisation|Points de vie|Royaume des duellistes|Anneau du Millénium',
sao:'Leafa|Lisbeth|Silica|Agil|Eugeo|Kayaba|Yuuki|Death Gun|Excalibur d\'ALO|Cardinal|Dark Repulser|Épée rose bleue|Guilde du Chat noir|Château volant',
cg:'Shirley|Rivalz|Milly|Todoh|Ohgi|Villetta|Cornelia|Euphemia|Charles|Marianne|Jeremiah|Sakuradite|Académie Ashford|Guren',
fri:'Sein|Flamme la mage|Qual|Denken|Wirbel|Land|Laufen|Kanne|Lawine|Statue du héros|Fleurs bleues|Donjon des ruines|Mage de première classe|Balance de l\'obéissance',
eva:'Ritsuko|Kaji|Toji Suzuhara|Hikari|Eva-00|Eva-02|SEELE|Dogme central|Berserk|Taux de synchro|Prise ombilicale|Second Impact|Tokyo-3|Projet de complémentarité',
con:'Sonoko|Ayumi|Genta|Mitsuhiko|Vermouth|Bourbon|Akai|Amuro|Kazuha|Sera|Ballon extensible|Ceinture à ballons|Badge détective|Agence Mouri'
};
CN_ANIME.forEach(s=>{if(CN_MORE[s[0]])s[4]+='|'+CN_MORE[s[0]]});

/* ===== v1.33 : nouvelles séries ===== */
CN_ANIME.push(
['bor','sh','🔩','Boruto','Boruto|Sarada|Mitsuki|Kawaki|Himawari|Sumire|Chocho|Inojin|Shikadai|Momoshiki|Isshiki|Karma|Jôgan|Kara|Amado|Delta|Boro|Koji Kashin|Code le disciple|Outil ninja scientifique|Académie ninja|Katasuke|Jigen|Ada|Daemon|Ôtsutsuki|Konohamaru|Examen Chûnin'],
['knb','sh','🏀','Kuroko\'s Basket','Kuroko|Kagami|Aomine|Kise|Midorima|Murasakibara|Akashi|Seirin|Génération des miracles|Sixième homme|Passe fantôme|Zone|Œil de l\'empereur|Tir à trois points|Riko|Momoi|Hyuga Junpei|Kiyoshi|Izuki|Touou|Kaijo|Shutoku|Rakuzan|Yosen|Winter Cup|Misdirection|Nigou|Copie parfaite'],
['skd','sh','🛒','Sakamoto Days','Sakamoto|Shin le télépathe|Lu Shaotang|Nagumo|Shishiba|Osaragi|Aoi|Hana|Ordre des tueurs|Supérette|JCC|Slur|Heisuke|Piisuke|Gaku|Kamihate|Prime sur la tête|Embonpoint|Télépathie|Tueur à la retraite|Natsuki|Hyo le colosse|Takamura|Kindaka|Labo clandestin|Parc d\'attractions Sugar'],
['ddd','sh','👽','Dandadan','Momo Ayase|Okarun|Turbo Mémé|Seiko|Aira|Jiji|Vamola|Kinta|Acrobate soyeux|Evil Eye|Serpoïdes|Yôkai|Extraterrestre|Boules d\'or|Maneki-neko possédé|Pouvoirs psychiques|Mantis Shrimp|Zuma|Sanjome|Mode Turbo|Ovni|Tunnel hanté|Rin Sawaki|Nessie'],
['k8','sh','🦖','Kaiju n°8','Kafka|Reno|Mina Ashiro|Kikoru|Hoshina|Narumi|Isao|Force de défense|Kaiju n°9|Kaiju n°10|Combinaison de combat|Nettoyeur de carcasses|Noyau|Puissance libérée|Iharu|Aoi Kaguragi|Haruichi|Hache géante|Doubles lames|Alerte kaiju|Fortitude|Arme numérotée|Examen d\'entrée|Mini kaiju volant'],
['vin','div','🛶','Vinland Saga','Thorfinn|Thors|Askeladd|Canute|Thorkell|Einar|Bjorn|Leif|Ylva|Helga|Floki|Sweyn|Jomsvikings|Knörr|Vinland|Islande|Danemark|Berserker|Dagues jumelles|Esclave|Champ de blé|Ketil|Snake le garde|Hild|Gudrid|Je n\'ai pas d\'ennemis'],
['mob','div','🥄','Mob Psycho 100','Mob|Reigen|Fossette|Ritsu|Teruki|Tsubomi|Dimple|Serizawa|Sho Suzuki|Toichiro|Club de body|Club de télépathie|Médium arnaqueur|Compteur à 100%|Cuillère tordue|Exorcisme au sel|Griffe|Psycho-hélice|Brocoli géant|Cure-dent massant|Musashi|Mezato|Tome Kurata|Shigeo'],
['spy','div','🥜','Spy x Family','Loid|Yor|Anya|Bond le chien|Franky l\'informateur|Cacahuètes|Eden|Damian|Becky|Sylvia|Yuri Briar|Fiona|Twilight|Princesse Ronce|Étoile Stella|Foudre Tonitrus|Opération Strix|Westalis|Ostania|Télépathe|Henderson|Élégant|WISE|Stylets|Garden|Bondman'],
['tr','sh','🏍️','Tokyo Revengers','Takemichi|Mikey|Draken|Baji|Chifuyu|Mitsuya|Kazutora|Kisaki|Hanma|Hinata Tachibana|Naoto|Toman|Valhalla|Moebius|Tenjiku|Black Dragon|Moto Babu|Voyage dans le temps|Uniforme brodé|Tatouage dragon|Dorayaki|Peh-yan|Smiley|Angry|Inui|Izana'],
['sds','sh','🐷','Seven Deadly Sins','Meliodas|Elizabeth Liones|Ban|Harlequin|Diane|Gowther|Merlin|Escanor|Hawk|Boar Hat|Dix Commandements|Chevaliers sacrés|Liones|Zeldris|Estarossa|Hendrickson|Gilthunder|Trésor sacré|Rhitta|Chastiefol|Soleil de midi|Péché de la colère|Elaine|Forêt du roi des fées|Full Counter|Camelot'],
['msh','sh','🏋️','Mashle','Mash|Finn|Lance Crown|Dot Barrett|Lemon|Rayne Ames|Abel|Wirth|Innocent Zero|Choux à la crème|Muscles|Sans magie|Easton|Marque sur le visage|Visionnaire divin|Balai volant|Dortoir Adler|Wahlberg|Orter|Delisaster|Haltères|Protéines|Kaldo|Margaret Macaron'],
['ac','div','🐙','Assassination Classroom','Koro-sensei|Nagisa|Karma Akabane|Kayano|Karasuma|Irina|Classe 3-E|Lune détruite|Tentacules|Mach 20|Couteau anti-professeur|Balles BB|Collège Kunugigaoka|Itona|Ritsu l\'IA|Principal Asano|Kataoka|Isogai|Sugino|Okuda|Shiro|Faucheur|Voyage à Kyoto|Gelée géante'],
['tpn','div','🍼','The Promised Neverland','Emma|Norman|Ray|Isabella|Don|Gilda|Phil|Krone|Grace Field|Orphelinat|Numéro tatoué|Livraison|Ferme à humains|Little Bunny|Minerva|Mujika|Sonju|Yugo|Abri souterrain|Goldy Pond|Évasion|Stylo à indices|Traqueur|Clôture'],
['aoex','div','🔵','Blue Exorcist','Rin Okumura|Yukio|Shiemi|Suguro|Shima|Konekomaru|Izumo|Mephisto|Amaimon|Shura|Satan|Flammes bleues|Kurikara|Académie Vraie Croix|Kuro le chat démon|Familier|Gehenna|Assiah|Arthur Auguste|Père Fujimoto|Porte de Géhenne|Illuminati|Tamer|Docteur aria'],
['rez','div','⏪','Re:Zero','Subaru|Emilia|Rem la servante|Ram|Béatrice|Puck|Roswaal|Felt|Reinhard|Wilhelm|Crusch|Priscilla|Anastasia|Julius Juukulius|Petelgeuse|Retour par la mort|Sorcière de l\'envie|Baleine blanche|Sanctuaire d\'Echidna|Manoir|Capitale royale|Élection royale|Otto|Garfiel|Elsa l\'éventreuse|Lapins géants'],
['onk','div','🌟','Oshi no Ko','Aqua|Ruby|Ai Hoshino|Kana|Akane|Mem-cho|B-Komachi|Idole|Réincarnation|Yeux étoilés|Agence Ichigo|Miyako|Gorou|Sarina|Téléréalité|Tokyo Blade|Réalisateur Gotanda|Paparazzi|Penlight|Dôme|Audition|Fan obsessionnel|Mensonge|Hikaru Kamiki']
);
