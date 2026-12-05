---
uid: "0000516"
school: "lycee"
level: "3eme"
section: ["Mathématiques", "Sciences Expérimentales"]
chapter: "Trigonométrie"
source: "Axiomaths"
title: "L'inégalité d'Erdős–Mordell"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["trigonometrie", "formules-d-addition", "loi-des-sinus", "inegalites", "erdos-mordell"]
recommended: true
provenance: "adapted"
adapted_from: "inégalité d'Erdős–Mordell (Erdős 1935, Mordell et Barrow 1937) ; énoncé et solution Axiomaths"
idea: "erdos-mordell"
dressing: "cas général, formules d'addition"
rung: 5
---

Soit $ABC$ un triangle dont les trois angles $\widehat{A}$, $\widehat{B}$, $\widehat{C}$ sont aigus, de côtés $a = BC$, $b = CA$, $c = AB$, et $P$ un point intérieur au triangle. On note $D$, $E$, $F$ les projetés orthogonaux de $P$ sur $(BC)$, $(CA)$, $(AB)$.

![Figure](/exercises/images/516-lycee-3eme-maths-trigonometrie-0000516.png)

### Partie A : un lemme

1. Montrer que $A$, $E$, $P$, $F$ sont sur le cercle de diamètre $[AP]$, puis que $EF = AP \sin \widehat{A}$.

2. Montrer que $\widehat{EPF} = \pi - \widehat{A}$, puis que $EF^2 = PE^2 + PF^2 + 2\,PE \times PF \cos \widehat{A}$.

3. En utilisant $\cos \widehat{A} = -\cos\left(\widehat{B} + \widehat{C}\right)$, montrer que :

   $$EF^2 = \left(PE \sin \widehat{C} + PF \sin \widehat{B}\right)^2 + \left(PE \cos \widehat{C} - PF \cos \widehat{B}\right)^2$$

4. En déduire que $PA \sin \widehat{A} \geq PE \sin \widehat{C} + PF \sin \widehat{B}$, puis que $a \times PA \geq c \times PE + b \times PF$.

### Partie B : l'inégalité

5. Écrire les deux inégalités analogues aux sommets $B$ et $C$.

6. En déduire que :

   $$PA + PB + PC \geq PD\left(\dfrac{b}{c} + \dfrac{c}{b}\right) + PE\left(\dfrac{c}{a} + \dfrac{a}{c}\right) + PF\left(\dfrac{a}{b} + \dfrac{b}{a}\right)$$

7. Montrer que $x + \dfrac{1}{x} \geq 2$ pour tout réel $x > 0$, et conclure :

   $$PA + PB + PC \geq 2\,(PD + PE + PF)$$

8. Vérifier qu'il y a égalité lorsque $ABC$ est équilatéral et $P$ son centre.

---
## Solution

:::property[Formules d'addition]
$$\cos(x + y) = \cos x \cos y - \sin x \sin y$$

Dans un triangle, $\widehat{A} + \widehat{B} + \widehat{C} = \pi$, donc $\cos \widehat{A} = -\cos\left(\widehat{B} + \widehat{C}\right)$.
:::

:::property[Loi des sinus]
Dans un triangle inscrit dans un cercle de rayon $R$ : $\dfrac{a}{\sin \widehat{A}} = \dfrac{b}{\sin \widehat{B}} = \dfrac{c}{\sin \widehat{C}} = 2R$.
:::

### Partie A

1. $\widehat{AEP} = \widehat{AFP} = 90°$ : $E$ et $F$ sont sur le cercle de diamètre $[AP]$, de rayon $\dfrac{AP}{2}$. Les angles sont aigus, donc $E \in [AC]$, $F \in [AB]$ et l'angle de $AEF$ en $A$ est $\widehat{A}$. Loi des sinus dans $AEF$ :

   $$\displaystyle \dfrac{EF}{\sin \widehat{A}} = AP \quad\Longrightarrow\quad EF = AP \sin \widehat{A}$$

2. Somme des angles du quadrilatère $AFPE$ : $\widehat{EPF} = 2\pi - \dfrac{\pi}{2} - \dfrac{\pi}{2} - \widehat{A} = \pi - \widehat{A}$.

   El-Kashi dans $PEF$, avec $\cos(\pi - \widehat{A}) = -\cos \widehat{A}$ :

   $$\displaystyle EF^2 = PE^2 + PF^2 + 2\,PE \times PF \cos \widehat{A}$$

3. D'après le rappel : $\cos \widehat{A} = \sin \widehat{B} \sin \widehat{C} - \cos \widehat{B} \cos \widehat{C}$. On développe le membre de droite de l'égalité demandée :

   $$\displaystyle PE^2\left(\sin^2 \widehat{C} + \cos^2 \widehat{C}\right) + PF^2\left(\sin^2 \widehat{B} + \cos^2 \widehat{B}\right) + 2\,PE \times PF\left(\sin \widehat{B} \sin \widehat{C} - \cos \widehat{B} \cos \widehat{C}\right)$$

   ce qui vaut $PE^2 + PF^2 + 2\,PE \times PF \cos \widehat{A} = EF^2$.

4. Le second carré est positif : $EF^2 \geq \left(PE \sin \widehat{C} + PF \sin \widehat{B}\right)^2$. Les deux nombres sont positifs, donc

   $$\displaystyle PA \sin \widehat{A} = EF \geq PE \sin \widehat{C} + PF \sin \widehat{B}$$

   On multiplie par $2R$ (rayon du cercle circonscrit à $ABC$) : $2R \sin \widehat{A} = a$, $2R \sin \widehat{C} = c$, $2R \sin \widehat{B} = b$. Donc $\boxed{a \times PA \geq c \times PE + b \times PF}$.

### Partie B

5. Au sommet $B$ (côtés $[BA]$ et $[BC]$, pieds $F$ et $D$) : $b \times PB \geq c \times PD + a \times PF$.

   Au sommet $C$ (côtés $[CA]$ et $[CB]$, pieds $E$ et $D$) : $c \times PC \geq b \times PD + a \times PE$.

6. On divise chaque inégalité par $a$, $b$, $c$ respectivement et on additionne :

   $$\displaystyle PA + PB + PC \geq \dfrac{c\,PE + b\,PF}{a} + \dfrac{c\,PD + a\,PF}{b} + \dfrac{b\,PD + a\,PE}{c}$$

   On regroupe selon $PD$, $PE$, $PF$ : on obtient l'inégalité demandée.

7. $x + \dfrac{1}{x} - 2 = \dfrac{x^2 - 2x + 1}{x} = \dfrac{(x - 1)^2}{x} \geq 0$.

   Chaque parenthèse est de la forme $x + \dfrac{1}{x}$ avec $x > 0$, donc vaut au moins $2$ :

   $$\boxed{PA + PB + PC \geq 2\,(PD + PE + PF)}$$

8. $ABC$ équilatéral de hauteur $h$, $P$ son centre : $PD = PE = PF = \dfrac{h}{3}$ et $PA = PB = PC = \dfrac{2h}{3}$. Les deux membres valent $2h$.

:::intuition
Toute la preuve tient dans le lemme : la corde $[EF]$ du petit cercle se calcule de deux façons, et un carré positif sépare les deux.
:::

:::trap
Diviser une inégalité par $a$ est permis parce que $a > 0$ ; et passer de $EF^2 \geq u^2$ à $EF \geq u$ demande $u \geq 0$.
:::

:::remark[Erdős et Mordell]
Paul Erdős a posé ce problème en 1935 ; Louis Mordell et David Barrow l'ont démontré en 1937. L'inégalité reste vraie dans un triangle obtusangle, avec une preuve plus délicate. Le cas équilatéral en 2ème : [exercice n°515](/lycee/2eme/sciences/trigonometrie#ex-0000515) ; avec des nombres en 9ème : [exercice n°513](/college/9eme/%D8%A7%D9%84%D8%AA%D8%B9%D9%8A%D9%8A%D9%86-%D9%81%D9%8A-%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D9%88%D9%8A#ex-0000513).
:::
