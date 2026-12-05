---
uid: "0000472"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Homothéties"
source: "Manuel CNP 1986, 5ème année secondaire (Math-Sciences et Math-Technique), p. 316, Ex. 3.32"
title: "Construire un triangle connaissant A et G"
country: "Tunisie"
year: 1986
professor: null
difficulty: "Moyen"
points: null
tags: ["homothetie", "construction", "centre-de-gravite", "symetrie-centrale"]
provenance: "scan"
idea: "construction-par-homothetie"
dressing: "milieu connu et symétrie centrale"
rung: 2
---

Construire un triangle $ABC$ connaissant son sommet $A$ et son centre de gravité $G$, sachant que $B$ et $C$ appartiennent respectivement à deux droites données $\Delta$ et $\Delta'$ non parallèles.

---
## Solution

:::property[Homothétie]
L'homothétie $h$ de centre $\Omega$ et de rapport $k \neq 0$ associe à tout point $M$ le point $M'$ tel que $\overrightarrow{\Omega M'} = k\,\overrightarrow{\Omega M}$.

- Si $h(M) = M'$ et $h(N) = N'$, alors $\boxed{\overrightarrow{M'N'} = k\,\overrightarrow{MN}}$.
- L'image d'une droite est une droite **parallèle** ; une droite passant par $\Omega$ est **globalement invariante**.
- L'image d'un cercle de centre $\omega$ et de rayon $r$ est le cercle de centre $h(\omega)$ et de rayon $|k|\,r$.
:::

:::property[Centre de gravité]
Si $I$ est le milieu de $[BC]$, le centre de gravité $G$ du triangle $ABC$ vérifie $\boxed{\overrightarrow{AG} = \dfrac{2}{3}\,\overrightarrow{AI}}$.
:::

**Analyse.**

Le milieu $I$ de $[BC]$ est connu : $\overrightarrow{AI} = \dfrac{3}{2}\,\overrightarrow{AG}$ ($I$ est l'image de $G$ par l'homothétie de centre $A$ et de rapport $\dfrac{3}{2}$).

$C$ est le symétrique de $B$ par rapport à $I$ : $C = S_I(B)$, où $S_I$ est l'homothétie de centre $I$ et de rapport $-1$.

Comme $B \in \Delta$, on a $C \in \Delta_1 = S_I(\Delta)$, droite parallèle à $\Delta$.

$C$ est donc sur $\Delta'$ et sur $\Delta_1$.

**Construction.**

1. Placer $I$ sur la demi-droite $[AG)$ tel que $AI = \dfrac{3}{2}\,AG$.

2. Tracer $\Delta_1$, symétrique de $\Delta$ par rapport à $I$ (la parallèle à $\Delta$ passant par le symétrique d'un point de $\Delta$).

3. $C$ est l'intersection de $\Delta'$ et $\Delta_1$ : elle existe car $\Delta'$ n'est pas parallèle à $\Delta$.

4. $B$ est le symétrique de $C$ par rapport à $I$ ; il est sur $\Delta$.

**Vérification.** $I$ est le milieu de $[BC]$ et $\overrightarrow{AG} = \dfrac{2}{3}\,\overrightarrow{AI}$ : $G$ est bien le centre de gravité de $ABC$.

**Discussion.** Il y a **une seule** solution. Elle est un vrai triangle à condition que $A$ ne soit pas sur la droite $(BC)$ obtenue (sinon le « triangle » est aplati).

:::intuition
Connaître $A$ et $G$, c'est connaître le milieu $I$ de $[BC]$ ; et deux points symétriques par rapport à un centre connu se construisent par une symétrie centrale.
:::
