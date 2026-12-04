---
uid: "0000441"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Translations"
source: "Lycée Ibn Mandhour : Nouvelle Médina"
title: "Triangle équilatéral et translation"
country: "Tunisie"
year: 2026
professor: "M. Sofiene Chtioui"
difficulty: "Moyen"
points: null
tags: ["translation", "barycentre", "triangle-equilateral", "image-d-une-droite", "parallelogramme"]
provenance: "adapted"
batch: "2026-12-03-translations-2sc-A"
---

Soit $ACD$ un triangle équilatéral.

1.
   a. Construire $B=t_{\overrightarrow{DA}}(C)$ et $E=B*C$.

   b. Construire $I$ le barycentre de $(A\,;5)$ et $(B\,;-2)$, et $J$ le barycentre de $(A\,;1)$ et $(C\,;2)$.

   c. Montrer que $3\overrightarrow{AI}+3\overrightarrow{AJ}-2\overrightarrow{AD}=\vec0$.

2. Soit $K=I*J$.

   a. Montrer que $K\in(AD)$.

   b. Montrer que $(IJ)\parallel(AE)$.

3. Soit $t$ l'application du plan dans le plan telle que $t(M)=M'$ et $2\overrightarrow{AM'}=4\overrightarrow{AM}+\overrightarrow{MB}+\overrightarrow{MC}$.

   a. Montrer que $t$ est une translation de vecteur $\overrightarrow{AE}$.

   b. Construire $B'=t_{\overrightarrow{AE}}(B)$.

   c. Déterminer $t_{\overrightarrow{AE}}\big((AB)\big)$ et $t_{\overrightarrow{AE}}\big((IJ)\big)$.

4. La droite $(B'E)$ coupe $(IJ)$ en $F$.

   a. Montrer que $t_{\overrightarrow{AE}}(I)=F$.

   b. Montrer que $F$ est le barycentre de $(E\,;5)$ et $(B'\,;-2)$.

---

## Solution

![Le triangle équilatéral ACD, le point B tel que ABCD parallélogramme, les droites (IJ) et (B'E) et le point F.](/exercises/images/441-lycee-2eme-sciences-translations-0000441.png)

1.
   a. $B=t_{\overrightarrow{DA}}(C)$ $\iff$ $\overrightarrow{CB}=\overrightarrow{DA}$. Donc $\overrightarrow{AB}=\overrightarrow{AC}+\overrightarrow{CB}=\overrightarrow{AC}-\overrightarrow{AD}=\overrightarrow{DC}$ :

      $$\displaystyle \boxed{\overrightarrow{AB}=\overrightarrow{DC}}\qquad\text{donc }ABCD\text{ est un parallélogramme.}$$

      $E$ est le milieu de $[BC]$.

   b.
      :::property[Position du barycentre de deux points]
      $G$ barycentre de $(A,\alpha)$, $(B,\beta)$, $\alpha+\beta\neq0$ : $\boxed{\overrightarrow{AG}=\dfrac{\beta}{\alpha+\beta}\,\overrightarrow{AB}}$.
      :::

      $$\displaystyle \overrightarrow{AI}=\dfrac{-2}{3}\overrightarrow{AB}\qquad\qquad\overrightarrow{AJ}=\dfrac23\overrightarrow{AC}$$

   c. On remplace :

      $$\displaystyle 3\overrightarrow{AI}+3\overrightarrow{AJ}-2\overrightarrow{AD}=-2\overrightarrow{AB}+2\overrightarrow{AC}-2\overrightarrow{AD}=2\left(\overrightarrow{BA}+\overrightarrow{AC}\right)-2\overrightarrow{AD}=2\overrightarrow{BC}-2\overrightarrow{AD}$$

      Or $\overrightarrow{BC}=\overrightarrow{AD}$ (parallélogramme), donc

      $$\displaystyle \boxed{3\overrightarrow{AI}+3\overrightarrow{AJ}-2\overrightarrow{AD}=\vec0}$$

2.
   a. $K$ milieu de $[IJ]$ : $\overrightarrow{AK}=\dfrac12\left(\overrightarrow{AI}+\overrightarrow{AJ}\right)$. D'après 1)c), $\overrightarrow{AI}+\overrightarrow{AJ}=\dfrac23\overrightarrow{AD}$, donc

      $$\displaystyle \overrightarrow{AK}=\dfrac13\overrightarrow{AD}$$

      $\overrightarrow{AK}$ et $\overrightarrow{AD}$ sont colinéaires : $\boxed{K\in(AD)}$.

   b. $E$ milieu de $[BC]$ : $\overrightarrow{AB}+\overrightarrow{AC}=2\overrightarrow{AE}$.

      $$\displaystyle \overrightarrow{IJ}=\overrightarrow{IA}+\overrightarrow{AJ}=\dfrac23\overrightarrow{AB}+\dfrac23\overrightarrow{AC}=\dfrac43\overrightarrow{AE}$$

      Donc $\boxed{(IJ)\parallel(AE)}$.

3.
   a. Chasles : $\overrightarrow{MB}=\overrightarrow{MA}+\overrightarrow{AB}$ et $\overrightarrow{MC}=\overrightarrow{MA}+\overrightarrow{AC}$.

      $$\displaystyle 4\overrightarrow{AM}+\overrightarrow{MB}+\overrightarrow{MC}=2\overrightarrow{AM}+\overrightarrow{AB}+\overrightarrow{AC}=2\overrightarrow{AM}+2\overrightarrow{AE}$$

      Donc $\overrightarrow{AM'}=\overrightarrow{AM}+\overrightarrow{AE}$, soit $\boxed{\overrightarrow{MM'}=\overrightarrow{AE}}$ pour tout $M$ : $t=t_{\overrightarrow{AE}}$.

   b. $B'$ vérifie $\overrightarrow{BB'}=\overrightarrow{AE}$ : $ABB'E$ est un parallélogramme.

   c.
      :::property[Image d'une droite]
      L'image de la droite $(MN)$ par une translation est la droite $(M'N')$, $\boxed{\text{parallèle à }(MN)}$. Si le vecteur de la translation dirige la droite, elle est globalement invariante.
      :::

      $t(A)=E$ et $t(B)=B'$ :

      $$\displaystyle \boxed{t_{\overrightarrow{AE}}\big((AB)\big)=(EB')}$$

      D'après 2)b), $\overrightarrow{AE}$ dirige $(IJ)$ :

      $$\displaystyle \boxed{t_{\overrightarrow{AE}}\big((IJ)\big)=(IJ)}$$

4.
   a. $I\in(AB)$ (car $\overrightarrow{AI}=-\dfrac23\overrightarrow{AB}$) et $I\in(IJ)$.

      Donc $t(I)\in t\big((AB)\big)=(EB')$ et $t(I)\in t\big((IJ)\big)=(IJ)$.

      Les droites $(EB')$ (parallèle à $(AB)$) et $(IJ)$ (parallèle à $(AE)$) ne sont pas parallèles ; leur point commun est $F$ :

      $$\displaystyle \boxed{t_{\overrightarrow{AE}}(I)=F}$$

   b.
      :::property[Translation et vecteurs]
      Si $t(M)=M'$ et $t(N)=N'$, alors $\boxed{\overrightarrow{M'N'}=\overrightarrow{MN}}$.
      :::

      $t$ envoie $I\mapsto F$, $A\mapsto E$, $B\mapsto B'$ : $\overrightarrow{FE}=\overrightarrow{IA}$ et $\overrightarrow{FB'}=\overrightarrow{IB}$.

      $I$ est le barycentre de $(A,5)$, $(B,-2)$ : $5\overrightarrow{IA}-2\overrightarrow{IB}=\vec0$. Donc

      $$\displaystyle 5\overrightarrow{FE}-2\overrightarrow{FB'}=5\overrightarrow{IA}-2\overrightarrow{IB}=\vec0\qquad(5-2=3\neq0)$$

      $\boxed{F\text{ est le barycentre de }(E\,;5)\text{ et }(B'\,;-2)\text{.}}$

:::intuition
Un point d'intersection se transporte par la translation : l'image de $(AB)\cap(IJ)$ est $t\big((AB)\big)\cap t\big((IJ)\big)$.
:::

:::trap
L'hypothèse « équilatéral » ne sert qu'à la figure ; tout repose sur le parallélogramme $ABCD$ obtenu en 1)a).
:::

*Remarque :* même départ qu'à l'[exercice n°440](/lycee/2eme/sciences/translations#ex-0000440) (parallélogramme $ABCD$), où l'on transporte le point $K$ et la droite $(AD)$.
