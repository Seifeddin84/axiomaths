---
uid: "0000471"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Homothéties"
source: "Manuel CNP 1986, 5ème année secondaire (Math-Sciences et Math-Technique), p. 316, Ex. 3.31"
title: "Construire M et N avec une relation vectorielle"
country: "Tunisie"
year: 1986
professor: null
difficulty: "Moyen"
points: null
tags: ["homothetie", "construction", "relation-vectorielle"]
provenance: "scan"
idea: "construction-par-homothetie"
dressing: "construction par image d'une droite"
rung: 2
---

Soient deux droites $D$ et $\Delta$ concourantes et $A$ un point n'appartenant ni à $D$ ni à $\Delta$.

Construire un point $M$ de $D$ et un point $N$ de $\Delta$ tels que $\overrightarrow{AM} + 2\,\overrightarrow{NM} = \overrightarrow{0}$.

---
## Solution

:::property[Homothétie]
L'homothétie $h$ de centre $\Omega$ et de rapport $k \neq 0$ associe à tout point $M$ le point $M'$ tel que $\overrightarrow{\Omega M'} = k\,\overrightarrow{\Omega M}$.

- Si $h(M) = M'$ et $h(N) = N'$, alors $\boxed{\overrightarrow{M'N'} = k\,\overrightarrow{MN}}$.
- L'image d'une droite est une droite **parallèle** ; une droite passant par $\Omega$ est **globalement invariante**.
- L'image d'un cercle de centre $\omega$ et de rayon $r$ est le cercle de centre $h(\omega)$ et de rayon $|k|\,r$.
:::

**Analyse.** On fait apparaître $A$ grâce à la relation de Chasles : $\overrightarrow{NM} = \overrightarrow{NA} + \overrightarrow{AM}$.

$$\displaystyle \overrightarrow{AM} + 2\overrightarrow{NA} + 2\overrightarrow{AM} = \overrightarrow{0} \iff 3\,\overrightarrow{AM} = 2\,\overrightarrow{AN} \iff \boxed{\overrightarrow{AM} = \dfrac{2}{3}\,\overrightarrow{AN}}$$

Donc $M = h(N)$, où $h$ est l'homothétie de centre $A$ et de rapport $\dfrac{2}{3}$.

Comme $N \in \Delta$, $M$ appartient à $\Delta_1 = h(\Delta)$, droite parallèle à $\Delta$.

$M$ est donc sur $D$ et sur $\Delta_1$.

**Construction.**

1. Soit $O$ le point commun de $D$ et $\Delta$. On place $O_1$ sur $[AO]$ tel que $AO_1 = \dfrac{2}{3}\,AO$ (c'est $h(O)$).

2. On trace $\Delta_1$, la parallèle à $\Delta$ passant par $O_1$.

3. $M$ est le point d'intersection de $D$ et $\Delta_1$ : il existe, car $D$ n'est pas parallèle à $\Delta$, donc pas à $\Delta_1$.

4. $N$ est le point d'intersection de la droite $(AM)$ avec $\Delta$ (c'est l'antécédent de $M$ par $h$).

**Vérification.** Par construction $\overrightarrow{AM} = \dfrac{2}{3}\,\overrightarrow{AN}$, ce qui équivaut à la relation demandée. Le problème a **une seule solution**.

:::intuition
Une relation vectorielle entre $A$, $M$, $N$ cache souvent une homothétie de centre $A$ : la contrainte sur $N$ devient une contrainte sur $M$.
:::

:::trap
Chercher d'abord $N$ « au hasard » sur $\Delta$ : on ne fixe le bon point qu'en transportant la droite $\Delta$ par l'homothétie.
:::
