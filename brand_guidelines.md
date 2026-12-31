# Charte GhostMarket

Boutique de clés de jeux, cartes cadeaux et abonnements, prix en francs CFA.
Langage : e-sport et jaquettes, noir mat, un seul accent jaune, lettrage massif à coins coupés.
Les valeurs font foi dans `styles/base.css` (`:root`).

## Logo

- Fichiers : `public/ghostmarket-logo.svg` (complet), `public/ghostmarket-symbole.svg` (tuile seule), `components/ui/Logo.tsx`.
- « GH » et « ST » blancs, le « O » est une tuile jaune plus haute que les lettres, avec un fantôme anguleux. « MARKET » jaune, plus petit, sur la même ligne de base.
- Hauteur minimale : 26 px pour le logo complet, 16 px pour la tuile seule.
- Pas de dégradé, d'ombre ni d'autre couleur.

## Couleurs

| Jeton | Valeur | Emploi |
| --- | --- | --- |
| `--page` | `#111111` | fond de page |
| `--blanc` | `#1A1A1A` | panneaux |
| `--fond` | `#222222` | champs, boutons discrets |
| `--creux` | `#2E2E2E` | pistes, survols |
| `--trait` | `#3B3B3B` | filets |
| `--encre` | `#F5F5F2` | texte, états choisis (texte noir dessus) |
| `--gris` | `#B2B2AD` | texte secondaire |
| `--jaune` | `#FFE800` | action, remise, étoiles, vente flash (texte noir dessus) |
| `--baisse` | `#5FE08A` | réussite seulement |
| `--alerte` | `#FF8A80` | erreur seulement |

Un seul accent. Les autres couleurs viennent des jaquettes.

## Texte et formes

- Archivo. Titres : graisse 850, largeur 114 %. Rien sous 14 px.
- Rayons 3 et 4 px. Les boutons ont le coin bas droit coupé (`--coupe`).
- Cartes sans cadre : image, plateforme, note, ventes, prix.
- Pas de point final dans les titres, pas d'emoji.

## Mouvement

- `transform` et `opacity` seulement, et rien d'autre que ce qui sert : carrousel, minuteur, ajout au panier, appui.
- Carrousel : 75 % de la largeur sur ordinateur, démarrage quand 75 % est visible, 5 secondes par affiche, attente au survol, arrêt si l'appareil demande moins d'animations.
- Cibles tactiles : 44 px au minimum. Contraste : 4,5 au minimum.
