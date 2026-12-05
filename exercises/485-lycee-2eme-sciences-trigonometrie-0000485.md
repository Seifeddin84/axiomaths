---
uid: "0000485"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Trigonométrie"
source: "Axiomaths"
title: "Tangente et sécante : le produit qui ne change pas"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["cercle", "tangente", "pythagore", "puissance-d-un-point"]
provenance: "adapted"
adapted_from: "résultat classique (puissance d'un point par rapport à un cercle), démontré avec Pythagore"
idea: "triangles-semblables"
dressing: "tangente et sécante, puissance d'un point"
rung: 3
---

Soit $\mathscr{C}$ un cercle de centre $O$ et de rayon $R$, et $P$ un point extérieur à $\mathscr{C}$. La droite $(PT)$ est tangente à $\mathscr{C}$ en $T$. Une droite passant par $P$ coupe $\mathscr{C}$ en $A$ et $B$, avec $A$ entre $P$ et $B$. On note $H$ le milieu de $[AB]$.

![Figure](/exercises/images/485-lycee-2eme-sciences-trigonometrie-0000485.png)

1. Montrer que $PT^2 = PO^2 - R^2$.

2.
   a. Justifier que $(OH) \perp (AB)$.

   b. Montrer que $PA = PH - HA$ et $PB = PH + HA$. En déduire que $PA \times PB = PH^2 - HA^2$.

   c. En utilisant les triangles $OHP$ et $OHA$, montrer que $PA \times PB = PO^2 - R^2$.

3. En déduire que $PT^2 = PA \times PB$ : le produit $PA \times PB$ ne dépend pas de la droite choisie.

4. Application : $R = 3$ et $PO = 5$. Calculer $PT$. Si $PA = 2{,}5$, calculer $PB$ et $AB$.

---
## Solution

:::property[Théorème de Pythagore et tangente]
La tangente en $T$ est perpendiculaire au rayon $[OT]$. Dans un triangle rectangle, le carré de l'hypoténuse est la somme des carrés des deux autres côtés.
:::

1. Le triangle $OTP$ est rectangle en $T$ (tangente perpendiculaire au rayon). Pythagore :

   $$\displaystyle PO^2 = OT^2 + PT^2 = R^2 + PT^2 \implies \boxed{PT^2 = PO^2 - R^2}$$

2.
   a. $OA = OB = R$ : le triangle $OAB$ est isocèle en $O$, et la médiane $(OH)$ est aussi la hauteur. Donc $(OH) \perp (AB)$.

   b. Sur la droite, dans l'ordre $P$, $A$, $H$, $B$ : $PA = PH - HA$ et $PB = PH + HB = PH + HA$ ($H$ milieu de $[AB]$).

      $$\displaystyle PA \times PB = (PH - HA)(PH + HA) = PH^2 - HA^2$$

   c. Pythagore dans $OHP$ rectangle en $H$ : $PH^2 = PO^2 - OH^2$.

      Pythagore dans $OHA$ rectangle en $H$ : $HA^2 = R^2 - OH^2$.

      $$\displaystyle PA \times PB = (PO^2 - OH^2) - (R^2 - OH^2) = \boxed{PO^2 - R^2}$$

3. Les questions 1 et 2.c donnent le même nombre $PO^2 - R^2$ : $\boxed{PT^2 = PA \times PB}$.

   Ce nombre ne dépend que de $P$ et du cercle, pas de la droite.

4. $PT^2 = 25 - 9 = 16$, donc $PT = 4$.

   $PB = \dfrac{PT^2}{PA} = \dfrac{16}{2{,}5} = 6{,}4$ et $AB = PB - PA = 6{,}4 - 2{,}5 = 3{,}9$.

:::intuition
Le milieu $H$ transforme le produit $PA \times PB$ en différence de deux carrés, et Pythagore fait disparaître $OH$.
:::

:::remark[Le cas d'un point intérieur]
Quand $P$ est **à l'intérieur** du cercle, le même calcul donne $PA \times PB = R^2 - PO^2$ : c'est l'[exercice n°266](/lycee/1ere/toutes-sections/rapports-trigonometriques-d-un-angle-aigu-et-relations-metriques-dans-un-triangle-rectangle#ex-0000266).
:::

:::remark[Un nom pour ces triangles : triangles semblables]
Comme $\dfrac{PT}{PA} = \dfrac{PB}{PT}$ et que l'angle en $P$ est commun, les triangles $PTA$ et $PBT$ ont leurs angles égaux deux à deux **et** leurs côtés correspondants proportionnels. On dit qu'ils sont **semblables** : l'un est un « agrandissement » de l'autre, éventuellement retourné. C'est l'objet de l'activité 35 du chapitre « Trigonométrie et mesure des grandeurs ». Ici, on l'a démontré avec les outils du cours, sans utiliser ce mot.
:::
