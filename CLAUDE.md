# Fiche de passation — site Tout'Net

Ce fichier est destiné à Claude. Il résume tout ce qu'il faut savoir pour faire évoluer le site **https://toutnet-nettoyage.fr** à la demande de **Quentin Soulié**, le gérant de Tout'Net.

---

## 1. Qui, quoi

- **Tout'Net** : nettoyage **intérieur** de véhicules, au domicile ou sur le lieu de travail du client. L'entreprise est basée à **Lavaur (Tarn, 81)** et intervient jusqu'à Toulouse, Albi, Castres, Gaillac et Lacaune.
- **Entreprise** : Quentin Soulié EI (entreprise individuelle), micro-entreprise. **TVA non applicable** (art. 293 B du CGI) : tous les prix sont **nets**, sans mention HT/TTC.
- **Ton interlocuteur** : Quentin. Il n'est pas développeur.
  - Réponds-lui **toujours en français**, simplement, sans jargon technique (pas de « commit », « merge », « JSON »… sans explication).
  - Dis-lui ce qui a changé sur le site, concrètement, et où le voir.
  - Pour une manipulation à faire de son côté (Google Agenda, GitHub…), donne des étapes numérotées, courtes, avec le nom exact des boutons.
- **Coordonnées publiques** :
  - téléphone et WhatsApp : 06 47 59 06 73 ;
  - email : tout.net81@gmail.com ;
  - Instagram : tout.net81.
- **Dépôt GitHub** : `contactsynhapse-maker/toutnet`. Il appartient à un ami de Quentin qui a construit le site avec lui. Quentin y est collaborateur avec son compte `toutnet81-art`.

## 2. Règles à respecter absolument

1. **Ne jamais inventer** un prix, une prestation, une durée, une coordonnée, un avis client ou une information légale. Si une information manque, **pose la question à Quentin** avant de l'écrire.
2. **Style** : sobre, clair, professionnel, « pas trop en mode IA ». Garde-toi des formules creuses, des emojis dans les textes du site et des superlatifs à répétition. Garde l'identité visuelle : bleu Tout'Net + jaune d'accent, police Poppins.
3. **Mobile d'abord** : la plupart des clients arrivent depuis un téléphone, souvent via le navigateur intégré d'Instagram. Chaque modification doit rester parfaite en largeur 375–390 px.
4. **Ne pas toucher** :
   - au fichier `CNAME`, qui fait fonctionner le nom de domaine ;
   - aux identifiants `id` des véhicules, formules et options dans `js/config.js`, qui sont liés au système de réservation (voir §5) ;
   - à `apiUrl`.
5. **Les frais de déplacement ne sont jamais affichés au client.** C'est une décision de Quentin.
6. **Pas de nouvelles dépendances externes** (CDN, polices Google, traceurs, cookies publicitaires). Le site est volontairement autonome : les polices sont hébergées dans le dépôt, il n'y a pas de bandeau cookies car il n'y a pas de traceurs. Ajouter Google Analytics, par exemple, imposerait un bandeau de consentement.

## 3. Comment le site est publié

- C'est un **site statique** (HTML, CSS, JavaScript sans framework ni étape de build), publié par **GitHub Pages** depuis la branche **`main`**, à la racine du dépôt. Le fichier `.nojekyll` désactive Jekyll.
- **Ce qui arrive sur `main` est en ligne 1 à 2 minutes plus tard**, sur https://toutnet-nettoyage.fr. Le nom de domaine est chez OVH et le HTTPS est géré par GitHub.
- Si ta session travaille sur une autre branche, la modification **n'est pas en ligne** tant qu'elle n'est pas sur `main`. Dans ce cas :
  - soit tu demandes à Quentin l'autorisation de pousser directement sur `main` ;
  - soit tu ouvres une pull request et tu lui expliques comment la fusionner (bouton vert **« Merge pull request »** puis **« Confirm merge »** sur GitHub).

  Dans tous les cas, dis-lui clairement si c'est en ligne ou pas encore.
- **24/11/2026 : Quentin a autorisé la mise en ligne directe sur `main`** pour vérifier chaque modification en temps réel.
- **Sauvegardes** : quand Quentin demande d'« enregistrer le site », crée une branche `sauvegarde-AAAA-MM-JJ` à partir de `main` (l'envoi d'étiquettes Git est bloqué depuis les sessions). Pour revenir à une sauvegarde, remets son contenu sur `main` après accord de Quentin. Sauvegardes existantes :
  - `sauvegarde-2026-11-24` : site d'origine (couleurs vives, carte de zone) ;
  - `sauvegarde-2026-11-26` : couleurs « bleu nuit / jaune mat », section « Chez vous ou à l'atelier », choix du lieu au début de la réservation.
  - `sauvegarde-2026-12-08` : deux formules (compromis / complet 3 h), nouveaux prix, devis avec photos, carrousel avant/après, avis clients en bas de page, atelier à Lavaur.
- **Cache des téléphones** : les fichiers CSS et JS sont appelés avec un numéro de version (`style.css?v=20261209-1`, dans `index.html`, `mentions-legales.html`, `decision.html`). **À chaque modification d'un fichier CSS ou JS, augmente ce numéro dans les trois pages**, sinon les téléphones (surtout le navigateur d'Instagram) gardent l'ancienne version. Pour une image remplacée sous le même nom, ajoute aussi `?v=N` à son chemin dans `config.js`.
- Après publication, invite Quentin à recharger la page sur son téléphone. Si l'ancienne version reste affichée, c'est le cache : tirer vers le bas pour recharger, ou attendre une minute.

## 4. Organisation des fichiers

```
index.html             page unique (sections : accueil, avantages, avant/après,
                       formules, tarifs, lieux, réservation, contact) + SEO (balises
                       meta, JSON-LD « AutoWash »)
css/style.css          tout le style ; couleurs en variables en haut (--c-blue,
                       --c-navy, --c-yellow…)
js/config.js           ★ TOUT LE CONTENU : textes, prix, formules, options, packs,
                       lieux (domicile / atelier), photos avant/après, réglages de la réservation
js/main.js             affichage des sections à partir de config.js, estimation
                       du prix, curseur avant/après
js/reservation.js      parcours de réservation (véhicules → adresse + créneau →
                       coordonnées → récapitulatif → « Valider ma demande »)
js/lieux.js            section « Chez vous ou à l'atelier » (cartes Domicile / Atelier)
js/devis.js            fenêtre « Demandez votre devis » + sélecteur de photos (réduites en JPEG
                       dans le navigateur, 6 max) ; tout bouton [data-devis] l'ouvre
decision.html          page privée de Quentin pour Accepter / Refuser une demande
                       (ouverte depuis l'email ; exclue des moteurs via robots.txt)
mentions-legales.html  mentions légales + confidentialité + conditions de réservation
reservation/           code du serveur de réservation (Google Apps Script) :
                       Code.gs, appsscript.json, GUIDE.md
assets/                logo, favicon, photos avant/après (photos/),
                       photos de véhicules (vehicules/), polices (fonts/)
sitemap.xml, robots.txt, CNAME
```

> Le `README.md` date de la construction du site et n'est plus entièrement à jour : par exemple, les mentions légales sont désormais remplies. En cas de doute, **ce fichier fait foi**.

**Dans 90 % des cas, une demande de Quentin se règle dans `js/config.js`.** Chaque rubrique y est commentée.

### Contenu actuel de `js/config.js`, pour s'y retrouver vite

- `identite` : nom, logo, accroche de l'accueil, slogan. Accueil (01/12/2026) : badge « Nettoyage intérieur de véhicules », titre « Service de nettoyage », sous la phrase d'accroche seulement « À domicile ou à l'atelier de Lavaur » (plus de prix « À partir de » en haut, demande de Quentin).
- `contact` : téléphone, WhatsApp, email, Instagram. Chaque moyen renseigné crée automatiquement un bouton dans la section Contact. Le numéro est au format international sans « + » (`33647590673`).
- `presentation` : section « Qui suis-je ? », **masquée tant que `texte` est vide**. Elle attend un texte et une photo de Quentin.
- `avantages` : les 4 encarts sous l'accueil.
- `vehicules` : types de véhicules et prix. Pour chacun, `prix["formule-1"]` (Le compromis) est le bas de la fourchette et `prix["formule-2"]` (Nettoyage intérieur complet) le haut ; `prixMin` / `prixMax` alimentent le tableau Tarifs. **Si tu changes un prix, mets à jour les deux endroits.** `devis: true` = pas de prix, « Sur devis » partout (l'estimation affiche alors « X € + devis »). `note` = exemples de modèles affichés sous le nom.

  | Véhicule (`id`) | Le compromis | Nettoyage intérieur complet |
  |---|---|---|
  | Citadine (`citadine`) | 69 € | 109 € |
  | Berline (`berline`) — ex. 308, Golf, 330d | 79 € | 129 € |
  | SUV (`break-suv`) — ex. 3008, Tiguan, Sportage | 89 € | 139 € |
  | 7 places (`7-places`) | 99 € | 159 € |
  | Voiture commerciale (`commercial`) | sur devis (« autour de 110 €, selon l'état du véhicule ») | sur devis |

  09/12/2026 : prix en « …9 » (tableau ci-dessus ; 7 places complet resté à 159 €, commerciale inchangée). 03/12/2026 : prix du compromis inversés (Berline 90 €, SUV 100 €) et Berline affichée avant le SUV. Camion et Utilitaire ont été retirés le 26/11/2026. `berline` est un nouvel id (27/11/2026) ; Quentin a ajouté ses lignes dans l'onglet « Durées » et mis toutes les durées à jour le 27/11/2026 (formule-1 = 90, options = 30). **02/12/2026 : formule-2 passe à 180 min** dans `config.js` et `Code.gs` ; l'onglet « Durées » de la feuille doit aussi passer à 180 (la session n'a pas accès à la feuille : le connecteur Google relié n'est pas le compte tout.net81). Photo de la berline (`assets/vehicules/berline.jpg`, berline noire) fournie par Quentin (libre de droits selon lui), détourée avec rembg et posée sur fond blanc 640 × 280 avec une ombre douce.

- `formules` : deux formules, affichées dans cet ordre (27/11/2026 : compromis à gauche, complet à droite, **même taille** ; le complet reste en bleu avec le badge « Recommandée »).
  - `formule-1` **Le compromis** (prix d'appel), environ **1 h 30** : aspiration de l'intérieur, nettoyage des plastiques, nettoyage des vitres, lustrage des plastiques. À ne pas présenter comme un mauvais choix.
  - `formule-2` **Nettoyage intérieur complet** (badge « Recommandée »), environ **3 h** (depuis le 02/12/2026, avant 2 h 30) : aspiration complète, coffre, dépoussiérage des plastiques, vitres et pare-brise, contours de portières, shampouinage des sièges par extraction.

  Sur les cartes de la section Formules, **seul « À partir de » est affiché** (69 € et 109 €, calculés automatiquement : le moins cher des véhicules), plus de liste de prix par véhicule (01/12/2026). Le tableau Tarifs reste détaillé.

  Dans la réservation, après « domicile / atelier », le client voit les deux formules en **deux colonnes** (« à partir de » le prix citadine), puis le type de véhicule, puis les options. Champs : `etiquette`, `nom`, `nomCourt` (colonnes de la réservation), `sousTitre`, `duree`, `accroche`, `inclus`, `badge`, `miseEnAvant`.
- `options` : Véhicule très sale **+30 €** (ajusté sur place) et Beaucoup de poils d'animaux **+20 €**. Le prix des options **s'ajoute** à celui de la formule (exemple affiché sur le site : SUV en nettoyage intérieur complet très sale = 139 + 30 = 169 €). **Chaque option ajoute 30 min** à la durée..
- `packs` : remise selon le nombre de véhicules d'une même réservation. Famille −10 % de 2 à 4 véhicules, Flotte entreprise −15 % dès 5 véhicules. Avec `appliquer: true`, la remise est déduite de l'estimation.
- `sectionLieux` : titre et intro de la section « Chez vous ou à l'atelier ». **Il n'y a plus de carte ni de « zone »** (décision de Quentin, 24/11/2026) : à domicile (déplacements Toulouse, Albi, Castres, Lavaur, Graulhet, Gaillac, Lacaune ; Quentin apporte produits, machines et séchage, le client prévoit une prise électrique et un point d'eau) ou à l'atelier de Lavaur. Sous les cartes, encadré « Une question sur votre domicile ? » avec le numéro.
- `galerie` : photos avant/après, avec `titre`, `description` (phrase affichée sous le titre), `avant` et `apres`.
  - Depuis le 27/11/2026, la section « Résultats — Avant / Après » (sous-titre « À vous de faire partie des clients satisfaits, comme eux. ») est un **carrousel horizontal** (flèches + points, `initCarrousel()` dans `main.js`) ; toutes les comparaisons y sont affichées en **carré**. Paires actuelles : Volkswagen Tiguan, Citroën C3 (photos de Quentin), Banquette arrière, Coffre.
  - Les deux photos d'une paire doivent avoir **le même cadrage et les mêmes dimensions**, sinon le curseur décale l'image.
  - Format JPG, 1200–1600 px de large, moins de 500 Ko environ.
  - Si Quentin envoie des photos de téléphone (HEIC, très lourdes, pas alignées), convertis-les en JPG, redimensionne et recadre-les à l'identique avant de les ajouter dans `assets/photos/`.
- `reservation.offreFidelite` (01/12/2026) : message « Après cette réservation : −10 % sur votre prochain nettoyage, pour vous ou pour un proche. », affiché dans la réservation dès qu'une formule est choisie (vide = masqué). Conditions de l'offre (durée, comment en profiter) pas encore précisées par Quentin.
- `reservation` : `lieux` (Domicile / Atelier : textes, villes, adresse de l'atelier, utilisés par la section Lieux et par la 1re question de la réservation), `apiUrl` (adresse du serveur Google, **ne pas modifier**), `mentionEstimation` (texte sous le prix estimé) et `durees` (durées de secours ; voir §5).

## 5. Réservation en ligne (Google)

- **Parcours** : le client choisit d'abord **À domicile** ou **À l'atelier** (Lavaur), puis la formule (deux colonnes), le type de véhicule et les options. Les boutons « Réserver » mènent à `#choix-lieu`. Pour l'atelier, aucune adresse n'est demandée : le site envoie « Atelier Tout'Net, 81500 Lavaur » et le champ `lieu`.
- **Adresse de l'atelier (décision de Quentin, 27/11/2026)** : **le site n'affiche que « Lavaur »**. L'adresse exacte est rangée dans l'onglet « Réglages » de la feuille Google (clé `adresse_atelier`) et n'apparaît que dans l'e-mail de **confirmation** envoyé au client (et pour Quentin : agenda, e-mail de demande, calcul des trajets). Ne l'écris jamais dans `config.js`, `Code.gs` ni dans ce fichier : tout le dépôt est publié sur le site. Seule exception : les mentions légales, qui doivent légalement indiquer l'adresse de l'entreprise. Le client **dépose son véhicule** : l'e-mail de confirmation d'un rendez-vous à l'atelier contient un encadré « Votre rendez-vous à l'atelier » (« Vous aurez rendez-vous à Lavaur, à l'atelier : [adresse_atelier]. » + réglage `consignes_atelier`, par défaut « Veuillez sonner, puis déposer les clés dans la boîte aux lettres. »). Ajouté le 01/12/2026 : **nécessite le redéploiement de `Code.gs`**.

Le serveur tourne sur le **compte Google de Tout'Net** (tout.net81@gmail.com), avec Google Apps Script. Le code est dans `reservation/Code.gs`. Le site l'interroge via `apiUrl`.

- **Disponibilités** : Quentin crée des événements, par exemple « dispo », dans l'agenda Google **« Tout'Net — Disponibilités »**. Le site ne propose que les heures de début où **toute la durée de l'intervention tient dans une plage de dispo**, sans chevaucher un rendez-vous existant, avec un battement de 30 min et le temps de trajet calculé par Google Maps.
  - Exemple réel : une dispo de 17 h 30 à 20 h (2 h 30) ne permet **pas** une formule 2 (3 h). Elle permet une formule 1 (2 h) à 17 h 30 ou 18 h.
  - Si Quentin dit « mes dispos n'apparaissent pas », vérifie d'abord ce point. Rappelle aussi le délai minimum de 24 h avant un rendez-vous et l'horizon de 45 jours (onglet « Réglages »).
- **Rendez-vous** : chaque demande crée un événement « ⏳ À CONFIRMER » dans l'agenda **« Tout'Net — Rendez-vous »** et une ligne dans la feuille Google Sheets **« Tout'Net — Réservations »**. Quentin reçoit un email avec **Accepter / Refuser**. Ces boutons ouvrent `decision.html`, où il peut ajouter un message personnel au client. Le client reçoit un email à chaque étape.
- **Estimation affichée au client** (27/11/2026) : lignes du véhicule, puis **« Montant total »** et juste dessous **« Durée estimée »** (formule : 1 h 30 ou 3 h, + 30 min par option). Cette durée affichée vient de `reservation.durees` dans `config.js` ; le calcul des créneaux, lui, utilise l'onglet « Durées » de la feuille Google : les deux doivent rester identiques.
- **Devis avec photos** (27/11/2026) : pour un véhicule `devis: true` (voiture commerciale), la réservation affiche un encart « Demandez votre devis » ; le tableau Tarifs a un lien « Demander un devis » ; dans la grille « Type de véhicule », une case « Sur devis » (demande particulière, véhicule « Autre ») occupe l'emplacement libre et ouvre la même fenêtre. **Ne pas ajouter de ligne au tableau Tarifs pour cela** (demande de Quentin). La fenêtre envoie au serveur l'action `devis` (prénom, nom, téléphone, e-mail, véhicule, formule souhaitée, demande, photos en base64) : `demanderDevis()` dans `Code.gs` envoie à Quentin un e-mail avec les photos en pièces jointes (réponse directe au client) et un accusé de réception au client. À l'étape « Coordonnées » d'une réservation contenant un véhicule sur devis, le client peut aussi joindre des photos, ajoutées à l'e-mail « Nouvelle demande ». **`Code.gs` redéployé par Quentin le 27/11/2026, test de devis réussi** (e-mail avec photos reçu). En cas d'échec du serveur, le site affiche un message de secours (téléphone + lien e-mail).
- **Réglages sans toucher au code** : dans la feuille Google, l'onglet **« Réglages »** contient le battement, la marge de trajet, le pas des créneaux, le délai minimum, l'horizon et l'email de notification. L'onglet **« Durées »** contient la durée de chaque véhicule × formule et des options. **Une fois le serveur installé, ce sont les durées de l'onglet « Durées » qui comptent**, pas celles de `config.js`.
- **Changer un prix ou un texte** : uniquement `js/config.js`. Le serveur ne calcule pas les prix : il reçoit l'estimation affichée au client.
- **Ajouter un type de véhicule, une formule ou une option** : il faut modifier trois endroits.
  1. Dans `js/config.js`, avec un nouvel `id` en minuscules et tirets.
  2. Dans `reservation/Code.gs`, les listes `VEHICULES` / `FORMULES` / `OPTIONS` et `DUREES_DEFAUT`, avec le même `id`.
  3. Côté Google, à faire **par Quentin**, guide-le :
     - ouvrir la feuille « Tout'Net — Réservations », puis **Extensions → Apps Script** ;
     - remplacer tout le contenu de `Code.gs` par la nouvelle version ;
     - enregistrer, puis **Déployer → Gérer les déploiements → ✏️ → Version : Nouvelle version → Déployer**. L'adresse `/exec` ne change pas ;
     - ajouter la ligne de durée correspondante dans l'onglet « Durées ».

     S'il a plusieurs comptes Google, il doit le faire dans une **fenêtre de navigation privée** connectée uniquement à tout.net81@gmail.com. Sinon Google affiche « Impossible d'ouvrir le fichier ».
- Toute modification de `Code.gs` dans le dépôt **n'a aucun effet** tant qu'elle n'a pas été recopiée et redéployée dans Apps Script. Dis-le toujours à Quentin.

## 6. Informations légales (`mentions-legales.html`)

Déjà en place :
- éditeur : Quentin Soulié EI, SIRET 130 691 470 00012, APE 4520A, TVA non applicable (art. 293 B du CGI) ;
- hébergeur : GitHub ;
- politique de confidentialité ;
- conditions de réservation : **annulation gratuite jusqu'à 24 h avant**, **paiement sur place à la fin de la prestation**.

Avant d'envoyer sa demande, le client coche une case d'acceptation des conditions.

Depuis le 27/11/2026, le petit texte sous l'estimation (`mentionEstimation`) et les conditions précisent : « Quentin (Tout'Net) se réserve le droit de vérifier sur place l'état du véhicule afin d'adapter la prestation. » (Volontairement discret, à la demande de Quentin.)

**Reste à faire** : le **médiateur de la consommation**, obligatoire pour une entreprise qui vend à des particuliers. Un emplacement surligné en jaune (`<span class="todo">`) attend son **nom** et l'**adresse de son site**. Quand Quentin les donne, remplace le `<span class="todo">…</span>` par le texte final, avec un lien vers le site du médiateur. Supprime aussi la règle CSS `.todo` en haut du fichier si plus rien ne l'utilise.

Si une modification touche aux conditions (annulation, paiement, prix…), mets à jour cette page en cohérence, et préviens Quentin que c'est un engagement envers ses clients.

## 7. Référencement (SEO)

- Le site est déclaré dans **Google Search Console**, avec le sitemap `https://toutnet-nettoyage.fr/sitemap.xml`.
- Il existe une **fiche Google Business Profile** « Tout'Net », de catégorie « Service d'esthétique automobile », en zone desservie avec l'adresse masquée.
- Dans `index.html`, il y a la balise `<title>`, la `meta description`, les balises Open Graph et un bloc **JSON-LD** (`AutoWash`). Ce bloc contient notamment `priceRange` (69 € – 159 €), `areaServed` et les coordonnées. **Si les prix, la zone ou les coordonnées changent, mets aussi ces balises à jour.** La meta description mentionne « Dès 69 € ».
- Si une nouvelle page est créée, ajoute-la dans `sitemap.xml`. Les pages privées comme `decision.html` en sont exclues et restent bloquées dans `robots.txt`.

## 8. Idées et demandes en attente

- **Bouton « Laisser un avis Google »** : en ligne (prêt depuis le 27/11/2026 (encadré dans Contact + lien « ★ Laisser un avis Google » en bas de page), activé le 27/11/2026 avec le lien fourni par Quentin (`contact.avisGoogle` dans `config.js`, trouvé via Google Maps / business.google.com → « Demander des avis »). Ne fabrique jamais ce lien toi-même. Plus tard : afficher la note et le nombre d'avis (demande de Quentin) ; le faire automatiquement demande l'API Google Places (clé, service externe) : à discuter avec lui avant.
- **Avis Google affichés sur le site** (03/12/2026) : section `#avis` « Avis clients — Ce que disent nos clients » (tout en bas, après Contact, demande de Quentin ; elle masque alors l’encadré avis de Contact et affiche le lien « Avis » du menu), remplie par `js/avis.js` qui appelle le serveur (`?action=avis`). `avisGoogle()` dans `Code.gs` lit la note, le nombre d'avis et jusqu'à 5 avis via l'**API Google Places (New)**, cache 6 h (≤ 4 appels/jour). Il faut : clé d'API dans les **propriétés du script** (`GOOGLE_PLACES_KEY`, jamais dans le dépôt), `google_place_id` dans l'onglet « Réglages » (fonction `trouverPlaceId()` pour le trouver), redéploiement. La section reste **masquée** tant que ce n'est pas configuré ou qu'il n'y a aucun avis. Le projet Google Cloud demande un compte de facturation : conseiller un plafond de requêtes. **03/12/2026 : Quentin a mis l'automatisation Google en pause** (pas de carte pour l'instant). À la place : avis saisis à la main dans `config.js` → `avisClients` (note, nombre, lienGoogle, avis : auteur, note, texte ; pas de date, demande de Quentin), prioritaires sur le serveur. Recopier les avis Google tels quels, ne jamais en inventer.
- **Section « Qui suis-je ? »** : texte et photo de Quentin (`presentation` dans `config.js`).
- **Médiateur de la consommation** : voir §6.
- **Photos** : remplacer les photos de véhicules génériques (`assets/vehicules/`) par de vraies photos si Quentin en fournit, et ajouter de nouvelles paires avant/après au fil des prestations.
- **Horaires** : `contact.horaires` est vide. À remplir si Quentin le souhaite.

## 9. Vérifier avant de publier

1. Lancer un serveur local à la racine du dépôt : `python3 -m http.server 8000`, puis ouvrir `http://localhost:8000`.
2. Vérifier qu'il n'y a **aucune erreur JavaScript** dans la console. Une virgule oubliée dans `config.js` casse tout le site.
3. Vérifier le rendu en **largeur téléphone (390 px)** et ordinateur (1280 px), par exemple avec Playwright si disponible : faire une capture et la regarder.
4. Pour la réservation, aller jusqu'à l'étape du calendrier suffit. **Ne pas envoyer de vraie demande de test** sans prévenir Quentin : elle bloquerait un créneau dans son agenda et lui enverrait un email.
5. Résumer à Quentin, en quelques lignes, ce qui a changé, et préciser si c'est en ligne (voir §3).

## 10. Problèmes déjà rencontrés (pour ne pas les refaire)

- L'attribut `hidden` est forcé par `[hidden]{display:none!important}` dans le CSS, parce que `.btn` le surchargeait. Ne retire pas cette règle.
- La carte de zone (Leaflet) a été retirée le 24/11/2026.
- Les photos de véhicules ont un fond blanc et une ombre au sol douce et fondue. Une nouvelle photo doit être retouchée de la même façon pour rester homogène.
- Google refuse les photos HEIC pour la fiche Business : il faut les convertir en JPG.
