---
uid: "0000530"
school: "lycee"
level: "1ere"
section: null
chapter: "Fonctions Linéaires et Affines"
source: "Axiomaths"
title: "Synthèse : points à coordonnées entières et encadrement de √2"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["fonctions-lineaires", "points-entiers", "irrationalite", "pgcd", "encadrement", "pilote"]
provenance: "own"
idea: "approximation-racine-de-2"
dressing: "points entiers d'une droite passant par l'origine"
rung: 4
batch: "2026-12-28-fonctions-lineaires-1ere-pilote"
audience: "pilote"
---

Le plan est muni d'un repère $(O,I,J)$. Un point est dit *entier* si ses deux coordonnées sont des entiers relatifs. On rappelle que $\sqrt2$ est irrationnel. Soient $D$ et $\Delta$ les représentations graphiques des fonctions linéaires $f$ et $g$ définies par $f(x)=\dfrac75\,x$ et $g(x)=\sqrt2\,x$.

1.
   a. Démontrer que les points entiers de $D$ sont les points de coordonnées $(5k\,;7k)$, où $k$ est un entier relatif.

   b. Soit $A(60\,;84)$. Vérifier que $A\in D$. Combien le segment $[OA]$ contient-il de points entiers ? Comparer ce nombre à $\mathrm{PGCD}(60,84)$.

2.
   a. Démontrer que $O$ est le seul point entier de $\Delta$.

   b. Soit $M(q\,;p)$ un point entier, avec $q>0$ et $p>0$. On pose $e(M)=p^2-2q^2$. Démontrer que $M$ est au-dessus de $\Delta$ si $e(M)>0$, et au-dessous de $\Delta$ si $e(M)<0$.

3. À tout point entier $M(q\,;p)$, avec $q>0$ et $p>0$, on associe le point $M'(q+p\,;2q+p)$. Démontrer que $e(M')=-e(M)$. Que peut-on en déduire pour la position de $M$ et $M'$ par rapport à $\Delta$ ?

4. On part de $M_1(1\,;1)$ et on pose $M_2=M_1'$, $M_3=M_2'$, $M_4=M_3'$ et $M_5=M_4'$.

   a. Calculer les coordonnées de ces points et la valeur de $e$ pour chacun d'eux.

   b. Vérifier que $M_3\in D$. En déduire, sans calculatrice, la comparaison de $\dfrac75$ et $\sqrt2$.

   c. Démontrer de même que $\dfrac{41}{29}<\sqrt2<\dfrac{17}{12}$, et calculer l'amplitude de cet encadrement.

---

## Solution

:::property[Point d'une représentation graphique]
Un point $M(x\,;y)$ est sur la représentation graphique de la fonction linéaire de coefficient $a$ si et seulement si $\boxed{y=ax}$.
:::

1.
   a. Soit $M(x\,;y)$ un point entier de $D$. Alors $y=\dfrac75\,x$, donc

      $$\displaystyle 5y=7x$$

      Donc $5$ divise $7x$. Or $5$ est premier et ne divise pas $7$, donc $5$ divise $x$.

      On écrit $x=5k$, avec $k$ entier relatif. Alors $y=\dfrac75\times5k=7k$.

      **Réciproquement**, le point $(5k\,;7k)$ est entier, et $\dfrac75\times5k=7k$ : il est sur $D$.

      Les points entiers de $D$ sont donc $\boxed{\text{les points }(5k\,;7k)\text{, avec }k\in\Z}$.

   b. $f(60)=\dfrac75\times60=84$, donc $\boxed{A\in D}$.

      Un point $(5k\,;7k)$ est sur $[OA]$ si et seulement si $0\leq5k\leq60$, c'est-à-dire $0\leq k\leq12$.

      De $0$ à $12$, il y a $13$ entiers : $[OA]$ contient $\boxed{13\text{ points entiers}}$.

      Par ailleurs $60=2^2\times3\times5$ et $84=2^2\times3\times7$, donc $\mathrm{PGCD}(60,84)=2^2\times3=12$.

      Le nombre de points entiers de $[OA]$ est $\boxed{\mathrm{PGCD}(60,84)+1}$.

2.
   a. $O(0\,;0)$ est un point entier de $\Delta$. Soit $M(q\,;p)$ un point entier de $\Delta$ : $p=\sqrt2\,q$.

      **Supposons $q\neq0$.** Alors $\sqrt2=\dfrac pq$ serait un quotient de deux entiers. C'est impossible, car $\sqrt2$ est irrationnel.

      Donc $q=0$, puis $p=\sqrt2\times0=0$ : $\boxed{O\text{ est le seul point entier de }\Delta}$.

   b. Le point de $\Delta$ de même abscisse $q$ a pour ordonnée $\sqrt2\,q$. Donc $M$ est au-dessus de $\Delta$ si $p>\sqrt2\,q$, et au-dessous si $p<\sqrt2\,q$.

      :::property[Comparaison des carrés]
      Deux nombres **positifs** sont rangés dans le même ordre que leurs carrés : $\boxed{u<v\iff u^2<v^2}$.
      :::

      $p$ et $\sqrt2\,q$ sont positifs, et $(\sqrt2\,q)^2=2q^2$.

      Si $e(M)>0$, alors $p^2>2q^2$, donc $p>\sqrt2\,q$ : $\boxed{M\text{ est au-dessus de }\Delta}$.

      Si $e(M)<0$, alors $p^2<2q^2$, donc $p<\sqrt2\,q$ : $\boxed{M\text{ est au-dessous de }\Delta}$.

3. $M'$ a pour abscisse $q+p$ et pour ordonnée $2q+p$ :

   $$\displaystyle e(M')=(2q+p)^2-2(q+p)^2$$

   On développe chaque carré :

   $$\displaystyle e(M')=4q^2+4qp+p^2-2q^2-4qp-2p^2$$

   $$\displaystyle e(M')=2q^2-p^2=\boxed{-e(M)}$$

   Comme $q>0$ et $p>0$, les coordonnées de $M'$ sont aussi des entiers strictement positifs, et $e(M)\neq0$ d'après 2) a). Les nombres $e(M)$ et $e(M')$ sont de signes contraires : $\boxed{M\text{ et }M'\text{ sont de part et d'autre de }\Delta}$.

4.
   a. On applique à chaque fois la règle $(q\,;p)\longmapsto(q+p\,;2q+p)$ :

      | Point | $M_1$ | $M_2$ | $M_3$ | $M_4$ | $M_5$ |
      |---|---|---|---|---|---|
      | $(q\,;p)$ | $(1\,;1)$ | $(2\,;3)$ | $(5\,;7)$ | $(12\,;17)$ | $(29\,;41)$ |
      | $e$ | $-1$ | $1$ | $-1$ | $1$ | $-1$ |

      Contrôle pour $M_5$ : $41^2-2\times29^2=1681-1682=-1$.

   b. $f(5)=7$, donc $\boxed{M_3\in D}$.

      $e(M_3)=-1<0$ : $M_3$ est au-dessous de $\Delta$, donc $7<\sqrt2\times5$. On divise par $5>0$ :

      $$\displaystyle \boxed{\dfrac75<\sqrt2}$$

   c. $e(M_5)=-1<0$ : $M_5$ est au-dessous de $\Delta$, donc $41<29\sqrt2$, soit $\dfrac{41}{29}<\sqrt2$.

      $e(M_4)=1>0$ : $M_4$ est au-dessus de $\Delta$, donc $17>12\sqrt2$, soit $\sqrt2<\dfrac{17}{12}$.

      $$\displaystyle \boxed{\dfrac{41}{29}<\sqrt2<\dfrac{17}{12}}$$

      Amplitude :

      $$\displaystyle \dfrac{17}{12}-\dfrac{41}{29}=\dfrac{17\times29-41\times12}{12\times29}=\dfrac{493-492}{348}=\boxed{\dfrac{1}{348}}$$

:::intuition
Aucun point entier (sauf $O$) n'est sur $\Delta$, mais les points $M_1,M_2,M_3,\dots$ la serrent de près, une fois au-dessous, une fois au-dessus. Leurs quotients $\dfrac pq$ encadrent $\sqrt2$ de mieux en mieux.
:::

:::trap
Passer de $p^2>2q^2$ à $p>\sqrt2\,q$ sans dire que les deux nombres sont positifs.
:::
