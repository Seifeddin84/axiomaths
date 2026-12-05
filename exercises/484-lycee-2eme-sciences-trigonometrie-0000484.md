---
uid: "0000484"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Trigonométrie"
source: "Axiomaths"
title: "Un angle et deux côtés : quand ça marche, quand ça piège"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["el-kashi", "loi-des-sinus", "second-degre", "contre-exemple"]
recommended: true
provenance: "adapted"
adapted_from: "activité 35 (question 2) du manuel de 2ème Sciences (tome 2), avec un contre-exemple classique"
idea: "triangles-semblables"
dressing: "angle compris entre deux côtés proportionnels, et piège de l'angle non compris"
rung: 4
---

### Partie A

Soient $ABC$ un triangle tel que $AB = 4$, $AC = 6$ et $\widehat{A} = 60°$, et $A'B'C'$ un triangle tel que $A'B' = 6$, $A'C' = 9$ et $\widehat{A'} = 60°$.

1. Calculer $BC$ et $B'C'$.

2. Vérifier que $\dfrac{A'B'}{AB} = \dfrac{A'C'}{AC} = \dfrac{B'C'}{BC}$.

3. Calculer $\cos\widehat{B}$ et $\cos\widehat{B'}$. Conclure que $\widehat{B} = \widehat{B'}$, puis que $\widehat{C} = \widehat{C'}$.

### Partie B

Dans la figure ci-dessous, $AB = 6$, $\widehat{ABD} = 30°$, et $C$, $D$ sont deux points distincts de la demi-droite $[BD)$ tels que $AC = AD = 4$.

![Figure](/exercises/images/484-lycee-2eme-sciences-trigonometrie-0000484.png)

1. On pose $x = BC$. En appliquant El-Kashi dans le triangle $ABC$, montrer que $x^2 - 6\sqrt{3}\,x + 20 = 0$.

2. En déduire $BC$ et $BD$.

3. Les triangles $ABC$ et $ABD$ ont deux côtés égaux ($AB$ commun, $AC = AD$) et un angle égal ($\widehat{B}$ commun). Ont-ils les mêmes angles ? Calculer $\sin\widehat{ACB}$ et $\sin\widehat{ADB}$, puis conclure.

---
## Solution

:::property[Théorème d'El-Kashi]
Dans un triangle $ABC$, avec $a = BC$, $b = AC$ et $c = AB$ :

$$\boxed{a^2 = b^2 + c^2 - 2bc\cos\widehat{A}} \qquad \text{donc} \qquad \cos\widehat{A} = \dfrac{b^2 + c^2 - a^2}{2bc}$$

Sur $[0°, 180°]$, deux angles qui ont le même cosinus sont égaux.
:::

### Partie A

1. El-Kashi dans $ABC$ : $BC^2 = 4^2 + 6^2 - 2 \times 4 \times 6 \times \cos 60° = 16 + 36 - 24 = 28$, donc $BC = 2\sqrt{7}$.

   Dans $A'B'C'$ : $B'C'^2 = 36 + 81 - 2 \times 6 \times 9 \times \dfrac{1}{2} = 63$, donc $B'C' = 3\sqrt{7}$.

2. $\dfrac{6}{4} = \dfrac{9}{6} = \dfrac{3\sqrt{7}}{2\sqrt{7}} = \dfrac{3}{2}$.

3. $$\displaystyle \cos\widehat{B} = \dfrac{AB^2 + BC^2 - AC^2}{2 \times AB \times BC} = \dfrac{16 + 28 - 36}{2 \times 4 \times 2\sqrt{7}} = \dfrac{8}{16\sqrt{7}} = \dfrac{1}{2\sqrt{7}}$$

   $$\displaystyle \cos\widehat{B'} = \dfrac{36 + 63 - 81}{2 \times 6 \times 3\sqrt{7}} = \dfrac{18}{36\sqrt{7}} = \dfrac{1}{2\sqrt{7}}$$

   Même cosinus, donc $\widehat{B} = \widehat{B'}$. Enfin $\widehat{C} = 180° - 60° - \widehat{B} = \widehat{C'}$.

### Partie B

1. El-Kashi dans $ABC$, côté $AC$ opposé à l'angle $\widehat{B} = 30°$ :

   $$\displaystyle AC^2 = AB^2 + BC^2 - 2 \times AB \times BC \times \cos 30° \iff 16 = 36 + x^2 - 2 \times 6 \times x \times \dfrac{\sqrt{3}}{2}$$

   $$\displaystyle \iff x^2 - 6\sqrt{3}\,x + 20 = 0$$

2. Le même calcul dans $ABD$ montre que $BD$ est aussi solution de cette équation.

   $\Delta' = \left(3\sqrt{3}\right)^2 - 20 = 27 - 20 = 7$ : deux solutions positives $3\sqrt{3} - \sqrt{7} \approx 2{,}55$ et $3\sqrt{3} + \sqrt{7} \approx 7{,}84$.

   Comme $C \neq D$ et que $C$ est le plus proche de $B$ sur la figure : $BC = 3\sqrt{3} - \sqrt{7}$ et $BD = 3\sqrt{3} + \sqrt{7}$.

3.
   :::property[Loi des sinus]
   $\dfrac{a}{\sin\widehat{A}} = \dfrac{b}{\sin\widehat{B}} = \dfrac{c}{\sin\widehat{C}}$, et $\sin(180° - x) = \sin x$.
   :::

   Loi des sinus dans $ABC$ : $\dfrac{AB}{\sin\widehat{ACB}} = \dfrac{AC}{\sin 30°}$, donc $\sin\widehat{ACB} = \dfrac{6 \times \frac{1}{2}}{4} = \dfrac{3}{4}$. De même $\sin\widehat{ADB} = \dfrac{3}{4}$.

   Les sinus sont égaux, mais les angles ne le sont pas : le triangle $ACD$ est isocèle en $A$, donc $\widehat{ACD} = \widehat{ADC}$, et $\widehat{ACB} = 180° - \widehat{ACD}$ est **obtus** tandis que $\widehat{ADB}$ est **aigu**.

   **Conclusion :** les triangles $ABC$ et $ABD$ n'ont pas les mêmes angles, bien qu'ils aient deux côtés égaux et un angle égal.

:::remark[Et avec trois côtés ?]
Trois côtés proportionnels suffisent toujours : c'est l'[exercice n°483](/lycee/2eme/sciences/trigonometrie#ex-0000483).
:::

:::intuition
L'angle donné doit être **compris** entre les deux côtés (Partie A) ; sinon (Partie B), l'équation du second degré a en général deux solutions, donc deux triangles différents.
:::

:::trap
Conclure qu'un angle vaut $\arcsin\dfrac{3}{4}$ parce que son sinus vaut $\dfrac{3}{4}$ : sur $[0°, 180°]$, le sinus ne distingue pas $x$ de $180° - x$.
:::

:::remark[Un nom pour ces triangles : triangles semblables]
Dans la Partie A, les triangles $ABC$ et $A'B'C'$ ont leurs angles égaux deux à deux **et** leurs côtés correspondants proportionnels. On dit qu'ils sont **semblables** : l'un est un « agrandissement » de l'autre, éventuellement retourné. C'est l'objet de l'activité 35 du chapitre « Trigonométrie et mesure des grandeurs ». Ici, on l'a démontré avec les outils du cours, sans utiliser ce mot.
:::
