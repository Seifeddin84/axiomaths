---
uid: "0000465"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Problèmes du Premier et du Second Degré"
source: "Manuel CNP 1986, 5ème année secondaire (Math-Sciences et Math-Technique), p. 127"
title: "Choisir m pour imposer le signe des racines"
country: "Tunisie"
year: 1986
professor: null
difficulty: "Moyen"
points: null
tags: ["second-degre", "parametre", "signe-des-racines", "somme-et-produit"]
provenance: "scan"
idea: "signe-des-racines"
dressing: "signe imposé, trouver m"
rung: 2
---

Déterminer les valeurs de $m$ pour que :

1. l'équation $(m-3)x^2 + x - (m-2)^2 = 0$ admette deux racines de signes contraires ;

2. l'équation $(-2m+1)x^2 - 3x + (2m-1) = 0$ admette deux racines positives ;

3. l'équation $(2m^2 - 3m - 5)x^2 + 2(m^2 - 1)x + 1 = 0$ admette deux racines négatives.

---
## Solution

:::property[Signe des racines]
On considère $ax^2 + bx + c = 0$ avec $a \neq 0$ et $\Delta \geq 0$. Ses racines $x'$ et $x''$ vérifient :

$$\boxed{S = x' + x'' = -\dfrac{b}{a}} \qquad \boxed{P = x'x'' = \dfrac{c}{a}}$$

- $P < 0$ : deux racines de **signes contraires** (et alors $\Delta > 0$ automatiquement).
- $P > 0$ et $S > 0$ : deux racines **positives** ; $P > 0$ et $S < 0$ : deux racines **négatives**.
- $P = 0$ : l'une des racines est nulle, l'autre vaut $S$.
:::

1. Il faut une équation du second degré : $m \neq 3$ (pour $m = 3$, $x - 1 = 0$ n'a qu'une racine).

   D'après le rappel, il suffit que $P < 0$ ($\Delta > 0$ est alors automatique) :

   $$\displaystyle P = -\dfrac{(m-2)^2}{m-3} < 0 \iff (m-2)^2 > 0 \ \text{ et } \ m - 3 > 0$$

   $$\boxed{m > 3}$$

2. Pour $m = \dfrac{1}{2}$ : $-3x = 0$, une seule racine $0$.

   Pour $m \neq \dfrac{1}{2}$ :

   $$\displaystyle P = \dfrac{2m-1}{-2m+1} = -1 < 0$$

   Les racines sont **toujours** de signes contraires.

   **Aucune valeur de $m$** ne donne deux racines positives.

3. Le coefficient de $x^2$ se factorise : $2m^2 - 3m - 5 = (m+1)(2m-5)$.

   Pour $m = -1$, l'équation devient $1 = 0$ : aucune racine. Pour $m = \dfrac{5}{2}$, elle devient $\dfrac{21}{2}x + 1 = 0$ : une seule racine. On suppose donc $m \neq -1$ et $m \neq \dfrac{5}{2}$.

   **Discriminant réduit** ($b' = m^2 - 1$) :

   $$\displaystyle \Delta' = (m^2-1)^2 - (m+1)(2m-5) = (m+1)\big[(m+1)(m-1)^2 - (2m-5)\big]$$

   $$\displaystyle (m+1)(m-1)^2 - (2m - 5) = m^3 - m^2 - 3m + 6 = (m+2)(m^2 - 3m + 3)$$

   Or $m^2 - 3m + 3 = \left(m - \dfrac{3}{2}\right)^2 + \dfrac{3}{4} > 0$. Donc $\Delta'$ a le signe de $(m+1)(m+2)$ :

   $\Delta' > 0 \iff m < -2$ ou $m > -1$.

   **Produit :** $P = \dfrac{1}{(m+1)(2m-5)} > 0 \iff m < -1$ ou $m > \dfrac{5}{2}$.

   **Somme :** $S = -\dfrac{2(m^2-1)}{(m+1)(2m-5)} = -\dfrac{2(m-1)}{2m-5} < 0 \iff m < 1$ ou $m > \dfrac{5}{2}$.

   Les trois conditions ensemble :

   $$\boxed{m \in \left]-\infty, -2\right[ \cup \left]\dfrac{5}{2}, +\infty\right[}$$

   Pour $m = -2$, $\Delta' = 0$ : racine double $x_0 = -\dfrac{m^2-1}{(m+1)(2m-5)} = -\dfrac{3}{9} = -\dfrac{1}{3}$, négative (à ajouter si l'on accepte une racine double).

:::trap
Au 2., chercher des conditions sur $S$ : le produit vaut toujours $-1$, la question est réglée dès le calcul de $P$.
:::
