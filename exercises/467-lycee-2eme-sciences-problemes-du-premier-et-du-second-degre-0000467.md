---
uid: "0000467"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Problèmes du Premier et du Second Degré"
source: "Manuel CNP 1986, 5ème année secondaire (Math-Sciences et Math-Technique), p. 130, Ex. 5.15"
title: "Relation indépendante du paramètre"
country: "Tunisie"
year: 1986
professor: null
difficulty: "Moyen"
points: null
tags: ["second-degre", "parametre", "somme-et-produit", "relation-entre-racines"]
provenance: "scan"
idea: "relation-entre-racines"
dressing: "élimination du paramètre"
rung: 2
---

Pour chacune des équations suivantes, trouver une relation entre les racines indépendante du paramètre réel $m$ :

1. $3mx - 4(m+1)x^2 - 2m - 1 = 0$

2. $(m+2)x^2 - (2m+3)x + m + 4 = 0$

3. $(m^2+2)x^2 - 2(m+1)x - 1 = 0$

---
## Solution

:::property[Signe des racines]
On considère $ax^2 + bx + c = 0$ avec $a \neq 0$ et $\Delta \geq 0$. Ses racines $x'$ et $x''$ vérifient :

$$\boxed{S = x' + x'' = -\dfrac{b}{a}} \qquad \boxed{P = x'x'' = \dfrac{c}{a}}$$

- $P < 0$ : deux racines de **signes contraires** (et alors $\Delta > 0$ automatiquement).
- $P > 0$ et $S > 0$ : deux racines **positives** ; $P > 0$ et $S < 0$ : deux racines **négatives**.
- $P = 0$ : l'une des racines est nulle, l'autre vaut $S$.
:::

:::method[Relation indépendante de $m$]
On écrit $S$ et $P$ en fonction de $m$, puis on **élimine** $m$ : on cherche une combinaison de $S$ et $P$ où $m$ disparaît, ou on exprime $m$ à l'aide de $S$ et on remplace dans $P$. La relation est valable pour toutes les valeurs de $m$ où l'équation a deux racines.
:::

1. On ordonne : $-4(m+1)x^2 + 3mx - (2m+1) = 0$ (avec $m \neq -1$).

   $$\displaystyle S = \dfrac{3m}{4(m+1)} \qquad P = \dfrac{2m+1}{4(m+1)}$$

   On fait apparaître $m + 1$ aux numérateurs : $3m = 3(m+1) - 3$ et $2m + 1 = 2(m+1) - 1$.

   $$\displaystyle S = \dfrac{3}{4} - \dfrac{3}{4(m+1)} \qquad P = \dfrac{1}{2} - \dfrac{1}{4(m+1)}$$

   Donc $3P = \dfrac{3}{2} - \dfrac{3}{4(m+1)}$, et en soustrayant : $3P - S = \dfrac{3}{2} - \dfrac{3}{4} = \dfrac{3}{4}$.

   $$\boxed{12\,x'x'' - 4(x' + x'') = 3}$$

   *Contrôle :* $m = -\dfrac{1}{2}$ : $-2x^2 - \dfrac{3}{2}x = 0$, racines $0$ et $-\dfrac{3}{4}$ : $12 \times 0 - 4 \times \left(-\dfrac{3}{4}\right) = 3$.

2. Avec $m \neq -2$ :

   $$\displaystyle S = \dfrac{2m+3}{m+2} = 2 - \dfrac{1}{m+2} \qquad P = \dfrac{m+4}{m+2} = 1 + \dfrac{2}{m+2}$$

   Donc $2S + P = 4 + 1 = 5$ :

   $$\boxed{2(x' + x'') + x'x'' = 5}$$

   *Contrôle :* $m = -3$ : $-x^2 + 3x + 1 = 0$, $S = 3$, $P = -1$ : $6 - 1 = 5$.

3. Ici $m^2 + 2 > 0$ et $\Delta' = (m+1)^2 + (m^2+2) > 0$ : deux racines pour tout $m$.

   $$\displaystyle S = \dfrac{2(m+1)}{m^2+2} \qquad P = -\dfrac{1}{m^2+2}$$

   De $P$ : $m^2 + 2 = -\dfrac{1}{P}$. Alors $S = -2(m+1)P$, d'où $m + 1 = -\dfrac{S}{2P}$, soit $m = -\dfrac{S + 2P}{2P}$.

   On remplace dans $m^2 + 2 = -\dfrac{1}{P}$ et on multiplie par $4P^2$ :

   $$\displaystyle (S + 2P)^2 + 8P^2 = -4P$$

   $$\boxed{(x'+x'')^2 + 4(x'+x'')\,x'x'' + 12\,(x'x'')^2 + 4\,x'x'' = 0}$$

   *Contrôle :* $m = 0$ : $2x^2 - 2x - 1 = 0$, $S = 1$, $P = -\dfrac{1}{2}$ : $1 - 2 + 3 - 2 = 0$.

:::intuition
Quand $m$ n'apparaît qu'à travers une seule quantité (ici $\dfrac{1}{m+1}$ ou $\dfrac{1}{m+2}$), une combinaison linéaire de $S$ et $P$ suffit à l'éliminer.
:::
