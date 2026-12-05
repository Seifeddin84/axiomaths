---
uid: "0000473"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Homothéties"
source: "Manuel CNP 1986, 5ème année secondaire (Math-Sciences et Math-Technique), p. 316, Ex. 3.33"
title: "Carré inscrit dans un segment de cercle"
country: "Tunisie"
year: 1986
professor: null
difficulty: "Difficile"
points: null
tags: ["homothetie", "construction", "carre", "cercle"]
recommended: true
provenance: "scan"
idea: "construction-par-homothetie"
dressing: "carré inscrit, réglage de la taille par homothétie"
rung: 3
---

On donne un cercle $\mathscr{C}$ et une corde $[AB]$ de ce cercle.

Construire un carré $MNPQ$ tel que $M$ et $N$ appartiennent à $(AB)$ et $P$ et $Q$ appartiennent à $\mathscr{C}$.

---
## Solution

:::property[Homothétie]
L'homothétie $h$ de centre $\Omega$ et de rapport $k \neq 0$ associe à tout point $M$ le point $M'$ tel que $\overrightarrow{\Omega M'} = k\,\overrightarrow{\Omega M}$.

- Si $h(M) = M'$ et $h(N) = N'$, alors $\boxed{\overrightarrow{M'N'} = k\,\overrightarrow{MN}}$.
- L'image d'une droite est une droite **parallèle** ; une droite passant par $\Omega$ est **globalement invariante**.
- L'image d'un cercle de centre $\omega$ et de rayon $r$ est le cercle de centre $h(\omega)$ et de rayon $|k|\,r$.
:::

On note $O$ le centre de $\mathscr{C}$, $L$ la médiatrice de $[AB]$ (elle passe par $O$) et $I$ le milieu de $[AB]$.

**Analyse : la figure est symétrique par rapport à $L$.**

$[PQ]$ est parallèle à $[MN]$, donc à $(AB)$.

$[PQ]$ est une corde de $\mathscr{C}$ : sa médiatrice passe par $O$ et est perpendiculaire à $(PQ)$, donc à $(AB)$. C'est donc $L$.

Ainsi $P$ et $Q$ sont symétriques par rapport à $L$ ; leurs projetés $N$ et $M$ sur $(AB)$ aussi. Le milieu de $[MN]$ est donc $I$.

**Idée : tous ces carrés se déduisent les uns des autres par une homothétie de centre $I$.**

**Construction** (dans l'un des deux demi-plans limités par $(AB)$) :

1. Construire un carré quelconque $M_0N_0P_0Q_0$ avec $M_0$, $N_0$ sur $(AB)$, $I$ milieu de $[M_0N_0]$, et $P_0$, $Q_0$ dans le demi-plan choisi.

2. $I$ est intérieur au cercle (milieu d'une corde) : la demi-droite $[IP_0)$ coupe $\mathscr{C}$ en un point unique $P$.

3. Soit $h$ l'homothétie de centre $I$ et de rapport $k = \dfrac{IP}{IP_0} > 0$. On pose $M = h(M_0)$, $N = h(N_0)$, $Q = h(Q_0)$.

**Justification.**

$h$ transforme un carré en un carré, donc $MNPQ$ est un carré.

$I \in (AB)$, donc $(AB)$ est invariante par $h$ : $M$ et $N$ sont sur $(AB)$.

$P \in \mathscr{C}$ par construction ; $Q$ est le symétrique de $P$ par rapport à $L$, et $\mathscr{C}$ est symétrique par rapport à $L$ : $Q \in \mathscr{C}$.

**Nombre de solutions.** Dans chaque demi-plan, l'analyse montre que le sommet $P$ est sur la demi-droite $[IP_0)$ : une seule solution. Il y a donc **deux carrés**, un de chaque côté de $(AB)$.

:::intuition
On construit d'abord la bonne **forme** (un carré posé sur $(AB)$, centré en $I$), puis on règle la **taille** par une homothétie de centre $I$.
:::

:::trap
Placer $M_0N_0$ n'importe où sur $(AB)$ : l'homothétie doit avoir son centre sur $(AB)$ *et* conserver la symétrie, d'où le centre $I$.
:::
