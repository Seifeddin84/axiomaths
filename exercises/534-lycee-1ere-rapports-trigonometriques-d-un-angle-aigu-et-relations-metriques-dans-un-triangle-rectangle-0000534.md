---
uid: "0000534"
school: "lycee"
level: "1ere"
section: null
chapter: "Rapports Trigonométriques d'un Angle Aigu et Relations Métriques dans un Triangle Rectangle"
source: "Axiomaths"
title: "Synthèse : corde perpendiculaire à un diamètre"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["relations-metriques", "angles-inscrits", "thales", "trigonometrie", "pilote"]
provenance: "own"
idea: "aire-de-deux-facons"
dressing: "corde perpendiculaire à un diamètre, angle double"
rung: 3
batch: "2026-12-04-revision-1ere-pilote"
audience: "pilote"
---

Soit $\Gamma$ un cercle de centre $O$ et de diamètre $[AB]$, avec $AB=10$, et $C$ un point de $\Gamma$ tel que $AC=6$. La perpendiculaire à $(AB)$ passant par $C$ coupe $(AB)$ en $H$ et recoupe $\Gamma$ en $D$. La parallèle à $(AC)$ passant par $H$ coupe $[BC]$ en $M$.

![Figure : Synthèse : corde perpendiculaire à un diamètre](/exercises/images/534-lycee-1ere-rapports-trigonometriques-d-un-angle-aigu-et-relations-metriques-dans-un-triangle-rectangle-0000534.png)

1. Démontrer que le triangle $ABC$ est rectangle en $C$. Calculer $BC$, $CH$, $AH$ et $HB$.

2.
   a. Démontrer que $H$ est le milieu de $[CD]$ et que $BD=BC$.

   b. En déduire que $\widehat{CBD}=2\,\widehat{ABC}$, puis que $\widehat{AOC}=\widehat{CBD}$.

3. Calculer $BM$ et $HM$. Démontrer que $(HM)\perp(BC)$.

4.
   a. Calculer $\sin\widehat{ABC}$ et $\cos\widehat{ABC}$.

   b. Calculer l'aire du triangle $BCD$.

   c. En considérant la hauteur issue de $D$ du triangle $BCD$, démontrer que cette aire vaut $\dfrac12\,BC\cdot BD\cdot\sin\widehat{CBD}$. En déduire que $\sin\widehat{CBD}=2\sin\widehat{ABC}\cdot\cos\widehat{ABC}$.

---

## Solution

1.
   :::property[Angle inscrit dans un demi-cercle]
   Si $C$ est un point d'un cercle de diamètre $[AB]$ ($C\neq A$, $C\neq B$), alors $\boxed{\widehat{ACB}=90^\circ}$.
   :::

   $C\in\Gamma$ et $[AB]$ est un diamètre : le triangle $ABC$ est **rectangle en $C$**.

   Pythagore dans $ABC$ :

   $$\displaystyle BC^2=AB^2-AC^2=100-36=64$$

   $$\displaystyle \text{donc}\quad \boxed{BC=8}$$

   :::property[Relations métriques]
   Dans $ABC$ rectangle en $C$, de hauteur $[CH]$ : $\boxed{CH\times AB=CA\times CB}$, $\boxed{CA^2=AH\times AB}$, $\boxed{CB^2=BH\times BA}$.
   :::

   $$\displaystyle CH=\dfrac{CA\times CB}{AB}=\dfrac{6\times8}{10}=\boxed{4{,}8}$$

   $$\displaystyle AH=\dfrac{CA^2}{AB}=\dfrac{36}{10}=\boxed{3{,}6}$$

   $$\displaystyle HB=\dfrac{CB^2}{AB}=\dfrac{64}{10}=\boxed{6{,}4}$$

   Contrôle : $AH+HB=3{,}6+6{,}4=10=AB$.

2.
   a.
      :::property[Triangle isocèle et médiatrice]
      Dans un triangle isocèle, **la hauteur issue du sommet principal est aussi médiane et bissectrice**. Un point de la médiatrice de $[CD]$ est $\boxed{\text{à égale distance de }C\text{ et de }D}$.
      :::

      $OC=OD$ (rayons de $\Gamma$) : le triangle $OCD$ est isocèle en $O$. La droite $(OH)=(AB)$ est perpendiculaire à $(CD)$ : c'est la hauteur issue de $O$, donc aussi la médiane. Ainsi $\boxed{H\text{ est le milieu de }[CD]}$.

      La droite $(AB)$ est perpendiculaire à $[CD]$ en son milieu : c'est la médiatrice de $[CD]$. Comme $B\in(AB)$ :

      $$\displaystyle \boxed{BD=BC}$$

      $$\displaystyle \text{et}\quad CD=2\,CH=9{,}6$$

   b. Le triangle $BCD$ est isocèle en $B$ et $(BH)$ est sa hauteur issue de $B$ : c'est aussi la bissectrice de $\widehat{CBD}$. Comme $H\in[AB]$, $\widehat{CBH}=\widehat{CBA}$, donc :

      $$\displaystyle \widehat{CBD}=2\,\widehat{CBH}=\boxed{2\,\widehat{ABC}}$$

      :::property[Angle au centre]
      Un angle au centre est $\boxed{\text{le double de l'angle inscrit}}$ qui intercepte le même arc.
      :::

      L'angle au centre $\widehat{AOC}$ et l'angle inscrit $\widehat{ABC}$ interceptent le même arc $\overset{\frown}{AC}$ :

      $$\displaystyle \widehat{AOC}=2\,\widehat{ABC}=\boxed{\widehat{CBD}}$$

3.
   :::property[Thalès]
   Dans le triangle $BAC$, si $H\in[BA]$, $M\in[BC]$ et $(HM)\parallel(AC)$, alors $\boxed{\dfrac{BH}{BA}=\dfrac{BM}{BC}=\dfrac{HM}{AC}}$.
   :::

   Thalès de sommet $B$ : $H\in[BA]$, $M\in[BC]$, $(HM)\parallel(AC)$ :

   $$\displaystyle \dfrac{BH}{BA}=\dfrac{BM}{BC}=\dfrac{HM}{AC}$$

   $$\displaystyle \text{avec}\quad \dfrac{BH}{BA}=\dfrac{6{,}4}{10}=0{,}64$$

   $$\displaystyle BM=0{,}64\times8=\boxed{5{,}12}$$

   $$\displaystyle HM=0{,}64\times6=\boxed{3{,}84}$$

   $(HM)\parallel(AC)$ et $(AC)\perp(BC)$ (question 1), donc $\boxed{(HM)\perp(BC)}$ : deux droites parallèles, l'une perpendiculaire à une troisième, l'autre l'est aussi.

4.
   a.
      :::property[Rapports trigonométriques]
      Dans un triangle rectangle : $\boxed{\sin=\dfrac{\text{opposé}}{\text{hypoténuse}}}$, $\boxed{\cos=\dfrac{\text{adjacent}}{\text{hypoténuse}}}$.
      :::

      Dans $ABC$ rectangle en $C$, d'hypoténuse $[AB]$ :

      $$\displaystyle \sin\widehat{ABC}=\dfrac{AC}{AB}=\dfrac{6}{10}=\boxed{\dfrac35}$$

      $$\displaystyle \cos\widehat{ABC}=\dfrac{BC}{AB}=\dfrac{8}{10}=\boxed{\dfrac45}$$

   b. $[CD]$ est une base et $[BH]$ la hauteur correspondante ($(BH)\perp(CD)$) :

      $$\displaystyle \mathcal{A}_{BCD}=\dfrac{CD\times BH}{2}=\dfrac{9{,}6\times6{,}4}{2}=\boxed{30{,}72}$$

   c. Soit $K$ le pied de la hauteur issue de $D$ dans $BCD$. Les angles $\widehat{CBD}$ et $\widehat{BCD}$ sont aigus, donc $K\in[BC]$ et le triangle $BKD$ est rectangle en $K$ :

      $$\displaystyle \sin\widehat{CBD}=\dfrac{DK}{BD}$$

      $$\displaystyle \text{donc}\quad DK=BD\cdot\sin\widehat{CBD}$$

      $$\displaystyle \mathcal{A}_{BCD}=\dfrac{BC\times DK}{2}=\boxed{\dfrac12\,BC\cdot BD\cdot\sin\widehat{CBD}}$$

      Avec $BC=BD=8$ et l'aire de b) :

      $$\displaystyle \sin\widehat{CBD}=\dfrac{2\times30{,}72}{8\times8}=\dfrac{61{,}44}{64}=\dfrac{24}{25}$$

      Or $2\sin\widehat{ABC}\cdot\cos\widehat{ABC}=2\times\dfrac35\times\dfrac45=\dfrac{24}{25}$. Donc :

      $$\displaystyle \boxed{\sin\widehat{CBD}=2\sin\widehat{ABC}\cdot\cos\widehat{ABC}}$$

:::intuition
La même aire calculée de deux façons (base $CD$, puis base $BC$) relie l'angle $\widehat{CBD}=2\,\widehat{ABC}$ à $\sin$ et $\cos$ de $\widehat{ABC}$.
:::

:::trap
Écrire $\dfrac{BH}{HA}=\dfrac{HM}{AC}$ : c'est faux. Avec le troisième rapport, on part toujours du sommet $B$, avec les côtés entiers : $\dfrac{BH}{BA}=\dfrac{HM}{AC}$.
:::
