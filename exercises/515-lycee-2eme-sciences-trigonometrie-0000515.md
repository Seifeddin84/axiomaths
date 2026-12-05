---
uid: "0000515"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Trigonométrie"
source: "Axiomaths"
title: "L'inégalité d'Erdős–Mordell dans un triangle équilatéral"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["trigonometrie", "loi-des-sinus", "al-kashi", "inegalites", "erdos-mordell"]
provenance: "adapted"
adapted_from: "inégalité d'Erdős–Mordell (Erdős 1935, Mordell et Barrow 1937) ; énoncé et solution Axiomaths"
idea: "erdos-mordell"
dressing: "triangle équilatéral, loi des sinus"
rung: 3
---

Soit $ABC$ un triangle équilatéral de côté $a$ et de hauteur $h$, et $P$ un point intérieur. On note $D$, $E$, $F$ les projetés orthogonaux de $P$ sur $(BC)$, $(CA)$, $(AB)$.

![Figure](/exercises/images/515-lycee-2eme-sciences-trigonometrie-0000515.png)

On veut montrer que $PA + PB + PC \geq 2\,(PD + PE + PF)$.

1. Montrer que les points $A$, $E$, $P$, $F$ sont sur le cercle $\Gamma$ de diamètre $[AP]$.

2. En appliquant la loi des sinus dans le triangle $AEF$ inscrit dans $\Gamma$, montrer que $EF = AP \sin 60° = \dfrac{\sqrt{3}}{2}\,AP$.

3.
   a. Montrer que $\widehat{EPF} = 120°$.

   b. En appliquant la formule d'El-Kashi dans le triangle $PEF$, montrer que $EF^2 = PE^2 + PF^2 + PE \times PF$.

4.
   a. Vérifier que $PE^2 + PF^2 + PE \times PF - \dfrac{3}{4}(PE + PF)^2 = \dfrac{1}{4}(PE - PF)^2$.

   b. En déduire que $EF \geq \dfrac{\sqrt{3}}{2}\,(PE + PF)$, puis que $PA \geq PE + PF$.

5. Montrer de même que $PB \geq PF + PD$ et $PC \geq PD + PE$, puis que $PA + PB + PC \geq 2\,(PD + PE + PF)$.

6. En utilisant le théorème de Viviani ($PD + PE + PF = h$, [exercice n°514](/lycee/1ere/toutes-sections/rapports-trigonometriques-d-un-angle-aigu-et-relations-metriques-dans-un-triangle-rectangle#ex-0000514)), en déduire que $PA + PB + PC \geq a\sqrt{3}$. Pour quel point $P$ a-t-on l'égalité ?

---
## Solution

:::property[Loi des sinus et El-Kashi]
Dans un triangle $XYZ$ de cercle circonscrit de rayon $R$ :

$$\boxed{\dfrac{YZ}{\sin \widehat{X}} = \dfrac{ZX}{\sin \widehat{Y}} = \dfrac{XY}{\sin \widehat{Z}} = 2R}$$

$$YZ^2 = XY^2 + XZ^2 - 2\,XY \times XZ \cos \widehat{X}$$
:::

1. $\widehat{AEP} = 90°$ et $\widehat{AFP} = 90°$ : $E$ et $F$ voient le segment $[AP]$ sous un angle droit, ils sont sur le cercle de diamètre $[AP]$.

2. Le cercle circonscrit à $AEF$ est $\Gamma$, de rayon $\dfrac{AP}{2}$. Dans $AEF$, l'angle en $A$ est $\widehat{BAC} = 60°$ (car $E \in [AC]$ et $F \in [AB]$). Loi des sinus :

   $$\displaystyle \dfrac{EF}{\sin 60°} = 2 \times \dfrac{AP}{2} = AP \quad\Longrightarrow\quad EF = \dfrac{\sqrt{3}}{2}\,AP$$

3.
   a. Dans le quadrilatère $AFPE$, la somme des angles vaut $360°$ : $\widehat{EPF} = 360° - 90° - 90° - 60° = 120°$.

   b. El-Kashi dans $PEF$ avec $\cos 120° = -\dfrac{1}{2}$ :

   $$\displaystyle EF^2 = PE^2 + PF^2 - 2\,PE \times PF \times \left(-\dfrac{1}{2}\right) = PE^2 + PF^2 + PE \times PF$$

4.
   a. On développe : $\dfrac{3}{4}(PE + PF)^2 = \dfrac{3}{4}PE^2 + \dfrac{3}{2}PE \times PF + \dfrac{3}{4}PF^2$. La différence vaut

   $$\displaystyle \dfrac{1}{4}PE^2 - \dfrac{1}{2}PE \times PF + \dfrac{1}{4}PF^2 = \dfrac{1}{4}(PE - PF)^2$$

   b. Un carré est positif : $EF^2 \geq \dfrac{3}{4}(PE + PF)^2$, donc $EF \geq \dfrac{\sqrt{3}}{2}(PE + PF)$ (longueurs positives).

   Avec la question 2 : $\dfrac{\sqrt{3}}{2}\,PA \geq \dfrac{\sqrt{3}}{2}(PE + PF)$, soit $\boxed{PA \geq PE + PF}$.

5. Le même raisonnement aux sommets $B$ et $C$ donne $PB \geq PF + PD$ et $PC \geq PD + PE$. En additionnant :

   $$\displaystyle PA + PB + PC \geq 2\,(PD + PE + PF)$$

6. $PD + PE + PF = h = \dfrac{a\sqrt{3}}{2}$, donc $PA + PB + PC \geq 2h = a\sqrt{3}$.

   Il y a égalité seulement si $PE = PF$, $PF = PD$ et $PD = PE$ : $P$ est à égale distance des trois côtés, c'est le **centre** du triangle. *Contrôle* : au centre, $PA = PB = PC = \dfrac{2h}{3}$ et la somme vaut $2h$.

:::intuition
Le segment $[EF]$ est vu deux fois : depuis $A$ (loi des sinus, il mesure $PA$) et depuis $P$ (El-Kashi, il mesure $PE$ et $PF$). Comparer les deux donne l'inégalité.
:::

:::trap
Oublier que $\cos 120°$ est **négatif** : le signe moins d'El-Kashi devient un plus.
:::

:::remark[Pour aller plus loin]
Le cas d'un triangle quelconque (formules d'addition, 3ème) : [exercice n°516](/lycee/3eme/mathematiques/trigonometrie#ex-0000516). Une vérification avec des nombres, au collège : [exercice n°513](/college/9eme/%D8%A7%D9%84%D8%AA%D8%B9%D9%8A%D9%8A%D9%86-%D9%81%D9%8A-%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D9%88%D9%8A#ex-0000513).
:::
