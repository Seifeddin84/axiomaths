---
uid: "0000459"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Problèmes du Premier et du Second Degré"
source: "Manuel CNP 1986, 5ème année secondaire (Math-Sciences et Math-Technique), p. 127"
title: "Discussion : signe des racines (3)"
country: "Tunisie"
year: 1986
professor: null
difficulty: "Moyen"
points: null
tags: ["second-degre", "parametre", "signe-des-racines", "somme-et-produit"]
provenance: "scan"
adapted_from: "1 des 7 équations d'un même exercice du manuel, une équation par fiche"
idea: "signe-des-racines"
dressing: "discussion selon m au carré"
rung: 2
---

Discuter suivant les valeurs du paramètre réel $m$ l'existence et le signe des racines de l'équation :

$$(E_m) :\ (m^2+1)x^2 + \sqrt{3}\,x + m^2 - 1 = 0$$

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


**Degré.** $m^2 + 1 > 0$ : l'équation est toujours du second degré.

**Discriminant.**

$$\displaystyle \Delta = 3 - 4(m^2+1)(m^2-1) = 3 - 4(m^4 - 1) = 7 - 4m^4$$

$$\displaystyle \Delta \geq 0 \iff m^4 \leq \dfrac{7}{4} \iff m^2 \leq \dfrac{\sqrt{7}}{2} \iff |m| \leq m_0 \quad \text{avec} \quad m_0 = \sqrt{\dfrac{\sqrt{7}}{2}} \approx 1{,}150$$

Remarque : $m_0^4 = \dfrac{7}{4} > 1$, donc $m_0 > 1$.

**Somme et produit.**

$$\displaystyle S = -\dfrac{\sqrt{3}}{m^2+1} < 0 \qquad P = \dfrac{m^2 - 1}{m^2 + 1}$$

$S$ est toujours négative ; $P$ a le signe de $m^2 - 1$.

- Si $|m| > m_0$ : aucune racine.

- Si $|m| = m_0$ : racine double $x_0 = -\dfrac{\sqrt{3}}{2(m^2+1)} < 0$.

- Si $1 < |m| < m_0$ : $P > 0$ et $S < 0$, deux racines **négatives**.

- Si $|m| = 1$ : $P = 0$. L'équation devient $2x^2 + \sqrt{3}\,x = 0$ : racines $0$ et $-\dfrac{\sqrt{3}}{2}$.

- Si $|m| < 1$ : $P < 0$, racines de **signes contraires**.

**Bilan.**

| Valeurs de $m$ | Racines de $(E_m)$ |
|---|---|
| $\lvert m \rvert > m_0$ | aucune |
| $\lvert m \rvert = m_0$ | une racine double, négative |
| $1 < \lvert m \rvert < m_0$ | deux racines négatives |
| $\lvert m \rvert = 1$ | $0$ et $-\frac{\sqrt{3}}{2}$ |
| $\lvert m \rvert < 1$ | deux racines de signes contraires |

*Contrôle :* $m = 0$ donne $x^2 + \sqrt{3}\,x - 1 = 0$ : $P = -1 < 0$.

:::intuition
L'équation ne dépend que de $m^2$ : la discussion est la même pour $m$ et $-m$.
:::
