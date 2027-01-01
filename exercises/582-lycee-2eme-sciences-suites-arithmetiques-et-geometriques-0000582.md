---
uid: "0000582"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Augmentations et baisses répétées"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-geometrique", "pourcentage", "coefficient-multiplicateur", "terme-general"]
provenance: "own"
idea: "suite-geometrique-bases"
dressing: "pourcentage répété"
rung: 3
batch: "2027-01-01-suites-2sc-applications-geometriques"
---

1. On place $1000$ dinars au taux annuel de $5\,\%$ : chaque année, la somme augmente de $5\,\%$. On note $C_n$ la somme, en dinars, au bout de $n$ années, avec $C_0 = 1000$.

   a. Montrer que $C_{n+1} = 1{,}05 \times C_n$. En déduire la nature de la suite $(C_n)$ et l'expression de $C_n$ en fonction de $n$.

   b. Calculer $C_1$, $C_2$ et $C_3$.

   c. Un élève affirme : « trois augmentations de $5\,\%$, c'est une augmentation de $15\,\%$ ». A-t-il raison ?

2. Une machine achetée $5000$ dinars perd $20\,\%$ de sa valeur chaque année. On note $M_n$ sa valeur au bout de $n$ années. Exprimer $M_n$ en fonction de $n$, puis calculer $M_3$.

---

## Solution

:::property[Pourcentage et coefficient]
Augmenter un nombre de $t\,\%$, c'est le multiplier par $\boxed{1 + \dfrac{t}{100}}$

Diminuer un nombre de $t\,\%$, c'est le multiplier par $\boxed{1 - \dfrac{t}{100}}$
:::

1.
   a. Augmenter de $5\,\%$, c'est ajouter $0{,}05\,C_n$ à $C_n$ :

      $$\displaystyle C_{n+1} = C_n + 0{,}05\,C_n$$

      On met $C_n$ en facteur :

      $\boxed{C_{n+1} = 1{,}05 \times C_n}$

      $(C_n)$ est géométrique de raison $1{,}05$ et de premier terme $1000$ :

      $\boxed{C_n = 1000 \times (1{,}05)^n}$

   b. On multiplie par $1{,}05$ à chaque étape :

      $$\displaystyle C_1 = 1000 \times 1{,}05 = 1050$$

      $$\displaystyle C_2 = 1050 \times 1{,}05 = 1102{,}5$$

      $$\displaystyle C_3 = 1102{,}5 \times 1{,}05 = 1157{,}625$$

   c. Une augmentation de $15\,\%$ donnerait :

      $$\displaystyle 1000 \times 1{,}15 = 1150$$

      Or $C_3 = 1157{,}625$, et $1157{,}625 \neq 1150$. L'élève a **tort**.

2. Diminuer de $20\,\%$, c'est multiplier par $1 - 0{,}2 = 0{,}8$ :

   $$\displaystyle M_{n+1} = 0{,}8 \times M_n$$

   $(M_n)$ est géométrique de raison $0{,}8$ et de premier terme $5000$ :

   $\boxed{M_n = 5000 \times (0{,}8)^n}$

   $$\displaystyle M_3 = 5000 \times 0{,}512 = 2560$$

   La machine vaut $2560$ dinars au bout de $3$ ans.

:::intuition
Un pourcentage répété est toujours une multiplication répétée : c'est une suite géométrique.
:::

:::trap
Chaque augmentation porte sur la somme déjà augmentée : les pourcentages ne s'additionnent pas.
:::
