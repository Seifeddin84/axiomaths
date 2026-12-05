---
uid: "0000483"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Trigonométrie"
source: "Axiomaths"
title: "Côtés proportionnels, angles égaux"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["el-kashi", "triangles", "proportionnalite", "cosinus"]
provenance: "adapted"
adapted_from: "activité 35 (question 3) du manuel de 2ème Sciences (tome 2), démontrée avec le théorème d'El-Kashi"
idea: "triangles-semblables"
dressing: "côtés proportionnels donc angles égaux, par El-Kashi"
rung: 2
---

Soient $ABC$ un triangle de côtés $BC = 8$, $AC = 6$, $AB = 4$, et $A'B'C'$ un triangle de côtés $B'C' = 12$, $A'C' = 9$, $A'B' = 6$.

1. Vérifier que $\dfrac{B'C'}{BC} = \dfrac{A'C'}{AC} = \dfrac{A'B'}{AB}$.

2. Calculer $\cos\widehat{A}$, $\cos\widehat{B}$ et $\cos\widehat{C}$, puis les cosinus des angles de $A'B'C'$.

3. Que peut-on dire des angles des deux triangles ? Le triangle $ABC$ est-il obtusangle ?

4. Cas général : soient deux triangles $ABC$ et $A'B'C'$ tels que $a' = \lambda a$, $b' = \lambda b$, $c' = \lambda c$ avec $\lambda > 0$. Montrer que $\widehat{A'} = \widehat{A}$, $\widehat{B'} = \widehat{B}$ et $\widehat{C'} = \widehat{C}$.

---
## Solution

:::property[Théorème d'El-Kashi]
Dans un triangle $ABC$, avec $a = BC$, $b = AC$ et $c = AB$ :

$$\boxed{a^2 = b^2 + c^2 - 2bc\cos\widehat{A}} \qquad \text{donc} \qquad \cos\widehat{A} = \dfrac{b^2 + c^2 - a^2}{2bc}$$

Sur $[0°, 180°]$, deux angles qui ont le même cosinus sont égaux.
:::

1. $\dfrac{12}{8} = \dfrac{9}{6} = \dfrac{6}{4} = \dfrac{3}{2}$.

2. Dans $ABC$ ($a = 8$, $b = 6$, $c = 4$) :

   $$\displaystyle \cos\widehat{A} = \dfrac{6^2 + 4^2 - 8^2}{2 \times 6 \times 4} = \dfrac{-12}{48} = -\dfrac{1}{4}$$

   $$\displaystyle \cos\widehat{B} = \dfrac{8^2 + 4^2 - 6^2}{2 \times 8 \times 4} = \dfrac{44}{64} = \dfrac{11}{16} \qquad \cos\widehat{C} = \dfrac{8^2 + 6^2 - 4^2}{2 \times 8 \times 6} = \dfrac{84}{96} = \dfrac{7}{8}$$

   Dans $A'B'C'$ ($a' = 12$, $b' = 9$, $c' = 6$) :

   $$\displaystyle \cos\widehat{A'} = \dfrac{81 + 36 - 144}{108} = -\dfrac{1}{4} \qquad \cos\widehat{B'} = \dfrac{144 + 36 - 81}{144} = \dfrac{11}{16} \qquad \cos\widehat{C'} = \dfrac{144 + 81 - 36}{216} = \dfrac{7}{8}$$

3. Les cosinus sont égaux deux à deux, donc (rappel) $\widehat{A'} = \widehat{A}$, $\widehat{B'} = \widehat{B}$, $\widehat{C'} = \widehat{C}$.

   $\cos\widehat{A} = -\dfrac{1}{4} < 0$ : l'angle $\widehat{A}$ est obtus, les deux triangles sont obtusangles.

4. On applique El-Kashi dans $A'B'C'$ et on remplace :

   $$\displaystyle \cos\widehat{A'} = \dfrac{\lambda^2 b^2 + \lambda^2 c^2 - \lambda^2 a^2}{2 \lambda b \times \lambda c} = \dfrac{\lambda^2\,(b^2 + c^2 - a^2)}{\lambda^2 \times 2bc} = \cos\widehat{A}$$

   Donc $\widehat{A'} = \widehat{A}$ ; de même pour $\widehat{B}$ et $\widehat{C}$.

:::intuition
Dans la formule du cosinus, les longueurs apparaissent au carré en haut **et** en bas : multiplier tous les côtés par $\lambda$ ne change rien.
:::

:::trap
Conclure « angles égaux » à partir de **deux** rapports égaux seulement : il faut les trois côtés proportionnels (voir l'[exercice n°484](/lycee/2eme/sciences/trigonometrie#ex-0000484)).
:::

:::remark[Un nom pour ces triangles : triangles semblables]
Les triangles $ABC$ et $A'B'C'$ ont leurs angles égaux deux à deux **et** leurs côtés correspondants proportionnels. On dit qu'ils sont **semblables** : l'un est un « agrandissement » de l'autre, éventuellement retourné. C'est l'objet de l'activité 35 du chapitre « Trigonométrie et mesure des grandeurs ». Ici, on l'a démontré avec les outils du cours, sans utiliser ce mot.
:::
