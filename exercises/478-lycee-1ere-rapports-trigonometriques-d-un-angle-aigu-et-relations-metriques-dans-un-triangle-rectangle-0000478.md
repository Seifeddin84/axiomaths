---
uid: "0000478"
school: "lycee"
level: "1ere"
section: null
chapter: "Rapports Trigonométriques d'un Angle Aigu et Relations Métriques dans un Triangle Rectangle"
source: "Axiomaths"
title: "Centre du cercle inscrit et sommet : par la trigonométrie"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["cercle-inscrit", "rapports-trigonometriques", "triangle-rectangle", "tangente"]
provenance: "adapted"
adapted_from: "identité vue sur Instagram (@math.kashani58), énoncée sans preuve ; questions et solutions Axiomaths"
idea: "distance-sommet-centre-inscrit"
dressing: "rapports trigonométriques et tangentes"
rung: 2
---

Soit $ABC$ un triangle rectangle en $C$ et $\alpha$ la mesure de l'angle $\widehat{BAC}$. Le cercle inscrit dans $ABC$, de centre $I$ et de rayon $r$, est tangent à $[BC]$ en $D$, à $[CA]$ en $E$ et à $[AB]$ en $F$.

![Triangle et cercle inscrit](/exercises/images/478-lycee-1ere-rapports-trigonometriques-d-un-angle-aigu-et-relations-metriques-dans-un-triangle-rectangle-0000478.png)

On admet que $AE = AF$, $BD = BF$ et $CD = CE = r$.

1. Exprimer $AC$ et $BC$ en fonction de $AB$ et de $\alpha$.

2.
   a. Montrer que $r = \dfrac{AB\,(\cos\alpha + \sin\alpha - 1)}{2}$.

   b. Montrer que $AE = \dfrac{AB\,(1 + \cos\alpha - \sin\alpha)}{2}$.

3. Montrer que $AI^2 = AB^2\,(1 - \sin\alpha)$.

4. En déduire que $AI^2 = AB\,(AB - BC)$.

5.
   a. Calculer $AI$ lorsque $\alpha = 30°$ et $AB = 2$.

   b. Montrer de même que $BI^2 = AB^2\,(1 - \cos\alpha)$. Pour quelle valeur de $\alpha$ a-t-on $AI = BI$ ?

---
## Solution

:::property[Rapports trigonométriques dans un triangle rectangle]
Dans le triangle $ABC$ rectangle en $C$ :

$$\boxed{\cos\alpha = \dfrac{AC}{AB}} \qquad \boxed{\sin\alpha = \dfrac{BC}{AB}} \qquad \boxed{\cos^2\alpha + \sin^2\alpha = 1}$$
:::

1. D'après le rappel : $AC = AB\cos\alpha$ et $BC = AB\sin\alpha$.

2.
   a. $F$ est sur $[AB]$ : $AB = AF + FB$.

      Or $AF = AE = AC - CE = AC - r$ et $FB = BD = BC - CD = BC - r$.

      Donc $AB = AC + BC - 2r$, soit :

      $$\displaystyle r = \dfrac{AC + BC - AB}{2} = \dfrac{AB\cos\alpha + AB\sin\alpha - AB}{2} = \dfrac{AB\,(\cos\alpha + \sin\alpha - 1)}{2}$$

   b. $AE = AC - r$ :

      $$\displaystyle AE = AB\cos\alpha - \dfrac{AB\,(\cos\alpha + \sin\alpha - 1)}{2} = \dfrac{AB\,(2\cos\alpha - \cos\alpha - \sin\alpha + 1)}{2} = \dfrac{AB\,(1 + \cos\alpha - \sin\alpha)}{2}$$

3. Le triangle $AIE$ est rectangle en $E$ (rayon perpendiculaire à la tangente), donc $AI^2 = r^2 + AE^2$.

   On pose $x = \cos\alpha$ et $y = 1 - \sin\alpha$ : $r = \dfrac{AB\,(x - y)}{2}$ et $AE = \dfrac{AB\,(x + y)}{2}$.

   $$\displaystyle AI^2 = \dfrac{AB^2}{4}\Big[(x - y)^2 + (x + y)^2\Big] = \dfrac{AB^2}{4}\left(2x^2 + 2y^2\right) = \dfrac{AB^2}{2}\left(x^2 + y^2\right)$$

   Or $x^2 + y^2 = \cos^2\alpha + 1 - 2\sin\alpha + \sin^2\alpha = 2 - 2\sin\alpha$. Donc :

   $$\boxed{AI^2 = AB^2\,(1 - \sin\alpha)}$$

4. On remplace $\sin\alpha = \dfrac{BC}{AB}$ :

   $$\displaystyle AI^2 = AB^2\left(1 - \dfrac{BC}{AB}\right) = AB\,(AB - BC)$$

5.
   a. $AI^2 = 2^2\,(1 - \sin 30°) = 4 \times \dfrac{1}{2} = 2$, donc $AI = \sqrt{2}$.

      *Contrôle :* $BC = 2\sin 30° = 1$ et $AB\,(AB - BC) = 2 \times 1 = 2$.

   b. On refait le même calcul depuis le sommet $B$, avec $\beta = \widehat{ABC}$ : $BI^2 = AB^2\,(1 - \sin\beta)$.

      Les angles aigus d'un triangle rectangle sont complémentaires : $\beta = 90° - \alpha$, donc $\sin\beta = \cos\alpha$ et $BI^2 = AB^2\,(1 - \cos\alpha)$.

      $AI = BI \iff \sin\alpha = \cos\alpha \iff \tan\alpha = 1 \iff \alpha = 45°$ : le triangle est isocèle rectangle, ce que la symétrie laissait prévoir.

:::intuition
La formule $AI^2 = AB^2(1 - \sin\alpha)$ dit que $AI$ ne dépend que de l'hypoténuse et de l'angle en $A$ : on retrouve l'identité en remplaçant $\sin\alpha$ par $\dfrac{BC}{AB}$.
:::

:::trap
Au 3., développer $r^2$ et $AE^2$ séparément : c'est long et on s'y perd. Les écrire comme $x - y$ et $x + y$ fait tout le travail.
:::

:::remark[La même identité, autrement]
La même égalité est démontrée dans l'[exercice n°477](/lycee/1ere/toutes-sections/rapports-trigonometriques-d-un-angle-aigu-et-relations-metriques-dans-un-triangle-rectangle#ex-0000477) (tangentes et Pythagore, 1ère), l'[exercice n°479](/lycee/2eme/sciences/trigonometrie#ex-0000479) (symétrie et triangles semblables, 2ème), l'[exercice n°480](/lycee/4eme/mathematiques/nombres-complexes#ex-0000480) (nombres complexes, 4ème).
:::
