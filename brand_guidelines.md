# Charte GhostMarket

Boutique de clés de jeux, cartes cadeaux et abonnements, prix en francs CFA.
Langage : e-sport et jaquettes, noir total, un seul accent jaune néon, lettrage massif à coins coupés.
Les valeurs font foi dans `styles/base.css` (`:root`).

## Logo

- Fichiers : `public/ghostmarket-logo.svg` (complet), `public/ghostmarket-symbole.svg` (tuile seule), `components/ui/Logo.tsx`.
- « GH » et « ST » blancs, le « O » est une tuile jaune plus haute que les lettres, avec un fantôme anguleux. « MARKET » jaune, plus petit, sur la même ligne de base.
- Hauteur minimale : 26 px pour le logo complet, 16 px pour la tuile seule.
- Pas de dégradé, d'ombre ni d'autre couleur.

## Couleurs

| Jeton | Valeur | Emploi |
| --- | --- | --- |
| `--page` | `#000000` | fond de page |
| `--blanc` | `#000000` | panneaux, tenus par un filet |
| `--fond` | `#0B0B0B` | champs, boutons discrets |
| `--creux` | `#1A1A1A` | pistes, survols |
| `--trait` | `#2C2C2C` | filets |
| `--encre` | `#F5F5F2` | texte |
| `--gris` | `#B2B2AD` | texte secondaire |
| `--jaune` | `#FFEE1A` | action, remise, étoiles, choix en cours (texte noir dessus) |
| `--halo`, `--tube` | ombre courte | le néon : bouton principal, choix en cours, vente flash, fenêtre de recherche. Nulle part ailleurs, jamais avec `filter` |
| `--baisse` | `#5FE08A` | réussite seulement |
| `--alerte` | `#FF8A80` | erreur seulement |

Un seul accent. Les autres couleurs viennent des jaquettes.

## Texte et formes

- Deux polices. **Saira**, resserrée à 86 %, graisse 700 : titres, prix, chiffres. **Figtree** : tout ce qui se lit et les boutons. Rien sous 14 px, champs à 16 px au moins.
- Chiffres de même largeur pour les prix et les comptes à rebours. Apostrophes courbes, espace insécable avant les deux-points et le symbole %.
- Le vrai logo du jeu remplace son nom sur la fiche et le carrousel. Le nom reste écrit pour les lecteurs d’écran.
- Les logos de paiement (`components/ui/PayMark.tsx`) gardent leurs couleurs d’origine. On ne les recolore pas.
- Rayons 3 et 4 px. Les boutons ont le coin bas droit coupé (`--coupe`).
- Cartes sans cadre : image, plateforme, note, ventes, prix.
- Pas de point final dans les titres, pas d'emoji.

## Mouvement

- `transform` et `opacity` seulement, et rien d'autre que ce qui sert : carrousel, minuteur, ajout au panier, appui.
- Carrousel : 75 % de la largeur sur ordinateur, démarrage quand 75 % est visible, 10 secondes par affiche, même souris dessus (il n'attend que pendant un glissement ou un geste vers les boutons), arrêt si l'appareil demande moins d'animations.
- Cibles tactiles : 44 px au minimum. Contraste : 4,5 au minimum.
- Les logos des plateformes sont blancs au repos et prennent leur vraie couleur au survol, au toucher ou une fois choisis (`components/ui/BrandLogo.tsx`).
- Pas de barre fixe en bas au téléphone. Le logo, le panier et la recherche restent en haut.
- Devise : FCFA, USD ou EUR, tout en haut à droite. Les prix restent en francs CFA dans les données, les taux sont dans `lib/devises.ts`.
- Accueil : le carrousel et ses vignettes tiennent entiers dans le premier écran, juste sous l'en-tête. La phrase d'accueil vient dessous.
- Vente flash : ruban d'alerte hachuré jaune et noir (`.hachures`), qui glisse vers la droite. Réservé à la vente flash, immobile si l'appareil demande moins d'animations.
- Fortnite : logo du jeu en blanc, jaquettes carrées, pièce et nombre de V-Bucks sur l'image (`VBucks`). Les V-Bucks des packs de quêtes portent « à gagner ».
- Cartes cadeaux : illustration de la marque sans montant (`visual`), notre montant écrit par-dessus. Jamais une image avec un autre montant ou une autre devise.

## Vendeurs et stock certifié
- La fiche vend d’abord le stock certifié GhostMarket (fantôme, écusson et cadre néon). Les vendeurs indépendants suivent en lignes sobres : deux lettres, avis positifs, ventes, prix, achat.
- Le cadre néon et le bouton jaune sont réservés à la boutique. Une offre moins chère que la boutique porte « Le moins cher » : on ne la cache jamais.
- Le vendeur choisi s’écrit dans le panier, au paiement et sur le reçu.

## Vidéos du carrousel
- L’extrait ne part que si le débit suffit pour aller au bout sans se figer. Il passe une fois, puis rend la place à l’image. Jamais de boucle, de fondu ni de coupure sèche : le passage se fait par des lames en diagonale, noires à filet jaune (0,84 s), dans les deux sens.
- Au téléphone aussi, la vidéo part seule : MP4 d’abord sur Safari, WebM ailleurs, muette dans le HTML, et relancée au premier toucher si l’appareil la refuse (`lib/video.ts`).
- Un extrait qui affiche un titre ou un « Jouez maintenant » est remplacé par un autre du même jeu.
