---
uid: "0000482"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Trigonométrie"
source: "Axiomaths"
title: "Deux triangles de mêmes angles"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["loi-des-sinus", "triangles", "proportionnalite", "angles"]
provenance: "adapted"
adapted_from: "activité 35 (question 1) du manuel de 2ème Sciences (tome 2), démontrée avec la loi des sinus"
idea: "triangles-semblables"
dressing: "mêmes angles donc côtés proportionnels, par la loi des sinus"
rung: 1
---

Soient $ABC$ et $A'B'C'$ deux triangles tels que $\widehat{A} = \widehat{A'} = 50°$ et $\widehat{B} = \widehat{B'} = 70°$. On pose $BC = a$, $AC = b$, $AB = c$ et $B'C' = a'$, $A'C' = b'$, $A'B' = c'$.

1. Calculer $\widehat{C}$ et $\widehat{C'}$.

2. On note $k = \dfrac{a}{\sin\widehat{A}}$ et $k' = \dfrac{a'}{\sin\widehat{A'}}$. Montrer que :

   $$\dfrac{a'}{a} = \dfrac{b'}{b} = \dfrac{c'}{c} = \dfrac{k'}{k}$$

3. Application : $AB = 5$ et $A'B' = 7{,}5$.

   a. Calculer le rapport $\dfrac{c'}{c}$.

   b. Calculer $BC$ et $AC$ à $10^{-2}$ près, puis en déduire $B'C'$ et $A'C'$ sans nouvelle loi des sinus.

---
## Solution

:::property[Loi des sinus]
Dans un triangle $ABC$, avec $a = BC$, $b = AC$ et $c = AB$ :

$$\boxed{\dfrac{a}{\sin\widehat{A}} = \dfrac{b}{\sin\widehat{B}} = \dfrac{c}{\sin\widehat{C}}}$$
:::

1. La somme des angles d'un triangle vaut $180°$ : $\widehat{C} = 180° - 50° - 70° = 60°$, et de même $\widehat{C'} = 60°$.

2. Dans $ABC$, la loi des sinus donne $\dfrac{a}{\sin 50°} = \dfrac{b}{\sin 70°} = \dfrac{c}{\sin 60°} = k$, donc :

   $$\displaystyle a = k\sin 50° \qquad b = k\sin 70° \qquad c = k\sin 60°$$

   Dans $A'B'C'$, les angles sont les mêmes : $a' = k'\sin 50°$, $b' = k'\sin 70°$, $c' = k'\sin 60°$.

   On divise côte à côte : les sinus se simplifient.

   $$\displaystyle \dfrac{a'}{a} = \dfrac{k'\sin 50°}{k\sin 50°} = \dfrac{k'}{k} \qquad \dfrac{b'}{b} = \dfrac{k'}{k} \qquad \dfrac{c'}{c} = \dfrac{k'}{k}$$

3.
   a. $\dfrac{c'}{c} = \dfrac{7{,}5}{5} = 1{,}5$.

   b. Loi des sinus dans $ABC$ : $BC = \dfrac{AB\sin 50°}{\sin 60°} \approx 4{,}42$ et $AC = \dfrac{AB\sin 70°}{\sin 60°} \approx 5{,}43$.

      D'après le 2., tous les côtés sont multipliés par $1{,}5$ :

      $$\displaystyle B'C' = 1{,}5 \times BC \approx 6{,}63 \qquad A'C' = 1{,}5 \times AC \approx 8{,}14$$

:::intuition
Dans la loi des sinus, les angles fixent les **proportions** du triangle ; seule la constante $k$ en fixe la **taille**.
:::

:::trap
Arrondir $BC$ avant de le multiplier par $1{,}5$ : on garde la valeur exacte $\dfrac{5\sin 50°}{\sin 60°}$ jusqu'au bout.
:::

:::remark[Un nom pour ces triangles : triangles semblables]
Les triangles $ABC$ et $A'B'C'$ ont leurs angles égaux deux à deux **et** leurs côtés correspondants proportionnels. On dit qu'ils sont **semblables** : l'un est un « agrandissement » de l'autre, éventuellement retourné. C'est l'objet de l'activité 35 du chapitre « Trigonométrie et mesure des grandeurs ». Ici, on l'a démontré avec les outils du cours, sans utiliser ce mot.
:::
