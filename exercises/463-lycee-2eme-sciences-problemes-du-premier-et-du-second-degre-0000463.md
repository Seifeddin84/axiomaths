---
uid: "0000463"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Problèmes du Premier et du Second Degré"
source: "Manuel CNP 1986, 5ème année secondaire (Math-Sciences et Math-Technique), p. 127"
title: "Discussion : signe des racines (7)"
country: "Tunisie"
year: 1986
professor: null
difficulty: "Moyen"
points: null
tags: ["second-degre", "parametre", "signe-des-racines", "somme-et-produit"]
provenance: "scan"
adapted_from: "1 des 7 équations d'un même exercice du manuel, une équation par fiche"
idea: "signe-des-racines"
dressing: "facteur commun en m, cas tout réel"
rung: 4
---

Discuter suivant les valeurs du paramètre réel $m$ l'existence et le signe des racines de l'équation :

$$(E_m) :\ (m^2-4)x^2 + (m-2)x + m - 2 = 0$$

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


**Cas $m = 2$.** Tous les coefficients sont nuls : $0 = 0$, **tout réel** est solution.

**Cas $m = -2$.** $-4x - 4 = 0$ : une seule racine $x = -1$.

**Cas $m \neq 2$ et $m \neq -2$.**

$$\displaystyle \Delta = (m-2)^2 - 4(m^2-4)(m-2) = (m-2)^2 - 4(m-2)^2(m+2) = (m-2)^2\,(-4m - 7)$$

Comme $(m-2)^2 > 0$ : $\Delta \geq 0 \iff -4m - 7 \geq 0 \iff m \leq -\dfrac{7}{4}$.

On simplifie par $m - 2 \neq 0$ :

$$\displaystyle S = -\dfrac{m-2}{m^2-4} = -\dfrac{1}{m+2} \qquad P = \dfrac{m-2}{m^2-4} = \dfrac{1}{m+2}$$

- Si $m > -\dfrac{7}{4}$ ($m \neq 2$) : aucune racine.

- Si $m = -\dfrac{7}{4}$ : racine double $x_0 = \dfrac{S}{2} = -\dfrac{1}{2(m+2)} = -\dfrac{1}{2 \times \frac{1}{4}} = -2$.

- Si $-2 < m < -\dfrac{7}{4}$ : $m + 2 > 0$, donc $P > 0$ et $S < 0$ : deux racines **négatives**.

- Si $m < -2$ : $P < 0$, racines de **signes contraires**.

**Bilan.**

| Valeurs de $m$ | Racines de $(E_m)$ |
|---|---|
| $m < -2$ | deux racines de signes contraires |
| $m = -2$ | une seule racine $-1$ |
| $-2 < m < -\frac{7}{4}$ | deux racines négatives |
| $m = -\frac{7}{4}$ | racine double $-2$ |
| $m > -\frac{7}{4}$, $m \neq 2$ | aucune |
| $m = 2$ | tout réel est solution |

:::remark[Factoriser d'abord]
Pour $m \neq 2$, l'équation s'écrit $(m-2)\big[(m+2)x^2 + x + 1\big] = 0$ : on peut discuter directement $(m+2)x^2 + x + 1 = 0$.
:::

:::trap
Le cas $m = 2$ : l'équation n'est pas « sans solution », elle est vérifiée par tous les réels.
:::
