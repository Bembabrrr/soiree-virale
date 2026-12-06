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
