/* Hot Take : une take par ligne, rangées par sous-catégorie. Rien qui vise une origine ou une religion. */
const HOT_RAW={
h_food:`
L'ananas sur la pizza, c'est excellent.
Les céréales se versent après le lait.
Le ketchup avec les pâtes, c'est parfaitement normal.
Les frites molles sont meilleures que les croustillantes.
Le chocolat blanc n'est pas du chocolat.
On dit « pain au chocolat », et ceux qui disent « chocolatine » font les intéressants.
La mayonnaise est la meilleure sauce du monde, loin devant.
Le couscous du dimanche bat n'importe quel restaurant étoilé.
Le tacos français n'est pas un tacos et c'est très bien comme ça.
McDo est surcoté.
Les pâtes froides du lendemain sont meilleures que les pâtes chaudes.
Le riz est meilleur que les pâtes.
Les sushis, c'est surcoté.
Boire de l'eau tiède devrait être puni.
Les olives gâchent tout ce qu'elles touchent.
La pizza froide au petit-déjeuner, c'est un repas complet.
Le fromage ne devrait pas aller sur le poisson, jamais.
Les raisins secs dans un plat, c'est une trahison.
Le Nutella est moins bon que les autres pâtes à tartiner.
Un kebab sans sauce blanche, ce n'est pas un kebab.
Les croûtes de pizza, on les laisse, c'est un manche.
Le jus avec de la pulpe devrait être interdit.
La glace à la vanille est la meilleure, les autres parfums font du cinéma.
Les chips doivent être mangées avec des baguettes pour rester propre.
Manger au lit est un des plus grands plaisirs de la vie.
Le petit-déjeuner salé écrase le petit-déjeuner sucré.
Les plats de ta mère ne sont pas si bons, tu es juste habitué.
`,
h_life:`
Se doucher le matin est mieux que le soir, et de très loin.
Les gens qui dorment avec des chaussettes sont louches.
Le réveil en plusieurs sonneries est une torture inutile.
L'hiver est bien meilleur que l'été.
Les chats sont des colocataires qui ne paient pas de loyer.
Les chiens sont surcotés.
Faire son lit ne sert absolument à rien.
Appeler sans prévenir devrait être interdit.
Les messages vocaux de plus d'une minute sont une agression.
Celui qui met le volume sur un chiffre impair a un problème.
Les anniversaires après 18 ans n'ont plus aucun intérêt.
Les mariages sont surtout longs et chers.
On devrait pouvoir faire la sieste au travail.
Arriver en retard de 10 minutes, ça ne compte pas.
Les vacances à la mer, c'est juste s'ennuyer avec du sable partout.
Le camping, c'est payer pour être SDF.
La liberté, c'est de ne pas répondre à un message.
Les gens qui applaudissent quand l'avion atterrit ont raison.
Se lever à 5 h ne fait de personne quelqu'un de meilleur.
Le dimanche est le pire jour de la semaine.
`,
h_couple:`
Au premier rendez-vous, chacun paie sa part.
Fouiller le téléphone de l'autre, c'est déjà avoir rompu.
On peut rester ami avec son ex.
La jalousie n'est pas une preuve d'amour.
Si ça met plus de 24 h à répondre, il n'y a pas d'intérêt.
La Saint-Valentin est une arnaque commerciale.
L'argent compte plus que le physique à long terme.
Faire chambre à part sauve des couples.
Un couple doit partager ses mots de passe.
On ne présente pas quelqu'un à ses parents avant un an.
Offrir de l'argent est le meilleur des cadeaux.
Les couples qui postent tout sur les réseaux vont le moins bien.
Aimer les posts d'autres personnes quand on est en couple, c'est limite.
La demande en mariage en public met une pression malhonnête.
L'amour à distance ne marche jamais.
Il vaut mieux être seul que mal accompagné, et la plupart sont mal accompagnés.
Le coup de foudre n'existe pas, c'est juste le physique.
Celui qui conduit choisit la musique, même en couple.
`,
h_friend:`
Prêter de l'argent à un ami, c'est perdre les deux.
Sortir avec l'ex d'un ami est impardonnable.
Un ami qui annule à la dernière minute trois fois n'est plus un ami.
Il faut dire à son ami que sa tenue est moche.
On a au maximum deux vrais amis, les autres sont des connaissances.
Partager l'addition à parts égales est injuste.
Si un ami voit son pote se faire tromper, il doit tout dire.
Venir chez quelqu'un les mains vides est inacceptable.
Les amitiés entre collègues ne sont pas de vraies amitiés.
Un ami ne doit pas dire « je suis là dans 5 minutes » quand il n'est pas parti.
Les groupes de discussion devraient s'auto-détruire au bout d'un mois.
Les meilleurs amis, c'est un concept d'école primaire.
La famille passe toujours avant les amis, même quand elle a tort.
L'aîné de la fratrie a la vie la plus dure.
Le petit dernier a été beaucoup trop gâté, et il le sait.
`,
h_anime:`
Naruto est meilleur que One Piece.
One Piece est bien trop long pour être conseillé à quelqu'un.
Dragon Ball Z est surcoté si on ne l'a pas vu enfant.
La fin de L'Attaque des Titans est réussie.
La VF est meilleure que la VO sur les grands classiques.
Demon Slayer, c'est surtout de belles animations.
Goku est un très mauvais père.
Sasuke ne méritait pas d'être pardonné.
Sakura est un personnage injustement détesté.
Les fillers devraient tous disparaître.
Death Note aurait dû s'arrêter à la mort de L.
Hunter x Hunter est le meilleur shōnen de l'histoire.
Jujutsu Kaisen a trop tué ses personnages pour qu'on s'attache.
Bleach a le meilleur style de tous les shōnen.
Fairy Tail gagne tout grâce à l'amitié et c'est lassant.
Fullmetal Alchemist: Brotherhood est intouchable et on n'a pas le droit d'en dire du mal.
Inazuma Eleven est le meilleur animé de sport.
Blue Lock est meilleur que Haikyu.
Les vieux animés avaient de meilleurs openings que les récents.
Solo Leveling est surcoté.
My Hero Academia est devenu ennuyeux à partir de la moitié.
Black Clover mérite beaucoup plus de respect.
Yu Yu Hakusho est meilleur que tout ce qui sort aujourd'hui.
Gintama est le meilleur animé que personne ne finit.
Saint Seiya a très mal vieilli.
Lire le manga avant de voir l'animé gâche tout.
`,
h_foot:`
Messi est devant Ronaldo, et le débat est clos.
Ronaldo est plus grand que Messi parce qu'il a réussi partout.
La Ligue 1 est un bon championnat, arrêtez de vous plaindre.
La VAR a tué la joie du foot.
La Coupe d'Afrique est plus excitante que l'Euro.
Un grand gardien vaut plus qu'un grand attaquant.
Le Ballon d'Or est devenu un concours de popularité.
Zidane est surtout resté célèbre pour quelques grands matchs.
Neymar a gâché son talent.
Le PSG n'aura jamais de vrais supporters.
Les supporters de l'OM vivent dans le passé.
La séance de tirs au but est une loterie injuste.
Un joueur qui part pour l'argent a raison.
Le foot de rue forme de meilleurs joueurs que les centres.
Le basket est plus spectaculaire que le foot.
Les jeux de foot d'aujourd'hui sont moins amusants qu'avant.
`,
h_rap:`
Le rap d'avant était bien meilleur.
Jul est un génie.
Booba est le patron du rap français, personne ne l'a dépassé.
Les albums de plus de 15 titres sont du remplissage.
L'autotune a sauvé le rap.
Écouter la musique en accéléré devrait être interdit.
La K-pop est meilleure que la pop américaine.
Les paroles ne comptent pas, seule la prod compte.
Un featuring raté peut détruire un très bon album.
Les concerts sont trop chers pour ce qu'ils offrent.
Le raï et l'afro font plus danser que n'importe quel rap.
Les musiques de film sont sous-estimées.
Les chansons de Disney en VF sont meilleures qu'en VO.
Ninho fait toujours la même chose.
`,
h_jv:`
La PlayStation écrase la Xbox.
Nintendo vend trop cher des jeux recyclés.
Jouer sur téléphone, ce n'est pas être joueur.
Celui qui joue en mode facile a bien raison.
Fortnite est un très bon jeu et vous le savez.
Les jeux d'avant étaient plus durs et meilleurs.
La manette est meilleure que le clavier-souris.
Mario Kart détruit plus d'amitiés que l'argent.
Les micro-transactions devraient être interdites.
Minecraft est le meilleur jeu jamais créé.
Regarder quelqu'un jouer est plus drôle que jouer.
Camper dans un jeu de tir est une stratégie respectable.
`,
h_net:`
Les influenceurs ne font pas un vrai métier.
Les réseaux sociaux devraient être interdits avant 16 ans.
TikTok a détruit notre capacité à nous concentrer.
Filmer des inconnus sans leur accord devrait être puni sévèrement.
Filmer ses enfants pour des vues est inacceptable.
Les commentaires devraient être signés de son vrai nom.
On était plus heureux sans smartphone.
Les vidéos de bonnes actions filmées sont surtout de la pub.
L'intelligence artificielle va rendre les gens paresseux.
Regarder son téléphone à table est la pire impolitesse.
Les films à la maison sont mieux qu'au cinéma.
Les spoilers après une semaine sont autorisés.
`,
h_work:`
La semaine de quatre jours devrait être obligatoire.
Les devoirs à la maison ne servent à rien.
Les diplômes ne prouvent pas l'intelligence.
Le télétravail est mieux pour tout le monde.
Il vaut mieux un métier qu'on déteste bien payé qu'un métier passion mal payé.
Les réunions pourraient presque toutes être un message.
L'école devrait apprendre à gérer son argent avant les maths avancées.
Il faut changer de travail tous les trois ans.
Être son propre patron, c'est surtout travailler plus pour moins.
Le permis devrait être repassé après 70 ans.
Les pourboires devraient disparaître au profit de meilleurs salaires.
Les uniformes à l'école sont une bonne idée.
L'argent fait le bonheur.
`,
h_hf:`
Les hommes sont plus dramatiques que les femmes quand ils sont malades.
Les femmes gardent rancune plus longtemps que les hommes.
Les tâches ménagères doivent être divisées exactement en deux.
Les hommes aussi devraient pouvoir pleurer sans qu'on en fasse un sujet.
Les femmes conduisent mieux que les hommes.
Les hommes mettent plus de temps à se préparer qu'ils ne l'avouent.
C'est à celui qui gagne le plus de payer le plus.
N'importe qui peut faire la demande en mariage, pas seulement l'homme.
Le congé du deuxième parent devrait être aussi long que celui de la mère.
Les hommes sont de plus grands commères que les femmes.
L'amitié entre un homme et une femme est possible sans ambiguïté.
`
};
