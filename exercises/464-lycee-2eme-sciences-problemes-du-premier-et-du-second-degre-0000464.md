---
uid: "0000464"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Problèmes du Premier et du Second Degré"
source: "Manuel CNP 1986, 5ème année secondaire (Math-Sciences et Math-Technique), p. 127"
title: "Équations bicarrées à quatre racines"
country: "Tunisie"
year: 1986
professor: null
difficulty: "Moyen"
points: null
tags: ["second-degre", "parametre", "equation-bicarree", "signe-des-racines"]
provenance: "scan"
idea: "signe-des-racines"
dressing: "équation bicarrée"
rung: 3
---

Déterminer les valeurs de $m$ pour lesquelles chacune des équations suivantes admet quatre racines :

1. $(m+1)x^4 - 2(m-2)x^2 - m = 0$

2. $x^4 - 7x^2 - m + 3 = 0$

3. $(2m+1)x^4 - 2(m+1)x^2 - m + 1 = 0$

---
## Solution

:::method[Équation bicarrée]
On pose $X = x^2$. Chaque racine $X > 0$ donne deux racines $x = \pm\sqrt{X}$ ; $X = 0$ donne seulement $x = 0$ ; $X < 0$ n'en donne aucune.

$$\boxed{\text{quatre racines en } x \iff \text{deux racines distinctes } X' > 0 \text{ et } X'' > 0}$$

soit : coefficient de $X^2$ non nul, $\Delta > 0$, $P > 0$ et $S > 0$.
:::

:::property[Signe des racines]
On considère $ax^2 + bx + c = 0$ avec $a \neq 0$ et $\Delta \geq 0$. Ses racines $x'$ et $x''$ vérifient :

$$\boxed{S = x' + x'' = -\dfrac{b}{a}} \qquad \boxed{P = x'x'' = \dfrac{c}{a}}$$

- $P < 0$ : deux racines de **signes contraires** (et alors $\Delta > 0$ automatiquement).
- $P > 0$ et $S > 0$ : deux racines **positives** ; $P > 0$ et $S < 0$ : deux racines **négatives**.
- $P = 0$ : l'une des racines est nulle, l'autre vaut $S$.
:::

1. On pose $X = x^2$ : $(m+1)X^2 - 2(m-2)X - m = 0$.

   Si $m = -1$ : $6X + 1 = 0$, $X = -\dfrac{1}{6} < 0$ : aucune racine en $x$.

   Si $m \neq -1$ :

   $$\displaystyle \Delta' = (m-2)^2 + m(m+1) = 2m^2 - 3m + 4 > 0 \quad (\text{son discriminant } 9 - 32 \text{ est négatif})$$

   $$\displaystyle P = -\dfrac{m}{m+1} > 0 \iff -1 < m < 0 \qquad S = \dfrac{2(m-2)}{m+1} > 0 \iff m < -1 \ \text{ou} \ m > 2$$

   Les conditions sur $P$ et $S$ sont **incompatibles**.

   **Aucune valeur de $m$** ne donne quatre racines.

2. On pose $X = x^2$ : $X^2 - 7X - m + 3 = 0$.

   $$\displaystyle \Delta = 49 + 4(m - 3) = 4m + 37 > 0 \iff m > -\dfrac{37}{4}$$

   $$\displaystyle P = 3 - m > 0 \iff m < 3 \qquad S = 7 > 0$$

   $$\boxed{-\dfrac{37}{4} < m < 3}$$

   *Contrôle :* $m = 0$ : $X^2 - 7X + 3 = 0$ a deux racines positives, donc quatre racines en $x$.

3. On pose $X = x^2$ : $(2m+1)X^2 - 2(m+1)X - m + 1 = 0$.

   Si $m = -\dfrac{1}{2}$ : $-X + \dfrac{3}{2} = 0$, $X = \dfrac{3}{2}$ : seulement deux racines en $x$.

   Si $m \neq -\dfrac{1}{2}$ :

   $$\displaystyle \Delta' = (m+1)^2 + (2m+1)(m-1) = m^2 + 2m + 1 + 2m^2 - m - 1 = 3m^2 + m = m(3m+1)$$

   $\Delta' > 0 \iff m < -\dfrac{1}{3}$ ou $m > 0$.

   $P = \dfrac{1 - m}{2m + 1} > 0 \iff -\dfrac{1}{2} < m < 1$.

   $S = \dfrac{2(m+1)}{2m+1} > 0 \iff m < -1$ ou $m > -\dfrac{1}{2}$.

   On prend les valeurs qui vérifient les trois conditions :

   $$\boxed{m \in \left]-\dfrac{1}{2}, -\dfrac{1}{3}\right[ \cup \left]0, 1\right[}$$

   *Contrôle :* $m = \dfrac{1}{2}$ : $2X^2 - 3X + \dfrac{1}{2} = 0$, $X = \dfrac{3 \pm \sqrt{5}}{4}$, deux racines positives.

:::trap
Demander seulement $\Delta > 0$ : une racine $X$ négative ne donne aucune racine $x$.
:::
