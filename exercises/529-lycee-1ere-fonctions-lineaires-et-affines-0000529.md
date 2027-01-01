---
uid: "0000529"
school: "lycee"
level: "1ere"
section: null
chapter: "Fonctions Linéaires et Affines"
source: "Axiomaths"
title: "Synthèse : une parallèle qui glisse et le cercle inscrit"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["fonctions-lineaires", "thales", "bissectrice", "cercle-inscrit", "aires", "pilote"]
provenance: "own"
idea: "parallele-par-le-centre-inscrit"
dressing: "longueurs linéaires en x dans une configuration de Thalès"
rung: 3
batch: "2026-12-28-fonctions-lineaires-1ere-pilote"
audience: "pilote"
---

Soit $ABC$ un triangle tel que $AB=13$, $BC=14$ et $AC=15$, et $H$ le pied de la hauteur issue de $A$ ; on admet que $H\in[BC]$. Soit $M$ un point de $[AB]$, distinct de $A$ et de $B$. La parallèle à $(BC)$ passant par $M$ coupe $[AC]$ en $N$ et $[AH]$ en $K$ (fig. 1). On pose $AM=x$.

![Triangle ABC, hauteur AH, parallèle (MN) à (BC) coupant [AH] en K](/exercises/images/529-lycee-1ere-fonctions-lineaires-et-affines-0000529-1.png)

1. On pose $BH=t$. En calculant $AH^2$ de deux façons, démontrer que $t=5$. En déduire $AH$.

2.
   a. Démontrer que $AN$, $MN$ et $AK$ sont des fonctions linéaires de $x$, de coefficients respectifs $\dfrac{15}{13}$, $\dfrac{14}{13}$ et $\dfrac{12}{13}$.

   b. Démontrer que le périmètre $p(x)$ du triangle $AMN$ est une fonction linéaire de $x$. Quel est son coefficient ?

   c. Exprimer l'aire $S(x)$ du triangle $AMN$ en fonction de $x$. Est-ce une fonction linéaire de $x$ ?

3.
   a. Démontrer que $MN=MB+NC$ si et seulement si $x=\dfrac{26}{3}$.

   b. Pour cette valeur de $x$, calculer $p(x)$ et vérifier que $p(x)=AB+AC$.

4. On prend $x=\dfrac{26}{3}$. La bissectrice de l'angle $\widehat{ABC}$ coupe $[MN]$ en $E$.

   a. Démontrer que $ME=MB$. En déduire que $NE=NC$.

   b. Démontrer que $(CE)$ est la bissectrice de l'angle $\widehat{ACB}$. Que représente $E$ pour le triangle $ABC$ ?

   c. Calculer la distance de $E$ à $(BC)$. En déduire le rayon $r$ du cercle inscrit dans $ABC$, et vérifier que l'aire de $ABC$ est égale à $\dfrac12\,r\,(AB+BC+CA)$.

---

## Solution

1. $H\in[BC]$, donc $HC=14-t$.

   Pythagore dans $ABH$ rectangle en $H$ : $AH^2=13^2-t^2=169-t^2$.

   Pythagore dans $ACH$ rectangle en $H$ : $AH^2=15^2-(14-t)^2=225-(196-28t+t^2)$.

   On égale les deux expressions :

   $$\displaystyle 169-t^2=29+28t-t^2$$

   Les termes $-t^2$ s'éliminent :

   $$\displaystyle 28t=140$$

   $$\displaystyle \text{donc}\quad \boxed{t=5}$$

   Alors $AH^2=169-25=144$, donc $\boxed{AH=12}$.

2.
   a.
      :::property[Thalès de sommet A dans ABC]
      $M\in[AB]$, $N\in[AC]$ et $(MN)\parallel(BC)$ : $\boxed{\dfrac{AM}{AB}=\dfrac{AN}{AC}=\dfrac{MN}{BC}}$.
      :::

      $$\displaystyle \dfrac{x}{13}=\dfrac{AN}{15}=\dfrac{MN}{14}$$

      $$\displaystyle \text{donc}\quad \boxed{AN=\dfrac{15}{13}\,x}$$

      $$\displaystyle \text{et}\quad \boxed{MN=\dfrac{14}{13}\,x}$$

      Thalès de sommet $A$ dans $ABH$, avec $M\in[AB]$, $K\in[AH]$ et $(MK)\parallel(BH)$ :

      $$\displaystyle \dfrac{AK}{AH}=\dfrac{AM}{AB}$$

      $$\displaystyle \text{donc}\quad AK=12\times\dfrac{x}{13}=\boxed{\dfrac{12}{13}\,x}$$

      Chaque longueur est de la forme $kx$, avec $k$ constant : ce sont des fonctions linéaires de $x$.

   b. On additionne les trois côtés :

      $$\displaystyle p(x)=AM+MN+AN=x+\dfrac{14}{13}\,x+\dfrac{15}{13}\,x=\boxed{\dfrac{42}{13}\,x}$$

      $p$ est linéaire de coefficient $\dfrac{42}{13}$ : c'est le périmètre de $ABC$, qui vaut $42$, divisé par $AB$.

   c. $(MN)\parallel(BC)$ et $(AH)\perp(BC)$, donc $(AK)\perp(MN)$ : $AK$ est la hauteur de $AMN$ issue de $A$.

      $$\displaystyle S(x)=\dfrac12\times MN\times AK=\dfrac12\times\dfrac{14}{13}\,x\times\dfrac{12}{13}\,x=\boxed{\dfrac{84}{169}\,x^2}$$

      Si $S$ était linéaire, doubler $x$ doublerait l'aire. Or

      $$\displaystyle S(2)=\dfrac{84}{169}\times4=4\,S(1)\neq2\,S(1)$$

      $\boxed{S\text{ n'est pas une fonction linéaire de }x}$.

3.
   a. $MB=13-x$ et $NC=15-\dfrac{15}{13}\,x$. L'égalité $MN=MB+NC$ équivaut à

      $$\displaystyle \dfrac{14}{13}\,x=13-x+15-\dfrac{15}{13}\,x$$

      On regroupe les termes en $x$ à gauche :

      $$\displaystyle \dfrac{14}{13}\,x+x+\dfrac{15}{13}\,x=28$$

      $$\displaystyle \text{c'est-à-dire}\quad \dfrac{42}{13}\,x=28$$

      $$\displaystyle x=\dfrac{28\times13}{42}=\boxed{\dfrac{26}{3}}$$

      Cette valeur convient, car $0<\dfrac{26}{3}<13$.

   b. On utilise le coefficient trouvé en 2) b) :

      $$\displaystyle p\Big(\dfrac{26}{3}\Big)=\dfrac{42}{13}\times\dfrac{26}{3}=\boxed{28}$$

      $$\displaystyle \text{et}\quad AB+AC=13+15=28$$

4. Pour $x=\dfrac{26}{3}$ :

   $$\displaystyle MB=13-\dfrac{26}{3}=\dfrac{13}{3}$$

   $$\displaystyle MN=\dfrac{14}{13}\times\dfrac{26}{3}=\dfrac{28}{3}$$

   $$\displaystyle NC=15-10=5$$

   ![Figure : Synthèse : une parallèle qui glisse et le cercle inscrit](/exercises/images/529-lycee-1ere-fonctions-lineaires-et-affines-0000529-2.png)

   a.
      :::property[Angles alternes-internes]
      Deux droites parallèles coupées par une sécante forment $\boxed{\text{des angles alternes-internes égaux}}$.
      :::

      $(MN)\parallel(BC)$ et $(BE)$ est une sécante : $\widehat{MEB}=\widehat{EBC}$.

      $(BE)$ est la bissectrice de $\widehat{ABC}$ : $\widehat{EBC}=\widehat{MBE}$.

      Donc $\widehat{MEB}=\widehat{MBE}$ : le triangle $MBE$ est isocèle en $M$, et $\boxed{ME=MB}$.

      $E\in[MN]$, et $MN=MB+NC$ d'après 3) a) :

      $$\displaystyle NE=MN-ME=MN-MB=\boxed{NC}$$

   b. $NE=NC$, donc le triangle $NEC$ est isocèle en $N$ : $\widehat{NCE}=\widehat{NEC}$.

      $(MN)\parallel(BC)$ et $(CE)$ est une sécante : $\widehat{NEC}=\widehat{ECB}$ (alternes-internes).

      Donc $\widehat{NCE}=\widehat{ECB}$ : $\boxed{(CE)\text{ est la bissectrice de }\widehat{ACB}}$.

      $E$ est le point d'intersection de deux bissectrices de $ABC$ : c'est $\boxed{\text{le centre du cercle inscrit}}$ dans $ABC$.

   c. $E\in(MN)$ et $(MN)\parallel(BC)$ : la distance de $E$ à $(BC)$ est $KH$.

      $$\displaystyle AK=\dfrac{12}{13}\times\dfrac{26}{3}=8$$

      $$\displaystyle \text{donc}\quad KH=12-8=4$$

      Le rayon du cercle inscrit est la distance de son centre à un côté : $\boxed{r=4}$.

      Vérification :

      $$\displaystyle \text{aire}(ABC)=\dfrac12\times14\times12=84$$

      $$\displaystyle \text{et}\quad \dfrac12\times4\times42=\boxed{84}$$

:::intuition
Quand la parallèle glisse, toutes les longueurs de $AMN$ sont proportionnelles à $x$. La position où $MN=MB+NC$ est celle où la parallèle passe par le centre du cercle inscrit.
:::

:::trap
Croire que l'aire est linéaire parce que les longueurs le sont. Un produit de deux longueurs linéaires donne $x^2$ : si $x$ double, l'aire est multipliée par $4$.
:::
