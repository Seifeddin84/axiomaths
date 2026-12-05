---
uid: "0000460"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Problèmes du Premier et du Second Degré"
source: "Manuel CNP 1986, 5ème année secondaire (Math-Sciences et Math-Technique), p. 127"
title: "Discussion : signe des racines (4)"
country: "Tunisie"
year: 1986
professor: null
difficulty: "Moyen"
points: null
tags: ["second-degre", "parametre", "signe-des-racines", "somme-et-produit"]
provenance: "scan"
adapted_from: "1 des 7 équations d'un même exercice du manuel, une équation par fiche"
idea: "signe-des-racines"
dressing: "équation réciproque, racines inverses"
rung: 3
---

Discuter suivant les valeurs du paramètre réel $m$ l'existence et le signe des racines de l'équation :

$$(E_m) :\ (3m-5)x^2 - (5m+3)x + 3m - 5 = 0$$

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


**Cas $m = \dfrac{5}{3}$.** L'équation devient $-\dfrac{34}{3}x = 0$ : une seule racine $x = 0$.

**Cas $m \neq \dfrac{5}{3}$.** On factorise le discriminant (différence de deux carrés) :

$$\displaystyle \Delta = (5m+3)^2 - 4(3m-5)^2 = \big[(5m+3) - 2(3m-5)\big]\big[(5m+3) + 2(3m-5)\big] = (13 - m)(11m - 7)$$

$$\displaystyle \Delta \geq 0 \iff \dfrac{7}{11} \leq m \leq 13$$

**Produit :** $P = \dfrac{3m-5}{3m-5} = 1 > 0$. Les racines sont de même signe, et **inverses l'une de l'autre**.

**Somme :** $S = \dfrac{5m+3}{3m-5}$. Sur $\left[\dfrac{7}{11}, 13\right]$, $5m + 3 > 0$ : $S$ a le signe de $3m - 5$.

- Si $m < \dfrac{7}{11}$ ou $m > 13$ : aucune racine.

- Si $m = \dfrac{7}{11}$ : $S = \dfrac{68/11}{-34/11} = -2$, racine double $x_0 = \dfrac{S}{2} = -1$.

- Si $\dfrac{7}{11} < m < \dfrac{5}{3}$ : $S < 0$, deux racines **négatives**.

- Si $\dfrac{5}{3} < m < 13$ : $S > 0$, deux racines **positives**.

- Si $m = 13$ : $S = \dfrac{68}{34} = 2$, racine double $x_0 = 1$.

**Bilan.**

| Valeurs de $m$ | Racines de $(E_m)$ |
|---|---|
| $m < \frac{7}{11}$ ou $m > 13$ | aucune |
| $m = \frac{7}{11}$ | racine double $-1$ |
| $\frac{7}{11} < m < \frac{5}{3}$ | deux racines négatives, inverses |
| $m = \frac{5}{3}$ | une seule racine $0$ |
| $\frac{5}{3} < m < 13$ | deux racines positives, inverses |
| $m = 13$ | racine double $1$ |

:::intuition
Les coefficients extrêmes sont égaux ($a = c$) : si $x$ est racine, $\dfrac{1}{x}$ l'est aussi. Une racine double doit donc être égale à son inverse : $1$ ou $-1$.
:::
