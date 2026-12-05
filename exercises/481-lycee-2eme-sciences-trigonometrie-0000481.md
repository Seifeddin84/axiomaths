---
uid: "0000481"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Trigonométrie"
source: "Axiomaths"
title: "La hauteur d'un triangle rectangle et ses trois triangles"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["triangle-rectangle", "rapports-trigonometriques", "relations-metriques", "hauteur"]
provenance: "adapted"
adapted_from: "activité 36 du manuel de 2ème Sciences (tome 2), démontrée avec les rapports trigonométriques au lieu des triangles semblables"
idea: "triangles-semblables"
dressing: "hauteur du triangle rectangle et rapports trigonométriques"
rung: 1
---

Soit $ABC$ un triangle rectangle en $A$ et $H$ le pied de la hauteur issue de $A$. On note $\beta = \widehat{ABC}$.

![Figure](/exercises/images/481-lycee-2eme-sciences-trigonometrie-0000481.png)

1. Exprimer $\cos\beta$ dans le triangle $ABC$, puis dans le triangle $ABH$. En déduire que $AB^2 = BH \times BC$.

2. Montrer de même que $AC^2 = CH \times CB$.

3.
   a. Montrer que $\widehat{HAC} = \beta$.

   b. En exprimant $\tan\beta$ dans les triangles $ABH$ et $AHC$, montrer que $AH^2 = HB \times HC$.

4. Application : $AB = 6$ et $BC = 10$. Calculer $BH$, $CH$, $AC$ et $AH$.

5. À l'aide des questions 1 et 2, retrouver le théorème de Pythagore.

---
## Solution

:::property[Rapports trigonométriques d'un angle aigu]
Dans un triangle rectangle, pour un angle aigu :

$$\boxed{\cos = \dfrac{\text{côté adjacent}}{\text{hypoténuse}}} \qquad \boxed{\tan = \dfrac{\text{côté opposé}}{\text{côté adjacent}}}$$
:::

1. Dans $ABC$ rectangle en $A$ : $\cos\beta = \dfrac{AB}{BC}$.

   Dans $ABH$ rectangle en $H$ : $\cos\beta = \dfrac{BH}{AB}$.

   Donc $\dfrac{AB}{BC} = \dfrac{BH}{AB}$, et par produit en croix : $\boxed{AB^2 = BH \times BC}$.

2. Avec l'angle $\widehat{ACB}$ : $\cos\widehat{C} = \dfrac{AC}{BC}$ dans $ABC$ et $\cos\widehat{C} = \dfrac{CH}{AC}$ dans $AHC$.

   Donc $\boxed{AC^2 = CH \times CB}$.

3.
   a. Dans $ABC$ : $\widehat{ACB} = 90° - \beta$. Dans $AHC$ rectangle en $H$ : $\widehat{HAC} = 90° - \widehat{ACB} = \beta$.

   b. Dans $ABH$ : $\tan\beta = \dfrac{AH}{BH}$. Dans $AHC$, avec l'angle $\widehat{HAC} = \beta$ : $\tan\beta = \dfrac{HC}{AH}$.

      Donc $\dfrac{AH}{BH} = \dfrac{HC}{AH}$, soit $\boxed{AH^2 = HB \times HC}$.

4. $BH = \dfrac{AB^2}{BC} = \dfrac{36}{10} = 3{,}6$ et $CH = BC - BH = 6{,}4$.

   $AC^2 = CH \times CB = 6{,}4 \times 10 = 64$, donc $AC = 8$.

   $AH^2 = HB \times HC = 3{,}6 \times 6{,}4 = 23{,}04$, donc $AH = 4{,}8$.

   *Contrôle :* $AB \times AC = 6 \times 8 = 48 = AH \times BC = 4{,}8 \times 10$ (deux calculs de l'aire).

5. On ajoute les égalités des questions 1 et 2 :

   $$\displaystyle AB^2 + AC^2 = BH \times BC + CH \times BC = (BH + HC) \times BC = BC \times BC = BC^2$$

:::intuition
Un même angle vu dans deux triangles rectangles donne deux écritures du même rapport : on les égale.
:::

:::remark[Un nom pour ces triangles : triangles semblables]
Les trois triangles $ABC$, $HBA$ et $HAC$ ont leurs angles égaux deux à deux **et** leurs côtés correspondants proportionnels. On dit qu'ils sont **semblables** : l'un est un « agrandissement » de l'autre, éventuellement retourné. C'est l'objet de l'activité 35 du chapitre « Trigonométrie et mesure des grandeurs ». Ici, on l'a démontré avec les outils du cours, sans utiliser ce mot.
:::
