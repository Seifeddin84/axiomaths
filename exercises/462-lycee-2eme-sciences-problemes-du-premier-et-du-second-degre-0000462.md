---
uid: "0000462"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Problèmes du Premier et du Second Degré"
source: "Manuel CNP 1986, 5ème année secondaire (Math-Sciences et Math-Technique), p. 127"
title: "Discussion : signe des racines (6)"
country: "Tunisie"
year: 1986
professor: null
difficulty: "Moyen"
points: null
tags: ["second-degre", "parametre", "signe-des-racines", "somme-et-produit"]
provenance: "scan"
adapted_from: "1 des 7 équations d'un même exercice du manuel, une équation par fiche"
idea: "signe-des-racines"
dressing: "coefficient dominant à deux zéros"
rung: 2
---

Discuter suivant les valeurs du paramètre réel $m$ l'existence et le signe des racines de l'équation :

$$(E_m) :\ (m^2+m-2)x^2 - (6m+4)x + 10 = 0$$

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


**Coefficient de $x^2$ :** $m^2 + m - 2 = (m-1)(m+2)$.

**Cas $m = 1$.** $-10x + 10 = 0$ : une seule racine $x = 1$.

**Cas $m = -2$.** $8x + 10 = 0$ : une seule racine $x = -\dfrac{5}{4}$.

**Cas $m \neq 1$ et $m \neq -2$.** On a $b' = -(3m+2)$ :

$$\displaystyle \Delta' = (3m+2)^2 - 10(m^2+m-2) = 9m^2 + 12m + 4 - 10m^2 - 10m + 20 = -m^2 + 2m + 24 = -(m-6)(m+4)$$

$$\displaystyle \Delta' \geq 0 \iff -4 \leq m \leq 6$$

$$\displaystyle P = \dfrac{10}{(m-1)(m+2)} \qquad S = \dfrac{2(3m+2)}{(m-1)(m+2)}$$

- Si $m < -4$ ou $m > 6$ : aucune racine.

- Si $m = -4$ : racine double $x_0 = -\dfrac{b'}{a} = \dfrac{3m+2}{(m-1)(m+2)} = \dfrac{-10}{10} = -1$.

- Si $-4 < m < -2$ : $(m-1)(m+2) > 0$ donc $P > 0$ ; $3m + 2 < 0$ donc $S < 0$ : deux racines **négatives**.

- Si $-2 < m < 1$ : $(m-1)(m+2) < 0$ donc $P < 0$ : racines de **signes contraires**.

- Si $1 < m < 6$ : $P > 0$ et $S > 0$ : deux racines **positives**.

- Si $m = 6$ : racine double $x_0 = \dfrac{20}{40} = \dfrac{1}{2}$.

**Bilan.**

| Valeurs de $m$ | Racines de $(E_m)$ |
|---|---|
| $m < -4$ ou $m > 6$ | aucune |
| $m = -4$ | racine double $-1$ |
| $-4 < m < -2$ | deux racines négatives |
| $m = -2$ | une seule racine $-\frac{5}{4}$ |
| $-2 < m < 1$ | deux racines de signes contraires |
| $m = 1$ | une seule racine $1$ |
| $1 < m < 6$ | deux racines positives |
| $m = 6$ | racine double $\frac{1}{2}$ |

*Contrôle :* $m = 2$ donne $4x^2 - 16x + 10 = 0$ : $P = \dfrac{5}{2} > 0$, $S = 4 > 0$.
