---
uid: "0000476"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Homothéties"
source: "Manuel CNP 1986, 5ème année secondaire (Math-Sciences et Math-Technique), p. 317, Ex. 3.36"
title: "Lieux des points E et F d'un trapèze"
country: "Tunisie"
year: 1986
professor: null
difficulty: "Moyen"
points: null
tags: ["homothetie", "lieu-geometrique", "trapeze", "alignement"]
provenance: "scan"
idea: "lieu-par-homothetie"
dressing: "trapèze, deux centres d'homothétie"
rung: 2
---

Soient $A$ et $B$ deux points donnés du plan $\mathscr{P}$ et $\Delta$ une droite parallèle à $(AB)$ (distincte de $(AB)$). On marque sur $\Delta$ deux points $C$ et $D$ tels que $\overrightarrow{CD} = \dfrac{1}{2}\,\overrightarrow{AB}$.

Soient $E$ l'intersection des droites $(AC)$ et $(BD)$ et $F$ l'intersection des droites $(BC)$ et $(AD)$.

Quels sont les ensembles respectifs des points $E$ et $F$ lorsque $C$ et $D$ décrivent $\Delta$ ?

---
## Solution

:::property[Homothétie]
L'homothétie $h$ de centre $\Omega$ et de rapport $k \neq 0$ associe à tout point $M$ le point $M'$ tel que $\overrightarrow{\Omega M'} = k\,\overrightarrow{\Omega M}$.

- Si $h(M) = M'$ et $h(N) = N'$, alors $\boxed{\overrightarrow{M'N'} = k\,\overrightarrow{MN}}$.
- L'image d'une droite est une droite **parallèle** ; une droite passant par $\Omega$ est **globalement invariante**.
- L'image d'un cercle de centre $\omega$ et de rayon $r$ est le cercle de centre $h(\omega)$ et de rayon $|k|\,r$.
:::

**Les points $E$ et $F$ existent.** Si $(AC)$ et $(BD)$ étaient parallèles, $ABDC$ serait un parallélogramme et $\overrightarrow{CD} = \overrightarrow{AB}$ : contradiction. De même pour $(BC)$ et $(AD)$, qui donneraient $\overrightarrow{DC} = \overrightarrow{AB}$.

**Le point $E$.** $E$, $A$, $C$ sont alignés : il existe $k$ tel que $\overrightarrow{EC} = k\,\overrightarrow{EA}$. Soit $h$ l'homothétie de centre $E$ et de rapport $k$ : $h(A) = C$.

$h$ transforme $(AB)$ en la parallèle à $(AB)$ passant par $C$, c'est-à-dire $\Delta$.

$(EB)$ passe par le centre : elle est invariante. Donc $h(B)$ est sur $(EB) = (BD)$ et sur $\Delta$ : $h(B) = D$.

D'après le rappel, $\overrightarrow{CD} = k\,\overrightarrow{AB}$, donc $k = \dfrac{1}{2}$ et $\overrightarrow{EC} = \dfrac{1}{2}\,\overrightarrow{EA}$ : $C$ est le milieu de $[EA]$.

$$\boxed{\overrightarrow{AE} = 2\,\overrightarrow{AC}}$$

$E$ est l'image de $C$ par l'homothétie de centre $A$ et de rapport $2$.

**Le point $F$.** De même, avec l'homothétie $h'$ de centre $F$ qui transforme $A$ en $D$ : elle transforme $B$ en le point de $(FB) = (BC)$ situé sur $\Delta$, c'est-à-dire $C$. Donc $\overrightarrow{DC} = k'\,\overrightarrow{AB}$ ; comme $\overrightarrow{DC} = -\dfrac{1}{2}\,\overrightarrow{AB}$, on a $k' = -\dfrac{1}{2}$ :

$$\displaystyle \overrightarrow{FD} = -\dfrac{1}{2}\,\overrightarrow{FA} \iff \overrightarrow{FA} + \overrightarrow{AD} = -\dfrac{1}{2}\,\overrightarrow{FA} \iff \boxed{\overrightarrow{AF} = \dfrac{2}{3}\,\overrightarrow{AD}}$$

$F$ est l'image de $D$ par l'homothétie de centre $A$ et de rapport $\dfrac{2}{3}$.

**Les ensembles.** Quand $C$ décrit $\Delta$, $D$ (image de $C$ par la translation de vecteur $\dfrac{1}{2}\overrightarrow{AB}$) décrit aussi $\Delta$. Donc :

- $E$ décrit la droite $h_{(A,\,2)}(\Delta)$, parallèle à $(AB)$, deux fois plus loin de $A$ que $\Delta$ ;
- $F$ décrit la droite $h_{(A,\,\frac{2}{3})}(\Delta)$, parallèle à $(AB)$, entre $(AB)$ et $\Delta$.

Chaque point de ces droites est atteint (on remonte à $C$, ou à $D$, par l'homothétie réciproque).

:::intuition
Dans un trapèze, les côtés non parallèles se coupent au centre d'une homothétie de rapport positif, les diagonales au centre d'une homothétie de rapport négatif ; le rapport est celui des bases.
:::

:::trap
Le manuel imprime « $(AC)$ et $(BC)$ », qui se coupent en $C$ : il faut lire $(AC)$ et $(BD)$.
:::

:::remark[Les diagonales]
Les diagonales du trapèze se coupent au centre d'une homothétie de rapport **négatif** : voir l'[exercice n°486](/lycee/2eme/sciences/homotheties#ex-0000486).
:::
