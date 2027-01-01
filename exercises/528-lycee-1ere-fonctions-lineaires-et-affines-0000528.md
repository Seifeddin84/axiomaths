---
uid: "0000528"
school: "lycee"
level: "1ere"
section: null
chapter: "Fonctions Linéaires et Affines"
source: "Axiomaths"
title: "Synthèse : droites perpendiculaires et carré"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["fonctions-lineaires", "perpendicularite", "repere-orthonorme", "carre", "pythagore", "pilote"]
provenance: "own"
idea: "perpendicularite-par-les-coefficients"
dressing: "produit des coefficients égal à -1, diagonale d'un carré"
rung: 3
batch: "2026-12-28-fonctions-lineaires-1ere-pilote"
audience: "pilote"
---

Le plan est muni d'un repère orthonormé $(O,I,J)$. Soient $f$ et $g$ deux fonctions linéaires de coefficients non nuls $m$ et $p$, et $\Delta$ et $\Delta'$ leurs représentations graphiques. On note $M(1\,;m)$ et $N(1\,;p)$.

![Repère orthonormé, droites Delta et Delta' perpendiculaires en O, et carré OACB avec A(4;3), B(-3;4), C(1;7)](/exercises/images/528-lycee-1ere-fonctions-lineaires-et-affines-0000528.png)

1.
   a. Exprimer $OM^2$, $ON^2$ et $MN^2$ en fonction de $m$ et $p$.

   b. Démontrer que $\Delta$ et $\Delta'$ sont perpendiculaires si et seulement si $mp=-1$.

2. On prend $m=\dfrac34$ et $\Delta'$ perpendiculaire à $\Delta$. Soient $A$ le point de $\Delta$ d'abscisse $4$ et $B$ le point de $\Delta'$ d'abscisse $-3$ (fig. 1).

   a. Déterminer $g(x)$, puis les coordonnées de $A$ et de $B$.

   b. Démontrer que le triangle $OAB$ est rectangle et isocèle.

3. Soit $C$ le point tel que $OACB$ soit un carré.

   a. Calculer les coordonnées de $C$. Déterminer la fonction linéaire dont la représentation graphique est $(OC)$.

   b. En utilisant 1) b), déterminer la fonction linéaire dont la représentation graphique est la parallèle à $(AB)$ passant par $O$.

4. *Cas général.* Le réel $m$ est de nouveau quelconque, non nul. Soient $F(-m\,;1)$ et $G$ le point tel que $OMGF$ soit un parallélogramme.

   a. Démontrer que $OMGF$ est un carré.

   b. Démontrer que, si $m\neq1$, la droite $(OG)$ représente la fonction linéaire de coefficient $\dfrac{1+m}{1-m}$. Retrouver le résultat de 3) a).

   c. Que se passe-t-il lorsque $m=1$ ?

---

## Solution

:::property[Distance dans un repère orthonormé]
Pour $A(x_A\,;y_A)$ et $B(x_B\,;y_B)$ : $\boxed{AB^2=(x_B-x_A)^2+(y_B-y_A)^2}$.
:::

1.
   a. $M$ est sur $\Delta$ car $f(1)=m$, et $N$ est sur $\Delta'$ car $g(1)=p$. On calcule :

      $$\displaystyle OM^2=\boxed{1+m^2}$$

      $$\displaystyle ON^2=\boxed{1+p^2}$$

      $M$ et $N$ ont la même abscisse :

      $$\displaystyle MN^2=(1-1)^2+(p-m)^2=\boxed{(p-m)^2}$$

   b. **Premier cas : $m=p$.** Les droites $\Delta$ et $\Delta'$ sont confondues, donc elles ne sont pas perpendiculaires. Et $mp=m^2>0$, donc $mp\neq-1$ : l'équivalence est vraie.

      **Second cas : $m\neq p$.** Alors $O$, $M$, $N$ ne sont pas alignés.

      :::property[Pythagore et sa réciproque]
      Le triangle $OMN$ est rectangle en $O$ si et seulement si $\boxed{MN^2=OM^2+ON^2}$.
      :::

      Comme $\Delta=(OM)$ et $\Delta'=(ON)$, les droites sont perpendiculaires si et seulement si

      $$\displaystyle (p-m)^2=(1+m^2)+(1+p^2)$$

      On développe le membre de gauche :

      $$\displaystyle p^2-2mp+m^2=2+m^2+p^2$$

      On simplifie par $m^2+p^2$ :

      $$\displaystyle -2mp=2$$

      $$\displaystyle \text{c'est-à-dire}\quad \boxed{mp=-1}$$

2.
   a. D'après 1) b), $\dfrac34\,p=-1$, donc $p=-\dfrac43$ et $\boxed{g(x)=-\dfrac43\,x}$.

      $$\displaystyle f(4)=\dfrac34\times4=3$$

      $$\displaystyle \text{donc}\quad \boxed{A(4\,;3)}$$

      $$\displaystyle g(-3)=-\dfrac43\times(-3)=4$$

      $$\displaystyle \text{donc}\quad \boxed{B(-3\,;4)}$$

   b. $A\in\Delta$, $B\in\Delta'$ et $\Delta\perp\Delta'$, donc $OAB$ est rectangle en $O$.

      $$\displaystyle OA=\sqrt{4^2+3^2}=\sqrt{25}=5$$

      $$\displaystyle OB=\sqrt{(-3)^2+4^2}=\sqrt{25}=5$$

      $OA=OB$ : $\boxed{OAB\text{ est rectangle et isocèle en }O}$.

3.
   a. $OACB$ est un carré, donc un parallélogramme : $\overrightarrow{OC}=\overrightarrow{OA}+\overrightarrow{OB}$.

      $$\displaystyle \left\{\begin{aligned} x_C&=4+(-3)=1\\ y_C&=3+4=7\end{aligned}\right.$$

      Donc $\boxed{C(1\,;7)}$.

      $(OC)$ passe par $O$ et par $C(1\,;7)$ : l'image de $1$ est $7$, donc le coefficient est $7$. C'est la fonction $\boxed{x\mapsto7x}$.

   b. Les diagonales d'un carré sont perpendiculaires : $(OC)\perp(AB)$.

      La parallèle à $(AB)$ passant par $O$ est donc perpendiculaire à $(OC)$. Soit $q$ le coefficient de la fonction cherchée. D'après 1) b) :

      $$\displaystyle 7q=-1$$

      $$\displaystyle \text{donc}\quad q=-\dfrac17$$

      C'est la fonction $\boxed{x\mapsto-\dfrac17\,x}$.

4.
   a. $M$ est sur la droite de coefficient $m$.

      $F(-m\,;1)$ est sur la droite de coefficient $-\dfrac1m$, car $-\dfrac1m\times(-m)=1$.

      Le produit des coefficients est $m\times\Big(-\dfrac1m\Big)=-1$, donc $(OM)\perp(OF)$.

      De plus

      $$\displaystyle OM^2=1+m^2$$

      $$\displaystyle \text{et}\quad OF^2=(-m)^2+1^2=1+m^2$$

      donc $OM=OF$.

      $OMGF$ est un parallélogramme qui a un angle droit et deux côtés consécutifs égaux : $\boxed{\text{c'est un carré}}$.

   b. $\overrightarrow{OG}=\overrightarrow{OM}+\overrightarrow{OF}$, donc $\boxed{G(1-m\,;1+m)}$.

      Si $m\neq1$, l'abscisse de $G$ n'est pas nulle, et $(OG)$ représente une fonction linéaire. Son coefficient $k$ vérifie

      $$\displaystyle k(1-m)=1+m$$

      $$\displaystyle \text{donc}\quad \boxed{k=\dfrac{1+m}{1-m}}$$

      Pour $m=\dfrac34$ :

      $$\displaystyle k=\dfrac{1+\dfrac34}{1-\dfrac34}=\dfrac{\ \dfrac74\ }{\dfrac14}=7$$

      On retrouve le résultat de 3) a).

   c. Si $m=1$, alors $G(0\,;2)$ : la droite $(OG)$ est $\boxed{\text{l'axe des ordonnées }(OJ)}$. Elle ne représente aucune fonction linéaire, car $0$ aurait une infinité d'images.

:::intuition
La diagonale d'un carré fait un angle de $45^\circ$ avec le côté. La formule $\dfrac{1+m}{1-m}$ donne donc le coefficient de la droite obtenue quand on tourne $\Delta$ de $45^\circ$ autour de $O$.
:::

:::trap
Oublier que l'axe des ordonnées passe par $O$ sans être la représentation graphique d'une fonction linéaire : le cas $m=1$ se traite à part.
:::
