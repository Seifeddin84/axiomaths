---
uid: "0000521"
school: "lycee"
level: "1ere"
section: null
chapter: "Activités Algébriques"
source: "Axiomaths"
title: "Synthèse : quatre entiers consécutifs"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: 5
tags: ["identites-remarquables", "changement-de-variable", "carre-parfait", "encadrement", "pilote"]
provenance: "own"
idea: "quatre-entiers-consecutifs"
dressing: "produit de quatre facteurs ramené à un carré"
rung: 3
batch: "2026-12-04-revision-1ere-pilote"
audience: "pilote"
---

Pour tout réel $x$, on pose $P=x(x+1)(x+2)(x+3)+1$.

1. Démontrer que $x(x+1)(x+2)(x+3)=(x^2+3x)(x^2+3x+2)$.

2. En déduire que $P=(x^2+3x+1)^2$.

3. Démontrer que le produit de quatre entiers consécutifs augmenté de $1$ est le carré d'un entier. Calculer sans calculatrice $\sqrt{2023\times2024\times2025\times2026+1}$.

4. Démontrer que, pour tout réel $x$, $x(x+1)(x+2)(x+3)\geq-1$.

5. On pose $r=\dfrac{\sqrt5-3}{2}$.

   a. Démontrer que $r^2+3r+1=0$. En déduire $r(r+1)(r+2)(r+3)$.

   b. Sachant que $2{,}236<\sqrt5<2{,}237$, donner un encadrement de $r$ d'amplitude $5\times10^{-4}$.

---

## Solution

1. On regroupe les facteurs « extrêmes » et les facteurs « du milieu » :

   $$\displaystyle x(x+3)=x^2+3x$$

   $$\displaystyle (x+1)(x+2)=x^2+2x+x+2=x^2+3x+2$$

   Donc :

   $$\displaystyle x(x+1)(x+2)(x+3)=\boxed{(x^2+3x)(x^2+3x+2)}$$

2.
   :::property[Identité remarquable]
   $\boxed{t^2+2t+1=(t+1)^2}$ pour tout réel $t$.
   :::

   On pose $t=x^2+3x$. D'après 1) :

   $$\displaystyle P=t(t+2)+1=t^2+2t+1=(t+1)^2$$

   On remplace $t$ :

   $$\displaystyle P=\boxed{(x^2+3x+1)^2}$$

3. Quatre entiers consécutifs s'écrivent $n$, $n+1$, $n+2$, $n+3$. D'après 2) avec $x=n$ :

   $$\displaystyle n(n+1)(n+2)(n+3)+1=(n^2+3n+1)^2$$

   $n^2+3n+1$ est un entier : c'est bien le carré d'un entier.

   Pour $n=2023$, comme $n^2+3n+1>0$ :

   $$\displaystyle \sqrt{2023\times2024\times2025\times2026+1}=2023^2+3\times2023+1$$

   $$\displaystyle 2023^2=(2000+23)^2=4\,000\,000+92\,000+529=4\,092\,529$$

   $$\displaystyle \sqrt{2023\times2024\times2025\times2026+1}=4\,092\,529+6069+1=\boxed{4\,098\,599}$$

4. D'après 2) :

   $$\displaystyle x(x+1)(x+2)(x+3)=P-1=(x^2+3x+1)^2-1$$

   Un carré est positif : $(x^2+3x+1)^2\geq0$. Donc :

   $$\displaystyle \boxed{x(x+1)(x+2)(x+3)\geq-1}$$

5.
   a. On calcule $r^2$ et $3r$ :

      $$\displaystyle r^2=\dfrac{(\sqrt5-3)^2}{4}=\dfrac{5-6\sqrt5+9}{4}=\dfrac{14-6\sqrt5}{4}=\dfrac{7-3\sqrt5}{2}$$

      $$\displaystyle 3r=\dfrac{3\sqrt5-9}{2}$$

      $$\displaystyle r^2+3r=\dfrac{7-3\sqrt5+3\sqrt5-9}{2}=\dfrac{-2}{2}=-1$$

      $$\displaystyle \text{donc}\quad \boxed{r^2+3r+1=0}$$

      Avec 2), $P(r)=(r^2+3r+1)^2=0$, donc :

      $$\displaystyle r(r+1)(r+2)(r+3)=P(r)-1=\boxed{-1}$$

      La minoration de 4) est donc la meilleure possible : la valeur $-1$ est atteinte.

   b. On part de l'encadrement de $\sqrt5$, on retranche $3$, puis on divise par $2>0$ (le sens ne change pas) :

      $$\displaystyle 2{,}236-3<\sqrt5-3<2{,}237-3$$

      $$\displaystyle \text{soit}\quad -0{,}764<\sqrt5-3<-0{,}763$$

      $$\displaystyle \boxed{-0{,}382<r<-0{,}3815}$$

      Amplitude : $0{,}382-0{,}3815=0{,}0005=5\times10^{-4}$.

:::intuition
Regrouper $x(x+3)$ et $(x+1)(x+2)$ fait apparaître la même expression $x^2+3x$ : un changement de variable transforme un produit de quatre facteurs en un carré.
:::

:::trap
Développer directement le produit de degré $4$ : c'est long, et on ne voit plus le carré.
:::
