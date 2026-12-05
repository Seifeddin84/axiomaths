---
uid: "0000461"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Problèmes du Premier et du Second Degré"
source: "Manuel CNP 1986, 5ème année secondaire (Math-Sciences et Math-Technique), p. 127"
title: "Discussion : signe des racines (5)"
country: "Tunisie"
year: 1986
professor: null
difficulty: "Facile"
points: null
tags: ["second-degre", "parametre", "signe-des-racines", "somme-et-produit"]
provenance: "scan"
adapted_from: "1 des 7 équations d'un même exercice du manuel, une équation par fiche"
idea: "signe-des-racines"
dressing: "piège : aucune racine pour tout m"
rung: 4
---

Discuter suivant les valeurs du paramètre réel $m$ l'existence et le signe des racines de l'équation :

$$(E_m) :\ (m^2+m+1)x^2 + 2mx + 2 = 0$$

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


**Degré.** On met sous forme canonique :

$$\displaystyle m^2 + m + 1 = \left(m + \dfrac{1}{2}\right)^2 + \dfrac{3}{4} > 0$$

L'équation est toujours du second degré.

**Discriminant réduit** ($b' = m$) :

$$\displaystyle \Delta' = m^2 - 2(m^2 + m + 1) = -m^2 - 2m - 2 = -\big[(m+1)^2 + 1\big] < 0$$

**Conclusion :** pour **toute** valeur de $m$, $(E_m)$ n'a **aucune racine réelle**. Il n'y a pas de signe à discuter.

*Contrôle :* $m = 0$ donne $x^2 + 2 = 0$, sans racine.

:::trap
Se lancer dans le tableau de signes de $S$ et $P$ avant d'avoir regardé $\Delta$ : ici tout ce travail serait inutile.
:::
