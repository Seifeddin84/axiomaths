---
uid: "0000456"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Calcul dans IR"
source: "Manuel CNP 1986, 5ème année secondaire (Math-Sciences et Math-Technique), p. 16"
title: "Addition d'inégalités, cas strict"
country: "Tunisie"
year: 1986
professor: null
difficulty: "Facile"
points: null
tags: ["inegalites", "ordre-dans-r", "somme"]
provenance: "scan"
dressing: "somme d'inégalités avec une inégalité stricte"
rung: 1
---

1. Soient $x$, $y$, $z$, $t$ des réels vérifiant $x \leq y$ et $z < t$. Montrer que $x + z < y + t$.

2. Soient $a_1, a_2, \dots, a_n, b_1, b_2, \dots, b_n$ des réels vérifiant $a_i \leq b_i$ quel que soit $i \in \{1, 2, 3, \dots, n\}$.

   Montrer que s'il existe $j$ tel que $a_j < b_j$, alors :

   $$a_1 + a_2 + \dots + a_n < b_1 + b_2 + \dots + b_n$$

---
## Solution

:::property[Ordre et addition dans $\mathbb{R}$]
Pour tous réels $x$, $y$, $z$ :

$$\boxed{x \leq y \iff x + z \leq y + z} \qquad \boxed{x < y \iff x + z < y + z}$$

On dit que la relation $\leq$ est **compatible avec l'addition**.
:::

1. On ajoute $z$ aux deux membres de $x \leq y$ :

   $$\displaystyle x + z \leq y + z$$

   On ajoute $y$ aux deux membres de $z < t$ :

   $$\displaystyle y + z < y + t$$

   On enchaîne les deux : $x + z \leq y + z < y + t$, donc $\boxed{x + z < y + t}$.

2. Pour chaque $i$, on pose $d_i = b_i - a_i$. Par hypothèse, $d_i \geq 0$ pour tout $i$, et $d_j > 0$.

   La différence des deux sommes est :

   $$\displaystyle (b_1 + \dots + b_n) - (a_1 + \dots + a_n) = d_1 + d_2 + \dots + d_n$$

   On isole le terme $d_j$ :

   $$\displaystyle d_1 + \dots + d_n = d_j + \big(\text{somme des } d_i \text{ pour } i \neq j\big)$$

   La somme entre parenthèses est une somme de nombres positifs, donc elle est positive.

   Donc $d_1 + \dots + d_n \geq d_j > 0$, et :

   $$\boxed{a_1 + a_2 + \dots + a_n < b_1 + b_2 + \dots + b_n}$$

:::intuition
Une seule inégalité stricte suffit à rendre la somme stricte : les autres « ne reprennent jamais » ce qui a été gagné.
:::

:::trap
Il n'y a pas de règle analogue pour la soustraction : $x \leq y$ et $z \leq t$ n'entraînent pas $x - z \leq y - t$ (prendre $x = y = 0$, $z = 0$, $t = 1$).
:::
