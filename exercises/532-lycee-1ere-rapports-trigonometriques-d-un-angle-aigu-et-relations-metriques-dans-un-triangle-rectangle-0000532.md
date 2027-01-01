---
uid: "0000532"
school: "lycee"
level: "1ere"
section: null
chapter: "Rapports Trigonométriques d'un Angle Aigu et Relations Métriques dans un Triangle Rectangle"
source: "Axiomaths"
title: "Synthèse : projections dans un triangle rectangle"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["relations-metriques", "thales", "angles-inscrits", "cercle", "pilote"]
provenance: "own"
idea: "angle-droit-par-angles-inscrits"
dressing: "projections du pied de la hauteur"
rung: 3
batch: "2026-12-04-revision-1ere-pilote"
audience: "pilote"
---

Soit $ABC$ un triangle rectangle en $A$ tel que $AB=15$ et $AC=20$, $\Gamma$ son cercle circonscrit, de centre $O$, et $H$ le pied de la hauteur issue de $A$. On note $P$ et $Q$ les projetés orthogonaux de $H$ sur $(AB)$ et $(AC)$, et $K$ le point d'intersection des droites $(PQ)$ et $(AO)$.

![Figure : Synthèse : projections dans un triangle rectangle](/exercises/images/532-lycee-1ere-rapports-trigonometriques-d-un-angle-aigu-et-relations-metriques-dans-un-triangle-rectangle-0000532.png)

1. Justifier que $[BC]$ est un diamètre de $\Gamma$. Calculer $BC$, $AH$ et $BH$.

2. Calculer $BP$ et $CQ$.

3. Démontrer que les points $A$, $P$, $H$, $Q$ appartiennent à un même cercle $\Gamma'$ dont on précisera le centre et le rayon.

4. Démontrer que $\widehat{APQ}=\widehat{ACB}$, puis que les droites $(PQ)$ et $(AO)$ sont perpendiculaires.

5. Calculer $AK$.

---

## Solution

1.
   :::property[Cercle circonscrit à un triangle rectangle]
   Le cercle circonscrit à un triangle rectangle a pour $\boxed{\text{diamètre l'hypoténuse}}$ : son centre est le milieu de l'hypoténuse.
   :::

   $ABC$ est rectangle en $A$ : $[BC]$ est un diamètre de $\Gamma$ et $O$ est le milieu de $[BC]$. Pythagore :

   $$\displaystyle BC^2=15^2+20^2=225+400=625$$

   $$\displaystyle \text{donc}\quad \boxed{BC=25}$$

   :::property[Relations métriques]
   Dans $ABC$ rectangle en $A$, de hauteur $[AH]$ : $\boxed{AH\times BC=AB\times AC}$, $\boxed{AB^2=BH\times BC}$, $\boxed{AC^2=CH\times CB}$.
   :::

   $$\displaystyle AH=\dfrac{15\times20}{25}=\boxed{12}$$

   $$\displaystyle BH=\dfrac{15^2}{25}=\boxed{9}$$

   $$\displaystyle CH=\dfrac{20^2}{25}=16$$

2.
   :::property[Thalès]
   Dans le triangle $BAC$, si $P\in[BA]$, $H\in[BC]$ et $(PH)\parallel(AC)$, alors $\boxed{\dfrac{BP}{BA}=\dfrac{BH}{BC}=\dfrac{PH}{AC}}$.
   :::

   $(PH)\perp(AB)$ et $(AC)\perp(AB)$, donc $(PH)\parallel(AC)$. Thalès de sommet $B$ :

   $$\displaystyle \dfrac{BP}{BA}=\dfrac{BH}{BC}$$

   $$\displaystyle \text{donc}\quad BP=15\times\dfrac{9}{25}=\boxed{5{,}4}$$

   De même $(QH)\parallel(AB)$. Thalès de sommet $C$ ($Q\in[CA]$, $H\in[CB]$) :

   $$\displaystyle \dfrac{CQ}{CA}=\dfrac{CH}{CB}$$

   $$\displaystyle \text{donc}\quad CQ=20\times\dfrac{16}{25}=\boxed{12{,}8}$$

3.
   :::property[Angle droit et cercle]
   Si $\boxed{\widehat{AMH}=90^\circ}$, alors $M$ appartient au $\boxed{\text{cercle de diamètre }[AH]}$.
   :::

   $\widehat{APH}=90^\circ$ et $\widehat{AQH}=90^\circ$ : $P$ et $Q$ sont sur le cercle de diamètre $[AH]$, qui passe aussi par $A$ et $H$.

   **$\Gamma'$ a pour centre $I$, milieu de $[AH]$**, et pour rayon $\dfrac{AH}{2}=\boxed{6}$.

4.
   :::property[Angles inscrits]
   Deux angles inscrits qui interceptent le même arc sont $\boxed{\text{égaux}}$.
   :::

   Dans $\Gamma'$, $\widehat{APQ}$ et $\widehat{AHQ}$ interceptent le même arc $\overset{\frown}{AQ}$ : $\widehat{APQ}=\widehat{AHQ}$.

   Dans $AHQ$ rectangle en $Q$ : $\widehat{AHQ}=90^\circ-\widehat{HAC}$. Dans $AHC$ rectangle en $H$ : $\widehat{ACB}=90^\circ-\widehat{HAC}$. Donc :

   $$\displaystyle \boxed{\widehat{APQ}=\widehat{ACB}}$$

   $OA=OB$ (rayons de $\Gamma$) : $OAB$ est isocèle en $O$, donc $\widehat{OAB}=\widehat{OBA}=\widehat{ABC}$.

   Dans le triangle $APK$ :

   $$\displaystyle \widehat{APK}+\widehat{PAK}=\widehat{ACB}+\widehat{ABC}=90^\circ$$

   (dans $ABC$ rectangle en $A$). Donc $\widehat{AKP}=180^\circ-90^\circ=90^\circ$ : $\boxed{(PQ)\perp(AO)}$.

5. $AP=AB-BP=15-5{,}4=9{,}6$. Dans $APK$ rectangle en $K$ :

   $$\displaystyle \sin\widehat{APK}=\dfrac{AK}{AP}=\sin\widehat{ACB}=\dfrac{AB}{BC}=\dfrac35$$

   $$\displaystyle \text{donc}\quad AK=9{,}6\times\dfrac35=\boxed{5{,}76}$$

:::intuition
Le cercle $\Gamma'$ de diamètre $[AH]$ transforme une égalité d'angles inscrits en un angle droit entre $(PQ)$ et le rayon $(AO)$.
:::

:::trap
Écrire $\dfrac{BP}{PA}=\dfrac{PH}{AC}$ : c'est faux. Avec le troisième rapport, on part toujours du sommet $B$, avec les côtés entiers : $\dfrac{BP}{BA}=\dfrac{PH}{AC}$.
:::
