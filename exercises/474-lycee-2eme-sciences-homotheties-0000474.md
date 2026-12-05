---
uid: "0000474"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Homothéties"
source: "Manuel CNP 1986, 5ème année secondaire (Math-Sciences et Math-Technique), p. 316, Ex. 3.34"
title: "Cercles passant par A et tangents à deux droites"
country: "Tunisie"
year: 1986
professor: null
difficulty: "Difficile"
points: null
tags: ["homothetie", "construction", "cercles-tangents", "bissectrice"]
recommended: true
provenance: "scan"
idea: "construction-par-homothetie"
dressing: "cercles tangents à deux droites, zoom depuis le sommet"
rung: 3
---

On donne deux droites $D$ et $D'$ sécantes en $O$ et un point $A$ n'appartenant ni à $D$ ni à $D'$.

Construire les cercles $\mathscr{C}$ passant par $A$ et tangents à $D$ et $D'$.

---
## Solution

:::property[Homothétie]
L'homothétie $h$ de centre $\Omega$ et de rapport $k \neq 0$ associe à tout point $M$ le point $M'$ tel que $\overrightarrow{\Omega M'} = k\,\overrightarrow{\Omega M}$.

- Si $h(M) = M'$ et $h(N) = N'$, alors $\boxed{\overrightarrow{M'N'} = k\,\overrightarrow{MN}}$.
- L'image d'une droite est une droite **parallèle** ; une droite passant par $\Omega$ est **globalement invariante**.
- L'image d'un cercle de centre $\omega$ et de rayon $r$ est le cercle de centre $h(\omega)$ et de rayon $|k|\,r$.
:::

:::property[Cercle tangent à une droite]
Un cercle de centre $\omega$ et de rayon $r$ est tangent à une droite $D$ si et seulement si la distance de $\omega$ à $D$ est égale à $r$.

Une homothétie conserve le nombre de points communs : l'image d'un cercle tangent à une droite est tangente à l'image de cette droite.
:::

**Analyse.**

Le centre $\omega$ d'un cercle tangent à $D$ et à $D'$ est à égale distance de $D$ et $D'$ : il est sur une bissectrice de l'angle formé par $D$ et $D'$.

Un tel cercle ne traverse ni $D$ ni $D'$ : il est entièrement contenu dans l'un des quatre secteurs angulaires de sommet $O$. Comme il passe par $A$, c'est le secteur qui contient $A$, et son centre est sur la bissectrice $L$ de ce secteur.

**Construction.**

1. Tracer la bissectrice $L$ du secteur contenant $A$.

2. Choisir un point $\omega_0$ sur $L$ ($\omega_0 \neq O$) et tracer le cercle $\mathscr{C}_0$ de centre $\omega_0$ tangent à $D$ (son rayon est la distance de $\omega_0$ à $D$) ; il est aussi tangent à $D'$.

3. La demi-droite $[OA)$ est dans le secteur, entre les deux tangentes $D$ et $D'$ menées de $O$ : elle coupe $\mathscr{C}_0$ en deux points $A_1$ et $A_2$.

4. Pour $i = 1$ ou $2$, soit $h_i$ l'homothétie de centre $O$ et de rapport $k_i = \dfrac{OA}{OA_i} > 0$ ; elle transforme $A_i$ en $A$.

5. $\mathscr{C}_i = h_i(\mathscr{C}_0)$ est le cercle de centre $\omega_i = h_i(\omega_0)$ passant par $A$. En pratique, $\omega_i$ est l'intersection de $L$ avec la parallèle à $(A_i\omega_0)$ passant par $A$.

**Justification.** $D$ et $D'$ passent par le centre $O$ : elles sont invariantes par $h_i$. Comme $\mathscr{C}_0$ est tangent à $D$ et $D'$, son image $\mathscr{C}_i$ est tangente à $D$ et $D'$ (rappel). Et $A = h_i(A_i)$ est sur $\mathscr{C}_i$.

**Nombre de solutions.** Tout cercle solution a son centre sur $L$ ; une homothétie de centre $O$ le ramène sur $\mathscr{C}_0$, et $A$ vient alors en $A_1$ ou en $A_2$. Il y a donc **exactement deux cercles**.

:::intuition
Tous les cercles tangents aux deux côtés d'un angle sont « le même cercle » vu de plus ou moins loin depuis $O$ : on en dessine un, puis on le zoome pour qu'il passe par $A$.
:::

:::trap
Prendre le rapport $\dfrac{OA_i}{OA}$ au lieu de $\dfrac{OA}{OA_i}$ : l'homothétie doit envoyer $A_i$ **sur** $A$.
:::
