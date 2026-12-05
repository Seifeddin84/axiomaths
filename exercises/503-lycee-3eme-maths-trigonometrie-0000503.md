---
uid: "0000503"
school: "lycee"
level: "3eme"
section: ["Mathématiques", "Sciences Expérimentales"]
chapter: "Trigonométrie"
source: "Axiomaths"
title: "Formule d'addition de la tangente et formule de Machin"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["trigonometrie", "formules-d-addition", "tangente", "machin"]
recommended: true
provenance: "adapted"
adapted_from: "arctan 1 + arctan 2 + arctan 3 = π et formule de Machin (vu sur Instagram @xyzmath21) ; énoncé et solution Axiomaths"
idea: "arctan-somme"
dressing: "formule d'addition de la tangente"
rung: 3
---

### Partie A

Soit $a$ et $b$ deux réels de $\left]0, \dfrac{\pi}{2}\right[$ tels que $\tan a = \dfrac{1}{2}$ et $\tan b = \dfrac{1}{3}$.

1. Calculer $\tan(a + b)$.

2. En déduire que $a + b = \dfrac{\pi}{4}$.

### Partie B : la formule de Machin

Soit $\alpha$ et $\beta$ deux réels de $\left]0, \dfrac{\pi}{2}\right[$ tels que $\tan\alpha = \dfrac{1}{5}$ et $\tan\beta = \dfrac{1}{239}$.

3. Calculer $\tan 2\alpha$ puis $\tan 4\alpha$.

4. Montrer que $\tan\left(4\alpha - \dfrac{\pi}{4}\right) = \dfrac{1}{239}$.

5.
   a. Calculer $\tan\dfrac{\pi}{12}$ en écrivant $\dfrac{\pi}{12} = \dfrac{\pi}{3} - \dfrac{\pi}{4}$.

   b. En déduire que $0 < \alpha < \dfrac{\pi}{12}$, puis que $4\alpha - \dfrac{\pi}{4} \in \left]-\dfrac{\pi}{4}, \dfrac{\pi}{12}\right[$.

6. Conclure que $\dfrac{\pi}{4} = 4\alpha - \beta$.

---
## Solution

:::property[Tangente d'une somme et d'une différence]
$$\boxed{\tan(x + y) = \dfrac{\tan x + \tan y}{1 - \tan x \tan y}} \qquad \tan(x - y) = \dfrac{\tan x - \tan y}{1 + \tan x \tan y}$$

(lorsque toutes les tangentes existent). La fonction $\tan$ est strictement croissante sur $\left]-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right[$.
:::

### Partie A

1. $\tan(a + b) = \dfrac{\frac{1}{2} + \frac{1}{3}}{1 - \frac{1}{6}} = \dfrac{\frac{5}{6}}{\frac{5}{6}} = 1$.

2. $a + b \in \left]0, \pi\right[$, et sur cet intervalle le seul réel de tangente $1$ est $\dfrac{\pi}{4}$. Donc $a + b = \dfrac{\pi}{4}$.

### Partie B

3. $\tan 2\alpha = \dfrac{2 \times \frac{1}{5}}{1 - \frac{1}{25}} = \dfrac{\frac{2}{5}}{\frac{24}{25}} = \dfrac{5}{12}$.

   $\tan 4\alpha = \dfrac{2 \times \frac{5}{12}}{1 - \frac{25}{144}} = \dfrac{\frac{5}{6}}{\frac{119}{144}} = \dfrac{120}{119}$.

4. Avec $\tan\dfrac{\pi}{4} = 1$ :

   $$\displaystyle \tan\left(4\alpha - \dfrac{\pi}{4}\right) = \dfrac{\frac{120}{119} - 1}{1 + \frac{120}{119}} = \dfrac{\frac{1}{119}}{\frac{239}{119}} = \dfrac{1}{239}$$

5.
   a. $\tan\dfrac{\pi}{12} = \dfrac{\sqrt{3} - 1}{1 + \sqrt{3}} = \dfrac{(\sqrt{3} - 1)^2}{3 - 1} = \dfrac{4 - 2\sqrt{3}}{2} = 2 - \sqrt{3} \approx 0{,}268$.

   b. $\tan\alpha = 0{,}2 < 2 - \sqrt{3} = \tan\dfrac{\pi}{12}$ et $\tan$ est croissante : $0 < \alpha < \dfrac{\pi}{12}$.

   Donc $0 < 4\alpha < \dfrac{\pi}{3}$ et $-\dfrac{\pi}{4} < 4\alpha - \dfrac{\pi}{4} < \dfrac{\pi}{12}$.

6. $4\alpha - \dfrac{\pi}{4}$ et $\beta$ sont dans $\left]-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right[$ et ont la même tangente $\dfrac{1}{239}$. La tangente est strictement croissante sur cet intervalle, donc $4\alpha - \dfrac{\pi}{4} = \beta$ :

   $$\boxed{\dfrac{\pi}{4} = 4\alpha - \beta}$$

:::intuition
On ajoute des angles en multipliant leurs « pentes » par la formule d'addition. Le nombre $239$ sort tout seul du calcul.
:::

:::trap
$\tan x = \tan y$ ne donne $x = y$ que si $x$ et $y$ sont dans un même intervalle où $\tan$ est strictement monotone : c'est le rôle de la question 5.
:::

:::remark[La formule de Machin]
En 1706, John Machin a utilisé cette égalité pour calculer $100$ décimales de $\pi$. La partie A, au collège : [exercice n°502](/college/9eme/%D8%A7%D9%84%D8%B9%D9%84%D8%A7%D9%82%D8%A7%D8%AA-%D8%A7%D9%84%D9%82%D9%8A%D8%A7%D8%B3%D9%8A%D8%A9-%D9%81%D9%8A-%D8%A7%D9%84%D9%85%D8%AB%D9%84%D8%AB-%D8%A7%D9%84%D9%82%D8%A7%D8%A6%D9%85#ex-0000502) ; avec les nombres complexes : [exercice n°504](/lycee/4eme/mathematiques/nombres-complexes#ex-0000504).
:::
