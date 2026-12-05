---
uid: "0000475"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Homothéties"
source: "Manuel CNP 1986, 5ème année secondaire (Math-Sciences et Math-Technique), p. 317, Ex. 3.35"
title: "Lieu des milieux et des centres de gravité"
country: "Tunisie"
year: 1986
professor: null
difficulty: "Moyen"
points: null
tags: ["homothetie", "lieu-geometrique", "translation", "centre-de-gravite"]
provenance: "scan"
idea: "lieu-par-homothetie"
dressing: "lieu par translation puis homothétie"
rung: 2
---

On donne deux droites parallèles $D$ et $D'$ et un point $A$. Une droite $\Delta$ variable et appartenant à une direction donnée (non parallèle à $D$) coupe $D$ et $D'$ respectivement en $B$ et $C$.

1. Déterminer l'ensemble des points $I$, milieux de $[BC]$.

2. Déterminer l'ensemble des centres de gravité des triangles $ABC$.

---
## Solution

:::property[Homothétie]
L'homothétie $h$ de centre $\Omega$ et de rapport $k \neq 0$ associe à tout point $M$ le point $M'$ tel que $\overrightarrow{\Omega M'} = k\,\overrightarrow{\Omega M}$.

- Si $h(M) = M'$ et $h(N) = N'$, alors $\boxed{\overrightarrow{M'N'} = k\,\overrightarrow{MN}}$.
- L'image d'une droite est une droite **parallèle** ; une droite passant par $\Omega$ est **globalement invariante**.
- L'image d'un cercle de centre $\omega$ et de rayon $r$ est le cercle de centre $h(\omega)$ et de rayon $|k|\,r$.
:::

1. On fixe une position $\Delta_0$ de $\Delta$ ; elle coupe $D$ et $D'$ en $B_0$ et $C_0$, et on note $I_0$ le milieu de $[B_0C_0]$.

   Soit $\Delta$ une autre position, qui coupe $D$ et $D'$ en $B$ et $C$. Soit $t$ la translation de vecteur $\overrightarrow{B_0B}$, qui est un vecteur directeur de $D$.

   - $t$ transforme $D$ en $D$ et $D'$ en $D'$ (droites parallèles à son vecteur).
   - $t$ transforme $\Delta_0$ en la parallèle à $\Delta_0$ passant par $B$, c'est-à-dire $\Delta$.

   Donc $t(C_0)$ est sur $D'$ et sur $\Delta$ : $t(C_0) = C$. Une translation conserve les milieux : $t(I_0) = I$.

   Ainsi $\overrightarrow{I_0I} = \overrightarrow{B_0B}$ est un vecteur directeur de $D$ : $I$ est sur la droite $D_0$ parallèle à $D$ passant par $I_0$.

   Réciproquement, pour tout point $J$ de $D_0$, la droite de la direction donnée passant par $J$ coupe $D$ et $D'$ en deux points dont $J$ est le milieu (même raisonnement avec la translation de vecteur $\overrightarrow{I_0J}$).

   $$\boxed{\text{L'ensemble des points } I \text{ est la droite } D_0 \text{, parallèle à } D \text{ et à égale distance de } D \text{ et } D'}$$

2. Le centre de gravité $G$ de $ABC$ vérifie $\overrightarrow{AG} = \dfrac{2}{3}\,\overrightarrow{AI}$ : $G = h(I)$, où $h$ est l'homothétie de centre $A$ et de rapport $\dfrac{2}{3}$.

   Quand $I$ décrit $D_0$, $G$ décrit $h(D_0)$, droite parallèle à $D$.

   **Attention :** $ABC$ doit être un vrai triangle, donc $A \notin \Delta$. La droite de la direction donnée passant par $A$ donne un milieu $I^*$ à écarter, et le point $G^* = h(I^*)$ aussi.

   $$\boxed{\text{L'ensemble des centres de gravité est la droite } h(D_0) \text{ privée du point } G^*}$$

:::intuition
$B$ et $C$ glissent « ensemble » d'un même vecteur : leur milieu glisse aussi, parallèlement à $D$.
:::

:::trap
Oublier la position de $\Delta$ qui passe par $A$ : le triangle est alors aplati.
:::
