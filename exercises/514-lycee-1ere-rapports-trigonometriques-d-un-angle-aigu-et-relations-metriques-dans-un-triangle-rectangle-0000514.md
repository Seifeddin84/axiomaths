---
uid: "0000514"
school: "lycee"
level: "1ere"
section: null
chapter: "Rapports Trigonométriques d'un Angle Aigu et Relations Métriques dans un Triangle Rectangle"
source: "Axiomaths"
title: "Le théorème de Viviani avec le sinus"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["rapports-trigonometriques", "sinus", "triangle-equilateral", "viviani"]
provenance: "adapted"
adapted_from: "théorème de Viviani (triangle équilatéral) ; énoncé et solution Axiomaths"
idea: "viviani"
dressing: "sinus et point sur un côté"
rung: 2
---

Soit $ABC$ un triangle équilatéral de côté $a$ et de hauteur $h$.

1. Montrer que $h = a \sin 60° = \dfrac{a\sqrt{3}}{2}$.

2. Soit $M$ un point du segment $[BC]$. Montrer que la somme des distances de $M$ aux droites $(AB)$ et $(AC)$ vaut $h$.

3. Soit $M$ un point intérieur au triangle, et $D$, $E$, $F$ ses projetés orthogonaux sur $(BC)$, $(CA)$, $(AB)$. La parallèle à $(BC)$ passant par $M$ coupe $[AB]$ en $B'$ et $[AC]$ en $C'$.

   ![Figure](/exercises/images/514-lycee-1ere-rapports-trigonometriques-d-un-angle-aigu-et-relations-metriques-dans-un-triangle-rectangle-0000514.png)

   a. Justifier que $AB'C'$ est équilatéral ; on note $a'$ son côté et $h'$ sa hauteur.

   b. Montrer que $ME + MF = h'$ et que $h' + MD = h$.

   c. En déduire le **théorème de Viviani** : $MD + ME + MF = h$.

4. Application : $a = 6$ et $MD = 1$. Calculer $ME + MF$, puis le côté $a'$.

---
## Solution

:::property[Sinus d'un angle aigu]
Dans un triangle rectangle : $\boxed{\sin \widehat{x} = \dfrac{\text{côté opposé}}{\text{hypoténuse}}}$ ; $\sin 60° = \dfrac{\sqrt{3}}{2}$.
:::

1. Soit $H$ le pied de la hauteur issue de $A$. Le triangle $ABH$ est rectangle en $H$ et $\widehat{ABH} = 60°$ :

   $$\displaystyle \sin 60° = \dfrac{AH}{AB} \quad\Longrightarrow\quad h = a \sin 60° = \dfrac{a\sqrt{3}}{2}$$

2. Soit $K$ et $L$ les projetés de $M$ sur $(AB)$ et $(AC)$. Le triangle $MBK$ est rectangle en $K$ avec $\widehat{MBK} = 60°$ : $MK = MB \sin 60°$.

   De même, dans $MCL$ rectangle en $L$ : $ML = MC \sin 60°$.

   $$\displaystyle MK + ML = (MB + MC) \sin 60° = a \sin 60° = h$$

3.
   a. $(B'C') \parallel (BC)$ : les angles correspondants donnent $\widehat{AB'C'} = \widehat{AC'B'} = 60°$, donc $AB'C'$ est équilatéral.

   b. $M$ est sur le côté $[B'C']$ de $AB'C'$, et $(AB') = (AB)$, $(AC') = (AC)$. D'après la question 2 appliquée à $AB'C'$ : $MF + ME = h'$.

   La hauteur $[AH]$ coupe $[B'C']$ en $H'$ : $AH' = h'$ et $H'H = MD$ (distance entre deux parallèles). Donc $h = h' + MD$.

   c. $MD + ME + MF = MD + h' = \boxed{h}$.

4. $h = 3\sqrt{3}$, donc $ME + MF = h' = 3\sqrt{3} - 1$.

   $a' = \dfrac{2h'}{\sqrt{3}} = \dfrac{2(3\sqrt{3} - 1)}{\sqrt{3}} = 6 - \dfrac{2\sqrt{3}}{3}$.

:::intuition
Un point sur un côté : deux sinus qui s'additionnent. Un point à l'intérieur : on le pose sur un côté d'un triangle plus petit.
:::

:::trap
Dans la question 2, la distance de $M$ à $(AB)$ n'est pas $MB$ : c'est $MB \sin 60°$.
:::

:::remark[Pour aller plus loin]
La même preuve au collège, par les aires : [exercice n°509](/college/7eme/%D8%A7%D9%84%D9%85%D8%AB%D9%84%D8%AB%D8%A7%D8%AA#ex-0000509) ; par des triangles isométriques : [exercice n°510](/college/8eme/%D8%A7%D9%84%D9%85%D8%AB%D9%84%D8%AB%D8%A7%D8%AA-%D8%A7%D9%84%D9%85%D8%AA%D9%82%D8%A7%D9%8A%D8%B3%D8%A9#ex-0000510). Le théorème sert à l'inégalité d'Erdős–Mordell : [exercice n°515](/lycee/2eme/sciences/trigonometrie#ex-0000515).
:::
