# Papillons des Sables — Direction artistique

Boutique e-commerce minimaliste de t-shirts imprimés à la demande (print-on-demand / dropshipping CatKissFish).
Les visuels produits sont colorés et expressifs (papillons aquarelle) : **l'interface reste neutre, sableuse et silencieuse** pour les laisser respirer.

## Palette

| Rôle | Token | Hex |
|---|---|---|
| Fond principal | `--sable` | `#EDE6DA` |
| Fond carte / surfaces | `--creme` | `#FAF7F2` |
| Texte principal | `--encre` | `#17150F` |
| Texte secondaire | `--graphite` | `#6B6558` |
| Bordures / filets | `--filet` | `#DDD3C2` |
| Accent (liens, prix, CTA secondaire) | `--dore` | `#A8763F` |
| Noir produit | `--noir` | `#141414` |

Pas de dégradé violet, pas d'ombre lourde. Les seules touches de couleur vive viennent des visuels papillons.

## Typographie

- Display : **Fraunces** (serif variable, optique douce) — titres, prix, nom de marque. `letter-spacing: -0.02em`.
- Corps : **Jost** (géométrique humaniste) — paragraphes, UI, navigation. Interlignage généreux (1.7).
- Micro-libellés : Jost `uppercase`, `tracking-[0.18em]`, 11–12px, couleur graphite.

## Mise en page

- Grille large : `max-w-[1240px]`, gouttières 24px mobile / 40px desktop.
- Beaucoup de vide vertical (sections `py-24` à `py-32`).
- Cartes produit sans ombre : image plein cadre sur `--creme`, filet 1px au survol seulement, léger zoom (scale 1.02) de l'image.
- Angles quasi droits : `rounded-none` pour les images, `rounded-full` réservé aux boutons pilule et pastilles de couleur.
- Boutons : plein encre (`bg-encre text-creme`) ou contour 1px. Pas d'icône décorative dans les CTA.

## Mouvement

Une seule orchestration au chargement : révélation en cascade (opacity + translateY 12px, décalage 60ms) des blocs de la page d'accueil, en CSS. Survols : transitions 200ms `ease-out` sur l'opacité et le filet. Rien d'autre.

## Images

- Mockups produits : t-shirt à plat sur fond sable `#EDE6DA`, cadrage 3:4 identique pour tous → la grille reste calme.
- Fichiers d'impression (PNG transparents) dans `/images/designs/` : ce sont les fichiers envoyés à CatKissFish.
- Mockups dans `/images/products/<slug>-<blanc|noir>.jpg` + visuel du motif seul `-motif.jpg`.

## Ton éditorial

Français, sobre, artisanal. Phrases courtes. On parle d'« impression à la demande », de « pièces imprimées après commande », jamais de « stock ».
