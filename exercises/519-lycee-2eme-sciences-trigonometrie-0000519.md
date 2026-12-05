---
uid: "0000519"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Trigonométrie"
source: "Axiomaths"
title: "Défi : l'inégalité de Finsler–Hadwiger"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["trigonometrie", "al-kashi", "formule-de-heron", "inegalites", "defi"]
provenance: "adapted"
adapted_from: "inégalité de Finsler–Hadwiger (vu sur Instagram @xyzmath21) ; énoncé et solution Axiomaths"
idea: "finsler-hadwiger"
dressing: "défi guidé, formule de Héron"
rung: 3
defi: true
---

Soit $ABC$ un triangle de côtés $a = BC$, $b = CA$, $c = AB$ et d'aire $S$. On veut démontrer l'**inégalité de Finsler–Hadwiger** :

$$a^2 + b^2 + c^2 \geq 4\sqrt{3}\,S + (a - b)^2 + (b - c)^2 + (c - a)^2$$

### Partie A : la formule de Héron

1. À l'aide de la formule d'El-Kashi et de $S = \dfrac{1}{2}\,bc \sin\widehat{A}$, montrer que $16S^2 = 4b^2c^2 - \left(b^2 + c^2 - a^2\right)^2$.

2. En factorisant deux fois une différence de deux carrés, en déduire :

   $$16S^2 = (a + b + c)(-a + b + c)(a - b + c)(a + b - c)$$

### Partie B : changement d'inconnues

3. On pose $x = \dfrac{-a + b + c}{2}$, $y = \dfrac{a - b + c}{2}$, $z = \dfrac{a + b - c}{2}$.

   a. Justifier que $x$, $y$, $z$ sont strictement positifs, et que $a = y + z$, $b = z + x$, $c = x + y$.

   b. Montrer que $S^2 = xyz\,(x + y + z)$.

4. Montrer que $a^2 + b^2 + c^2 - \left[(a - b)^2 + (b - c)^2 + (c - a)^2\right] = 4\,(xy + yz + zx)$.

### Partie C : conclusion

5. Montrer que, pour tous réels $u$, $v$, $w$ : $(u + v + w)^2 - 3\,(uv + vw + wu) = \dfrac{1}{2}\left[(u - v)^2 + (v - w)^2 + (w - u)^2\right]$.

6. En appliquant 5 à $u = xy$, $v = yz$, $w = zx$, montrer que $(xy + yz + zx)^2 \geq 3S^2$.

7. Conclure. Quand y a-t-il égalité ?

8. En déduire l'**inégalité de Weitzenböck** : $a^2 + b^2 + c^2 \geq 4\sqrt{3}\,S$.

---
## Solution

:::property[El-Kashi et aire]
$$\boxed{a^2 = b^2 + c^2 - 2bc \cos\widehat{A}} \qquad S = \dfrac{1}{2}\,bc \sin\widehat{A}$$
:::

### Partie A

1. $2bc \cos\widehat{A} = b^2 + c^2 - a^2$ et $4S = 2bc \sin\widehat{A}$. Avec $\cos^2 + \sin^2 = 1$ :

   $$\displaystyle 16S^2 + \left(b^2 + c^2 - a^2\right)^2 = 4b^2c^2\left(\sin^2\widehat{A} + \cos^2\widehat{A}\right) = 4b^2c^2$$

2. $4b^2c^2 - \left(b^2 + c^2 - a^2\right)^2 = \left(2bc - b^2 - c^2 + a^2\right)\left(2bc + b^2 + c^2 - a^2\right) = \left(a^2 - (b - c)^2\right)\left((b + c)^2 - a^2\right)$.

   Chaque facteur est encore une différence de carrés :

   $$\displaystyle 16S^2 = (a - b + c)(a + b - c)(b + c - a)(b + c + a)$$

### Partie B

3.
   a. Par l'inégalité triangulaire, $b + c > a$, donc $x > 0$ ; de même $y > 0$ et $z > 0$.

   $y + z = \dfrac{(a - b + c) + (a + b - c)}{2} = a$ ; de même $z + x = b$ et $x + y = c$.

   b. $a + b + c = 2(x + y + z)$, $-a + b + c = 2x$, $a - b + c = 2y$, $a + b - c = 2z$.

   $16S^2 = 2(x + y + z) \times 2x \times 2y \times 2z$, donc $S^2 = xyz\,(x + y + z)$.

4. Le membre de gauche vaut $2(ab + bc + ca) - (a^2 + b^2 + c^2)$. On remplace :

   $2\left[(y+z)(z+x) + (z+x)(x+y) + (x+y)(y+z)\right] = 2\left(x^2 + y^2 + z^2\right) + 6(xy + yz + zx)$

   $a^2 + b^2 + c^2 = 2\left(x^2 + y^2 + z^2\right) + 2(xy + yz + zx)$

   La différence vaut $4(xy + yz + zx)$.

### Partie C

5. $(u + v + w)^2 - 3(uv + vw + wu) = u^2 + v^2 + w^2 - uv - vw - wu$, et en développant les trois carrés, $\dfrac{1}{2}\left[(u - v)^2 + (v - w)^2 + (w - u)^2\right]$ vaut la même chose.

6. Une somme de carrés est positive : $(u + v + w)^2 \geq 3(uv + vw + wu)$. Avec $u = xy$, $v = yz$, $w = zx$ :

   $$\displaystyle uv + vw + wu = xy^2z + yz^2x + zx^2y = xyz\,(x + y + z) = S^2$$

   Donc $(xy + yz + zx)^2 \geq 3S^2$, et (nombres positifs) $xy + yz + zx \geq \sqrt{3}\,S$.

7. Avec la question 4 :

   $$\displaystyle a^2 + b^2 + c^2 - \left[(a - b)^2 + (b - c)^2 + (c - a)^2\right] = 4(xy + yz + zx) \geq 4\sqrt{3}\,S$$

   C'est l'inégalité cherchée. Égalité si et seulement si $xy = yz = zx$, c'est-à-dire $x = y = z$, soit $a = b = c$ : le triangle est **équilatéral**.

8. Les trois carrés $(a - b)^2$, … sont positifs : $a^2 + b^2 + c^2 \geq 4\sqrt{3}\,S$.

:::intuition
Les nombres $x$, $y$, $z$ sont les longueurs des tangentes au cercle inscrit menées depuis les sommets : avec eux, les contraintes du triangle disparaissent ($x$, $y$, $z$ positifs quelconques) et tout devient de l'algèbre.
:::

:::trap
Passer de $(xy + yz + zx)^2 \geq 3S^2$ à $xy + yz + zx \geq \sqrt{3}\,S$ demande que les deux membres soient positifs.
:::

:::remark[Pour aller plus loin]
Paul Finsler et Hugo Hadwiger ont publié cette inégalité en 1937 ; elle renforce celle de Roland Weitzenböck (1919), posée aussi aux Olympiades internationales de 1961. Autre méthode : elle équivaut à $\tan\dfrac{\widehat{A}}{2} + \tan\dfrac{\widehat{B}}{2} + \tan\dfrac{\widehat{C}}{2} \geq \sqrt{3}$, qui découle de la convexité de $\tan$ sur $\left]0, \dfrac{\pi}{2}\right[$.
:::
