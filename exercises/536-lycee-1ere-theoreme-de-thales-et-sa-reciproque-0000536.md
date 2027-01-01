---
uid: "0000536"
school: "lycee"
level: "1ere"
section: null
chapter: "Théorème de Thalès et sa Réciproque"
source: "Axiomaths"
title: "Synthèse : la bissectrice de l'angle droit"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["thales", "bissectrice", "angles-inscrits", "relations-metriques", "pilote"]
provenance: "own"
idea: "bissectrice-angle-droit"
dressing: "triangles rectangles isocèles dans un cercle"
rung: 3
batch: "2026-12-04-revision-1ere-pilote"
audience: "pilote"
---

Soit $\Gamma$ un cercle de centre $O$ et de diamètre $[AB]$, avec $AB=10$, et $C$ un point de $\Gamma$ tel que $BC=6$ ; $H$ est le pied de la hauteur issue de $C$ du triangle $ABC$. La bissectrice de l'angle $\widehat{ACB}$ coupe $[AB]$ en $D$ et recoupe $\Gamma$ en $E$. La parallèle à $(BC)$ passant par $D$ coupe $[AC]$ en $F$.

![Figure : Synthèse : la bissectrice de l'angle droit](/exercises/images/536-lycee-1ere-theoreme-de-thales-et-sa-reciproque-0000536.png)

1. Démontrer que $ABC$ est rectangle en $C$. Calculer $AC$, $CH$, $AH$ et $HB$.

2.
   a. Démontrer que $\widehat{AOE}=90^\circ$.

   b. En déduire $EA$ et $EB$.

3.
   a. Démontrer que le triangle $CFD$ est rectangle et isocèle en $F$.

   b. On pose $FD=t$. En appliquant le théorème de Thalès, démontrer que $t=\dfrac{24}{7}$. Calculer $AD$ et $DB$ ; vérifier que $\dfrac{DA}{DB}=\dfrac{CA}{CB}$.

4. Calculer $CD$, puis retrouver ce résultat dans le triangle $CHD$.

5. Calculer $OD$ puis $DE$. En déduire $CE$ et vérifier que $CE\cdot\sqrt2=CA+CB$.

---

## Solution

1.
   :::property[Angle inscrit dans un demi-cercle]
   Si $C$ est un point d'un cercle de diamètre $[AB]$ ($C\neq A$, $C\neq B$), alors $\boxed{\widehat{ACB}=90^\circ}$.
   :::

   $C\in\Gamma$ et $[AB]$ est un diamètre : $ABC$ est **rectangle en $C$**. Pythagore :

   $$\displaystyle AC^2=AB^2-BC^2=100-36=64$$

   $$\displaystyle \text{donc}\quad \boxed{AC=8}$$

   :::property[Relations métriques]
   Dans $ABC$ rectangle en $C$, de hauteur $[CH]$ : $\boxed{CH\times AB=CA\times CB}$, $\boxed{CA^2=AH\times AB}$, $\boxed{CB^2=BH\times BA}$.
   :::

   $$\displaystyle CH=\dfrac{8\times6}{10}=\boxed{4{,}8}$$

   $$\displaystyle AH=\dfrac{64}{10}=\boxed{6{,}4}$$

   $$\displaystyle HB=\dfrac{36}{10}=\boxed{3{,}6}$$

2.
   a. $(CE)$ est la bissectrice de l'angle droit $\widehat{ACB}$, donc $\widehat{ACE}=\dfrac{90^\circ}{2}=45^\circ$.

      :::property[Angle au centre]
      Un angle au centre est $\boxed{\text{le double de l'angle inscrit}}$ qui intercepte le même arc.
      :::

      L'angle inscrit $\widehat{ACE}$ et l'angle au centre $\widehat{AOE}$ interceptent le même arc $\overset{\frown}{AE}$ :

      $$\displaystyle \widehat{AOE}=2\times45^\circ=\boxed{90^\circ}$$

   b. $OA=OE=5$ (rayons) et $\widehat{AOE}=90^\circ$. Pythagore dans $AOE$ :

      $$\displaystyle EA^2=25+25=50$$

      $$\displaystyle \text{donc}\quad \boxed{EA=5\sqrt2}$$

      $A$, $O$, $B$ sont alignés, donc $\widehat{BOE}=180^\circ-90^\circ=90^\circ$ ; de même $\boxed{EB=5\sqrt2}$.

3.
   a. $(DF)\parallel(BC)$ et $(BC)\perp(AC)$, donc $(DF)\perp(AC)$ : $\boxed{\widehat{CFD}=90^\circ}$.

      $F\in[AC]$, donc $\widehat{FCD}=\widehat{ACD}=45^\circ$. La somme des angles de $CFD$ donne $\widehat{FDC}=180^\circ-90^\circ-45^\circ=45^\circ$.

      Deux angles égaux : $CFD$ est $\boxed{\text{rectangle et isocèle en }F}$, donc $FC=FD=t$.

   b.
      :::property[Thalès]
      Dans le triangle $ACB$, si $F\in[AC]$, $D\in[AB]$ et $(FD)\parallel(CB)$, alors $\boxed{\dfrac{AF}{AC}=\dfrac{AD}{AB}=\dfrac{FD}{CB}}$.
      :::

      Thalès de sommet $A$, avec $AF=AC-FC=8-t$ :

      $$\displaystyle \dfrac{8-t}{8}=\dfrac{t}{6}$$

      $$\displaystyle \text{donc}\quad 6(8-t)=8t$$

      $$\displaystyle \text{donc}\quad 48=14t$$

      $$\displaystyle \boxed{t=\dfrac{24}{7}}$$

      Puis :

      $$\displaystyle AD=AB\times\dfrac{FD}{CB}=10\times\dfrac{24}{7\times6}=\boxed{\dfrac{40}{7}}$$

      $$\displaystyle DB=10-\dfrac{40}{7}=\boxed{\dfrac{30}{7}}$$

      $$\displaystyle \dfrac{DA}{DB}=\dfrac{40}{30}=\dfrac43$$

      $$\displaystyle \text{et}\quad \dfrac{CA}{CB}=\dfrac86=\dfrac43$$

4. Pythagore dans $CFD$ rectangle isocèle en $F$ :

   $$\displaystyle CD^2=t^2+t^2=2t^2$$

   $$\displaystyle \text{donc}\quad CD=t\sqrt2=\boxed{\dfrac{24\sqrt2}{7}}$$

   **Vérification.** $AD=\dfrac{40}{7}<AH=\dfrac{32}{5}$, donc $D$ est entre $A$ et $H$ :

   $$\displaystyle HD=AH-AD=\dfrac{32}{5}-\dfrac{40}{7}=\dfrac{224-200}{35}=\dfrac{24}{35}$$

   Pythagore dans $CHD$ rectangle en $H$ :

   $$\displaystyle CD^2=CH^2+HD^2=\Big(\dfrac{24}{5}\Big)^2+\Big(\dfrac{24}{35}\Big)^2=\dfrac{576\times49+576}{1225}=\dfrac{576\times50}{1225}=\dfrac{1152}{49}$$

   Et $\Big(\dfrac{24\sqrt2}{7}\Big)^2=\dfrac{576\times2}{49}=\dfrac{1152}{49}$ : on retrouve bien $CD$.

5. $O$ est entre $A$ et $D$ ($AO=5<AD$) :

   $$\displaystyle OD=AD-AO=\dfrac{40}{7}-\dfrac{35}{7}=\boxed{\dfrac57}$$

   Pythagore dans $ODE$ rectangle en $O$ (question 2) :

   $$\displaystyle DE^2=OD^2+OE^2=\dfrac{25}{49}+25=\dfrac{1250}{49}$$

   $$\displaystyle \text{donc}\quad DE=\boxed{\dfrac{25\sqrt2}{7}}$$

   $D$ est sur la corde $[CE]$, entre $C$ et $E$ :

   $$\displaystyle CE=CD+DE=\dfrac{24\sqrt2+25\sqrt2}{7}=\dfrac{49\sqrt2}{7}=\boxed{7\sqrt2}$$

   $$\displaystyle CE\cdot\sqrt2=7\times2=14=8+6=\boxed{CA+CB}$$

:::intuition
La bissectrice de l'angle droit fait apparaître deux triangles rectangles isocèles ($CFD$ et $AOE$) : $\sqrt2$ apparaît partout, et la longueur de la corde $CE$ se calcule en deux morceaux.
:::

:::trap
Écrire $\dfrac{AF}{FC}=\dfrac{FD}{CB}$ : c'est faux. Avec le troisième rapport, on part toujours du sommet $A$, avec les côtés entiers : $\dfrac{AF}{AC}=\dfrac{FD}{CB}$.
:::
