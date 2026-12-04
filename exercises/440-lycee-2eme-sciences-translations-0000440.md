---
uid: "0000440"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Translations"
source: "Lycée Ibn Mandhour : Nouvelle Médina"
title: "Parallélogramme, barycentres et translation"
country: "Tunisie"
year: 2026
professor: "M. Sofiene Chtioui"
difficulty: "Moyen"
points: null
tags: ["translation", "barycentre", "parallelogramme", "alignement", "image-d-une-droite"]
provenance: "adapted"
batch: "2026-12-03-translations-2sc-A"
---

Soit $ABCD$ un parallélogramme et $E=B*C$.

1.
   a. Construire $I$ le barycentre de $(A\,;5)$ et $(B\,;-2)$.

   b. Construire $J$ le barycentre de $(A\,;1)$ et $(C\,;2)$.

   c. Montrer que $D$, $J$ et $E$ sont alignés.

2. Soit le point $K$ tel que $\overrightarrow{KA}+2\overrightarrow{KC}+3\overrightarrow{KI}=\vec0$.

   a. Montrer que $K$ est le milieu de $[IJ]$.

   b. Montrer que $A$ est le barycentre de $(K,3)$ et $(D,-1)$.

   c. Montrer que $(IJ)\parallel(AE)$.

3. Soit l'application $t:\mathcal P\to\mathcal P$, $M\mapsto M'$ tel que $2\overrightarrow{AM'}=4\overrightarrow{AM}+\overrightarrow{MB}+\overrightarrow{MC}$.

   a. Montrer que $t$ est une translation de vecteur $\overrightarrow{AE}$.

   b. Déterminer en justifiant $t_{\overrightarrow{AE}}\big((AD)\big)$ et $t_{\overrightarrow{AE}}\big((IJ)\big)$.

4. La droite $(IJ)$ coupe $(BC)$ en $F$.

   a. Montrer que $t_{\overrightarrow{AE}}(K)=F$ et construire $D'=t_{\overrightarrow{AE}}(D)$.

   b. Montrer que $E$ est le barycentre de $(F\,;3)$ et $(D'\,;-1)$.

   c. Montrer que $F$ est le barycentre de $(J,3)$ et $(K,-1)$.

---

## Solution

![Un parallélogramme ABCD, les points I, J, K, E, F et D' et les vecteurs de la translation de vecteur AE.](/exercises/images/440-lycee-2eme-sciences-translations-0000440.png)

Dans tout l'exercice, $ABCD$ est un parallélogramme :

:::property[Parallélogramme]
$ABCD$ parallélogramme $\iff$ $\boxed{\overrightarrow{AB}=\overrightarrow{DC}}$ $\iff$ $\boxed{\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}}$. En particulier $\overrightarrow{BC}=\overrightarrow{AD}$.
:::

:::property[Position du barycentre de deux points]
Si $G$ est le barycentre de $(A,\alpha)$ et $(B,\beta)$ avec $\alpha+\beta\neq0$ : $\boxed{\overrightarrow{AG}=\dfrac{\beta}{\alpha+\beta}\,\overrightarrow{AB}}$.
:::

1.
   a. $5+(-2)=3\neq0$ :

      $$\displaystyle \overrightarrow{AI}=\dfrac{-2}{3}\,\overrightarrow{AB}$$

      $I$ est sur la droite $(AB)$, du côté opposé à $B$ par rapport à $A$, avec $AI=\dfrac23\,AB$.

   b. $1+2=3\neq0$ :

      $$\displaystyle \overrightarrow{AJ}=\dfrac23\,\overrightarrow{AC}$$

      $J$ est sur $[AC]$, aux deux tiers à partir de $A$.

   c. On exprime $\overrightarrow{DJ}$ et $\overrightarrow{DE}$ avec $\overrightarrow{AB}$ et $\overrightarrow{AD}$ (Chasles).

      $$\displaystyle \overrightarrow{DJ}=\overrightarrow{DA}+\overrightarrow{AJ}=-\overrightarrow{AD}+\dfrac23\left(\overrightarrow{AB}+\overrightarrow{AD}\right)=\dfrac23\overrightarrow{AB}-\dfrac13\overrightarrow{AD}$$

      $E$ est le milieu de $[BC]$, donc $\overrightarrow{CE}=\dfrac12\overrightarrow{CB}=-\dfrac12\overrightarrow{AD}$ :

      $$\displaystyle \overrightarrow{DE}=\overrightarrow{DC}+\overrightarrow{CE}=\overrightarrow{AB}-\dfrac12\overrightarrow{AD}$$

      On compare :

      $$\displaystyle \dfrac32\,\overrightarrow{DJ}=\overrightarrow{AB}-\dfrac12\overrightarrow{AD}=\overrightarrow{DE}$$

      $\boxed{\overrightarrow{DE}=\dfrac32\overrightarrow{DJ}}$ : les vecteurs sont colinéaires, donc $D$, $J$ et $E$ sont alignés.

2.
   a.
      :::property[Réduction]
      Si $J$ est le barycentre de $(A,\alpha)$ et $(C,\gamma)$, alors pour tout point $M$ : $\boxed{\alpha\overrightarrow{MA}+\gamma\overrightarrow{MC}=(\alpha+\gamma)\overrightarrow{MJ}}$.
      :::

      Avec $M=K$ : $\overrightarrow{KA}+2\overrightarrow{KC}=3\overrightarrow{KJ}$. La relation devient

      $$\displaystyle 3\overrightarrow{KJ}+3\overrightarrow{KI}=\vec0\qquad\text{soit}\qquad\overrightarrow{KI}+\overrightarrow{KJ}=\vec0$$

      Donc $K$ est le milieu de $[IJ]$.

   b.
      :::property[Milieu]
      $K$ milieu de $[IJ]$ $\Rightarrow$ $\boxed{\overrightarrow{AK}=\dfrac12\left(\overrightarrow{AI}+\overrightarrow{AJ}\right)}$.
      :::

      $$\displaystyle \overrightarrow{AK}=\dfrac12\left(-\dfrac23\overrightarrow{AB}+\dfrac23\overrightarrow{AC}\right)=\dfrac13\left(\overrightarrow{AC}-\overrightarrow{AB}\right)=\dfrac13\overrightarrow{BC}=\dfrac13\overrightarrow{AD}$$

      Donc $3\overrightarrow{AK}=\overrightarrow{AD}$, c'est-à-dire

      $$\displaystyle 3\overrightarrow{AK}+(-1)\overrightarrow{AD}=\vec0\qquad\text{avec}\qquad3+(-1)=2\neq0$$

      $\boxed{A\text{ est le barycentre de }(K,3)\text{ et }(D,-1)\text{.}}$

   c. $E$ milieu de $[BC]$ : $\overrightarrow{AB}+\overrightarrow{AC}=2\overrightarrow{AE}$.

      $$\displaystyle \overrightarrow{IJ}=\overrightarrow{IA}+\overrightarrow{AJ}=\dfrac23\overrightarrow{AB}+\dfrac23\overrightarrow{AC}=\dfrac23\times2\overrightarrow{AE}=\dfrac43\overrightarrow{AE}$$

      $\boxed{\overrightarrow{IJ}=\dfrac43\overrightarrow{AE}}$ : $\overrightarrow{IJ}$ et $\overrightarrow{AE}$ sont colinéaires, donc $(IJ)\parallel(AE)$.

3.
   a. On transforme le second membre avec Chasles ($\overrightarrow{MB}=\overrightarrow{MA}+\overrightarrow{AB}$, $\overrightarrow{MC}=\overrightarrow{MA}+\overrightarrow{AC}$) :

      $$\displaystyle 4\overrightarrow{AM}+\overrightarrow{MB}+\overrightarrow{MC}=4\overrightarrow{AM}-2\overrightarrow{AM}+\overrightarrow{AB}+\overrightarrow{AC}=2\overrightarrow{AM}+2\overrightarrow{AE}$$

      Donc $2\overrightarrow{AM'}=2\overrightarrow{AM}+2\overrightarrow{AE}$, soit $\overrightarrow{AM'}-\overrightarrow{AM}=\overrightarrow{AE}$ :

      $$\displaystyle \overrightarrow{MM'}=\overrightarrow{AE}\quad\text{pour tout point }M$$

      :::property[Translation]
      $t_{\vec u}(M)=M'$ $\iff$ $\boxed{\overrightarrow{MM'}=\vec u}$.
      :::

      $t$ est la translation de vecteur $\overrightarrow{AE}$.

   b.
      :::property[Image d'une droite]
      L'image d'une droite $\Delta$ par une translation est la droite $\boxed{\text{parallèle à }\Delta}$ passant par l'image d'un de ses points. Si $\vec u$ dirige $\Delta$, alors $t_{\vec u}(\Delta)=\Delta$.
      :::

      $t_{\overrightarrow{AE}}(A)=E$, donc $t_{\overrightarrow{AE}}\big((AD)\big)$ est la parallèle à $(AD)$ passant par $E$.

      Or $(BC)\parallel(AD)$ et $E\in(BC)$ :

      $$\displaystyle \boxed{t_{\overrightarrow{AE}}\big((AD)\big)=(BC)}$$

      D'après 2)c), $\overrightarrow{AE}$ dirige $(IJ)$ :

      $$\displaystyle \boxed{t_{\overrightarrow{AE}}\big((IJ)\big)=(IJ)}$$

4.
   a. D'après 2)b), $A$, $K$, $D$ sont alignés : $K\in(AD)$. D'après 2)a), $K\in(IJ)$.

      Donc $t_{\overrightarrow{AE}}(K)$ appartient à $t_{\overrightarrow{AE}}\big((AD)\big)=(BC)$ et à $t_{\overrightarrow{AE}}\big((IJ)\big)=(IJ)$.

      Le seul point commun de $(BC)$ et $(IJ)$ est $F$ :

      $$\displaystyle \boxed{t_{\overrightarrow{AE}}(K)=F}$$

      $D'$ se construit avec $\overrightarrow{DD'}=\overrightarrow{AE}$ ($AED'D$ est un parallélogramme).

   b.
      :::property[Translation et vecteurs]
      Si $t(M)=M'$ et $t(N)=N'$, alors $\boxed{\overrightarrow{M'N'}=\overrightarrow{MN}}$.
      :::

      $t$ envoie $A\mapsto E$, $K\mapsto F$, $D\mapsto D'$, donc $\overrightarrow{EF}=\overrightarrow{AK}$ et $\overrightarrow{ED'}=\overrightarrow{AD}$.

      D'après 2)b) : $3\overrightarrow{AK}-\overrightarrow{AD}=\vec0$. Donc

      $$\displaystyle 3\overrightarrow{EF}-\overrightarrow{ED'}=3\overrightarrow{AK}-\overrightarrow{AD}=\vec0\qquad(3-1=2\neq0)$$

      $\boxed{E\text{ est le barycentre de }(F\,;3)\text{ et }(D'\,;-1)\text{.}}$

   c. $\overrightarrow{KF}=\overrightarrow{AE}$ (car $t(K)=F$) et $\overrightarrow{KJ}=\dfrac12\overrightarrow{IJ}=\dfrac23\overrightarrow{AE}$. Donc

      $$\displaystyle \overrightarrow{FJ}=\overrightarrow{FK}+\overrightarrow{KJ}=-\overrightarrow{AE}+\dfrac23\overrightarrow{AE}=-\dfrac13\overrightarrow{AE}$$

      $$\displaystyle 3\overrightarrow{FJ}-\overrightarrow{FK}=-\overrightarrow{AE}+\overrightarrow{AE}=\vec0\qquad(3-1=2\neq0)$$

      $\boxed{F\text{ est le barycentre de }(J,3)\text{ et }(K,-1)\text{.}}$

:::intuition
Une translation conserve les barycentres : on transporte la relation de 2)b) par $t$ pour obtenir 4)b) sans calcul.
:::

:::trap
$t\big((IJ)\big)=(IJ)$ ne veut pas dire que les points de $(IJ)$ sont fixes : chacun glisse sur la droite.
:::

*Remarque :* le même départ (barycentres $I$, $J$ et application $t$) se retrouve dans un triangle équilatéral à l'[exercice n°441](/lycee/2eme/sciences/translations#ex-0000441), où l'on transporte cette fois le point $I$.
