---
uid: "0000457"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Problèmes du Premier et du Second Degré"
source: "Manuel CNP 1986, 5ème année secondaire (Math-Sciences et Math-Technique), p. 127"
title: "Discussion : signe des racines (1)"
country: "Tunisie"
year: 1986
professor: null
difficulty: "Moyen"
points: null
tags: ["second-degre", "parametre", "signe-des-racines", "somme-et-produit"]
provenance: "scan"
adapted_from: "1 des 7 équations d'un même exercice du manuel, une équation par fiche"
idea: "signe-des-racines"
dressing: "Delta toujours positif"
rung: 1
---

Discuter suivant les valeurs du paramètre réel $m$ l'existence et le signe des racines de l'équation :

$$(E_m) :\ x^2 + (-m+3)x - (m+4) = 0$$

---
## Solution

:::method[Discuter une équation à paramètre]
1. Cas où le coefficient de $x^2$ est nul : l'équation est du premier degré.
2. Sinon, signe du discriminant $\Delta$ (ou $\Delta' = b'^2 - ac$ quand $b = 2b'$) : pas de racine, racine double $x_0 = -\dfrac{b}{2a}$, ou deux racines.
3. Quand il y a deux racines : signe de $P$, puis de $S$ si $P > 0$.
:::

:::property[Signe des racines]
On considère $ax^2 + bx + c = 0$ avec $a \neq 0$ et $\Delta \geq 0$. Ses racines $x'$ et $x''$ vérifient :

$$\boxed{S = x' + x'' = -\dfrac{b}{a}} \qquad \boxed{P = x'x'' = \dfrac{c}{a}}$$

- $P < 0$ : deux racines de **signes contraires** (et alors $\Delta > 0$ automatiquement).
- $P > 0$ et $S > 0$ : deux racines **positives** ; $P > 0$ et $S < 0$ : deux racines **négatives**.
- $P = 0$ : l'une des racines est nulle, l'autre vaut $S$.
:::


**Degré.** Le coefficient de $x^2$ vaut $1 \neq 0$ : l'équation est toujours du second degré.

**Discriminant.**

$$\displaystyle \Delta = (-m+3)^2 + 4(m+4) = m^2 - 6m + 9 + 4m + 16 = m^2 - 2m + 25$$

On fait apparaître un carré :

$$\displaystyle \Delta = (m-1)^2 + 24 > 0$$

Donc, pour tout $m$, $(E_m)$ admet deux racines distinctes $x'$ et $x''$.

**Produit et somme.**

$$\displaystyle P = -(m+4) \qquad S = m - 3$$

- Si $m > -4$ : $P < 0$, les racines sont de **signes contraires**.

- Si $m = -4$ : $P = 0$. L'équation devient $x^2 + 7x = 0$, soit $x(x+7) = 0$ : les racines sont $0$ et $-7$.

- Si $m < -4$ : $P > 0$ et $S = m - 3 < -7 < 0$ : deux racines **négatives**.

**Bilan.**

| Valeurs de $m$ | Racines de $(E_m)$ |
|---|---|
| $m < -4$ | deux racines négatives |
| $m = -4$ | $0$ et $-7$ |
| $m > -4$ | deux racines de signes contraires |

*Contrôle :* $m = 0$ donne $x^2 + 3x - 4 = 0$, de racines $1$ et $-4$ : signes contraires.

:::trap
Calculer $\Delta$ sans le simplifier : écrit $(m-1)^2 + 24$, il montre tout de suite qu'il n'y a jamais à discuter son signe.
:::
