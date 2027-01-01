---
uid: "0000522"
school: "lycee"
level: "1ere"
section: null
chapter: "Activités Algébriques"
source: "Axiomaths"
title: "Synthèse : somme et différence de deux cubes"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: 5
tags: ["identites-remarquables", "cubes", "radicaux", "encadrement", "pilote"]
provenance: "own"
idea: "somme-et-difference"
dressing: "deux identités sur les cubes, puis un système"
rung: 2
batch: "2026-12-04-revision-1ere-pilote"
audience: "pilote"
---

1. Démontrer que, pour tout réel $x$ : $(x+1)^3-(x-1)^3=6x^2+2$ et $(x+1)^3+(x-1)^3=2x(x^2+3)$.

2. Calculer sans calculatrice $1001^3-999^3$.

3. Démontrer que la somme des cubes de deux entiers impairs consécutifs est divisible par $4$. (Écrire ces entiers $2p-1$ et $2p+1$.)

4.
   a. Calculer $(\sqrt2+1)^3+(\sqrt2-1)^3$ et $(\sqrt2+1)^3-(\sqrt2-1)^3$.

   b. En déduire que $(\sqrt2+1)^3=7+5\sqrt2$ et donner l'écriture de $(\sqrt2-1)^3$ sous la forme $\alpha+\beta\sqrt2$.

   c. Sachant que $1{,}414<\sqrt2<1{,}415$, encadrer $(\sqrt2+1)^3$ et en déduire que $14<(\sqrt2+1)^3<15$.

---

## Solution

1.
   :::property[Cube d'une somme, d'une différence]
   $\boxed{(x+1)^3=x^3+3x^2+3x+1}$ et $\boxed{(x-1)^3=x^3-3x^2+3x-1}$.
   :::

   On soustrait : $x^3$ et $3x$ s'éliminent.

   $$\displaystyle (x+1)^3-(x-1)^3=3x^2+1+3x^2+1=\boxed{6x^2+2}$$

   On additionne : $3x^2$ et $1$ s'éliminent.

   $$\displaystyle (x+1)^3+(x-1)^3=2x^3+6x=\boxed{2x(x^2+3)}$$

2. On prend $x=1000$ dans la première formule :

   $$\displaystyle 1001^3-999^3=6\times1000^2+2=6\,000\,000+2=\boxed{6\,000\,002}$$

3. Deux impairs consécutifs s'écrivent $2p-1$ et $2p+1$. On prend $x=2p$ dans la seconde formule :

   $$\displaystyle (2p+1)^3+(2p-1)^3=2\times2p\times(4p^2+3)=\boxed{4p(4p^2+3)}$$

   $p(4p^2+3)$ est un entier, donc la somme est un multiple de $4$.

4.
   a. On prend $x=\sqrt2$, avec $x^2=2$ :

      $$\displaystyle (\sqrt2+1)^3+(\sqrt2-1)^3=2\sqrt2\,(2+3)=\boxed{10\sqrt2}$$

      $$\displaystyle (\sqrt2+1)^3-(\sqrt2-1)^3=6\times2+2=\boxed{14}$$

   b. On pose $U=(\sqrt2+1)^3$ et $V=(\sqrt2-1)^3$. On a le système :

      $$\displaystyle \left\{\begin{aligned} U+V&=10\sqrt2\\ U-V&=14\end{aligned}\right.$$

      En additionnant : $2U=14+10\sqrt2$, d'où $\boxed{(\sqrt2+1)^3=7+5\sqrt2}$.

      En soustrayant : $2V=10\sqrt2-14$, d'où $\boxed{(\sqrt2-1)^3=-7+5\sqrt2}$ ($\alpha=-7$, $\beta=5$).

   c. On multiplie l'encadrement par $5>0$, puis on ajoute $7$ :

      $$\displaystyle 7{,}07<5\sqrt2<7{,}075$$

      $$\displaystyle \text{donc}\quad \boxed{14{,}07<(\sqrt2+1)^3<14{,}075}$$

      Comme $14<14{,}07$ et $14{,}075<15$ : $\boxed{14<(\sqrt2+1)^3<15}$.

:::intuition
Deux identités, somme et différence, forment un système : on retrouve chaque cube séparément sans le développer.
:::

:::trap
Écrire $(x+1)^3-(x-1)^3=2$ en « simplifiant » $x^3$ et oubliant les termes $\pm3x^2$ : le cube ne se distribue pas.
:::
