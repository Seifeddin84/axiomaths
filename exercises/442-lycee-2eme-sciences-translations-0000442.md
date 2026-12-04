---
uid: "0000442"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Translations"
source: "Lycée Ibn Mandhour : Nouvelle Médina"
title: "Carré, translation et ensemble de points"
country: "Tunisie"
year: 2026
professor: "M. Sofiene Chtioui"
difficulty: "Difficile"
points: null
tags: ["translation", "barycentre", "carre", "ensemble-de-points", "mediatrice"]
provenance: "adapted"
batch: "2026-12-03-translations-2sc-A"
---

$ABCD$ est un carré de centre $O$ et de côté $4$.

1.
   a. Construire les points : $E$ le barycentre de $(A,-3)$ et $(B,1)$ ; $F$ le barycentre de $(A,-3)$ et $(D,1)$.

   b. Montrer que $(EF)$ et $(BD)$ sont parallèles.

2. Soit $G$ le barycentre de $(A,6)$, $(B,-1)$ et $(D,-1)$.

   a. Montrer que $G$ est le barycentre de $(A,3)$ et $(O,-1)$.

   b. Montrer que $G=E*F$ et construire $G$.

3. Soit $f$ l'application du plan dans le plan telle que $f(M)=M'$ et $4\overrightarrow{M'F}=6\overrightarrow{MA}-\overrightarrow{MB}-\overrightarrow{MD}$.

   a. Montrer que $f$ est une translation de vecteur $\overrightarrow{GF}$.

   b. Construire $I=t_{\overrightarrow{GF}}(B)$.

4. Soit $\Delta$ la parallèle à $(AC)$ passant par $F$. $\Delta$ coupe $(GI)$ en $J$ et coupe $(BD)$ en $K$.

   a. Déterminer $t_{\overrightarrow{GF}}(E)$, $t_{\overrightarrow{GF}}\big((AB)\big)$, $t_{\overrightarrow{GF}}\big((DB)\big)$ et $t_{\overrightarrow{GF}}\big((AC)\big)$.

   b. Déterminer alors $t_{\overrightarrow{GF}}(A)$ et $t_{\overrightarrow{GF}}(O)$.

5. Déterminer l'ensemble des points $M$ tels que $\bigl\|12\overrightarrow{MA}-8\overrightarrow{ME}\bigr\|=\bigl\|\overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}+\overrightarrow{MD}\bigr\|$.

---

## Solution

![Le carré ABCD de centre O, les points E, F, G, I, J, K, la droite (GI) et la droite Δ parallèle à (AC).](/exercises/images/442-lycee-2eme-sciences-translations-0000442.png)

1.
   a.
      :::property[Position du barycentre de deux points]
      $G$ barycentre de $(A,\alpha)$, $(B,\beta)$, $\alpha+\beta\neq0$ : $\boxed{\overrightarrow{AG}=\dfrac{\beta}{\alpha+\beta}\,\overrightarrow{AB}}$.
      :::

      $-3+1=-2\neq0$ :

      $$\displaystyle \overrightarrow{AE}=\dfrac{1}{-2}\overrightarrow{AB}=-\dfrac12\overrightarrow{AB}\qquad\qquad\overrightarrow{AF}=-\dfrac12\overrightarrow{AD}$$

      $E$ est sur $(AB)$, à $2$ du point $A$, du côté opposé à $B$ ; $F$ est sur $(AD)$, à $2$ de $A$, du côté opposé à $D$.

   b.
      $$\displaystyle \overrightarrow{EF}=\overrightarrow{EA}+\overrightarrow{AF}=\dfrac12\overrightarrow{AB}-\dfrac12\overrightarrow{AD}=\dfrac12\left(\overrightarrow{AB}+\overrightarrow{DA}\right)=\dfrac12\overrightarrow{DB}$$

      $\boxed{\overrightarrow{EF}=\dfrac12\overrightarrow{DB}}$ : $(EF)\parallel(BD)$.

2.
   a.
      :::property[Barycentre partiel]
      On peut remplacer deux points par leur barycentre, affecté de la $\boxed{\text{somme de leurs coefficients}}$ (si elle est non nulle).
      :::

      $O$ est le milieu de $[BD]$ : c'est le barycentre de $(B,-1)$ et $(D,-1)$. On remplace ces deux points par $(O,-2)$ :

      $$\displaystyle G\text{ barycentre de }(A,6)\text{ et }(O,-2)$$

      :::property[Homogénéité]
      On peut $\boxed{\text{multiplier tous les coefficients}}$ par un même réel non nul.
      :::

      On divise par $2$ : $\boxed{G\text{ est le barycentre de }(A,3)\text{ et }(O,-1)}$.

   b. On découpe $(A,6)$ en $(A,3)$ et $(A,3)$ :

      $$\displaystyle G\text{ barycentre de }(A,3),\ (B,-1),\ (A,3),\ (D,-1)$$

      $(A,3)$, $(B,-1)$ : coefficients opposés à ceux de $E$, donc leur barycentre est $E$, de poids $3-1=2$.

      $(A,3)$, $(D,-1)$ : de même, barycentre $F$, de poids $2$.

      Donc $G$ est le barycentre de $(E,2)$ et $(F,2)$ : $\boxed{G=E*F}$.

      Construction : $G$ est le milieu de $[EF]$ ; c'est aussi le point de $(AC)$ tel que $\overrightarrow{AG}=\dfrac{-1}{2}\overrightarrow{AO}$.

3.
   a.
      :::property[Réduction d'une somme vectorielle]
      Si $G$ est le barycentre de $(A,\alpha)$, $(B,\beta)$, $(D,\delta)$ avec $\alpha+\beta+\delta\neq0$ : $\boxed{\alpha\overrightarrow{MA}+\beta\overrightarrow{MB}+\delta\overrightarrow{MD}=(\alpha+\beta+\delta)\overrightarrow{MG}}$.
      :::

      $6-1-1=4$ : $6\overrightarrow{MA}-\overrightarrow{MB}-\overrightarrow{MD}=4\overrightarrow{MG}$. La relation devient

      $$\displaystyle 4\overrightarrow{M'F}=4\overrightarrow{MG}\qquad\text{soit}\qquad\overrightarrow{M'F}=\overrightarrow{MG}$$

      $$\displaystyle \overrightarrow{MM'}=\overrightarrow{MG}+\overrightarrow{GF}+\overrightarrow{FM'}=\overrightarrow{MG}+\overrightarrow{GF}-\overrightarrow{MG}=\overrightarrow{GF}$$

      $\boxed{\overrightarrow{MM'}=\overrightarrow{GF}}$ pour tout $M$ : $f$ est la translation de vecteur $\overrightarrow{GF}$.

   b. $\overrightarrow{GF}=\dfrac12\overrightarrow{EF}=\dfrac14\overrightarrow{DB}$ (d'après 1)b)). On construit $I$ avec $\overrightarrow{BI}=\overrightarrow{GF}$ : $I$ est sur $(BD)$ prolongée au-delà de $B$, avec $BI=\dfrac14 BD$.

4.
   a.
      :::property[Image d'une droite]
      $t(\Delta)$ est la droite $\boxed{\text{parallèle à }\Delta}$ passant par l'image d'un point de $\Delta$ ; si le vecteur dirige $\Delta$, alors $t(\Delta)=\Delta$.
      :::

      **Image de $E$ :** $G$ milieu de $[EF]$ donne $\overrightarrow{EG}=\overrightarrow{GF}$, donc $\boxed{t_{\overrightarrow{GF}}(E)=G}$.

      **Image de $(AB)$ :** $E$ et $B$ sont sur $(AB)$, d'images $G$ et $I$ : $\boxed{t_{\overrightarrow{GF}}\big((AB)\big)=(GI)}$.

      **Image de $(DB)$ :** $\overrightarrow{GF}=\dfrac14\overrightarrow{DB}$ dirige $(DB)$ : $\boxed{t_{\overrightarrow{GF}}\big((DB)\big)=(DB)}$.

      **Image de $(AC)$ :** d'après 2)a), $G\in(AO)=(AC)$, et $t_{\overrightarrow{GF}}(G)=F$. L'image est la parallèle à $(AC)$ passant par $F$ : $\boxed{t_{\overrightarrow{GF}}\big((AC)\big)=\Delta}$.

   b. $A=(AB)\cap(AC)$, donc $t(A)\in(GI)\cap\Delta$ :

      $$\displaystyle \boxed{t_{\overrightarrow{GF}}(A)=J}$$

      $O=(AC)\cap(DB)$, donc $t(O)\in\Delta\cap(DB)$ :

      $$\displaystyle \boxed{t_{\overrightarrow{GF}}(O)=K}$$

5. **Premier membre.** $12-8=4\neq0$ : on réduit avec le barycentre $P$ de $(A,12)$ et $(E,-8)$ :

   $$\displaystyle \overrightarrow{AP}=\dfrac{-8}{4}\overrightarrow{AE}=-2\overrightarrow{AE}=-2\times\left(-\dfrac12\overrightarrow{AB}\right)=\overrightarrow{AB}$$

   Donc $P=B$ et $\boxed{12\overrightarrow{MA}-8\overrightarrow{ME}=4\overrightarrow{MB}}$.

   **Second membre.** $O$ est le centre du carré, donc l'isobarycentre de $A$, $B$, $C$, $D$ :

   $$\displaystyle \boxed{\overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}+\overrightarrow{MD}=4\overrightarrow{MO}}$$

   La condition devient $4MB=4MO$, soit $MB=MO$.

   L'ensemble cherché est la **médiatrice de $[OB]$**.

   **Mieux :** $K=t(O)$ donne $\overrightarrow{OK}=\overrightarrow{GF}=\dfrac14\overrightarrow{DB}=\dfrac12\overrightarrow{OB}$, donc $K$ est le milieu de $[OB]$ ; et $\Delta\parallel(AC)$ avec $(AC)\perp(BD)$ (diagonales du carré). Donc $\Delta$ est perpendiculaire à $[OB]$ en son milieu :

   $$\displaystyle \boxed{\text{l'ensemble cherché est la droite }\Delta}$$

:::intuition
En 5), $12\overrightarrow{MA}-8\overrightarrow{ME}$ se réduit au sommet $B$ ; et la médiatrice obtenue est la droite $\Delta$ déjà tracée.
:::

:::trap
$\overrightarrow{AE}=-\dfrac12\overrightarrow{AB}$ (coefficient négatif) : $E$ est *à l'extérieur* de $[AB]$, du côté de $A$.
:::
