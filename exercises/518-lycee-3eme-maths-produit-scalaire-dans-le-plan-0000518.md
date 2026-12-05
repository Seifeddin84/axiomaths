---
uid: "0000518"
school: "lycee"
level: "3eme"
section: "Mathématiques"
chapter: "Produit Scalaire dans le Plan"
source: "Axiomaths"
title: "Défi : la relation de Fuss pour un quadrilatère bicentrique"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["produit-scalaire", "theoreme-de-la-mediane", "puissance-d-un-point", "cercle", "defi"]
provenance: "adapted"
adapted_from: "relation de Fuss pour le quadrilatère bicentrique (vu sur Instagram @xyzmath21) ; énoncé et solution Axiomaths"
idea: "fuss-bicentrique"
dressing: "défi guidé, puissance d'un point"
rung: 3
defi: true
---

Un quadrilatère convexe $ABCD$ est **bicentrique** s'il est inscrit dans un cercle $\Gamma$ (centre $O$, rayon $R$) et circonscrit à un cercle $\gamma$ (centre $I$, rayon $r$). On pose $d = OI$. On veut démontrer la **relation de Fuss** :

$$\dfrac{1}{(R - d)^2} + \dfrac{1}{(R + d)^2} = \dfrac{1}{r^2}$$

![Figure](/exercises/images/518-lycee-3eme-maths-produit-scalaire-dans-le-plan-0000518.png)

### Partie A : un premier lien entre $IA$, $IC$ et $r$

1. Justifier que $(AI)$ est la bissectrice de l'angle $\widehat{DAB}$ et $(CI)$ celle de $\widehat{BCD}$.

2. Montrer que $r = IA \sin\dfrac{\widehat{A}}{2}$ et $r = IC \sin\dfrac{\widehat{C}}{2}$.

3. Sachant que $\widehat{A} + \widehat{C} = \pi$ ($ABCD$ est inscrit), montrer que :

   $$\dfrac{1}{IA^2} + \dfrac{1}{IC^2} = \dfrac{1}{r^2}$$

### Partie B : puissance d'un point

4. Soit $M$ un point intérieur à $\Gamma$ et une droite passant par $M$ qui coupe $\Gamma$ en $P$ et $Q$ ; $H$ est le milieu de $[PQ]$.

   a. Montrer que $\overrightarrow{MP} \cdot \overrightarrow{MQ} = MH^2 - HP^2$.

   b. En déduire que $MP \times MQ = R^2 - OM^2$.

### Partie C : la relation de Fuss

La droite $(AI)$ recoupe $\Gamma$ en $A'$ et $(CI)$ recoupe $\Gamma$ en $C'$.

5. Montrer que $A'B = A'D$ et $C'B = C'D$. En déduire que $[A'C']$ est un diamètre de $\Gamma$.

6. Montrer que $IA \times IA' = IC \times IC' = R^2 - d^2$.

7. À l'aide du théorème de la médiane dans le triangle $IA'C'$, montrer que $IA'^2 + IC'^2 = 2R^2 + 2d^2$.

8. Conclure.

9. *Contrôle* : vérifier la relation pour un carré de côté $2$.

---
## Solution

:::theorem[Théorème de la médiane]
Si $O$ est le milieu de $[A'C']$ : $\boxed{IA'^2 + IC'^2 = 2IO^2 + \dfrac{A'C'^2}{2}}$
:::

:::property[Angles inscrits]
Dans un cercle de rayon $R$, une corde vue d'un point du cercle sous un angle $\theta$ mesure $2R\sin\theta$ (loi des sinus) : deux angles inscrits égaux interceptent des cordes égales.
:::

### Partie A

1. $I$ est à la distance $r$ des quatre côtés. Un point équidistant des deux côtés d'un angle est sur sa bissectrice : $(AI)$ et $(CI)$ sont des bissectrices.

2. Soit $T$ le point de contact de $\gamma$ avec $[AB]$. Le triangle $ATI$ est rectangle en $T$, avec $IT = r$ et $\widehat{TAI} = \dfrac{\widehat{A}}{2}$ : $r = IA \sin\dfrac{\widehat{A}}{2}$. De même en $C$.

3. $\dfrac{\widehat{C}}{2} = \dfrac{\pi}{2} - \dfrac{\widehat{A}}{2}$, donc $\sin\dfrac{\widehat{C}}{2} = \cos\dfrac{\widehat{A}}{2}$. Alors :

   $$\displaystyle \dfrac{r^2}{IA^2} + \dfrac{r^2}{IC^2} = \sin^2\dfrac{\widehat{A}}{2} + \cos^2\dfrac{\widehat{A}}{2} = 1$$

   On divise par $r^2$ : $\dfrac{1}{IA^2} + \dfrac{1}{IC^2} = \dfrac{1}{r^2}$.

### Partie B

4.
   a. $\overrightarrow{MP} = \overrightarrow{MH} + \overrightarrow{HP}$ et $\overrightarrow{MQ} = \overrightarrow{MH} + \overrightarrow{HQ} = \overrightarrow{MH} - \overrightarrow{HP}$ :

   $$\displaystyle \overrightarrow{MP} \cdot \overrightarrow{MQ} = MH^2 - HP^2$$

   b. $(OH) \perp (PQ)$, donc (Pythagore) $MH^2 = OM^2 - OH^2$ et $HP^2 = R^2 - OH^2$ : $\overrightarrow{MP} \cdot \overrightarrow{MQ} = OM^2 - R^2 < 0$.

   $M$ est entre $P$ et $Q$, donc $\overrightarrow{MP} \cdot \overrightarrow{MQ} = -MP \times MQ$ : $\boxed{MP \times MQ = R^2 - OM^2}$.

### Partie C

5. $\widehat{BAA'} = \widehat{A'AD}$ (bissectrice) : ces angles inscrits interceptent les cordes $[A'B]$ et $[A'D]$, qui sont donc égales. De même $C'B = C'D$.

   $A'$ et $C'$ sont donc sur la médiatrice de $[BD]$, qui passe par $O$ et coupe $\Gamma$ en deux points diamétralement opposés. $A'$ est sur l'arc $BD$ qui ne contient pas $A$, $C'$ sur celui qui ne contient pas $C$ : ce sont deux arcs différents, donc $A' \neq C'$ et $[A'C']$ est un diamètre.

6. Partie B avec $M = I$, $OI = d$ : $IA \times IA' = R^2 - d^2$ et $IC \times IC' = R^2 - d^2$.

7. $O$ est le milieu de $[A'C']$, $A'C' = 2R$ et $IO = d$ :

   $$\displaystyle IA'^2 + IC'^2 = 2d^2 + \dfrac{4R^2}{2} = 2R^2 + 2d^2$$

8. D'après 6 : $\dfrac{1}{IA} = \dfrac{IA'}{R^2 - d^2}$ et $\dfrac{1}{IC} = \dfrac{IC'}{R^2 - d^2}$. Avec 3 et 7 :

   $$\displaystyle \dfrac{1}{r^2} = \dfrac{IA'^2 + IC'^2}{(R^2 - d^2)^2} = \dfrac{2R^2 + 2d^2}{(R - d)^2 (R + d)^2}$$

   Or $(R + d)^2 + (R - d)^2 = 2R^2 + 2d^2$, donc :

   $$\boxed{\dfrac{1}{(R - d)^2} + \dfrac{1}{(R + d)^2} = \dfrac{1}{r^2}}$$

9. Carré de côté $2$ : $R = \sqrt{2}$, $r = 1$, $d = 0$. $\dfrac{1}{2} + \dfrac{1}{2} = 1 = \dfrac{1}{r^2}$.

:::intuition
Deux lignes droites, $(AI)$ et $(CI)$, font tout : les angles opposés supplémentaires relient $IA$ et $IC$ à $r$, et la puissance du point $I$ les relie à $R$ et $d$.
:::

:::trap
$\overrightarrow{MP} \cdot \overrightarrow{MQ}$ est **négatif** quand $M$ est à l'intérieur du cercle : la puissance vaut $OM^2 - R^2$, et le produit des longueurs $R^2 - OM^2$.
:::

:::remark[Fuss et Poncelet]
Nicolas Fuss, assistant d'Euler à Saint-Pétersbourg, a établi cette relation. Elle a une conséquence surprenante (grand théorème de Poncelet) : si deux cercles vérifient la relation, **chaque** point du grand cercle est le sommet d'un quadrilatère bicentrique pour ces deux cercles. Pour un triangle, la relation analogue est celle d'Euler : $d^2 = R^2 - 2Rr$.
:::
