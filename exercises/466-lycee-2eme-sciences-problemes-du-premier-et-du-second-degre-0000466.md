---
uid: "0000466"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Problèmes du Premier et du Second Degré"
source: "Manuel CNP 1986, 5ème année secondaire (Math-Sciences et Math-Technique), p. 127"
title: "Trinôme à paramètre : racines inverses, racines négatives"
country: "Tunisie"
year: 1986
professor: null
difficulty: "Moyen"
points: null
tags: ["second-degre", "parametre", "racines-inverses", "signe-des-racines"]
provenance: "scan"
idea: "signe-des-racines"
dressing: "racines inverses"
rung: 3
---

Soit la fonction trinôme en $x$ :

$$f : \mathbb{R} \to \mathbb{R}, \quad x \mapsto (m+2)x^2 - (m+6)x + 2m$$

Peut-on déterminer $m$ :

1. pour que $f(x)$ ait deux racines inverses l'une de l'autre ?

2. pour que $f(x)$ ait deux racines négatives ?

---
## Solution

:::property[Signe des racines]
On considère $ax^2 + bx + c = 0$ avec $a \neq 0$ et $\Delta \geq 0$. Ses racines $x'$ et $x''$ vérifient :

$$\boxed{S = x' + x'' = -\dfrac{b}{a}} \qquad \boxed{P = x'x'' = \dfrac{c}{a}}$$

- $P < 0$ : deux racines de **signes contraires** (et alors $\Delta > 0$ automatiquement).
- $P > 0$ et $S > 0$ : deux racines **positives** ; $P > 0$ et $S < 0$ : deux racines **négatives**.
- $P = 0$ : l'une des racines est nulle, l'autre vaut $S$.
:::

**Préliminaire.** Pour $m = -2$, $f(x) = -4x - 4$ : une seule racine, $-1$. On suppose $m \neq -2$.

$$\displaystyle \Delta = (m+6)^2 - 8m(m+2) = -7m^2 - 4m + 36 = -(m-2)(7m+18)$$

$$\displaystyle \Delta \geq 0 \iff -\dfrac{18}{7} \leq m \leq 2$$

$$\displaystyle S = \dfrac{m+6}{m+2} \qquad P = \dfrac{2m}{m+2}$$

1. Deux racines inverses : $x'x'' = 1$, c'est-à-dire $P = 1$.

   $$\displaystyle \dfrac{2m}{m+2} = 1 \iff 2m = m + 2 \iff m = 2$$

   Mais pour $m = 2$, $\Delta = 0$ : $f(x) = 4x^2 - 8x + 4 = 4(x-1)^2$.

   On obtient une **racine double** $x_0 = 1$, qui est bien son propre inverse.

   **Conclusion :** il n'existe pas de $m$ donnant deux racines **distinctes** inverses ; la seule possibilité est $m = 2$, avec la racine double $1$.

2. Il faut $\Delta \geq 0$, $P > 0$ et $S < 0$.

   $P = \dfrac{2m}{m+2} > 0 \iff m < -2$ ou $m > 0$.

   $S = \dfrac{m+6}{m+2} < 0 \iff -6 < m < -2$.

   Avec $-\dfrac{18}{7} \leq m \leq 2$ :

   $$\boxed{-\dfrac{18}{7} \leq m < -2}$$

   Pour $m = -\dfrac{18}{7}$, la racine est double : $x_0 = \dfrac{S}{2} = \dfrac{m+6}{2(m+2)} = \dfrac{24/7}{-8/7} = -3$.

   *Contrôle :* $m = -\dfrac{5}{2}$ : $-\dfrac{1}{2}x^2 - \dfrac{7}{2}x - 5 = 0$, soit $x^2 + 7x + 10 = 0$, racines $-2$ et $-5$.

:::trap
Au 1., conclure « $m = 2$ » sans vérifier $\Delta$ : la condition $P = 1$ ne garantit pas l'existence de deux racines.
:::
