---
uid: "0000480"
school: "lycee"
level: "4eme"
section: ["Mathématiques", "Sciences Expérimentales", "Informatique"]
chapter: "Nombres Complexes"
source: "Axiomaths"
title: "Centre du cercle inscrit : élever au carré pour déplier l'angle"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["nombres-complexes", "argument", "cercle-inscrit", "bissectrice", "triangle-rectangle"]
recommended: true
provenance: "adapted"
adapted_from: "identité vue sur Instagram (@math.kashani58), énoncée sans preuve ; questions et solutions Axiomaths"
idea: "distance-sommet-centre-inscrit"
dressing: "carré d'un complexe sur une bissectrice"
rung: 5
---

Le plan est rapporté à un repère orthonormé direct $(A, \vec{u}, \vec{v})$. Soit $ABC$ un triangle tel que $C$ est sur la demi-droite des réels positifs et $B$ dans le demi-plan des points d'ordonnée positive.

On note $BC = a$, $CA = b$, $AB = c$, $s = \dfrac{a + b + c}{2}$ le demi-périmètre, $\mathcal{S}$ l'aire de $ABC$ et $\alpha = \widehat{BAC}$. Ainsi $z_C = b$ et $z_B = c\,e^{i\alpha}$.

Le cercle inscrit, de centre $I$ et de rayon $r$, est tangent à $[AC]$ en $E$. On admet que $AE = s - a$ et que $\mathcal{S} = r\,s$.

![Triangle et cercle inscrit](/exercises/images/480-lycee-4eme-maths-nombres-complexes-0000480.png)

1. Justifier que $z_I = (s - a) + i\,r$.

2.
   a. Justifier que $\arg(z_I) \equiv \dfrac{\alpha}{2}\ [2\pi]$.

   b. En déduire que $z_I^{\,2} = AI^2\,e^{i\alpha}$.

3.
   a. En comparant les parties imaginaires, montrer que $2r\,(s - a) = AI^2 \sin\alpha$.

   b. Montrer que $\mathcal{S} = \dfrac{1}{2}\,bc\sin\alpha$. En déduire que $AI^2 = \dfrac{bc\,(s - a)}{s}$.

4. On suppose que $ABC$ est rectangle en $C$.

   a. Montrer que $b\,(s - a) = s\,(c - a)$.

   b. En déduire que $AI^2 = c\,(c - a)$, c'est-à-dire $c^2 - AI^2 = ac$.

5. Réciproquement, montrer que si $AI^2 = c\,(c - a)$, alors le triangle $ABC$ est rectangle en $C$.

---
## Solution

:::property[Forme exponentielle]
Si $|z| = \rho$ et $\arg z \equiv \theta\ [2\pi]$, alors $z = \rho\,e^{i\theta}$ et

$$\boxed{z^2 = \rho^2\,e^{2i\theta}}$$
:::

1. $E$ est sur $[AC]$, donc sur l'axe des réels positifs, avec $AE = s - a$ : $z_E = s - a$.

   $(IE)$ est perpendiculaire à $(AC)$ (rayon et tangente) et $IE = r$. $I$ est intérieur au triangle, donc du même côté de $(AC)$ que $B$ : son ordonnée est positive.

   $$\displaystyle z_I = z_E + i\,r = (s - a) + i\,r$$

2.
   a. $I$ est sur la bissectrice intérieure de $\widehat{BAC}$. Comme $\vec{u}$ dirige $[AC)$ et que $(\vec{u}, \overrightarrow{AB}) \equiv \alpha\ [2\pi]$, on a $(\vec{u}, \overrightarrow{AI}) \equiv \dfrac{\alpha}{2}\ [2\pi]$, soit $\arg(z_I) \equiv \dfrac{\alpha}{2}\ [2\pi]$.

   b. $|z_I| = AI$, donc $z_I = AI\,e^{i\alpha/2}$ et, d'après le rappel, $\boxed{z_I^{\,2} = AI^2\,e^{i\alpha}}$.

3.
   a. On développe chaque écriture :

      $$\displaystyle z_I^{\,2} = (s-a)^2 - r^2 + 2i\,r\,(s - a) \qquad AI^2 e^{i\alpha} = AI^2\cos\alpha + i\,AI^2\sin\alpha$$

      Les parties imaginaires sont égales : $2r\,(s - a) = AI^2\sin\alpha$.

   b. La hauteur issue de $B$ sur $(AC)$ vaut $\operatorname{Im}(z_B) = c\sin\alpha$, donc $\mathcal{S} = \dfrac{1}{2}\,b \times c\sin\alpha$.

      Avec $\mathcal{S} = r\,s$ : $r = \dfrac{bc\sin\alpha}{2s}$. On remplace dans le 3.a :

      $$\displaystyle 2 \times \dfrac{bc\sin\alpha}{2s}\,(s - a) = AI^2\sin\alpha$$

      $\sin\alpha \neq 0$ car $0 < \alpha < \pi$, donc :

      $$\boxed{AI^2 = \dfrac{bc\,(s - a)}{s}}$$

      Cette formule vaut dans **tout** triangle.

4.
   a. Le triangle est rectangle en $C$ : $c^2 = a^2 + b^2$, donc $c^2 - a^2 = b^2$.

      $$\displaystyle s\,(c - a) = \dfrac{(a + b + c)(c - a)}{2} = \dfrac{c^2 - a^2 + b\,(c - a)}{2} = \dfrac{b^2 + bc - ab}{2} = b \times \dfrac{b + c - a}{2}$$

      Or $s - a = \dfrac{b + c - a}{2}$, donc $s\,(c - a) = b\,(s - a)$.

   b. D'après le 3.b et le 4.a :

      $$\displaystyle AI^2 = c \times \dfrac{b\,(s - a)}{s} = c \times \dfrac{s\,(c - a)}{s} = c\,(c - a)$$

      $$\boxed{c^2 - AI^2 = ac}$$

5. On suppose $AI^2 = c\,(c - a)$. Avec le 3.b :

   $$\displaystyle \dfrac{bc\,(s-a)}{s} = c\,(c - a) \iff 2b\,(s - a) = 2s\,(c - a) \iff b\,(b + c - a) = (a + b + c)(c - a)$$

   $$\displaystyle \iff b^2 + bc - ab = c^2 - a^2 + bc - ab \iff a^2 + b^2 = c^2$$

   D'après la réciproque du théorème de Pythagore, $ABC$ est rectangle en $C$.

   *Contrôle* avec le triangle $a = 3$, $b = 4$, $c = 5$ (rectangle en $C$) : $s = 6$, $\mathcal{S} = 6$, $r = 1$, $z_I = 3 + i$ et $z_I^{\,2} = 8 + 6i$. D'autre part $AI^2 = 5 \times 2 = 10$ et $e^{i\alpha} = \dfrac{4}{5} + \dfrac{3}{5}i$, donc $AI^2 e^{i\alpha} = 8 + 6i$.

:::intuition
$I$ est sur la bissectrice : élever $z_I$ au carré « déplie » l'angle $\dfrac{\alpha}{2}$ en $\alpha$, et fait apparaître la direction de $(AB)$.
:::

:::trap
Au 1., oublier de justifier que l'ordonnée de $I$ est positive : sans cela, $z_I$ pourrait être $(s - a) - i\,r$.
:::

:::remark[La même identité, autrement]
La même égalité est démontrée dans l'[exercice n°477](/lycee/1ere/toutes-sections/rapports-trigonometriques-d-un-angle-aigu-et-relations-metriques-dans-un-triangle-rectangle#ex-0000477) (tangentes et Pythagore, 1ère), l'[exercice n°478](/lycee/1ere/toutes-sections/rapports-trigonometriques-d-un-angle-aigu-et-relations-metriques-dans-un-triangle-rectangle#ex-0000478) (trigonométrie, 1ère), l'[exercice n°479](/lycee/2eme/sciences/trigonometrie#ex-0000479) (symétrie et triangles semblables, 2ème).
:::
