---
uid: "0000477"
school: "lycee"
level: "1ere"
section: null
chapter: "Rapports Trigonométriques d'un Angle Aigu et Relations Métriques dans un Triangle Rectangle"
source: "Axiomaths"
title: "Centre du cercle inscrit et sommet : par les tangentes"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["cercle-inscrit", "tangente", "pythagore", "triangle-rectangle"]
provenance: "adapted"
adapted_from: "identité vue sur Instagram (@math.kashani58), énoncée sans preuve ; questions et solutions Axiomaths"
idea: "distance-sommet-centre-inscrit"
dressing: "longueurs des tangentes et Pythagore"
rung: 2
---

Soit $ABC$ un triangle rectangle en $C$. On pose $AB = a$, $BC = b$ et $CA = h$.

Le cercle inscrit dans $ABC$, de centre $I$ et de rayon $r$, est tangent à $[BC]$ en $D$, à $[CA]$ en $E$ et à $[AB]$ en $F$. On pose $AI = c$.

![Triangle et cercle inscrit](/exercises/images/477-lycee-1ere-rapports-trigonometriques-d-un-angle-aigu-et-relations-metriques-dans-un-triangle-rectangle-0000477.png)

1.
   a. Justifier que les triangles $AIE$ et $AIF$ sont rectangles, puis montrer que $AE = AF$.

   b. On admet de même que $BD = BF$ et $CD = CE$.

2.
   a. Montrer que $CDIE$ est un carré. En déduire que $CD = CE = r$.

   b. En écrivant $a = AF + FB$, montrer que $r = \dfrac{b + h - a}{2}$.

   c. En déduire que $AE = \dfrac{a + h - b}{2}$.

3.
   a. Montrer que $c^2 = r^2 + AE^2$.

   b. En déduire que $c^2 = \dfrac{h^2 + (a-b)^2}{2}$.

4. Montrer que $a^2 - c^2 = ab$.

5. Application : on suppose $BC = 3$ et $CA = 4$. Calculer $AI$ de deux façons.

---
## Solution

:::property[Tangente à un cercle]
La tangente à un cercle en un point $T$ est **perpendiculaire** au rayon $[OT]$.

Conséquence : les deux segments de tangente menés d'un point extérieur à un cercle ont la **même longueur**.
:::

:::property[Deux carrés qui reviennent]
Pour tous réels $x$ et $y$ :

$$\boxed{(x+y)^2 + (x-y)^2 = 2x^2 + 2y^2}$$
:::

1.
   a. $(AE)$ est tangente au cercle en $E$ : d'après le rappel, $(IE) \perp (AE)$. Le triangle $AIE$ est rectangle en $E$.

      De même, $AIF$ est rectangle en $F$.

      Pythagore dans ces deux triangles, avec $IE = IF = r$ :

      $$\displaystyle AE^2 = AI^2 - IE^2 = c^2 - r^2 \qquad AF^2 = AI^2 - IF^2 = c^2 - r^2$$

      Donc $AE^2 = AF^2$, et comme ce sont des longueurs : $\boxed{AE = AF}$.

   b. Même raisonnement depuis $B$ et depuis $C$.

2.
   a. Le quadrilatère $CDIE$ a trois angles droits : en $C$ (triangle rectangle), en $D$ et en $E$ (rayons perpendiculaires aux tangentes). C'est un rectangle.

      Ses côtés consécutifs $ID$ et $IE$ valent tous deux $r$ : c'est un **carré**.

      Donc $CD = CE = r$.

   b. $E$ est sur $[CA]$ : $AE = CA - CE = h - r$, donc $AF = h - r$.

      $D$ est sur $[CB]$ : $BD = CB - CD = b - r$, donc $BF = b - r$.

      $F$ est sur $[AB]$ :

      $$\displaystyle a = AF + FB = (h - r) + (b - r) = b + h - 2r$$

      $$\boxed{r = \dfrac{b + h - a}{2}}$$

   c. On remplace :

      $$\displaystyle AE = h - r = h - \dfrac{b + h - a}{2} = \dfrac{2h - b - h + a}{2} = \dfrac{a + h - b}{2}$$

3.
   a. Pythagore dans le triangle $AIE$ rectangle en $E$ : $c^2 = AI^2 = IE^2 + AE^2 = r^2 + AE^2$.

   b. On écrit $r$ et $AE$ avec $x = h$ et $y = b - a$ :

      $$\displaystyle r = \dfrac{h + (b - a)}{2} \qquad AE = \dfrac{h - (b - a)}{2}$$

      D'après le rappel :

      $$\displaystyle c^2 = \dfrac{\big(h + (b-a)\big)^2 + \big(h - (b-a)\big)^2}{4} = \dfrac{2h^2 + 2(b-a)^2}{4} = \dfrac{h^2 + (a-b)^2}{2}$$

4. Pythagore dans $ABC$ rectangle en $C$ : $h^2 = a^2 - b^2$. On remplace :

   $$\displaystyle c^2 = \dfrac{a^2 - b^2 + a^2 - 2ab + b^2}{2} = \dfrac{2a^2 - 2ab}{2} = a^2 - ab$$

   $$\boxed{a^2 - c^2 = ab}$$

   Autre écriture, plus parlante : $c^2 = a(a - b)$.

5. Ici $a = \sqrt{3^2 + 4^2} = 5$, $b = 3$, $h = 4$.

   **Avec les tangentes :** $r = \dfrac{3 + 4 - 5}{2} = 1$ et $AE = 4 - 1 = 3$, donc $AI^2 = 1^2 + 3^2 = 10$.

   **Avec la formule :** $AI^2 = a^2 - ab = 25 - 15 = 10$.

   Les deux calculs donnent $AI = \sqrt{10}$.

:::intuition
Tout se joue avec les longueurs de tangentes : $r$ et $AE$ s'écrivent avec $a$, $b$, $h$, et Pythagore fait disparaître $h$.
:::

:::trap
Confondre les côtés : $b$ est le côté de l'angle droit qui **ne touche pas** $A$. Avec l'autre côté, on obtient la formule pour $BI$, pas pour $AI$.
:::

:::remark[La même identité, autrement]
La même égalité est démontrée dans l'[exercice n°478](/lycee/1ere/toutes-sections/rapports-trigonometriques-d-un-angle-aigu-et-relations-metriques-dans-un-triangle-rectangle#ex-0000478) (trigonométrie, 1ère), l'[exercice n°479](/lycee/2eme/sciences/trigonometrie#ex-0000479) (symétrie et triangles semblables, 2ème), l'[exercice n°480](/lycee/4eme/mathematiques/nombres-complexes#ex-0000480) (nombres complexes, 4ème).
:::
