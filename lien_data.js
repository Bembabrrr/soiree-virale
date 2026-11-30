/* ==================== Soirée Virale : Trouve le lien, BASE DE LIENS (v1.25) ====================
   Une ligne = « sous-catégorie|lien|perso;perso;…|explication facultative ».
   Perso : « Nom » ou « Nom=petite note » (montrée à la fin, ex. Naruto=Kyûbi).
   {…} = aide pour trouver la photo (jamais affichée) : {@} ou {@Série} = perso d'animé (AniList),
   {pk:6} = Pokémon n°6, autre texte = mot ajouté à la recherche Wikipédia (ex. Jin{BTS}).
   La photo d'un perso = assets/lie/<clé>.jpg, clé = lieKey(perso sans la note). Liste des photos : lien_img.js.
   Photos téléchargées par photos\lien_photos.py (dans le dossier de l'appli). */
var LIE_RAW=`
a_top|Ont un monstre scellé en eux|Naruto=Kyûbi;Gaara=Shukaku;Yuji Itadori=Sukuna;Denji=Pochita;Ichigo Kurosaki=son Hollow;Killer Bee=Hachibi;Kushina Uzumaki=Kyûbi;Yugito Nii=Nibi;Rin Nohara=Sanbi
a_top|Ont perdu un bras|Shanks;Guts;Edward Elric;Naruto;Sasuke;Eren Jäger;Eustass Kid;Obito;Rudeus Greyrat|Au moins une fois dans leur histoire
a_top|Ont les cheveux blancs|Gojo Satoru;Killua;Kakashi;Jiraiya;Gintoki;Toshiro Hitsugaya;Ken Kaneki;Allen Walker;Inuyasha;Sesshomaru;Sanemi Shinazugawa;Frieren;Toge Inumaki
a_top|Sont des princes|Vegeta;Sanji;Lelouch;Trunks;Zuko{Avatar};Bojji;Ichiji;Tarble;Schneizel|Sanji et Ichiji : princes de Germa. Bojji : L'Héritier du roi (Ranking of Kings)
a_top|Ont un grand frère|Sasuke=Itachi;Luffy=Ace (et Sabo);Killua=Illumi;Alphonse Elric=Edward;Nezuko=Tanjiro;Goten=Gohan;Yuji Itadori=Choso;Shoto Todoroki=Toya (Dabi);Tobirama=Hashirama
a_top|Ont une petite sœur|Tanjiro=Nezuko;Kirito=Suguha;Light Yagami=Sayu;Killua=Alluka;Lelouch=Nunnally;Sora (No Game No Life)=Shiro;Ichigo Kurosaki=Karin et Yuzu
a_top|Sont des épéistes|Zoro;Kenshin Himura;Ichigo Kurosaki;Tanjiro;Kirito;Guts;Mihawk;Erza Scarlet;Trafalgar Law;Brook;Rengoku;Kenpachi Zaraki
a_top|Combattantes à l'épée|Mikasa Ackerman;Erza Scarlet;Tashigi;Maki Zenin;Kanao Tsuyuri;Shinobu Kocho;Saber{@Fate}
a_top|Ont une cicatrice au visage|Luffy;Shanks;Kenshin Himura;Iruka;Tanjiro;Zoro;Kakashi;Sabo;Guts;Toji Fushiguro;Sanemi Shinazugawa;Yamcha
a_top|Sont morts puis revenus à la vie|Goku;Krilin;Yusuke Urameshi;Brook;Denji;Vegeta;Piccolo;Yamcha;Kakashi;Chaozu
a_top|Ont des yeux spéciaux|Sasuke=Sharingan;Neji=Byakugan;Gojo Satoru=Six Yeux;Lelouch=Geass;Itachi=Mangekyô Sharingan;Kakashi=Sharingan;Hinata=Byakugan;Pain=Rinnegan;Kurapika=Yeux écarlates;Madara=Rinnegan;Hiei=Jagan
a_top|Cachent leur visage|Kakashi=masque;Obito (Tobi)=masque orange;Inosuke=tête de sanglier;Lelouch (Zero)=casque;Gojo Satoru=bandeau;Ken Kaneki=masque de goule;Haku=masque;Kakuzu=masque;Mystogan=foulard
a_top|Maîtrisent le feu|Ace;Natsu;Roy Mustang;Endeavor;Sabo;Jogo;Dabi;Yamamoto Genryusai;Rengoku;Marco=flammes bleues du phénix
a_top|Maîtrisent la glace|Aokiji;Shoto Todoroki;Gray Fullbuster;Toshiro Hitsugaya;Haku;Esdeath;Rukia Kuchiki;Hyoga;Camus;Doma
a_top|Maîtrisent la foudre|Killua;Kakashi;Sasuke;Ener;Zenitsu;Laxus;Denki Kaminari;Raikage (A);Misaka Mikoto
a_top|Ont un fidèle compagnon animal|Sacha=Pikachu;Kiba=Akamaru;Natsu=Happy;Yusuke Urameshi=Puu;Asta=Nero;Kakashi=Pakkun;Sango=Kirara;Sailor Moon=Luna
a_top|Ce sont des génies|Senku;L;Shikamaru;Light Yagami;Bulma;Lelouch;Conan Edogawa;Kurisu Makise;Norman{@Promised Neverland};Vegapunk;Kisuke Urahara
a_top|Sont des Shinigamis (dieux de la mort)|Ryuk;Rem (Death Note);Rukia Kuchiki;Byakuya Kuchiki;Death the Kid;Ichigo Kurosaki;Renji Abarai;Kenpachi Zaraki;Sidoh;Yoruichi
a_top|Portent des lunettes|Conan Edogawa;Shino Aburame;Kabuto;Tenya Iida;Uryû Ishida;Kento Nanami;Saiki Kusuo;Hange Zoë
a_top|Sont des démons (Demon Slayer)|Muzan Kibutsuji;Akaza;Nezuko;Rui;Doma;Kokushibo;Enmu;Daki;Gyutaro
a_top|Font partie de l'équipe 7|Naruto;Sasuke;Sakura Haruno;Kakashi;Sai;Yamato
a_top|Font partie de l'équipage du Chapeau de paille|Luffy;Zoro;Nami;Usopp;Sanji;Chopper;Nico Robin;Franky;Brook;Jinbe
a_top|Portent le « D. » dans leur nom|Luffy;Ace;Gol D. Roger;Barbe Noire;Monkey D. Garp;Monkey D. Dragon;Trafalgar Law;Rocks D. Xebec;Jaguar D. Saul;Portgas D. Rouge|La volonté du D.
a_top|Possèdent un Titan|Eren Jäger=Titan Assaillant;Reiner Braun=Titan Cuirassé;Bertolt Hoover=Titan Colossal;Annie Leonhart=Titan Féminin;Zeke Jäger=Titan Bestial;Armin Arlert=Titan Colossal;Pieck=Titan Charrette;Porco Galliard=Titan Mâchoire;Ymir{@Shingeki}=Titan Mâchoire
a_top|Font partie du Bataillon d'exploration|Eren Jäger;Mikasa Ackerman;Armin Arlert;Livaï;Erwin Smith;Hange Zoë;Jean Kirschtein;Connie Springer;Sasha Braus
a_top|Peuvent devenir Super Saiyan|Goku;Vegeta;Gohan;Trunks;Goten;Broly;Caulifla;Kale;Bardock
a_top|Ont déjà fusionné|Goku;Vegeta;Goten;Trunks;Piccolo=avec Nail et Kami;Caulifla;Kale;Zamasu;Goku Black
a_top|Élèves de la classe 1-A|Izuku Midoriya;Katsuki Bakugo;Shoto Todoroki;Ochaco Uraraka;Tenya Iida;Eijiro Kirishima;Tsuyu Asui;Momo Yaoyorozu;Denki Kaminari;Minoru Mineta
a_top|Sont des Empereurs (Yonko)|Shanks;Barbe Blanche;Big Mom;Kaido;Barbe Noire;Luffy;Buggy
a_top|Sont (ou ont été) amiraux de la Marine|Akainu;Aokiji;Kizaru;Fujitora;Ryokugyu;Sengoku=amiral en chef
a_top|Ont été Grands Corsaires|Mihawk;Crocodile;Doflamingo;Boa Hancock;Bartholomew Kuma;Jinbe;Gecko Moria;Trafalgar Law;Barbe Noire;Buggy
a_top|Grands méchants légendaires|Freezer;Madara;Aizen;Dio Brando;Muzan Kibutsuji;Sukuna;Barbe Noire;Meruem;Griffith;All For One
a_top|Sont mamans|Chi-Chi;Kushina Uzumaki;Inko Midoriya;Mitsuki Bakugo;Trisha Elric;Yor Forger;Kurenai Yuhi;Hinata
a_top|Sont papas|Goku;Vegeta;Minato;Naruto=de Boruto;Endeavor;Toji Fushiguro;Loid Forger;Van Hohenheim;Ging Freecss
a_top|Ont un frère ou une sœur jumeau|Maki Zenin=Mai;Muichiro Tokito=Yuichiro;Hikaru Hitachiin=Kaoru;Aqua Hoshino=Ruby;Rem (Re:Zero)=Ram;Mai Zenin=Maki
a_top|Ont les cheveux bicolores|Shoto Todoroki;Rengoku;Mitsuri Kanroji;Muichiro Tokito;Zenitsu;Shinobu Kocho
a_top|Ont les cheveux bleus|Rem (Re:Zero);Bulma;Rei Ayanami;Aqua (KonoSuba);Juvia Lockser;Grimmjow;Hinata;Franky
a_top|Ont les cheveux verts|Zoro;Izuku Midoriya;Tatsumaki;C.C.;Bartolomeo;Fubuki{@One Punch};Mitsuri Kanroji=les pointes
a_top|Sont blonds|Naruto;Zenitsu;Erwin Smith;All Might;Annie Leonhart;Armin Arlert;Minato;Edward Elric;Sanji
a_top|Ont les cheveux rouges|Shanks;Erza Scarlet;Gaara;Kushina Uzumaki;Eustass Kid;Eijiro Kirishima;Renji Abarai;Rias Gremory
a_top|Rêvent de devenir le numéro 1|Luffy=roi des pirates;Naruto=Hokage;Asta=Empereur-Mage;Izuku Midoriya=n°1 des héros;Sacha=Maître Pokémon;Zoro=meilleur épéiste du monde;Yoichi Isagi=meilleur buteur du monde;Hinata Shoyo=le petit géant
a_top|Sont morts en héros|⚠️ Spoiler Demon Slayer : Rengoku;⚠️ Spoiler Naruto : Jiraiya;⚠️ Spoiler One Piece : Ace;⚠️ Spoiler L'Attaque des Titans : Erwin Smith;⚠️ Spoiler Jujutsu Kaisen : Kento Nanami;⚠️ Spoiler Naruto : Neji;⚠️ Spoiler Dragon Ball : Goku=contre Raditz
a_sh|Ne savent pas nager|Luffy;Nico Robin;Chopper;Brook;Trafalgar Law;Ace;Barbe Noire;Doflamingo;Crocodile;Boa Hancock;Kaido;Marco;Buggy|Ils ont tous mangé un fruit du démon
a_sh|Ont un rire bizarre|Doflamingo=Fufufu;Barbe Noire=Zehahaha;Barbe Blanche=Gurarara;Kaido=Wororo;Big Mom=Mamamama;Freezer=Ohohoho;Gecko Moria=Kishishishi;Brook=Yohohoho;Luffy=Shishishi;Crocodile=Kuhahaha
a_sh|Ont commencé en méchants avant de devenir des alliés|Vegeta;Piccolo;Gaara;Nico Robin;Hiei;Kurama (Yu Yu Hakusho);Ikki;Hyunckel;C-18;Majin Buu=le gros Buu
a_sh|Ont tué un membre de leur famille|Itachi;Sasuke;Dio Brando;Rui;⚠️ Spoiler My Hero Academia : Tomura Shigaraki;⚠️ Spoiler Jujutsu Kaisen : Sukuna|Parents, grand frère, père adoptif, frère jumeau…
a_sh|Combattent avec des explosions|Bakugo;Deidara;Kira Yoshikage;Megumin;Mr. 5
a_sh|Sont devenus Hokage|Hashirama;Tobirama;Hiruzen;Minato;Tsunade;Kakashi;Naruto
a_sh|Font partie de l'Akatsuki|Itachi;Kisame;Deidara;Sasori;Hidan;Kakuzu;Pain;Konan;Obito (Tobi);Zetsu;Orochimaru=au début
a_sh|Sont des Piliers|Rengoku;Giyu Tomioka;Shinobu Kocho;Tengen Uzui;Mitsuri Kanroji;Muichiro Tokito;Gyomei Himejima;Sanemi Shinazugawa;Obanai Iguro
a_sh|Savent faire un Kamehameha|Goku;Gohan;Krilin;Tortue Géniale;Goten;Yamcha;Cell;Majin Buu
a_sh|Ont un Stand|Jotaro;Dio Brando;Giorno Giovanna;Josuke Higashikata;Polnareff;Kira Yoshikage;Jolyne Cujoh;Joseph Joestar;Bruno Bucciarati;Kakyoin
a_sh|Sont capitaines d'un équipage pirate|Luffy;Shanks;Barbe Blanche;Trafalgar Law;Eustass Kid;Buggy;Gol D. Roger;Barbe Noire;Big Mom;Kaido;Arlong;Don Krieg;Bartolomeo
a_sh|Ont un truc sur le front|Gaara=kanji « amour »;Tsunade=losange;Tenshinhan=3e œil;Neji=sceau;Hiei=Jagan;Sakura Haruno=losange (plus tard)
a_sh|Ont un bras pas comme les autres|Allen Walker=Innocence;Nûbê=main du démon;Edward Elric=automail;Guts=bras mécanique;Asta=bras du démon;Jet Black=bras mécanique
a_sh|Sont marionnettistes|Kankuro;Sasori;Chiyo;Doflamingo;Shirogane{@Karakuri}
a_sh|Vieux maîtres qui cachent une force monstrueuse|Tortue Géniale;Genkai;Bang;Netero;Happosai;Sakonji Urokodaki;Biscuit Krueger;Monkey D. Garp;Silver Rayleigh
a_sh|Ont un 3e œil|Tenshinhan;Hiei;Kokushibo;Sukuna|Le Jagan d'Hiei, les six yeux de Kokushibo, les quatre yeux de Sukuna
a_sh|Ont un Bankai|Ichigo Kurosaki;Byakuya Kuchiki;Renji Abarai;Toshiro Hitsugaya;Kenpachi Zaraki;Yamamoto Genryusai;Rukia Kuchiki;Mayuri Kurotsuchi;Soi Fon
a_sh|Capitaines du Gotei 13|Byakuya Kuchiki;Toshiro Hitsugaya;Kenpachi Zaraki;Mayuri Kurotsuchi;Retsu Unohana;Shunsui Kyoraku;Jushiro Ukitake;Soi Fon;Sajin Komamura;Yamamoto Genryusai
a_sh|Ont trahi le Gotei 13|Aizen;Gin Ichimaru;Kaname Tôsen
a_sh|Sont des Quincy|Uryû Ishida;Yhwach;Ryûken Ishida;Bambietta;Jugram Haschwalth;Askin Nakk Le Vaar;Quilge Opie
a_sh|Ont le Haki des rois|Luffy;Shanks;Kaido;Big Mom;Barbe Blanche;Boa Hancock;Zoro;Gol D. Roger;Silver Rayleigh;Yamato{@One Piece}
a_sh|Font partie de l'Armée révolutionnaire|Monkey D. Dragon;Sabo;Emporio Ivankov;Koala{@One Piece};Inazuma{@One Piece};Belo Betty;Bartholomew Kuma
a_sh|Ont le Mangekyô Sharingan|Itachi;Sasuke;Obito;Madara;Shisui;Kakashi;Izuna Uchiwa
a_sh|Font partie du clan Uchiwa|Sasuke;Itachi;Madara;Obito;Shisui;Izuna Uchiwa;Sarada;Fugaku Uchiwa
a_sh|Font partie du clan Hyûga|Neji;Hinata;Hiashi Hyûga;Hanabi Hyûga;Hizashi Hyûga
a_sh|Sont les Sannin légendaires|Jiraiya;Tsunade;Orochimaru
a_sh|Sont des Kage|Gaara=Kazekage;Raikage (A)=Raikage;Ônoki=Tsuchikage;Mei Terumi=Mizukage;Tsunade=Hokage;Kakashi=Hokage
a_sh|Sont des ninjas de Suna|Gaara;Temari;Kankuro;Chiyo;Baki{@Naruto};Rasa
a_sh|Épéistes de la Brume|Zabuza;Kisame;Suigetsu;Chojuro;Mangetsu Hozuki
a_sh|Ninjas médecins|Tsunade;Sakura Haruno;Kabuto;Shizune;Karin Uzumaki;Rin Nohara
a_sh|Savent faire un Rasengan|Naruto;Minato;Jiraiya;Konohamaru;Boruto
a_sh|Utilisent des invocations|Naruto=crapauds;Jiraiya=crapauds;Tsunade=limace;Orochimaru=serpents;Kakashi=chiens;Megumi Fushiguro=shikigamis;Pain
a_sh|Font partie des Lunes supérieures|Kokushibo;Doma;Akaza;Hantengu;Gyokko;Daki;Gyutaro;Nakime
a_sh|Étaient humains avant d'être démons|Nezuko;Akaza;Kokushibo;Doma;Daki;Rui;Kaigaku
a_sh|Utilisent le Souffle de l'eau|Tanjiro;Giyu Tomioka;Sakonji Urokodaki;Sabito;Makomo
a_sh|Exorcistes de grade spécial|Gojo Satoru;Yuta Okkotsu;Suguru Geto;Yuki Tsukumo
a_sh|Élèves de l'école de Tokyo (Jujutsu)|Yuji Itadori;Megumi Fushiguro;Nobara Kugisaki;Maki Zenin;Toge Inumaki;Panda{@Jujutsu};Yuta Okkotsu
a_sh|Élèves de l'école de Kyoto (Jujutsu)|Aoi Todo;Mai Zenin;Noritoshi Kamo;Momo Nishimiya;Mechamaru;Kasumi Miwa
a_sh|Sont des fléaux|Mahito;Jogo;Hanami;Dagon{@Jujutsu};Rika Orimoto
a_sh|Font partie du clan Zenin|Maki Zenin;Mai Zenin;Naoya Zenin;Toji Fushiguro;Megumi Fushiguro=par son père;Naobito Zenin
a_sh|Sont des JoJo|Jonathan Joestar;Joseph Joestar;Jotaro;Josuke Higashikata;Giorno Giovanna;Jolyne Cujoh;Johnny Joestar
a_sh|Ont un fruit du démon de type Logia|Ace;Aokiji;Kizaru;Akainu;Ener;Crocodile;Smoker;Barbe Noire;Caesar Clown;Sabo
a_sh|Se transforment en animal (Zoan)|Chopper;Kaido;Marco;Rob Lucci;Kaku;Jabra;X Drake;Yamato{@One Piece};Luffy=Nika
a_sh|Ont un fruit du démon mythique|Marco=phénix;Kaido=dragon;Luffy=Nika;Yamato{@One Piece}=loup divin;Sengoku=Bouddha
a_sh|Font partie de la Pire Génération|Luffy;Zoro;Trafalgar Law;Eustass Kid;Killer;Jewelry Bonney;Capone Bege;X Drake;Basil Hawkins;Scratchmen Apoo;Urouge;Barbe Noire
a_sh|Commandants de Barbe Blanche|Marco;Ace;Joz;Vista;Thatch;Izo
a_sh|Agents du CP9|Rob Lucci;Kaku;Jabra;Blueno;Kalifa;Fukuro;Kumadori
a_sh|Ont fait partie de l'équipage de Gol D. Roger|Gol D. Roger;Silver Rayleigh;Shanks;Buggy;Crocus;Scopper Gaban
a_sh|Sont des fourmis-chimères|Meruem;Neferpitou;Shaiapouf;Menthuthuyoupi
a_sh|Sont des Dragon Slayers|Natsu;Gajeel;Wendy Marvell;Laxus;Sting Eucliffe;Rogue Cheney
a_sh|Font partie de Fairy Tail|Natsu;Lucy Heartfilia;Gray Fullbuster;Erza Scarlet;Wendy Marvell;Happy;Gajeel;Juvia Lockser
a_sh|Sont les Sept Péchés capitaux|Meliodas;Ban{@Nanatsu};King{@Nanatsu};Diane{@Nanatsu};Gowther;Merlin{@Nanatsu};Escanor
a_sh|Font partie du Taureau noir|Asta;Yami Sukehiro;Noelle Silva;Magna Swing;Luck Voltia;Vanessa Enoteca;Finral Roulacase;Gauche Adlai;Charmy Pappitson;Zora Ideale
a_sh|Rivaux du héros|Vegeta;Sasuke;Bakugo;Seto Kaiba;Régis{@Pokémon}=rival de Sacha;Yuno{@Black Clover};Gray Fullbuster;Mark Landers{@Captain Tsubasa}
a_sh|Font partie de la Ligue des super-vilains|Tomura Shigaraki;Dabi;Himiko Toga;Twice;Mr. Compress;Spinner;Kurogiri;All For One
a_sh|Sont des héros pros|All Might;Endeavor;Hawks;Best Jeanist;Shota Aizawa;Mirko;Present Mic;Mt. Lady
a_sh|Héros de classe S|Tatsumaki;Bang;King{@One Punch};Genos;Atomic Samurai;Metal Bat;Child Emperor;Flashy Flash;Blast
a_sh|Sont des Saiyans|Goku;Vegeta;Broly;Raditz;Nappa;Bardock;Kale;Caulifla;Cabba
a_sh|Sont des Namek|Piccolo;Dende;Nail;Kami-sama{@Dragon Ball};Grand Chef{@Dragon Ball};Slug
a_sh|Sont des androïdes ou des créations du Dr Gero|C-16;C-17;C-18;C-19;C-20=le Dr Gero lui-même;Cell;C-21
a_sh|Divinités de Dragon Ball|Beerus;Whis;Zeno;Champa;Vados;Kaiô Shin;Dende=devenu Dieu
a_sh|Ont été tués par Freezer|Krilin;Vegeta;Bardock;Dende;Le roi Vegeta
a_sh|Se sont entraînés chez Maître Kaio|Goku;Yamcha;Tenshinhan;Chaozu;Piccolo
a_sh|Grandes gueules toujours en colère|Bakugo;Inosuke;Vegeta;Sanemi Shinazugawa;Grimmjow;Kuwabara
a_sh|Maîtrisent le vent|Temari;Yuno{@Black Clover};Sanemi Shinazugawa;Naruto=Rasenshuriken;Asuma
a_sh|Font partie de la famille Zoldyck|Killua;Illumi;Silva Zoldyck;Zeno Zoldyck;Milluki;Alluka;Kalluto;Kikyo Zoldyck
a_sh|Gardiens de la famille Vongola|Tsuna;Gokudera;Takeshi Yamamoto;Kyoya Hibari;Mukuro Rokudo;Lambo;Ryohei Sasagawa
a_sh|Exorcistes de la Congrégation de l'Ombre|Allen Walker;Lenalee Lee;Yu Kanda;Lavi{@D.Gray};Komui Lee
a_sh|Élèves de Shibusen|Maka Albarn;Soul Eater Evans;Black Star;Tsubaki Nakatsukasa;Death the Kid;Crona
a_old|Sont des chevaliers d'or|Mû;Aldébaran;Saga;Masque de Mort;Aiolia;Shaka;Dohko;Milo;Aiolos;Shura;Camus;Aphrodite{@Saint Seiya}
a_old|Sont des chevaliers de bronze|Seiya;Shiryu;Hyoga;Shun;Ikki;Jabu
a_old|Se transforment au contact de l'eau froide|Ranma=en fille;Ryoga Hibiki=en cochon;Genma Saotome=en panda;Shampoo=en chat;Mousse{@Ranma}=en canard
a_old|Sont les frères de Kenshiro|Raoh;Toki{@Hokuto};Jagi
a_old|Font partie de l'équipe Urameshi|Yusuke Urameshi;Kuwabara;Kurama (Yu Yu Hakusho);Hiei;Genkai
a_old|Maîtrisent le Hamon|Jonathan Joestar;Joseph Joestar;Will A. Zeppeli;Caesar Zeppeli;Lisa Lisa;Straizo
a_old|Font partie de la Brigade fantôme|Chrollo;Feitan;Phinks;Nobunaga{@Hunter};Machi;Shizuku{@Hunter};Hisoka;Uvogin;Franklin{@Hunter};Pakunoda;Kortopi;Bonolenov
a_old|Ont passé l'examen de Hunter avec Gon|Killua;Kurapika;Leorio;Hisoka;Hanzo{@Hunter};Tonpa;Illumi
a_old|Ont une prime sur leur tête|Vash the Stampede;Luffy;Zoro;Ace;Lupin III;Nico Robin=79 millions… à 8 ans
a_old|Sont des samouraïs vagabonds|Kenshin Himura;Mugen;Jin (Samurai Champloo);Gintoki;Miyamoto Musashi (Vagabond)
a_old|Sont des héros de Dragon Quest : Daï|Daï;Popp;Maam;Avan;Hyunckel;Léona{@Dai}
a_old|Sont des Espada|Grimmjow;Ulquiorra;Starrk;Barragan;Nnoitra;Szayelaporro;Yammy;Aaroniero;Zommari
a_old|Créés par Rumiko Takahashi|Ranma;Inuyasha;Lamu;Kyoko Otonashi;Rinne Rokudo
a_old|Créés par Leiji Matsumoto|Albator;Emeraldas;Maetel;Tetsuro Hoshino;Tochiro Oyama
a_old|Créés par Osamu Tezuka|Astro le petit robot{@Astro Boy,=Atom};Black Jack{@Black Jack};Le Roi Léo{@Jungle Taitei,=Leo};Princesse Saphir{@Ribbon no Kishi,=Sapphire};Pinoko
a_old|Créés par Go Nagai|Devilman{@Devilman,=Akira Fudou};Actarus{@Grendizer,=Duke Fleed}=pilote de Goldorak;Koji Kabuto=pilote de Mazinger Z;Cutie Honey{@Cutey Honey,=Honey Kisaragi}
a_old|Passaient au Club Dorothée|Nicky Larson{@City Hunter,=Ryou Saeba};Kenshiro;Seiya;Sangoku{@Dragon Ball,=Goku};Ranma;Sailor Moon;Yusuke Urameshi
a_old|Héros des films Ghibli|Chihiro{@Sen to Chihiro};Totoro;Kiki{@Majo no Takkyuubin};San (Princesse Mononoké){@Mononoke,=San};Nausicaä;Sophie (Le Château ambulant){@Howl,=Sophie Hatter};Ponyo;Porco Rosso{@Kurenai no Buta,=Porco Rosso}
a_old|Héros de Yu-Gi-Oh!|Yugi Muto;Joey Wheeler{@Yu-Gi-Oh,=Katsuya Jonouchi};Seto Kaiba;Tristan Taylor{@Yu-Gi-Oh,=Hiroto Honda};Téa Gardner{@Yu-Gi-Oh,=Anzu Mazaki};Bakura{@Yu-Gi-Oh};Marik{@Yu-Gi-Oh}
a_old|Sont des chamans|Yoh Asakura;Ren Tao;Horohoro;Ryu{@Shaman King};Faust VIII;Hao{@Shaman King}
a_old|Font partie du Shinsengumi (Gintama)|Toshiro Hijikata{@Gintama};Sogo Okita;Isao Kondo;Sagaru Yamazaki
a_old|Bossent chez Yorozuya Gin-chan|Gintoki;Shinpachi Shimura;Kagura{@Gintama};Sadaharu
a_old|Sont des homoncules|Lust{@Fullmetal};Gluttony{@Fullmetal};Envy{@Fullmetal};Greed{@Fullmetal};Sloth{@Fullmetal};Wrath{@Fullmetal};Pride{@Fullmetal}
a_old|Sont alchimistes d'État|Edward Elric;Roy Mustang;Alex Louis Armstrong;Solf J. Kimblee;Shou Tucker;Basque Grand
a_old|Cherchent les fragments de la Perle de Shikon|Inuyasha;Kagome;Miroku;Sango;Shippo;Naraku;Kikyo{@Inuyasha}
a_old|Sont des Digisauveurs|Tai{@Digimon,=Taichi Yagami};Matt{@Digimon,=Yamato Ishida};Sora{@Digimon,=Sora Takenouchi};Izzy{@Digimon,=Koushirou Izumi};Joe{@Digimon,=Jou Kido};Mimi{@Digimon,=Mimi Tachikawa};T.K.{@Digimon,=Takeru Takaishi};Kari{@Digimon,=Hikari Yagami}
a_old|Sont des Digimon|Agumon{@Digimon};Gabumon{@Digimon};Biyomon{@Digimon,=Piyomon};Tentomon{@Digimon};Gomamon{@Digimon};Palmon{@Digimon};Patamon{@Digimon};Gatomon{@Digimon,=Tailmon}
a_old|Bladers de Beyblade|Tyson{@Beyblade,=Takao Kinomiya};Kai{@Beyblade,=Kai Hiwatari};Ray{@Beyblade,=Rei Kon};Max{@Beyblade,=Max Mizuhara}
a_old|Combattent pour le royaume de Qin (Kingdom)|Shin{@Kingdom};Ei Sei{@Kingdom};Ouki{@Kingdom};Kyou Kai{@Kingdom};Ten{@Kingdom,=Ten};Mou Ten{@Kingdom}
a_old|Combattants de Baki|Baki Hanma;Yujiro Hanma;Doppo Orochi;Jack Hanma;Retsu Kaioh;Kaoru Hanayama
a_old|Ont grandi à Grace Field|Emma{@Promised Neverland};Norman{@Promised Neverland};Ray{@Promised Neverland};Don{@Promised Neverland};Gilda{@Promised Neverland};Phil{@Promised Neverland};Isabella{@Promised Neverland}
a_old|Pilotent un Eva|Shinji Ikari;Asuka Langley;Rei Ayanami;Toji Suzuhara;Mari Makinami;Kaworu Nagisa
a_old|Personnages de Kenshin le vagabond|Kenshin Himura;Kaoru Kamiya;Sanosuke Sagara;Hajime Saito{@Rurouni};Makoto Shishio;Aoshi Shinomori
a_old|Pilotes de la saga Gundam|Amuro Ray;Char Aznable;Heero Yuy;Kira Yamato;Setsuna F. Seiei;Banagher Links;Suletta Mercury
a_dark|Sont des vampires|Dio Brando;Alucard;Seras Victoria;Krul Tepes;Mikaela Hyakuya;Shinobu Oshino;Kaname Kuran
a_dark|Grands manipulateurs|Light Yagami;Aizen;Lelouch;Johan Liebert;Makima;Gendo Ikari;Isabella{@Promised Neverland};Kenjaku
a_dark|Font partie de la Troupe du Faucon|Griffith;Guts;Casca;Judeau;Pippin{@Berserk};Corkus;Rickert
a_dark|Pilotent des robots géants|Shinji Ikari;Asuka Langley;Amuro Ray;Simon{@Gurren};Kamina;Suzaku Kururugi;Heero Yuy;Kira Yamato;Rei Ayanami
a_dark|Se retrouvent dans un autre monde|Rimuru;Rudeus Greyrat;Kazuma Satou;Ainz Ooal Gown;Subaru Natsuki;Naofumi;Kirito;Tanya Degurechaff;Sora (No Game No Life);Hajime Nagumo|Isekai : réincarnés, invoqués ou coincés dans un jeu
a_dark|Peuvent remonter le temps|Okabe Rintaro=SMS dans le passé;Subaru Natsuki=retour par la mort;Takemichi Hanagaki=poignée de main;Trunks=machine à remonter le temps;Homura Akemi=bouclier
a_dark|Ont été réincarnés|Rimuru=en slime;Rudeus Greyrat;Aqua Hoshino;Ruby Hoshino;Anos Voldigoad;Tanya Degurechaff
a_dark|Sont des goules|Ken Kaneki;Touka Kirishima;Rize Kamishiro;Shu Tsukiyama;Hinami Fueguchi;Ayato Kirishima
a_dark|Tueurs psychopathes|Johan Liebert;Kira Yoshikage;Light Yagami;Shogo Makishima;Hisoka;Yuno Gasai
a_dark|Ont touché un Death Note|Light Yagami;Misa Amane;Ryuk;Rem (Death Note);Kyosuke Higuchi;Teru Mikami;Kiyomi Takada
a_dark|Voyagent à bord du Bebop|Spike Spiegel;Jet Black;Faye Valentine;Ed{@Cowboy Bebop};Ein{@Cowboy Bebop}
a_dark|Ont perdu la mémoire|Ken Kaneki=devient Haise Sasaki;Faye Valentine;Goku=coup sur la tête bébé;Rem (Re:Zero)=mangée par un archevêque
a_dark|Ont passé un pacte|Ciel Phantomhive=avec Sebastian;Lelouch=avec C.C.;Homura Akemi=avec Kyubey;Sayaka Miki=avec Kyubey;Asta=avec Liebe;Griffith=avec la God Hand
a_dark|Ont des oreilles d'animal|Inuyasha;Holo;Raphtalia;Felix Argyle;Beerus
a_fact|Leur nom vient d'un légume|Vegeta=vegetable;Kakarot=carotte;Raditz=radis;Nappa=chou nappa;Broly=brocoli;Bardock=bardane;Kale=chou kale;Caulifla=chou-fleur;Cabba=chou (cabbage)|Les Saiyans portent tous des noms de légumes
a_fact|Leur nom vient d'un sous-vêtement|Bulma=bloomer;Trunks=caleçon;Bra=soutien-gorge;Docteur Brief=slip (briefs)
a_fact|Leur nom vient du froid|Freezer=congélateur;Cooler=glacière;King Cold=froid;Chilled;Frost{@Dragon Ball}
a_fact|Leur nom vient d'un instrument de musique|Piccolo;Tambourine;Cymbal{@Dragon Ball};Drum{@Dragon Ball}|La famille du Démon Piccolo
a_fact|Leur nom vient de la nourriture|Gohan=riz cuit;Pan=pain;Yamcha=yum cha (thé et dim sum);Chaozu=ravioli chinois;Tenshinhan=plat sino-japonais;Oolong=thé oolong;Puar=thé pu-erh
a_fact|Leur nom vient de produits laitiers|Ginyu;Recoome;Burter;Jeice;Guldo|Le commando Ginyu : lait, crème, beurre, fromage, yaourt
a_fact|Leur nom vient du rock|Killer Queen;King Crimson;Sticky Fingers;Purple Haze;Aerosmith;Whitesnake|Les Stands de JoJo portent des noms de chansons et de groupes
a_fact|Leur nom vient de vrais pirates|Marshall D. Teach=Edward Teach;Eustass Kid=William Kidd;Jewelry Bonney=Anne Bonny;X Drake=Francis Drake;Basil Hawkins=John Hawkins;Bartholomew Kuma=Bartholomew Roberts
a_fact|Inspirés d'acteurs japonais|Kizaru=Kunie Tanaka;Aokiji=Yûsaku Matsuda;Akainu=Bunta Sugawara;Fujitora=Shintarô Katsu (Zatoichi);Ryokugyu=Kin'ya Kitaôji
a_fact|Inspirés de vrais samouraïs|Kenshin Himura=Kawakami Gensai;Sogo Okita=Okita Sôji;Toshiro Hijikata{@Gintama}=Hijikata Toshizô;Isao Kondo=Kondô Isami;Kotaro Katsura=Katsura Kogorô;Tatsuma Sakamoto=Sakamoto Ryôma
a_fact|Fans de sucreries|L;Gojo Satoru;Gintoki;Killua;Murasakibara;Beerus|Bonbons, mochis, lait-fraise, Chocorobot, chips, pudding
a_fact|Doublés en japonais par Masako Nozawa|Goku;Gohan;Goten;Bardock;Turles;Goku Black
a_fact|Doublés en japonais par Mamoru Miyano|Light Yagami;Okabe Rintaro;Tamaki Suoh;Doma;Osamu Dazai;Setsuna F. Seiei;Ling Yao
a_fact|Doublés en japonais par Hiroshi Kamiya|Livaï;Trafalgar Law;Seijuro Akashi;Koyomi Araragi;Izaya Orihara
a_fact|Doublés en japonais par Yuichi Nakamura|Gojo Satoru;Gray Fullbuster;Bruno Bucciarati;Tomoya Okazaki;Hawks
a_fact|Doublés en japonais par Kana Hanazawa|Mitsuri Kanroji;Rize Kamishiro;Kosaki Onodera;Mayuri Shiina;Kanade Tachibana
a_fact|Doublés en japonais par Rie Kugimiya|Alphonse Elric;Happy;Shana;Kagura{@Gintama};Taiga Aisaka
a_fact|Dessinés par Akira Toriyama|Goku;Arale;Senbei Norimaki;Beelzebub{@Sand Land};Jaco{@Jaco};Crono{@Chrono Trigger,=Crono}
a_fact|Créés par Yoshihiro Togashi|Gon;Killua;Kurapika;Yusuke Urameshi;Hiei
a_fact|Créés par Tatsuki Fujimoto|Denji;Makima;Power;Agni{@Fire Punch};Fujino{@Look Back,=Fujino}
a_fact|Leur prénom a été changé en VF|Sangoku{@Dragon Ball,=Goku}=Goku;Nicky Larson{@City Hunter,=Ryou Saeba}=Ryo Saeba;Olivier Atton{@Captain Tsubasa,=Tsubasa Oozora}=Tsubasa;Bunny{@Sailor Moon,=Usagi Tsukino}=Usagi;Sacha=Satoshi;Régis{@Pokémon}=Shigeru;Ondine{@Pokémon,=Kasumi}=Kasumi;Pierre{@Pokémon,=Takeshi}=Takeshi;Benji Price{@Captain Tsubasa,=Genzou Wakabayashi}=Genzo
a_new|Chasseurs de rang S (Solo Leveling)|Sung Jinwoo;Cha Hae-In;Choi Jong-In;Go Gun-Hee;Baek Yoonho;Thomas Andre;Lennart Niermann
a_new|Ombres de Sung Jinwoo|Igris;Beru;Iron{@Solo Leveling};Tank{@Solo Leveling};Tusk{@Solo Leveling};Bellion;Kaisel
a_new|Font partie du groupe d'Himmel|Frieren;Himmel;Heiter;Eisen
a_new|Sont des mages (Frieren)|Frieren;Fern;Flamme{@Frieren};Serie{@Frieren};Denken;Übel;Lawine;Kanne
a_new|Démons qui affrontent Frieren|Aura{@Frieren};Qual{@Frieren};Lügner;Linie;Macht{@Frieren}
a_new|Combattent yôkai et aliens (Dandadan)|Okarun;Momo Ayase;Turbo Granny;Aira Shiratori;Jiji{@Dandadan};Seiko Ayase
a_new|Forment la famille Forger|Loid Forger;Yor Forger;Anya Forger;Bond Forger
a_new|Brillent dans le showbiz (Oshi no Ko)|Ai Hoshino;Aqua Hoshino;Ruby Hoshino;Kana Arima;Akane Kurokawa;MEM-cho
a_new|Membres des Forces de défense (Kaiju n°8)|Kafka Hibino;Kikoru Shinomiya;Mina Ashiro;Reno Ichikawa;Soshiro Hoshina
a_new|Bossent à la supérette de Sakamoto|Taro Sakamoto;Shin Asakura;Lu Shaotang;Heisuke Mashimo
a_new|Amis de Mash (Mashle)|Mash Burnedead;Lance Crown;Finn Ames;Dot Barrett;Lemon Irvine
a_new|Membres du Tokyo Manji Gang|Mikey{@Tokyo Revengers};Draken;Takemichi Hanagaki;Keisuke Baji;Chifuyu Matsuno;Takashi Mitsuya;Kazutora Hanemiya
a_new|Bossent pour la Sécurité publique (Chainsaw Man)|Aki Hayakawa;Power;Denji;Himeno{@Chainsaw};Kobeni;Kishibe;Makima
a_new|Sont des démons ou des hybrides (Chainsaw Man)|Denji;Power;Pochita;Makima;Reze;Beam{@Chainsaw};Angel Devil
a_new|Membres du Kessoku Band|Hitori Gotoh;Nijika Ijichi;Ryo Yamada;Ikuyo Kita
a_new|Bossent chez Esprits & Co (Mob Psycho)|Mob{@Mob Psycho,=Shigeo Kageyama};Reigen Arataka;Dimple;Katsuya Serizawa
a_new|Vivent au manoir Roswaal (Re:Zero)|Subaru Natsuki;Emilia{@Re:Zero};Rem (Re:Zero);Ram{@Re:Zero};Beatrice{@Re:Zero};Puck{@Re:Zero};Roswaal
a_new|Le groupe de Kazuma (KonoSuba)|Kazuma Satou;Aqua (KonoSuba);Megumin;Darkness{@KonoSuba}
a_new|Alliés de Rimuru|Rimuru;Benimaru;Shion{@Tensei Shitara};Shuna;Milim Nava;Veldora;Diablo{@Tensei Shitara}
a_new|Servent Ainz Ooal Gown|Albedo{@Overlord};Shalltear;Demiurge{@Overlord};Cocytus;Aura Bella Fiora;Mare Bello Fiore;Sebas Tian
a_spo|Jouent à Karasuno (Haikyu)|Shoyo Hinata;Tobio Kageyama;Daichi Sawamura;Koshi Sugawara;Asahi Azumane;Yu Nishinoya;Ryunosuke Tanaka;Kei Tsukishima;Tadashi Yamaguchi
a_spo|Capitaines dans Haikyu|Tooru Oikawa;Tetsuro Kuroo;Kotaro Bokuto;Wakatoshi Ushijima;Daichi Sawamura
a_spo|La Génération des miracles (Kuroko)|Tetsuya Kuroko;Ryota Kise;Shintaro Midorima;Daiki Aomine;Atsushi Murasakibara;Seijuro Akashi
a_spo|Jouent à Seirin (Kuroko)|Tetsuya Kuroko;Taiga Kagami;Junpei Hyuga;Teppei Kiyoshi;Riko Aida
a_spo|Jouent dans Olive et Tom|Olivier Atton{@Captain Tsubasa,=Tsubasa Oozora};Tom Baker{@Captain Tsubasa,=Tarou Misaki};Benji Price{@Captain Tsubasa,=Genzou Wakabayashi};Mark Landers{@Captain Tsubasa,=Kojirou Hyuuga};Bruce Harper{@Captain Tsubasa,=Ryou Ishizaki};Julian Ross{@Captain Tsubasa,=Jun Misugi}
a_spo|Jouent à Shohoku (Slam Dunk)|Hanamichi Sakuragi;Kaede Rukawa;Takenori Akagi;Ryota Miyagi;Hisashi Mitsui
a_spo|Joueurs de Blue Lock|Yoichi Isagi;Meguru Bachira;Rensuke Kunigami;Hyoma Chigiri;Seishiro Nagi;Reo Mikage;Rin Itoshi;Shoei Baro
a_spo|Jouent chez les Devil Bats (Eyeshield 21)|Sena Kobayakawa;Yoichi Hiruma;Ryokan Kurita;Taro Raimon
a_spo|Jouent à Raimon (Inazuma Eleven)|Mark Evans{@Inazuma,=Mamoru Endou};Axel Blaze{@Inazuma,=Shuuya Gouenji};Jude Sharp{@Inazuma,=Yuuto Kidou};Shawn Froste{@Inazuma,=Shirou Fubuki};Nathan Swift{@Inazuma,=Ichirouta Kazemaru};Jack Wallside{@Inazuma,=Heigorou Kabeyama};Kevin Dragonfly{@Inazuma,=Ryuugo Someoka};Bobby Shearer{@Inazuma,=Asuka Domon}
f_ani|Gros pervers|Jiraiya;Sanji;Brook;Tortue Géniale;Minoru Mineta;Happosai;Nicky Larson{@City Hunter,=Ryou Saeba};Kakashi=toujours le nez dans Icha Icha;Issei Hyodo
f_ani|Gros racistes|Suguru Geto;Arlong;Hody Jones;Charlos;Zamasu;Jogo|Ils méprisent tous une espèce ou une catégorie de gens (les « singes », les humains, les mortels…)
f_ani|Mythos professionnels|Usopp;Mister Satan;Reigen Arataka;Buggy;Gen Asagiri
f_ani|Flemmards légendaires|Shikamaru;Gintoki;Aokiji;Saitama;Zoro;Shunsui Kyoraku;Kakashi
f_ani|Fument comme des pompiers|Sanji;Smoker;Asuma;Spike Spiegel;Jigen;Crocodile;Toshiro Hijikata{@Gintama};Yami Sukehiro
f_ani|Des estomacs sur pattes|Luffy;Goku;Sasha Braus;Chôji;Natsu;Toriko;Majin Buu
f_ani|Pleurent pour un rien|Zenitsu;Izuku Midoriya;Usopp;Minoru Mineta;Chopper
f_ani|Coupes de cheveux qui défient la gravité|Yugi Muto;Goku;Vegeta;Gon;Josuke Higashikata;Kamina;Kakashi
f_ani|Deux neurones (et encore)|Luffy;Goku;Naruto;Inosuke;Asta;Natsu;Denji
f_ani|Red flags ambulants|Hisoka;Toji Fushiguro;Light Yagami;Griffith;Dio Brando;Mahito;Makima;Yuno Gasai;Aizen
f_ani|Entraînés par un vieux pervers|Naruto;Goku;Krilin;Minato;Ranma;Nagato|Jiraiya, Tortue Géniale et Happosai
f_ani|Perdus sans GPS|Zoro;Ryoga Hibiki;Kenpachi Zaraki|Ils n'ont aucun sens de l'orientation
f_ani|Se font frapper par une fille toutes les 5 minutes|Naruto;Ranma;Luffy;Yusuke Urameshi;Ataru Moroboshi;Nicky Larson{@City Hunter,=Ryou Saeba}
f_ani|Simps de compétition|Sanji;Zenitsu;Minoru Mineta;Jiraiya;Brook
f_ani|Accros aux jeux d'argent|Tsunade;Kaiji Itou;Yumeko Jabami;Kinji Hakari;Kazuma Satou
f_ani|Obsédés par l'argent|Nami;Kakuzu;Leorio;Reigen Arataka
f_ani|Font peur même quand ils sourient|Gin Ichimaru;Retsu Unohana;Shinobu Kocho;Doma;Hisoka;Izaya Orihara
f_ani|Ont plus de 1000 ans|Frieren;Sukuna;Muzan Kibutsuji;Kaguya Ôtsutsuki;Beerus
f_ani|Ont l'air jeunes mais sont très vieux|Biscuit Krueger;Shinobu Oshino;Frieren;Mavis Vermilion;Tsunade
f_ani|Parlent toujours beaucoup trop fort|Asta;Zenitsu;Maito Gai;Rengoku;Naruto;Bakugo;Inosuke
f_ani|Ont une coupe au bol|Rock Lee;Maito Gai;Mob{@Mob Psycho,=Shigeo Kageyama}
f_ani|Ont les sourcils les plus célèbres|Rock Lee;Maito Gai;Sanji;Tenya Iida
f_gen|Gros radins|Picsou;Harpagon;M. Krabs;Ebenezer Scrooge;Mr Burns;Oncle Picsou{=Balthazar Picsou}
f_gen|Ne portent pas de pantalon|Winnie l'ourson;Donald Duck;Franky;Tarzan;Mowgli;Porky Pig
f_gen|Gros menteurs|Pinocchio;Baron de Münchhausen;Usopp;Mister Satan;Saul Goodman
f_gen|Ont un très grand nez|Pinocchio;Cyrano de Bergerac;Usopp;Carlo Tentacule;Gérard Depardieu=dans Cyrano
f_gen|Célèbres pour leur moustache|Mario;Hercule Poirot;Salvador Dalí;Charlie Chaplin;Freddie Mercury;Monsieur Monopoly;Astérix;Ned Flanders;Tom Selleck
f_gen|Grands maladroits|Mr Bean;Gaston Lagaffe;Jar Jar Binks;L'inspecteur Clouseau;Dingo;Pierre Richard
f_gen|Gros flemmards|Garfield;Homer Simpson;Ronflex{pk:143};Sid (L'Âge de glace);Shikamaru{@}
f_gen|Ont toujours faim|Obélix;Homer Simpson;Garfield;Macaron (1, rue Sésame){=Cookie Monster};Sammy (Scooby-Doo){=Shaggy Rogers};Ronflex{pk:143}
f_gen|Sont des clowns|Le Joker;Grippe-Sou (Ça);Krusty;Ronald McDonald;Buggy le Clown{@One Piece,=Buggy}
f_gen|Sont jaunes|Pikachu{pk:25};Bob l'éponge;Homer Simpson;Les Minions;Titi;Bumblebee
f_gen|Sont verts|Piccolo{@};Shrek;Hulk;Yoda;Kermit la grenouille;Le Grinch;Bulbizarre{pk:1}
f_gen|Red flags de séries|Joe Goldberg;Ross Geller;Christian Grey;Edward Cullen;Chuck Bass;Tony Soprano
f_gen|Chauves et fiers de l'être|Saitama{@};Krilin{@};Aang;Zinédine Zidane;Walter White;Dwayne Johnson;Vin Diesel;Jason Statham;Mr Propre;Charles Xavier;Lex Luthor;Voldemort
f_gen|Sont sortis avec Taylor Swift|Travis Kelce=fiancés en 2025;Harry Styles;Joe Jonas;Taylor Lautner;Calvin Harris;Tom Hiddleston;Jake Gyllenhaal;Joe Alwyn;Matty Healy
f_gen|Sont sortis avec Kim Kardashian|Kanye West;Pete Davidson;Kris Humphries;Ray J;Reggie Bush
f_gen|Ne disent (presque) que leur nom|Groot;Pikachu{pk:25};Hodor;Rondoudou{pk:39};Bulbizarre{pk:1}
f_gen|Passent leur vie à dormir|Ronflex{pk:143};Garfield;Dormeur (Blanche-Neige){=Dormeur sept nains};La Belle au bois dormant;Nobita{@Doraemon};Rip Van Winkle
f_gen|Arnaqueurs de génie|Saul Goodman;Frank Abagnale;Jordan Belfort;Bernie Madoff;Arsène Lupin;Danny Ocean
f_gen|Coupes de cheveux iconiques|Marge Simpson;Tahiti Bob;Cruella;Donald Trump;Boris Johnson;Kim Jong-un;Albert Einstein;Elvis Presley
f_gen|Ne lâchent jamais la bouteille|Capitaine Haddock;Homer Simpson;Barney Gumble;Jack Sparrow=rhum;Tyrion Lannister;Bender;Tsunade{@}=saké
f_gen|Pas des lumières|Patrick l'étoile de mer;Homer Simpson;Joey Tribbiani;Dingo;Michael Scott;Peter Griffin
f_gen|Toujours en colère|Donald Duck;Grincheux;Capitaine Haddock;Gordon Ramsay;Colère (Vice-Versa){=Colère Vice-Versa};Hulk;Vegeta{@}
f_gen|Grands narcissiques|Gilderoy Lockhart;Gaston (La Belle et la Bête);Johnny Bravo;Cavendish{@One Piece};Yuga Aoyama{@};Narcisse
m_mix|Inspirés de Bruce Lee|Rock Lee{@};Kenshiro{@};Fei Long;Marshall Law;Spike Spiegel{@};Liu Kang
m_mix|Sont aveugles|Kaname Tôsen{@};Fujitora{@};Toph Beifong;Daredevil;Zatoichi;Gyomei Himejima{@};Chirrut Îmwe
m_mix|Tueurs à gages|Killua{@};Yor Forger{@};Toji Fushiguro{@};Taro Sakamoto{@};Agent 47;John Wick;Léon (Jean Reno){=Léon film 1994};Hitman Reborn{@Reborn,=Reborn}
m_mix|Sont des espions|James Bond;Ethan Hunt;OSS 117;Black Widow;Jason Bourne;Loid Forger{@};Sydney Bristow
m_mix|Sont profs|Walter White;Severus Rogue;Koro-sensei{@};Eikichi Onizuka{@};Kakashi{@};All Might{@};Albus Dumbledore;Shota Aizawa{@};Gojo Satoru{@}
m_mix|Sont médecins|Dr House;Meredith Grey;Chopper{@};Kenzo Tenma{@};Docteur Strange;Black Jack{@Black Jack};Tsunade{@};Victor Frankenstein
m_mix|Voyagent dans le temps|Marty McFly;Le Docteur (Doctor Who){=Doctor Who Docteur};Trunks{@};Takemichi Hanagaki{@};Okabe Rintaro{@};Terminator;Hermione Granger=retourneur de temps
m_mix|Ne viennent pas de la Terre|Superman;Goku{@};E.T.;Stitch;Piccolo{@};Groot;Vegeta{@};Freezer{@};Thanos;Alf
m_mix|Sont des chats|Garfield;Tom (Tom et Jerry){=Tom Tom and Jerry};Le Chat Potté;Grosminet;Doraemon{@};Luna (Sailor Moon){@Sailor Moon,=Luna};Happy (Fairy Tail){@Fairy Tail,=Happy};Miaouss{pk:52};Le Chat du Cheshire;Jiji{@Majo no Takkyuubin}
m_mix|Sont roses (ou ont les cheveux roses)|Sakura Haruno{@};Natsu{@};Zero Two{@};Majin Buu{@};Kirby;Patrick l'étoile de mer;La Panthère rose;Peppa Pig;Mitsuri Kanroji{@};Rondoudou{pk:39}
m_mix|S'étirent comme un élastique|Luffy{@};Hisoka{@};Mr Fantastique;Elastigirl;Jake (Adventure Time){=Jake the Dog};Plastic Man
m_mix|Borgnes ou cache-œil|Zoro{@};Kenpachi Zaraki{@};Nick Fury;Danzo{@};Odin;Big Boss;Snake Plissken;Albator{@};Fol Œil Maugrey{=Alastor Maugrey};Leela (Futurama){=Turanga Leela}
m_mix|Combattent avec des cartes|Hisoka{@};Yugi Muto{@};Seto Kaiba{@};Sakura (Cardcaptor){@Cardcaptor,=Sakura Kinomoto};Gambit;Twisted Fate
m_mix|Ont un lien avec le renard|Naruto{@};Kurama (Yu Yu Hakusho){@};Shippo{@};Ahri;Tails;Nick Wilde (Zootopie){=Nick Wilde}
m_mix|Ont trahi les leurs|Griffith{@};Aizen{@};Reiner Braun{@};Judas;Brutus;Kabuto{@};Peter Pettigrow;Saroumane
m_mix|Chasseurs de primes|Spike Spiegel{@};Jet Black{@};Faye Valentine{@};Boba Fett;The Mandalorian;Zoro{@}=« chasseur de pirates » avant Luffy;Django
m_mix|Ont un double maléfique|Goku{@}=Goku Black;Mario=Wario;Link=Dark Link;Superman=Bizarro;Spider-Man=Venom;Naruto{@}=Naruto des ténèbres
m_mix|Contrôlent le sable|Gaara{@};Crocodile{@};Rasa{@};Sandman;Imhotep (La Momie){=Imhotep La Momie}
m_mix|Ont perdu leur mère|Edward Elric{@};Eren Jäger{@};Tanjiro{@};Rengoku{@};Bambi;Nemo;Harry Potter;Bruce Wayne
m_mix|Leur père est absent ou terrible|Gon{@}=Ging;Luffy{@}=Dragon;Shoto Todoroki{@}=Endeavor;Megumi Fushiguro{@}=Toji;Luke Skywalker=Dark Vador
m_mix|Sont gardiens de but|Mark Evans{@Inazuma,=Mamoru Endou};Benji Price{@Captain Tsubasa,=Genzou Wakabayashi};Gianluigi Buffon;Manuel Neuer;Hugo Lloris;Fabien Barthez;Thibaut Courtois;Lev Yachine
m_mix|Portent une casquette rouge|Mario;Sacha{@};Diddy Kong;Ness;Red (Pokémon){=Red Pokémon}
m_mix|Ont dormi (ou été figés) très longtemps|La Belle au bois dormant;Captain America;Fry (Futurama){=Philip J. Fry};Aang;Rick Grimes;Han Solo
m_mix|Sont morts puis revenus|Jon Snow;Gandalf;Spock;Superman;Goku{@};Kenny McCormick;Buffy Summers;Jean Grey
m_mix|Sont allés en prison|Jean Valjean;Edmond Dantès;Michael Scofield;Nelson Mandela;Andy Dufresne;Jotaro{@}=il s'y enferme lui-même;Luffy{@}=Impel Down;Sirius Black;Hannibal Lecter
m_mix|Sont reines|Cléopâtre;Élisabeth II;Marie-Antoinette;Elsa;Boa Hancock{@};Néfertiti;Reine Victoria;Daenerys Targaryen
m_mix|Sont des ninjas|Naruto{@};Kakashi{@};Leonardo (Tortues Ninja){=Leonardo Teenage Mutant Ninja Turtles};Ryu Hayabusa;Scorpion (Mortal Kombat){=Scorpion Mortal Kombat};Sub-Zero;Hattori Hanzô;Amphinobi{pk:658}
m_mix|Sont des samouraïs|Kenshin Himura{@};Samouraï Jack;Miyamoto Musashi;Jin (Samurai Champloo){@};Yasuke;Nathan Algren (Le Dernier Samouraï){=Le Dernier Samouraï film}
m_mix|Sont pirates|Jack Sparrow;Barbe Noire (Edward Teach){=Edward Teach};Luffy{@};Capitaine Crochet;Long John Silver;Albator{@};Barbe Rousse
m_mix|Sont sorciers ou magiciens|Harry Potter;Gandalf;Merlin l'Enchanteur;Docteur Strange;Frieren{@};Megumin{@};Natsu{@};Mickey (Fantasia){=Mickey apprenti sorcier}
m_mix|Contrôlent la glace|Elsa;Sub-Zero;Iceberg (X-Men){=Iceman Marvel};Mr Freeze;Aokiji{@};Shoto Todoroki{@};Gray Fullbuster{@};Frozone
m_mix|Contrôlent le feu|La Torche humaine;Pyro (X-Men){=Pyro Marvel};Ace{@};Natsu{@};Roy Mustang{@};Zuko{Avatar};Dracaufeu{pk:6}
m_mix|Contrôlent la foudre|Thor;Tornade (X-Men){=Storm Marvel};Zeus;Pikachu{pk:25};Killua{@};Zenitsu{@};Raiden (Mortal Kombat){=Raiden Mortal Kombat};Electro (Marvel){=Electro Marvel}
m_mix|Se régénèrent|Wolverine;Deadpool;Piccolo{@};Cell{@};Majin Buu{@};Marco{@};Eren Jäger{@};Muzan Kibutsuji{@};Ken Kaneki{@}
m_mix|Sont géants|Kaido{@};Big Mom{@};Hagrid;Godzilla;King Kong;Le Géant de fer;Le Bon Gros Géant
m_mix|Sont minuscules|Fée Clochette;Ant-Man;Poucette;Tom Pouce;Arthur (Minimoys){=Arthur et les Minimoys};Les Schtroumpfs
m_mix|Ont des griffes|Wolverine;Freddy Krueger;Catwoman;Vega (Street Fighter){=Vega Street Fighter};Inuyasha{@};Dents-de-sabre
m_mix|Ont des ailes|Hawks{@};Archangel;Maléfique;Fée Clochette;Marco{@}=en phénix;Cupidon;Castiel
m_mix|Ont une queue|Goku{@}=enfant;Vegeta{@}=enfant;Freezer{@};Cell{@};Hellboy;Diablo (X-Men){=Nightcrawler Marvel}
m_mix|Ont une jambe de bois ou une prothèse|Long John Silver;Capitaine Achab;Zeff{@};Harold (Dragons){=Hiccup How to Train Your Dragon};Edward Elric{@}
m_mix|Portent un chapeau mythique|Indiana Jones;Luffy{@};Sacha{@};Charlie Chaplin;Sherlock Holmes;Le Chapelier fou;Michael Jackson;Freddy Krueger;Heisenberg{=Walter White}
m_mix|Portent une écharpe|Natsu{@};Mikasa Ackerman{@};Le Petit Prince;Harry Potter;Le Docteur (Doctor Who){=Doctor Who Docteur}
m_mix|Portent des lunettes rondes|Harry Potter;Gandhi;John Lennon;Arale{@};Conan Edogawa{@};Albus Dumbledore
m_mix|Ont une coupe afro|Bob Ross;Jimi Hendrix;Brook{@};Mister Satan{@};Angela Davis;Michael Jackson=enfant;Usopp{@}=après l'ellipse
m_mix|Ont une barbe légendaire|Barbe Noire{@One Piece,=Marshall D. Teach};Albus Dumbledore;Gandalf;Hagrid;Zeus;Karl Marx;Le Père Noël;Silver Rayleigh{@}
m_mix|Sont des chevaliers|Le Roi Arthur;Lancelot;Perceval (Kaamelott){=Perceval Kaamelott};Brienne de Torth;Seiya{@};Guts{@}
m_mix|Sont orphelins|Harry Potter;Naruto{@};Bruce Wayne;Superman;Spider-Man;Oliver Twist;Frodon;Annie
m_mix|Élevés par des animaux|Mowgli;Tarzan;Romulus et Rémus;San (Princesse Mononoké){@Mononoke,=San};Inosuke{@}=par une sanglière
m_mix|Ont une double identité masquée|Zorro;Batman;Spider-Man;Lelouch (Zero){@};Kaito Kid{@};Sailor Moon{@};Ladybug (Miraculous){=Miraculous Ladybug}
m_mix|Gentlemen cambrioleurs|Arsène Lupin;Lupin III{@};Kaito Kid{@};Assane Diop;Robin des Bois;Danny Ocean;Le Professeur (Casa de Papel){=Sergio Marquina}
m_mix|Deviennent plus forts en mangeant|Popeye=épinards;Mario=champignons;Astérix=potion magique;Luffy{@}=viande;Goku{@}=haricots magiques;Pac-Man=super-gommes;Chôji{@}=pilules
m_mix|Victimes d'une malédiction|La Bête;Fiona (Shrek){=Princesse Fiona};Ashitaka{@};Ranma{@};Aurore (La Belle au bois dormant){=Aurore Disney};Sophie (Le Château ambulant){@Howl,=Sophie Hatter};Kyo Sohma{@}
m_mix|Ont un frère jumeau|Fred Weasley=George;Muichiro Tokito{@}=Yuichiro;Hikaru Hitachiin{@}=Kaoru;Aqua Hoshino{@}=Ruby;Maki Zenin{@}=Mai;Mario=Luigi (oui, ils sont jumeaux !)
m_mix|Sont des cyborgs ou des robots|Franky{@};Genos{@};C-16{@};Motoko Kusanagi{@};RoboCop;Terminator;Cyborg (DC){=Cyborg DC Comics};Astro le petit robot{@Astro Boy,=Atom};Doraemon{@};Alita
m_mix|Sont cuisiniers|Sanji{@};Soma Yukihira{@};Rémy (Ratatouille){=Rémy Ratatouille};Gordon Ramsay;Philippe Etchebest;Cyril Lignac;Zeff{@}
m_mix|Sont musiciens|Brook{@};Kousei Arima{@};Hitori Gotoh{@};Kaori Miyazono{@};Mozart;Jimi Hendrix;Schroeder (Peanuts){=Schroeder Peanuts}
m_mix|Sont détectives|Conan Edogawa{@};L{@};Sherlock Holmes;Hercule Poirot;Inspecteur Gadget;Columbo;Hajime Kindaichi{@};Ranpo Edogawa{@}
m_mix|Sont policiers|John McClane;Axel Foley;Judy Hopps;Akane Tsunemori{@};Columbo;Jim Gordon;Smoker{@}=Marine, c'est pareil
m_mix|Ont avalé quelque chose de pas net|Yuji Itadori{@}=doigt de Sukuna;Luffy{@}=fruit du démon;Blanche-Neige=pomme empoisonnée;Alice (Disney){=Alice au pays des merveilles}=gâteau « Mange-moi »;Obélix=tombé dans la potion
m_mix|Avalés par une baleine|Pinocchio;Geppetto;Jonas;Dory;Luffy{@}=par Laboon
m_mix|Ont un lien avec une pomme|Isaac Newton;Blanche-Neige;Adam et Ève;Guillaume Tell;Steve Jobs;Ryuk{@}=il adore ça
m_mix|Sont des vikings|Thorfinn{@Vinland};Askeladd{@};Thorkell{@};Ragnar Lothbrok;Hägar Dünor;Vic le Viking;Harold (Dragons){=Hiccup How to Train Your Dragon}
m_mix|Sont roux|Ichigo Kurosaki{@};Shanks{@};Nami{@};Hanamichi Sakuragi{@};Gaara{@};Erza Scarlet{@};Ron Weasley;Ariel;Mérida;Ed Sheeran;Shoyo Hinata{@}
m_mix|Sont boxeurs|Ippo Makunouchi;Joe Yabuki{@};Rocky Balboa;Mohamed Ali;Mike Tyson;Apollo Creed;Mamoru Takamura{@};Tony Yoka
m_mix|Portent le numéro 10|Olivier Atton{@Captain Tsubasa,=Tsubasa Oozora};Axel Blaze{@Inazuma,=Shuuya Gouenji};Hanamichi Sakuragi{@};Shoyo Hinata{@};Pelé;Diego Maradona;Lionel Messi;Zinédine Zidane
m_mix|Ont des sourcils légendaires|Rock Lee{@};Maito Gai{@};Sanji{@};Frida Kahlo;Cara Delevingne;Groucho Marx
m_mix|Sont des elfes|Frieren{@};Legolas;Galadriel;Elrond;Dobby;Arwen
m_mix|Sont des demi-dieux|Hercule;Percy Jackson;Kratos;Persée;Achille;Maui;Wonder Woman
m_mix|Sont des scientifiques|Walter White;Doc Brown;Sheldon Cooper;Rick Sanchez;Dexter (Le Laboratoire de Dexter){=Dexter's Laboratory};Bulma{@};Senku{@};Marie Curie
g_film|Joués par Leonardo DiCaprio|Jack Dawson;Jordan Belfort;Dom Cobb;Hugh Glass;Gatsby le Magnifique{=Jay Gatsby};Calvin Candie;Frank Abagnale Jr.;Teddy Daniels (Shutter Island){=Shutter Island}
g_film|Joués par Will Smith|Le Prince de Bel-Air;Agent J;Le Génie (Aladdin, 2019){=Aladdin 2019 film};Robert Neville;Mohamed Ali;Deadshot;Mike Lowrey (Bad Boys){=Bad Boys film};Chris Gardner
g_film|Joués par Omar Sy|Driss (Intouchables){=Intouchables film};Assane Diop;Chocolat (le clown){=Chocolat film 2016};Bishop (X-Men){=Bishop Marvel};Samba (le film){=Samba film};Knock (2017){=Knock film 2017};Bakary Diallo (Tirailleurs){=Tirailleurs film}
g_film|Joués par Tom Hanks|Forrest Gump;Woody (voix VO){=Woody Toy Story};Le capitaine Miller{=Il faut sauver le soldat Ryan};Chuck Noland{=Seul au monde film};Robert Langdon;Captain Phillips
g_film|Joués par Johnny Depp|Jack Sparrow;Edward aux mains d'argent;Willy Wonka (2005){=Charlie et la Chocolaterie film 2005};Le Chapelier fou;Gellert Grindelwald;Sweeney Todd;Ichabod Crane (Sleepy Hollow){=Sleepy Hollow film}
g_film|Joués par Robert Downey Jr.|Iron Man;Sherlock Holmes (2009){=Sherlock Holmes film 2009};Lewis Strauss;Docteur Dolittle (2020){=Le Voyage du Dr Dolittle};Kirk Lazarus{=Tonnerre sous les tropiques}
g_film|Joués par Keanu Reeves|Neo;John Wick;John Constantine;Ted (Bill & Ted){=Bill et Ted};Johnny Silverhand;Kevin Lomax (L'Associé du diable){=L'Associé du diable}
g_film|Joués par Jean Dujardin|OSS 117;Brice de Nice;George Valentin (The Artist){=The Artist film};Lucky Luke (2009){=Lucky Luke film 2009}
g_film|Joués par Brad Pitt|Tyler Durden;Achille (Troie){=Troie film};Benjamin Button;Aldo Raine;Rusty Ryan;Cliff Booth;Mr. Smith{=Mr. et Mrs. Smith}
g_film|Joués par Christian Bale|Batman (The Dark Knight){=The Dark Knight};Patrick Bateman;Dick Cheney (Vice){=Vice film 2018};Ken Miles;Moïse (Exodus){=Exodus Gods and Kings}
g_film|Joués par Gérard Depardieu|Obélix;Cyrano de Bergerac;Danton;Christophe Colomb (1492){=1492 Christophe Colomb};Jean Valjean
g_film|Joués par Christian Clavier|Jacquouille la Fripouille;Astérix (Mission Cléopâtre){=Astérix et Obélix Mission Cléopâtre};Claude Verneuil{=Qu'est-ce qu'on a fait au Bon Dieu};Napoléon (2002){=Napoléon mini-série 2002};Katia (Le père Noël est une ordure){=Le père Noël est une ordure}
g_film|Joués par Jean Reno|Léon (1994){=Léon film 1994};Godefroy de Montmirail;Hubert Fiorentini (Wasabi){=Wasabi film};Bezu Fache (Da Vinci Code){=Da Vinci Code film};Franz Krieger (Mission impossible){=Mission impossible film 1996}
g_film|Joués par Margot Robbie|Harley Quinn;Barbie (2023){=Barbie film 2023};Tonya Harding;Naomi Lapaglia{=Le Loup de Wall Street}
g_film|Joués par Scarlett Johansson|Black Widow;Lucy (Luc Besson){=Lucy film};Samantha (Her){=Her film};Kaa (2016){=Le Livre de la jungle 2016}
g_film|Joués par Dwayne Johnson|Maui (voix VO){=Maui Vaiana};Luke Hobbs;Black Adam;Le Roi Scorpion
g_film|Joués par Vin Diesel|Dom Toretto;Groot (voix VO){=Groot};Riddick;Xander Cage
g_film|Joués par Ryan Gosling|Ken (Barbie){=Barbie film 2023};K (Blade Runner 2049){=Blade Runner 2049};Sebastian (La La Land){=La La Land};Le Driver (Drive){=Drive film 2011}
g_film|Joués par Zendaya|Rue (Euphoria){=Euphoria série};MJ (Spider-Man){=Spider-Man Homecoming};Chani (Dune){=Dune film 2021};Tashi (Challengers){=Challengers film}
g_film|Joués par Timothée Chalamet|Paul Atréides;Willy Wonka (2023){=Wonka film 2023};Elio (Call Me by Your Name){=Call Me by Your Name film};Bob Dylan (Un parfait inconnu){=Un parfait inconnu film}
g_film|Joués par Pedro Pascal|Joel (The Last of Us){=The Last of Us série};Din Djarin;Oberyn Martell;Javier Peña (Narcos){=Narcos série};Mr Fantastique (2025){=Les Quatre Fantastiques Premiers pas}
g_film|Ont joué le Joker|Jack Nicholson;Heath Ledger;Joaquin Phoenix;Jared Leto;Mark Hamill=voix;Cesar Romero;Barry Keoghan
g_film|Ont joué James Bond|Sean Connery;Roger Moore;Pierce Brosnan;Daniel Craig;Timothy Dalton;George Lazenby
g_film|Ont joué Batman|Michael Keaton;Christian Bale;Ben Affleck;Robert Pattinson;George Clooney;Val Kilmer;Adam West
g_film|Ont joué Spider-Man|Tobey Maguire;Andrew Garfield;Tom Holland;Shameik Moore=voix de Miles Morales
g_film|Ont joué Sherlock Holmes|Benedict Cumberbatch;Robert Downey Jr.;Jeremy Brett;Henry Cavill;Basil Rathbone;Will Ferrell
g_film|Ont perdu une main|Luke Skywalker;Dark Vador;Jaime Lannister;Capitaine Crochet;Ash Williams
g_film|Ont une double vie|Walter White;Dexter Morgan;Clark Kent;Hannah Montana;Peter Parker;Bruce Wayne
g_film|Sont milliardaires|Bruce Wayne;Tony Stark;Picsou;Christian Grey;Gatsby le Magnifique{=Jay Gatsby};Mr Burns
g_film|Portent une cape|Superman;Batman;Dracula;Docteur Strange;Thor;Zorro
g_film|Manient un sabre laser|Luke Skywalker;Yoda;Dark Vador;Obi-Wan Kenobi;Rey (Star Wars){=Rey Skywalker};Kylo Ren;Mace Windu;Ahsoka Tano
g_film|Braquent la Fabrique de la monnaie|Tokyo (Casa de Papel){=Tokyo La casa de papel};Berlin (Casa de Papel){=Berlin La casa de papel};Nairobi (Casa de Papel){=Nairobi La casa de papel};Denver (Casa de Papel){=Denver La casa de papel};Rio (Casa de Papel){=Rio La casa de papel};Le Professeur (Casa de Papel){=Sergio Marquina}|La Casa de Papel
g_film|Habitent Springfield|Homer Simpson;Bart Simpson;Lisa Simpson;Marge Simpson;Mr Burns;Ned Flanders;Apu Nahasapeemapetilon;Milhouse
g_film|La bande de Friends|Rachel Green;Ross Geller;Monica Geller;Chandler Bing;Joey Tribbiani;Phoebe Buffay
g_film|Font partie de la famille Stark|Eddard Stark;Catelyn Stark;Robb Stark;Sansa Stark;Arya Stark;Bran Stark;Rickon Stark;Jon Snow=en partie
g_film|Se sont assis sur le Trône de fer|Robert Baratheon;Joffrey Baratheon;Tommen Baratheon;Aerys II Targaryen;Cersei Lannister;Bran Stark|Daenerys, elle, ne s'y est jamais assise
g_film|La bande de Stranger Things|Onze (Stranger Things){=Eleven Stranger Things};Mike Wheeler;Dustin Henderson;Lucas Sinclair;Will Byers;Max Mayfield;Steve Harrington;Jim Hopper
g_film|Joueurs de Squid Game|Seong Gi-hun;Cho Sang-woo;Kang Sae-byeok;Oh Il-nam;Ali Abdul (Squid Game){=Squid Game};Le Front Man (Squid Game){=Squid Game}
g_film|Chevaliers de Kaamelott|Arthur (Kaamelott){=Arthur Pendragon Kaamelott};Perceval (Kaamelott){=Perceval Kaamelott};Karadoc;Lancelot (Kaamelott){=Lancelot du Lac Kaamelott};Léodagan;Bohort (Kaamelott){=Bohort Kaamelott}
g_film|Sont des Gryffondor|Harry Potter;Ron Weasley;Hermione Granger;Neville Londubat;Ginny Weasley;Albus Dumbledore;Minerva McGonagall;Rubeus Hagrid
g_film|Sont des Serpentard|Drago Malefoy;Severus Rogue;Voldemort;Horace Slughorn;Bellatrix Lestrange;Lucius Malefoy
g_film|Font partie de la Communauté de l'Anneau|Frodon Sacquet;Samsagace Gamegie;Merry Brandebouc;Pippin Touque;Gandalf;Aragorn;Legolas;Gimli;Boromir
g_film|Ont porté l'Anneau unique|Frodon Sacquet;Bilbon Sacquet;Gollum;Samsagace Gamegie;Isildur;Sauron;Tom Bombadil
g_film|Méchants de James Bond|Le Chiffre;Goldfinger (personnage){=Auric Goldfinger};Ernst Stavro Blofeld;Docteur No (personnage){=Julius No};Requin (James Bond){=Jaws James Bond};Raoul Silva
g_film|Monstres de films d'horreur|Freddy Krueger;Chucky;Grippe-Sou (Ça);Annabelle;Samara (The Ring){=Samara Morgan};Jason Voorhees;Michael Myers;Ghostface
g_film|Héros de films de Tarantino|Mia Wallace;Jules Winnfield;Beatrix Kiddo;Hans Landa;Django (Tarantino){=Django Unchained};Aldo Raine;Vincent Vega
g_film|Héros de films de Christopher Nolan|Dom Cobb;Cooper (Interstellar){=Interstellar film};Leonard Shelby (Memento){=Memento film};J. Robert Oppenheimer;Le Protagoniste (Tenet){=Tenet film}
g_film|Ont tué leur propre père|⚠️ Spoiler Star Wars : Kylo Ren;⚠️ Spoiler Game of Thrones : Tyrion Lannister;Œdipe;Kratos;Dio Brando{@}=il l'a empoisonné
g_film|Arnaques et casses de légende|Danny Ocean;Le Professeur (Casa de Papel){=Sergio Marquina};Lupin III{@};Assane Diop;Dom Toretto;Jordan Belfort
g_kids|Sont des souris ou des rats|Mickey Mouse;Rémy (Ratatouille){=Rémy Ratatouille};Splinter;Jerry (Tom et Jerry){=Jerry Tom and Jerry};Stuart Little;Speedy Gonzales;Minnie Mouse;Bernard et Bianca;Geronimo Stilton
g_kids|Chiens célèbres|Scooby-Doo;Milou;Snoopy;Pluto;Idéfix;Rintintin;Lassie;Beethoven (chien){=Beethoven film 1992};Odie;Volt;Pongo
g_kids|Vivent sous l'eau|Bob l'éponge;Ariel;Nemo;Aquaman;Sébastien (La Petite Sirène){=Sébastien La Petite Sirène};Patrick l'étoile de mer;Polochon;Ursula
g_kids|Princesses Disney|Blanche-Neige;Cendrillon;Aurore (La Belle au bois dormant){=Aurore Disney};Ariel;Belle (Disney){=Belle La Belle et la Bête};Jasmine (Aladdin){=Jasmine Disney};Pocahontas (Disney){=Pocahontas Disney};Mulan (Disney){=Mulan Disney};Raiponce;Tiana;Vaiana
g_kids|Méchants Disney|Scar;Ursula;Jafar;Maléfique;Hadès (Disney){=Hadès Hercule Disney};Cruella;Le capitaine Crochet;Gaston (La Belle et la Bête);Frollo;Shere Khan
g_kids|Sont des fantômes|Casper;Danny Fantôme{=Danny Phantom};Mimi Geignarde;Nick Quasi-Sans-Tête;Blinky (Pac-Man){=Blinky Pac-Man};Ectoplasma{pk:94}
g_kids|Sont bleus|Sonic;Stitch;Le Génie d'Aladdin;Doraemon{@};Grand Schtroumpf;Dory;Neytiri;Sulli (Monstres et Cie){=Sulli Monstres et Cie};Tristesse (Vice-Versa){=Tristesse Vice-Versa}
g_kids|Ont perdu un parent|Simba;Bambi;Nemo;Elsa;Tarzan;Cendrillon
g_kids|Ont un acolyte animal|Aladdin=Abu;Mulan (Disney){=Mulan Disney}=Mushu;Ariel=Polochon;Raiponce=Pascal;Pocahontas (Disney){=Pocahontas Disney}=Meeko;Vaiana=Heihei;Jasmine (Aladdin){=Jasmine Disney}=Rajah
g_kids|Ne disent pas un mot|Simplet;Scrat;Gromit;Dumbo;Shaun le mouton;La Petite Taupe
g_kids|Sont des cochons|Peppa Pig;Porcinet;Porky Pig;Miss Piggy;Babe (le cochon){=Babe film};Les Trois Petits Cochons
g_kids|Sont des canards|Donald Duck;Daffy Duck;Picsou;Riri, Fifi et Loulou;Le Vilain Petit Canard;Psykokwak{pk:54};Myster Mask{=Darkwing Duck}
g_kids|Sont des ours|Winnie l'ourson;Baloo;Paddington;Petit Ours Brun;Yogi l'ours{=Yogi Bear};Lotso;Kenai (Frère des ours){=Frère des ours}
g_kids|Sont des lapins|Bugs Bunny;Panpan;Roger Rabbit;Judy Hopps;Le Lapin blanc;Les Lapins Crétins;Coco Lapin
g_kids|Sont des lions|Simba;Mufasa;Scar;Nala;Alex (Madagascar){=Alex Madagascar};Aslan;Le Lion peureux (Le Magicien d'Oz){=Lion peureux}
g_kids|Sont des dragons|Krokmou;Mushu;Smaug;Drogon;Shenron{@Dragon Ball};Dracaufeu{pk:6};Spyro;Elliott le dragon{=Peter et Elliott le dragon}
g_kids|Sont minuscules (Disney & Cie)|Fée Clochette;Jiminy Cricket;Tom Pouce;Poucette;Les Schtroumpfs;Ant-Man
g_kids|Belles-mères cruelles|Madame de Trémaine;La Méchante Reine (Blanche-Neige){=Méchante Reine Blanche-Neige};Mère Gothel
g_kids|Dessins animés français|Oggy (Oggy et les Cafards){=Oggy et les Cafards};Titeuf;Ladybug (Miraculous){=Miraculous Ladybug};Totally Spies;Les Lapins Crétins;Zig et Sharko;Petit Ours Brun;Code Lyoko
g_kids|La bande de Scooby-Doo|Scooby-Doo;Sammy (Scooby-Doo){=Shaggy Rogers};Fred Jones;Daphné Blake;Véra Dinkley
g_kids|Portent des noms d'artistes de la Renaissance|Leonardo (Tortues Ninja){=Leonardo Teenage Mutant Ninja Turtles};Raphael (Tortues Ninja){=Raphael Teenage Mutant Ninja Turtles};Donatello (Tortues Ninja){=Donatello Teenage Mutant Ninja Turtles};Michelangelo (Tortues Ninja){=Michelangelo Teenage Mutant Ninja Turtles}|Les Tortues Ninja
g_kids|Héros Pixar|Woody (Toy Story){=Woody Toy Story};Buzz l'Éclair;Flash McQueen;Nemo;WALL-E;Sulli (Monstres et Cie){=Sulli Monstres et Cie};Rémy (Ratatouille){=Rémy Ratatouille};M. Indestructible
g_kids|Héros de Pokémon (le dessin animé)|Sacha{@Pokémon,=Satoshi};Ondine{@Pokémon,=Kasumi};Pierre{@Pokémon,=Takeshi};Régis{@Pokémon,=Shigeru Ookido};Jessie{@Pokémon,=Musashi};James{@Pokémon,=Kojirou};Miaouss{pk:52}
g_marv|Les Avengers d'origine|Iron Man;Captain America;Thor;Hulk;Black Widow;Hawkeye
g_marv|Ont soulevé le marteau de Thor|Thor;Captain America;Vision (Marvel){=Vision Marvel};Jane Foster
g_marv|Ont porté le gant de l'infini|Thanos;Hulk;Iron Man
g_marv|Super-héros sans super-pouvoirs|Batman;Iron Man;Black Widow;Hawkeye;Green Arrow;Le Punisher;Kick-Ass;Nightwing
g_marv|Sont des X-Men|Wolverine;Cyclope (X-Men){=Cyclops Marvel};Tornade (X-Men){=Storm Marvel};Jean Grey;Professeur Xavier{=Charles Xavier};Malicia (X-Men){=Rogue Marvel};Diablo (X-Men){=Nightcrawler Marvel};Iceberg (X-Men){=Iceman Marvel}
g_marv|Méchants de Batman|Le Joker;Le Pingouin{=Oswald Cobblepot};Double-Face;Catwoman;Bane;L'Épouvantail (DC){=Scarecrow DC};Le Sphinx (DC){=Riddler};Harley Quinn;Poison Ivy
g_marv|Méchants de Spider-Man|Le Bouffon vert;Docteur Octopus;Venom;L'Homme-Sable{=Sandman Marvel};Le Vautour (Marvel){=Vulture Marvel};Electro (Marvel){=Electro Marvel};Le Lézard (Marvel){=Lizard Marvel};Mysterio
g_marv|Gardiens de la Galaxie|Star-Lord;Gamora;Drax;Rocket Raccoon;Groot;Mantis (Marvel){=Mantis Marvel};Nebula
g_marv|Font partie de la Justice League|Superman;Batman;Wonder Woman;Flash (DC){=The Flash Barry Allen};Aquaman;Cyborg (DC){=Cyborg DC Comics};Green Lantern;Martian Manhunter
g_marv|Ont une armure|Iron Man;Master Chief;Samus Aran;The Mandalorian;Boba Fett;Seiya{@};Dark Vador
g_marv|Ont eu leurs pouvoirs par accident|Spider-Man;Hulk;Flash (DC){=The Flash Barry Allen};Daredevil;Les Quatre Fantastiques;Les Tortues Ninja;Docteur Manhattan
g_marv|Ont un marteau ou une arme fétiche|Thor=Mjolnir;Captain America=bouclier;Wonder Woman=lasso;Black Panther=griffes;Harley Quinn=batte;Hawkeye=arc
g_marv|Sont rois ou reines dans les comics|Black Panther;Aquaman;Thor;Namor;Black Bolt;Hela
g_foot|Ont gagné le Ballon d'or|Lionel Messi;Cristiano Ronaldo;Zinédine Zidane;Karim Benzema;Luka Modrić;Ronaldinho;Kaká;Rodri;Ousmane Dembélé;Michel Platini;Ronaldo (le Brésilien){=Ronaldo Luís Nazário de Lima}
g_foot|Ont joué au PSG et au Real Madrid|Kylian Mbappé;Sergio Ramos;Keylor Navas;Ángel Di María;David Beckham;Claude Makélélé
g_foot|Ont joué au Barça et au Real Madrid|Luís Figo;Ronaldo (le Brésilien){=Ronaldo Luís Nazário de Lima};Michael Laudrup;Luis Enrique;Samuel Eto'o;Javier Saviola
g_foot|Champions du monde 2018|Kylian Mbappé;Antoine Griezmann;Paul Pogba;Raphaël Varane;Hugo Lloris;N'Golo Kanté;Olivier Giroud;Benjamin Pavard;Lucas Hernandez;Blaise Matuidi;Samuel Umtiti;Ousmane Dembélé;Nabil Fekir;Steve Mandanda
g_foot|Champions du monde 1998|Zinédine Zidane;Thierry Henry;Fabien Barthez;Didier Deschamps;Lilian Thuram;Marcel Desailly;Emmanuel Petit;Laurent Blanc;Youri Djorkaeff;David Trezeguet;Bixente Lizarazu
g_foot|Expulsés en finale de Coupe du monde|Zinédine Zidane;John Heitinga;Marcel Desailly;Pedro Monzón;Gustavo Dezotti
g_foot|Ont marqué en finale de Coupe du monde|Zinédine Zidane;Kylian Mbappé;Paul Pogba;Lionel Messi;Ángel Di María;Emmanuel Petit;Andrés Iniesta;Mario Götze;Ivan Perišić;Geoff Hurst
g_foot|Sont passés par l'OM|Didier Drogba;Franck Ribéry;Jean-Pierre Papin;Dimitri Payet;Chris Waddle;Mathieu Valbuena;Marcel Desailly;Basile Boli;Mason Greenwood
g_foot|Ont joué à Arsenal|Thierry Henry;Patrick Vieira;Robert Pirès;Mesut Özil;Olivier Giroud;Dennis Bergkamp;William Saliba;Bukayo Saka;Martin Ødegaard
g_foot|Champions d'Europe avec le PSG (2025)|Ousmane Dembélé;Achraf Hakimi;Désiré Doué;Khvicha Kvaratskhelia;Vitinha;Marquinhos;Gianluigi Donnarumma;Fabián Ruiz;Nuno Mendes;João Neves;Bradley Barcola
g_foot|Ont joué à Manchester United|Cristiano Ronaldo;Paul Pogba;Eric Cantona;Wayne Rooney;David Beckham;Fabien Barthez;Raphaël Varane;Anthony Martial;Patrice Evra
g_foot|Ont joué à la Juventus|Zinédine Zidane;Cristiano Ronaldo;Paul Pogba;David Trezeguet;Michel Platini;Andrea Pirlo;Gianluigi Buffon;Thierry Henry
g_foot|Ont joué au Bayern Munich|Franck Ribéry;Robert Lewandowski;Thomas Müller;Kingsley Coman;Bixente Lizarazu;Manuel Neuer;Harry Kane;Benjamin Pavard
g_foot|Ont joué à l'OL|Karim Benzema;Juninho Pernambucano;Alexandre Lacazette;Hatem Ben Arfa;Rayan Cherki;Nabil Fekir;Corentin Tolisso;Hugo Lloris
g_foot|Ont joué à Chelsea|Didier Drogba;N'Golo Kanté;Eden Hazard;Olivier Giroud;Frank Lampard;Claude Makélélé;Marcel Desailly;Florent Malouda
g_foot|Ont joué à Liverpool|Mohamed Salah;Steven Gerrard;Virgil van Dijk;Sadio Mané;Fernando Torres;Luis Suárez;Ibrahima Konaté;Hugo Ekitike
g_foot|Légendes brésiliennes|Pelé;Ronaldo (le Brésilien){=Ronaldo Luís Nazário de Lima};Ronaldinho;Neymar;Kaká;Romário;Roberto Carlos;Rivaldo
g_foot|Légendes argentines|Lionel Messi;Diego Maradona;Ángel Di María;Sergio Agüero;Gabriel Batistuta;Lautaro Martínez;Julián Álvarez;Emiliano Martínez
g_foot|Ont joué en Arabie saoudite|Cristiano Ronaldo;Karim Benzema;Neymar;N'Golo Kanté;Sadio Mané;Riyad Mahrez;Moussa Diaby;Aymeric Laporte
g_foot|Ont entraîné le Real Madrid|Zinédine Zidane;Carlo Ancelotti;José Mourinho;Rafael Benítez;Xabi Alonso;Vicente del Bosque
g_foot|Ont entraîné le PSG|Luis Enrique;Mauricio Pochettino;Thomas Tuchel;Laurent Blanc;Carlo Ancelotti;Unai Emery;Christophe Galtier
g_foot|Sont gauchers|Lionel Messi;Diego Maradona;Arjen Robben;Roberto Carlos;Ángel Di María;Mohamed Salah;Mesut Özil;Gareth Bale;Bukayo Saka
g_foot|Ont un frère footballeur|Kylian Mbappé=Ethan;Paul Pogba=Florentin et Mathias;Lucas Hernandez=Théo;Eden Hazard=Thorgan;Thiago Alcántara=Rafinha;Jérôme Boateng=Kevin-Prince;Romelu Lukaku=Jordan;Marcus Thuram=Khéphren
g_foot|Fils de footballeurs|Marcus Thuram;Khéphren Thuram;Jordi Cruyff;Federico Chiesa;Giovanni Simeone;Timothy Weah;Paolo Maldini
g_foot|Gardiens de l'équipe de France|Hugo Lloris;Mike Maignan;Fabien Barthez;Steve Mandanda;Bernard Lama;Brice Samba
g_foot|Meilleurs buteurs de l'équipe de France|Olivier Giroud;Thierry Henry;Kylian Mbappé;Antoine Griezmann;Michel Platini;Karim Benzema;David Trezeguet
g_foot|Ont porté le n°10 du Barça|Lionel Messi;Ronaldinho;Rivaldo;Diego Maradona;Lamine Yamal;Ansu Fati
g_spo|Ont gagné Roland-Garros|Rafael Nadal;Novak Djokovic;Roger Federer;Yannick Noah;Carlos Alcaraz;Iga Świątek;Justine Henin;Björn Borg;Serena Williams
g_spo|Champions du monde de F1|Lewis Hamilton;Max Verstappen;Michael Schumacher;Ayrton Senna;Alain Prost;Fernando Alonso;Sebastian Vettel;Nico Rosberg;Kimi Räikkönen;Jenson Button
g_spo|Ont eu une ceinture UFC|Conor McGregor;Khabib Nurmagomedov;Jon Jones;Francis Ngannou;Israel Adesanya;Ciryl Gane;Alex Pereira;Ronda Rousey;Islam Makhachev
g_spo|Ont joué aux Lakers|Kobe Bryant;Magic Johnson;Shaquille O'Neal;LeBron James;Kareem Abdul-Jabbar;Luka Dončić
g_spo|Français passés par la NBA|Tony Parker;Victor Wembanyama;Rudy Gobert;Evan Fournier;Boris Diaw;Nicolas Batum;Zaccharie Risacher;Alexandre Sarr
g_spo|Médaillés d'or à Paris 2024|Léon Marchand;Teddy Riner;Antoine Dupont;Cassandre Beaugrand;Manon Apithy-Brunet
g_spo|Ont gagné le Tour de France|Bernard Hinault;Eddy Merckx;Tadej Pogačar;Jonas Vingegaard;Miguel Indurain;Chris Froome;Jacques Anquetil
g_spo|Rugbymen français|Antoine Dupont;Thomas Ramos;Sébastien Chabal;Gaël Fickou;Louis Bielle-Biarrey;Romain Ntamack
g_spo|Champions NBA|Michael Jordan;LeBron James;Kobe Bryant;Stephen Curry;Shaquille O'Neal;Magic Johnson;Larry Bird;Tony Parker
g_spo|Ont détenu le record du monde du 100 m|Usain Bolt;Carl Lewis;Florence Griffith-Joyner;Asafa Powell;Maurice Greene
g_spo|Légendes de la natation|Michael Phelps;Léon Marchand;Laure Manaudou;Florent Manaudou;Ian Thorpe
g_spo|Judokas|Teddy Riner;Clarisse Agbégnénou;David Douillet;Shohei Ono
g_mus|Rappeurs belges|Damso;Hamza (rappeur){=Hamza rappeur belge};Roméo Elvis;Shay (rappeuse){=Shay rappeuse};Stromae;Caballero (rappeur){=Caballero rappeur};Isha (rappeur){=Isha rappeur};JeanJass
g_mus|Rappeurs marseillais|Jul;SCH;Soprano;Alonzo;Naps;L'Algérino;Akhenaton;Kofs
g_mus|Sont passés par la Sexion d'Assaut|Gims;Black M;Lefa;Maska;JR O Crom;Barack Adama
g_mus|Rappeurs du 93|Kaaris;JoeyStarr;Sofiane (Fianso){=Sofiane rappeur};Tiakola;Sefyu
g_mus|Groupes de rap français|IAM;NTM (Suprême NTM){=Suprême NTM};Lunatic (groupe){=Lunatic groupe};Sexion d'Assaut;PNL;1995 (groupe){=1995 groupe};Mafia K'1 Fry;113 (groupe){=113 groupe};Bigflo et Oli
g_mus|Pseudos en initiales|SCH;MHD (rappeur){=MHD rappeur};PLK (rappeur){=PLK rappeur};SDM (rappeur){=SDM rappeur};RK (rappeur){=RK rappeur}
g_mus|Le club des 27|Kurt Cobain;Amy Winehouse;Jimi Hendrix;Jim Morrison;Janis Joplin;Brian Jones;Robert Johnson|Tous morts à 27 ans
g_mus|Partis bien trop tôt|Michael Jackson;Whitney Houston;Daniel Balavoine;Claude François;Avicii;XXXTentacion;Mac Miller;Juice WRLD
g_mus|Légendes de la chanson française|Édith Piaf;Charles Aznavour;Johnny Hallyday;Jacques Brel;Serge Gainsbourg;Dalida;Claude François;France Gall
g_mus|Ont fait le show de la mi-temps du Super Bowl|Michael Jackson;Beyoncé;Rihanna;Kendrick Lamar;The Weeknd;Shakira;Prince;Usher;Bad Bunny
g_mus|Stars connues par un seul nom|Rihanna;Beyoncé;Adele;Madonna;Shakira;Angèle;Sia;Indila;Stromae
g_mus|Cachent leur visage sur scène|Daft Punk;Marshmello;Sia;Deadmau5;Slipknot;Kalash Criminel;MF DOOM
g_mus|Ont gagné l'Eurovision|ABBA;Céline Dion=pour la Suisse, en 1988;Måneskin;Loreen;Nemo (chanteur){=Nemo chanteur suisse};JJ (chanteur){=JJ chanteur autrichien};France Gall=pour le Luxembourg;Conchita Wurst
g_kpop|Leaders de groupes K-pop|RM{BTS}=BTS;Shownu{MONSTA X}=MONSTA X;Bang Chan{Stray Kids}=Stray Kids;S.Coups{SEVENTEEN}=SEVENTEEN;Suho{EXO}=EXO;Taeyeon{Girls' Generation}=Girls' Generation;Hongjoong{ATEEZ}=ATEEZ;Soobin{TXT}=TXT;Jihyo{TWICE}=TWICE
g_kpop|Membres de MONSTA X|Shownu{MONSTA X};Minhyuk{MONSTA X};Kihyun{MONSTA X};Hyungwon{MONSTA X};Jooheon{MONSTA X};I.M{MONSTA X};Wonho{chanteur}
g_kpop|Membres de BTS|RM{BTS};Jin{BTS};Suga{BTS};J-Hope{BTS};Jimin{BTS};V{BTS};Jungkook{BTS}
g_kpop|Membres de BLACKPINK|Jisoo{BLACKPINK};Jennie{BLACKPINK};Rosé{BLACKPINK};Lisa{BLACKPINK}
g_kpop|Membres de TWICE|Nayeon{TWICE};Jeongyeon{TWICE};Momo{TWICE};Sana{TWICE};Jihyo{TWICE};Mina{TWICE};Dahyun{TWICE};Chaeyoung{TWICE};Tzuyu{TWICE}
g_kpop|Membres de Stray Kids|Bang Chan{Stray Kids};Lee Know{Stray Kids};Changbin{Stray Kids};Hyunjin{Stray Kids};Han{Stray Kids};Felix{Stray Kids};Seungmin{Stray Kids};I.N{Stray Kids}
g_kpop|Membres d'ATEEZ|Hongjoong{ATEEZ};Seonghwa{ATEEZ};Yunho{ATEEZ};Yeosang{ATEEZ};San{ATEEZ};Mingi{ATEEZ};Wooyoung{ATEEZ};Jongho{ATEEZ}
g_kpop|Membres de SEVENTEEN|S.Coups{SEVENTEEN};Jeonghan{SEVENTEEN};Joshua{SEVENTEEN};Jun{SEVENTEEN};Hoshi{SEVENTEEN};Wonwoo{SEVENTEEN};Woozi{SEVENTEEN};DK{SEVENTEEN};Mingyu{SEVENTEEN};The8{SEVENTEEN};Seungkwan{SEVENTEEN};Vernon{SEVENTEEN};Dino{SEVENTEEN}
g_kpop|Membres de NewJeans|Minji{NewJeans};Hanni{NewJeans};Danielle{NewJeans};Haerin{NewJeans};Hyein{NewJeans}
g_kpop|Membres d'aespa|Karina{aespa};Giselle{aespa};Winter{aespa};Ningning{aespa}
g_kpop|Membres de SHINee|Onew{SHINee};Key{SHINee};Minho{SHINee};Taemin{SHINee};Jonghyun{SHINee}
g_kpop|Membres de BIGBANG|G-Dragon;Taeyang{BIGBANG};T.O.P{BIGBANG};Daesung{BIGBANG};Seungri{BIGBANG}
g_kpop|Membres de Red Velvet|Irene{Red Velvet};Seulgi{Red Velvet};Wendy{Red Velvet};Joy{Red Velvet};Yeri{Red Velvet}
g_kpop|Membres d'ITZY|Yeji{ITZY};Lia{ITZY};Ryujin{ITZY};Chaeryeong{ITZY};Yuna{ITZY}
g_kpop|Membres d'IVE|Yujin{IVE};Gaeul{IVE};Rei{IVE};Wonyoung{IVE};Liz{IVE};Leeseo{IVE}
g_kpop|Membres de (G)I-DLE|Miyeon{GIDLE};Minnie{GIDLE};Soyeon{GIDLE};Yuqi{GIDLE};Shuhua{GIDLE}
g_kpop|Membres de VIXX|N{VIXX};Leo{VIXX};Ken{VIXX};Ravi{VIXX};Hongbin{VIXX};Hyuk{VIXX}
g_kpop|Membres de B.A.P|Bang Yong-guk{B.A.P};Himchan{B.A.P};Daehyun{B.A.P};Youngjae{B.A.P};Jongup{B.A.P};Zelo{B.A.P}
g_kpop|Membres d'ASTRO|MJ{ASTRO};Jinjin{ASTRO};Cha Eun-woo;Moonbin{ASTRO};Rocky{ASTRO};Sanha{ASTRO}
g_kpop|Membres de MAMAMOO|Solar{MAMAMOO};Moonbyul{MAMAMOO};Wheein{MAMAMOO};Hwasa{MAMAMOO}
g_kpop|Membres de 2NE1|CL{2NE1};Sandara Park;Park Bom;Minzy{2NE1}
g_kpop|Membres d'EXO|Suho{EXO};Baekhyun{EXO};Chanyeol{EXO};D.O.{EXO};Kai{EXO};Sehun{EXO};Xiumin{EXO};Chen{EXO};Lay{EXO}
g_kpop|Membres d'ENHYPEN|Jungwon{ENHYPEN};Heeseung{ENHYPEN};Jay{ENHYPEN};Jake{ENHYPEN};Sunghoon{ENHYPEN};Sunoo{ENHYPEN};Ni-ki{ENHYPEN}
g_kpop|Membres de TXT|Soobin{TXT};Yeonjun{TXT};Beomgyu{TXT};Taehyun{TXT};Huening Kai{TXT}
g_kpop|Membres de LE SSERAFIM|Sakura{LE SSERAFIM};Kim Chaewon{LE SSERAFIM};Huh Yunjin{LE SSERAFIM};Kazuha{LE SSERAFIM};Hong Eunchae{LE SSERAFIM}
g_kpop|Idoles japonaises de la K-pop|Momo{TWICE};Sana{TWICE};Mina{TWICE};Sakura{LE SSERAFIM};Kazuha{LE SSERAFIM};Giselle{aespa};Rei{IVE};Ni-ki{ENHYPEN};Yuta{NCT}
g_kpop|Idoles australiennes ou néo-zélandaises|Bang Chan{Stray Kids};Felix{Stray Kids};Danielle{NewJeans};Rosé{BLACKPINK};Hanni{NewJeans}=née à Melbourne
g_jv|Héros muets|Link;Gordon Freeman;Chell;Crono{@Chrono Trigger,=Crono};Doom Slayer;Jak (Jak and Daxter){=Jak and Daxter}
g_jv|Mascottes de consoles|Mario;Sonic;Crash Bandicoot;Pac-Man;Master Chief;Spyro;Rayman
g_jv|Combattants de Street Fighter|Ryu (Street Fighter){=Ryu Street Fighter};Ken Masters;Chun-Li;Guile (Street Fighter){=Guile Street Fighter};Blanka;Zangief;Dhalsim;M. Bison;E. Honda;Cammy
g_jv|Grands méchants de jeux vidéo|Bowser;Ganondorf;Sephiroth;Docteur Eggman;Docteur Wily;GLaDOS;Handsome Jack
g_jv|Sont chauves|Kratos;Agent 47;Docteur Eggman;Saitama{@}
g_jv|Héros de Final Fantasy|Cloud Strife;Squall Leonhart;Tidus;Noctis Lucis Caelum;Lightning (Final Fantasy){=Lightning Final Fantasy XIII};Zidane Tribal
g_jv|Héroïnes de jeux vidéo|Lara Croft;Samus Aran;Princesse Zelda;Chun-Li;Aloy;Ellie (The Last of Us){=Ellie The Last of Us};2B (NieR){=2B NieR Automata};Bayonetta
g_jv|Font partie de l'univers Mario|Luigi;Princesse Peach;Bowser;Yoshi;Toad (Nintendo){=Toad Mario};Wario;Donkey Kong
g_jv|Champions de League of Legends|Ahri;Yasuo;Jinx (League of Legends){=Jinx Arcane};Teemo;Lee Sin;Lux (League of Legends){=Lux League of Legends};Thresh;Ezreal
g_jv|Héros de GTA|Carl Johnson (GTA){=Carl Johnson CJ};Niko Bellic;Trevor Philips;Michael De Santa;Franklin Clinton;Tommy Vercetti
g_jv|Combattants de Mortal Kombat|Scorpion (Mortal Kombat){=Scorpion Mortal Kombat};Sub-Zero;Raiden (Mortal Kombat){=Raiden Mortal Kombat};Liu Kang;Johnny Cage;Kitana;Shao Kahn
g_jv|Combattants de Tekken|Kazuya Mishima;Heihachi Mishima;Jin Kazama;Paul Phoenix;King (Tekken){=King Tekken};Nina Williams;Yoshimitsu
g_jv|Personnages de Zelda|Link;Princesse Zelda;Ganondorf;Impa;Midna;Epona
g_jv|La bande de Sonic|Tails;Knuckles;Amy Rose;Shadow the Hedgehog;Docteur Eggman
g_jv|Personnages de Resident Evil|Leon S. Kennedy;Jill Valentine;Chris Redfield;Ada Wong;Albert Wesker;Claire Redfield
g_jv|Pokémon de départ de Kanto|Bulbizarre{pk:1};Salamèche{pk:4};Carapuce{pk:7};Pikachu{pk:25}=version Jaune
g_jv|Pokémon légendaires|Mewtwo{pk:150};Mew{pk:151};Artikodin{pk:144};Électhor{pk:145};Sulfura{pk:146};Lugia{pk:249};Ho-Oh{pk:250};Rayquaza{pk:384};Groudon{pk:383};Kyogre{pk:382}
g_jv|Pokémon de type Feu|Salamèche{pk:4};Dracaufeu{pk:6};Goupix{pk:37};Caninos{pk:58};Ponyta{pk:77};Héricendre{pk:155};Poussifeu{pk:255};Ouisticram{pk:390}
g_jv|Pokémon de type Eau|Carapuce{pk:7};Psykokwak{pk:54};Magicarpe{pk:129};Léviator{pk:130};Tortank{pk:9};Kaiminus{pk:158};Gobou{pk:258};Amphinobi{pk:658}
g_jv|Pokémon de type Spectre|Fantominus{pk:92};Spectrum{pk:93};Ectoplasma{pk:94};Feuforêve{pk:200};Mimiqui{pk:778};Polichombr{pk:353};Skelénox{pk:355}
g_jv|Évolutions d'Évoli|Aquali{pk:134};Voltali{pk:135};Pyroli{pk:136};Mentali{pk:196};Noctali{pk:197};Phyllali{pk:470};Givrali{pk:471};Nymphali{pk:700}
g_jv|Pokémon roses|Rondoudou{pk:39};Mélofée{pk:35};Leveinard{pk:113};Mew{pk:151};Ramoloss{pk:79};Snubbull{pk:209};Écrémeuh{pk:241}
g_jv|Pokémon insectes|Chenipan{pk:10};Chrysacier{pk:11};Papilusion{pk:12};Aspicot{pk:13};Dardargnan{pk:15};Insécateur{pk:123};Scarabrute{pk:127}
g_hist|Ont été empereurs|Napoléon;Auguste;Néron;Charlemagne;Hirohito;Napoléon III;Pierre le Grand;Qin Shi Huang;Marc Aurèle;Caligula
g_hist|Ont été assassinés|Jules César;John F. Kennedy;Henri IV;Gandhi;Martin Luther King;Abraham Lincoln;Malcolm X;Jean Jaurès
g_hist|Ont été guillotinés|Louis XVI;Marie-Antoinette;Robespierre;Danton;Lavoisier;Charlotte Corday;Olympe de Gouges
g_hist|Ont gravi l'Everest|Inoxtag;Edmund Hillary;Tenzing Norgay;Reinhold Messner
g_hist|Dieux nordiques|Thor;Odin;Loki;Freyja;Baldr;Heimdall;Tyr
g_hist|Dieux grecs|Zeus;Poséidon;Hadès;Athéna;Apollon;Arès;Aphrodite;Hermès;Artémis
g_hist|Dieux égyptiens|Râ;Anubis;Osiris;Isis;Horus;Seth;Bastet
g_hist|Pharaons|Toutânkhamon;Ramsès II;Khéops;Cléopâtre;Akhenaton;Hatchepsout
g_hist|Inventeurs français|Les frères Lumière;Louis Braille;Nicéphore Niépce;Blaise Pascal;Denis Papin;Roland Moreno;René Laennec
g_hist|Prix Nobel de la paix|Nelson Mandela;Malala Yousafzai;Barack Obama;Martin Luther King;Mère Teresa;Le Dalaï-lama{=14e dalaï-lama};Desmond Tutu;Kofi Annan
g_hist|Présidents de la Ve République|Charles de Gaulle;Georges Pompidou;Valéry Giscard d'Estaing;François Mitterrand;Jacques Chirac;Nicolas Sarkozy;François Hollande;Emmanuel Macron
g_hist|Présidents des États-Unis|George Washington;Abraham Lincoln;Barack Obama;Donald Trump;John F. Kennedy;Joe Biden;Franklin D. Roosevelt
g_hist|Sont allés sur la Lune (ou autour)|Neil Armstrong;Buzz Aldrin;Michael Collins;Tintin;Wallace et Gromit
g_hist|Grands conquérants|Alexandre le Grand;Gengis Khan;Napoléon;Jules César;Attila;Charlemagne
g_hist|Rois de France|Louis XIV;Clovis;François Ier;Henri IV;Louis XVI;Saint Louis;Philippe le Bel
g_hist|Révolutionnaires|Che Guevara;Robespierre;Lénine;Simón Bolívar;Toussaint Louverture;Fidel Castro
g_hist|Scientifiques de génie|Albert Einstein;Isaac Newton;Marie Curie;Galilée;Nikola Tesla;Stephen Hawking;Charles Darwin
g_hist|Ont peint des tableaux célèbres|Léonard de Vinci;Vincent van Gogh;Pablo Picasso;Claude Monet;Frida Kahlo;Michel-Ange;Rembrandt;Salvador Dalí
g_hist|Résistants|Jean Moulin;Lucie Aubrac;Missak Manouchian;Charles de Gaulle;Joséphine Baker
g_hist|Reposent au Panthéon|Victor Hugo;Marie Curie;Jean Moulin;Joséphine Baker;Simone Veil;Voltaire;Missak Manouchian;Alexandre Dumas;Robert Badinter
g_hist|Écrivains français|Victor Hugo;Molière;Émile Zola;Albert Camus;Jules Verne;Alexandre Dumas;Voltaire
g_hist|Philosophes grecs|Socrate;Platon;Aristote;Pythagore;Diogène de Sinope
g_hist|Ont donné leur nom à un lieu|Simón Bolívar=Bolivie;Christophe Colomb=Colombie;Amerigo Vespucci=Amérique;Alexandre le Grand=Alexandrie;Constantin Ier=Constantinople;George Washington=Washington;Pierre le Grand=Saint-Pétersbourg
g_hist|Exilés sur une île|Napoléon=Sainte-Hélène;Victor Hugo=Guernesey;Nelson Mandela=Robben Island;Edmond Dantès=château d'If;Alfred Dreyfus=île du Diable
g_hist|Grands explorateurs|Christophe Colomb;Marco Polo;Fernand de Magellan;Vasco de Gama;Jacques Cartier;Jacques-Yves Cousteau
g_hist|Héroïnes de l'histoire|Jeanne d'Arc;Marie Curie;Rosa Parks;Simone Veil;Cléopâtre;Malala Yousafzai
g_web|Youtubeurs français|Squeezie;Cyprien;Norman (youtubeur){=Norman Thavaud};Mister V;Tibo InShape;Inoxtag;Michou;Amixem;McFly et Carlito;Léna Situations;Seb la Frite
g_web|Streamers français|Gotaga;Kameto;ZeratoR;Domingo (streamer){=Domingo streamer};AmineMaTue;Mister MV;Ponce (streamer){=Ponce streamer};Étoiles (streamer){=Etoiles streamer}
g_web|Hommes les plus riches du monde|Elon Musk;Jeff Bezos;Bernard Arnault;Mark Zuckerberg;Bill Gates;Larry Ellison;Warren Buffett
g_web|Fondateurs de géants de la tech|Steve Jobs;Bill Gates;Mark Zuckerberg;Jeff Bezos;Larry Page;Elon Musk
g_web|Stars de la télé-réalité|Nabilla;Jessica Thivenin;Maeva Ghennam;Thomas Vergara;Julien Tanti;Carla Moreau
g_web|Animateurs télé|Cyril Hanouna;Nagui;Jean-Pierre Foucault;Arthur (animateur){=Arthur animateur};Michel Drucker;Stéphane Plaza
g_web|Humoristes|Jamel Debbouze;Gad Elmaleh;Kev Adams;Florence Foresti;Malik Bentalha;Élie Semoun;Blanche Gardin;Fary
g_web|Le clan Kardashian-Jenner|Kim Kardashian;Kourtney Kardashian;Khloé Kardashian;Kendall Jenner;Kylie Jenner;Kris Jenner
a_top|Portent le bandeau de Konoha sur le front|Naruto;Sasuke;Kakashi;Neji;Iruka;Kiba;Tenten{@Naruto}
a_top|Ont été élevés par leur grand-père|Goku=Grand-père Gohan;Luffy=Garp (et Dadan);Yugi Muto;Heidi{@Heidi}
a_top|Ont un rire diabolique culte|Freezer;Light Yagami;Dio Brando;Sukuna;Doflamingo
a_sh|Savent faire un Getsuga Tensho|Ichigo Kurosaki;Isshin Kurosaki;Zangetsu{@Bleach}
a_sh|Combattent à mains nues|Luffy;Goku;Rock Lee;Kenshiro;Baki Hanma;Saitama;Ippo Makunouchi;Akaza
a_sh|Sont des Uzumaki|Naruto;Kushina Uzumaki;Nagato;Karin Uzumaki;Boruto;Mito Uzumaki
a_sh|Ont été les élèves de Jiraiya|Naruto;Minato;Nagato;Yahiko;Konan
a_sh|Ont été entraînés par Tortue Géniale|Goku;Krilin;Yamcha;Gyumao{@Dragon Ball,=Ox-King}
a_sh|Sont des chevaliers d'argent|Misty{@Saint Seiya};Marine{@Saint Seiya};Shaina{@Saint Seiya};Algol{@Saint Seiya};Asterion{@Saint Seiya}
a_sh|Font partie des trois grands clans (Jujutsu)|Megumi Fushiguro=Zenin;Maki Zenin=Zenin;Naoya Zenin=Zenin;Noritoshi Kamo=Kamo;Gojo Satoru=Gojo
a_dark|Sont des pirates de l'espace|Albator;Emeraldas;Cobra (Space Adventure){@Cobra,=Cobra}
a_dark|Personnages de Black Butler|Ciel Phantomhive;Sebastian Michaelis;Grell Sutcliff;Undertaker{@Kuroshitsuji};Elizabeth Midford
a_new|Héros de Wind Breaker|Haruka Sakura{@Wind Breaker};Hajime Umemiya;Akihiko Nirei;Hayato Suo;Kyotaro Sugishita
a_new|Personnages de Gachiakuta|Rudo{@Gachiakuta};Enjin{@Gachiakuta};Riyo{@Gachiakuta};Zanka{@Gachiakuta}
a_new|Personnages de Hell's Paradise|Gabimaru;Yamada Asaemon Sagiri;Aza Chobei;Yuzuriha{@Jigokuraku};Yamada Asaemon Tenza
a_spo|Boxeurs de Hajime no Ippo|Ippo Makunouchi;Mamoru Takamura;Ichiro Miyata;Ryo Mashiba;Eiji Date;Takeshi Sendo
f_ani|Ultra puissants mais flemmards|Saitama;Shunsui Kyoraku;Aokiji;Kakashi;Shikamaru
f_ani|Ont un plat ou un snack fétiche|Naruto=ramen;Luffy=viande;Gintoki=lait-fraise;L=sucreries;Ryuk=pommes;Killua=Chocorobot
f_ani|Ont un sens de la mode douteux|Doflamingo;Buggy;Franky;Maito Gai=combinaison verte;Rock Lee;Emporio Ivankov
f_ani|Méchants qu'on a fini par adorer|Itachi;Vegeta;Hiei;Crocodile;Gaara;Dabi
f_ani|Toujours en retard ou perdus|Kakashi=toujours en retard;Zoro;Ryoga Hibiki;Kenpachi Zaraki
f_ani|Crient leur rêve toutes les 5 minutes|Naruto=Hokage !;Luffy=roi des pirates !;Asta=Empereur-Mage !;Izuku Midoriya=n°1 des héros !;Shoyo Hinata=le petit géant !
f_gen|Ont une maison bizarre|Oscar le grincheux=une poubelle;Shrek=un marais;Bob l'éponge=un ananas;Gollum=une grotte;Les Schtroumpfs=des champignons;Carl Fredricksen (Là-haut){=Là-haut film}=une maison volante
f_gen|Parlent bizarrement|Yoda;Hulk;Groot;Jar Jar Binks;Dobby;Gollum
f_gen|Insupportables mais attachants|L'Âne (Shrek){=L'Âne Shrek};Olaf;Jar Jar Binks;Scrat;Patrick l'étoile de mer;Dory
f_gen|Célèbres pour leur rire|Le Joker;Woody Woodpecker;Diabolo (Satanas et Diabolo){=Muttley};Krusty;Barbe Noire{@One Piece,=Marshall D. Teach}
m_mix|Combattent avec les pieds|Sanji{@};Rock Lee{@};Chun-Li;Eddy Gordo;Kicklee{pk:106};Kizaru{@}
m_mix|Ont une épée légendaire|Link=Épée de légende;Le Roi Arthur=Excalibur;Zoro{@}=Enma;Ichigo Kurosaki{@}=Zangetsu;Guts{@}=Dragon Slayer;Cloud Strife=Buster Sword;Aragorn=Andúril
m_mix|Ont un grand-père célèbre|Goku{@}=Grand-père Gohan;Luffy{@}=Garp;Bart Simpson=Abe Simpson;Boruto{@}=Minato;Konohamaru{@}=Hiruzen
m_mix|Ont un ennemi juré|Sherlock Holmes=Moriarty;Batman=le Joker;Harry Potter=Voldemort;Goku{@}=Freezer;Mario=Bowser;Sonic=Eggman;Tom (Tom et Jerry){=Tom Tom and Jerry}=Jerry
m_mix|Sont princesses|Princesse Peach;Princesse Zelda;Nefertari Vivi{@};Leia Organa;Jasmine (Aladdin){=Jasmine Disney};San (Princesse Mononoké){@Mononoke,=San};Fiona (Shrek){=Princesse Fiona};Shirahoshi{@}
m_mix|Sont des démons ou des diables|Lucifer;Méphistophélès;Hellboy;Denji{@};Diablo{@Tensei Shitara};Muzan Kibutsuji{@}
m_mix|Ont un rival éternel|Goku{@}=Vegeta;Naruto{@}=Sasuke;Sacha{@}=Régis;Lionel Messi=Cristiano Ronaldo;Rafael Nadal=Roger Federer
m_mix|Ont un costume vert|Peter Pan;Robin des Bois;Link;Maito Gai{@};Rock Lee{@};Green Lantern;Luigi
m_mix|Ont un costume rouge et bleu|Spider-Man;Superman;Captain America;Mario;Optimus Prime;Sacha{@}
m_mix|Peuvent devenir invisibles|Femme Invisible;Harry Potter=cape d'invisibilité;Frodon Sacquet=l'Anneau;Violet Parr;Tetsuya Kuroko{@}=presque
m_mix|Ont la super vitesse|Flash (DC){=The Flash Barry Allen};Sonic;Quicksilver;Minato{@}=l'Éclair jaune de Konoha;Kizaru{@};Bip Bip;Speedy Gonzales;Usain Bolt=pour de vrai
m_mix|Peuvent lire dans les pensées|Professeur Xavier{=Charles Xavier};Edward Cullen;Saiki Kusuo{@};Anya Forger{@};Jean Grey;Mewtwo{pk:150}
m_mix|Ont un pouvoir lié aux ombres|Shikamaru{@};Sung Jinwoo{@};Megumi Fushiguro{@};Gecko Moria{@};Peter Pan=son ombre s'enfuit
m_mix|Peuvent se dédoubler|Naruto{@}=clones de l'ombre;L'Agent Smith{=Agent Smith};Multiple Man;Twice{@}
m_mix|Sont des fantômes|Casper;Brook{@}=un squelette, presque;Beetlejuice;Mimi Geignarde;Danny Fantôme{=Danny Phantom};Nick Quasi-Sans-Tête
m_mix|Gros dormeurs célèbres|Ronflex{pk:143};Garfield;Zoro{@};Shikamaru{@};Nobita{@Doraemon};Homer Simpson
m_mix|Ont des yeux qui changent|Sasuke{@};Itachi{@};Lelouch{@};Kurapika{@};Obito{@}
g_film|Joués par Jamel Debbouze|Numérobis;Lucien (Amélie Poulain){=Le Fabuleux Destin d'Amélie Poulain};Saïd (Indigènes){=Indigènes film}
g_film|Films d'Alain Chabat|Astérix (Mission Cléopâtre){=Astérix et Obélix Mission Cléopâtre};Le Marsupilami{=Sur la piste du Marsupilami};RRRrrrr!!!{=RRRrrrr film};Didier (le chien){=Didier film}
g_film|Personnages de Shrek|Shrek;L'Âne (Shrek){=L'Âne Shrek};Fiona (Shrek){=Princesse Fiona};Le Chat Potté;Lord Farquaad;Ti-Biscuit{=Gingerbread Man Shrek}
g_film|Héros de La Reine des neiges|Elsa;Anna (La Reine des neiges){=Anna Frozen};Olaf;Kristoff;Sven (La Reine des neiges){=Sven Frozen};Hans (La Reine des neiges){=Hans Frozen}
g_film|Personnages de Toy Story|Woody (Toy Story){=Woody Toy Story};Buzz l'Éclair;Rex (Toy Story){=Rex Toy Story};Monsieur Patate;Jessie (Toy Story){=Jessie Toy Story};Zigzag (Toy Story){=Slinky Dog}
g_film|Héros de Pirates des Caraïbes|Jack Sparrow;Will Turner;Elizabeth Swann;Hector Barbossa;Davy Jones;Barbe Noire (Edward Teach){=Edward Teach}
g_film|Héros de Matrix|Neo;Trinity (Matrix){=Trinity Matrix};Morpheus (Matrix){=Morpheus Matrix};L'Agent Smith{=Agent Smith};L'Oracle (Matrix){=Oracle Matrix}
g_film|Héros de Fast & Furious|Dom Toretto;Brian O'Conner;Letty Ortiz;Luke Hobbs;Roman Pearce;Han Lue
g_foot|Ont joué au Real Madrid|Zinédine Zidane;Karim Benzema;Kylian Mbappé;Cristiano Ronaldo;Raphaël Varane;Aurélien Tchouaméni;Eduardo Camavinga;Ferland Mendy;Claude Makélélé;Jude Bellingham
g_foot|Ont joué au Barça|Lionel Messi;Thierry Henry;Antoine Griezmann;Ousmane Dembélé;Neymar;Ronaldinho;Jules Koundé;Lamine Yamal;Eric Abidal
g_foot|Ont joué à l'AC Milan|Paolo Maldini;Kaká;Andriy Shevchenko;Zlatan Ibrahimović;Olivier Giroud;Theo Hernandez;Mike Maignan;Ronaldinho
g_foot|Ont joué à Manchester City|Kevin De Bruyne;Erling Haaland;Sergio Agüero;Riyad Mahrez;Rodri;Phil Foden;Bernardo Silva;Benjamin Mendy
g_foot|Footballeurs devenus des mèmes|Cristiano Ronaldo=« Siuuu »;Zlatan Ibrahimović;Neymar=les roulades;Mario Balotelli=« Why always me ? »;Luis Suárez=les morsures
g_mus|Rappeurs français qui cartonnent|Ninho;Gazo;Tiakola;Werenoi;SDM (rappeur){=SDM rappeur};Jul;Damso
g_mus|Chanteuses françaises|Aya Nakamura;Angèle;Louane;Clara Luciani;Juliette Armanet;Vitaa;Indila;Mylène Farmer
g_mus|Rappeurs américains|Eminem;Jay-Z;Kanye West;Kendrick Lamar;Drake;Travis Scott;50 Cent;Snoop Dogg;Tupac Shakur;The Notorious B.I.G.
g_jv|Personnages de Minecraft|Steve (Minecraft){=Steve Minecraft};Creeper;Enderman;Alex (Minecraft){=Alex Minecraft};Herobrine
g_jv|Champions et méchants de Pokémon|Giovanni (Pokémon){=Giovanni Pokémon};Peter (Pokémon){=Lance Pokémon};Cynthia (Pokémon){=Cynthia Pokémon};Pierre{@Pokémon,=Takeshi};Ondine{@Pokémon,=Kasumi}
g_hist|Grands chefs militaires|Napoléon;Jules César;Alexandre le Grand;Hannibal Barca;Sun Tzu;Gengis Khan;Charles de Gaulle
`;