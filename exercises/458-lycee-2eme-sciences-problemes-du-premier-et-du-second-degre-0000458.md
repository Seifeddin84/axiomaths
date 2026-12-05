---
uid: "0000458"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Problèmes du Premier et du Second Degré"
source: "Manuel CNP 1986, 5ème année secondaire (Math-Sciences et Math-Technique), p. 127"
title: "Discussion : signe des racines (2)"
country: "Tunisie"
year: 1986
professor: null
difficulty: "Moyen"
points: null
tags: ["second-degre", "parametre", "signe-des-racines", "somme-et-produit"]
provenance: "scan"
adapted_from: "1 des 7 équations d'un même exercice du manuel, une équation par fiche"
idea: "signe-des-racines"
dressing: "coefficient dominant qui peut s'annuler"
rung: 2
---

Discuter suivant les valeurs du paramètre réel $m$ l'existence et le signe des racines de l'équation :

$$(E_m) :\ (2m-3)x^2 - 4mx + 2(m+1) = 0$$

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


**Cas $2m - 3 = 0$, soit $m = \dfrac{3}{2}$.** L'équation devient $-6x + 5 = 0$ : une seule racine $x = \dfrac{5}{6} > 0$.

**Cas $m \neq \dfrac{3}{2}$.** On a $b' = -2m$, donc :

$$\displaystyle \Delta' = (-2m)^2 - (2m-3) \times 2(m+1) = 4m^2 - (4m^2 - 2m - 6) = 2m + 6$$

- Si $m < -3$ : $\Delta' < 0$, aucune racine.

- Si $m = -3$ : racine double $x_0 = -\dfrac{b'}{a} = \dfrac{2m}{2m-3} = \dfrac{-6}{-9} = \dfrac{2}{3} > 0$.

- Si $m > -3$ (et $m \neq \dfrac{3}{2}$) : deux racines distinctes, avec

$$\displaystyle P = \dfrac{2(m+1)}{2m-3} \qquad S = \dfrac{4m}{2m-3}$$

**Signes de $P$ et $S$** (valeurs remarquables $-1$, $0$, $\dfrac{3}{2}$) :

| $m$ | $]-3, -1[$ | $]-1, 0[$ | $]0, \frac{3}{2}[$ | $]\frac{3}{2}, +\infty[$ |
|---|---|---|---|---|
| $m+1$ | $-$ | $+$ | $+$ | $+$ |
| $2m-3$ | $-$ | $-$ | $-$ | $+$ |
| $P$ | $+$ | $-$ | $-$ | $+$ |
| $S$ | $+$ | $+$ | $-$ | $+$ |

Pour $m = -1$ : $P = 0$, les racines sont $0$ et $S = \dfrac{-4}{-5} = \dfrac{4}{5}$.

**Bilan.**

| Valeurs de $m$ | Racines de $(E_m)$ |
|---|---|
| $m < -3$ | aucune |
| $m = -3$ | racine double $\frac{2}{3}$ |
| $-3 < m < -1$ | deux racines positives |
| $m = -1$ | $0$ et $\frac{4}{5}$ |
| $-1 < m < \frac{3}{2}$ | deux racines de signes contraires |
| $m = \frac{3}{2}$ | une seule racine $\frac{5}{6}$ |
| $m > \frac{3}{2}$ | deux racines positives |

*Contrôle :* $m = 1$ donne $-x^2 - 4x + 4 = 0$ : $P = -4 < 0$, signes contraires.

:::trap
Oublier le cas $m = \dfrac{3}{2}$ : l'équation n'est plus du second degré et les formules de $S$ et $P$ n'ont plus de sens.
:::
