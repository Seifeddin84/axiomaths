---
uid: "0000505"
school: "lycee"
level: "4eme"
section: "Mathématiques"
chapter: "Fonctions Réciproques"
source: "Axiomaths"
title: "La fonction Arctan et la formule de Machin"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["fonctions-reciproques", "arctan", "derivabilite", "machin"]
provenance: "adapted"
adapted_from: "arctan 1 + arctan 2 + arctan 3 = π et formule de Machin (vu sur Instagram @xyzmath21) ; énoncé et solution Axiomaths"
idea: "arctan-somme"
dressing: "dérivée nulle, fonction réciproque"
rung: 5
---

La restriction de la fonction $\tan$ à $\left]-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right[$ est une bijection sur $\mathbb{R}$. On note $\varphi$ sa fonction réciproque : pour tout réel $x$, $\varphi(x)$ est l'unique réel de $\left]-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right[$ dont la tangente vaut $x$ (on note aussi $\varphi = \arctan$).

### Partie A : dérivée

1. Montrer que $\varphi$ est dérivable sur $\mathbb{R}$ et que $\varphi'(x) = \dfrac{1}{1 + x^2}$.

### Partie B : trois identités

2. Soit $f(x) = \varphi(x) + \varphi\left(\dfrac{1 - x}{1 + x}\right)$ pour $x \in \left]-1, +\infty\right[$.

   a. Montrer que $f$ est dérivable et que $f'(x) = 0$.

   b. En déduire que $f(x) = \dfrac{\pi}{4}$ pour tout $x > -1$. Vérifier par la limite en $+\infty$.

3. Soit $g(x) = \varphi(x) + \varphi\left(\dfrac{1}{x}\right)$ pour $x > 0$. Montrer que $g(x) = \dfrac{\pi}{2}$.

4. Soit $h(x) = 2\varphi(x) - \varphi\left(\dfrac{2x}{1 - x^2}\right)$ pour $x \in \left]-1, 1\right[$. Montrer que $h(x) = 0$.

### Partie C : applications

5. Montrer que $\varphi\left(\dfrac{1}{2}\right) + \varphi\left(\dfrac{1}{3}\right) = \dfrac{\pi}{4}$.

6.
   a. Montrer que $4\varphi\left(\dfrac{1}{5}\right) = \varphi\left(\dfrac{120}{119}\right)$.

   b. Montrer que $\varphi\left(\dfrac{1}{239}\right) + \varphi\left(\dfrac{119}{120}\right) = \dfrac{\pi}{4}$.

   c. En déduire la formule de Machin : $\dfrac{\pi}{4} = 4\varphi\left(\dfrac{1}{5}\right) - \varphi\left(\dfrac{1}{239}\right)$.

---
## Solution

:::property[Dérivée d'une fonction réciproque]
Si $u$ est dérivable et strictement monotone sur $I$, et si $u'(y) \neq 0$, alors $u^{-1}$ est dérivable en $x = u(y)$ et :

$$\boxed{\left(u^{-1}\right)'(x) = \dfrac{1}{u'\!\left(u^{-1}(x)\right)}}$$

Une fonction dérivable de dérivée nulle sur un **intervalle** y est constante.
:::

### Partie A

1. $\tan$ est dérivable sur $\left]-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right[$ de dérivée $1 + \tan^2 y > 0$. D'après le rappel, avec $y = \varphi(x)$ et $\tan y = x$ :

   $$\displaystyle \varphi'(x) = \dfrac{1}{1 + \tan^2 y} = \dfrac{1}{1 + x^2}$$

### Partie B

2.
   a. Posons $u(x) = \dfrac{1 - x}{1 + x}$, dérivable sur $\left]-1, +\infty\right[$, avec $u'(x) = \dfrac{-(1 + x) - (1 - x)}{(1 + x)^2} = \dfrac{-2}{(1 + x)^2}$.

   $$\displaystyle 1 + u(x)^2 = \dfrac{(1 + x)^2 + (1 - x)^2}{(1 + x)^2} = \dfrac{2(1 + x^2)}{(1 + x)^2}$$

   Donc $\left(\varphi \circ u\right)'(x) = \dfrac{u'(x)}{1 + u(x)^2} = \dfrac{-2}{(1 + x)^2} \times \dfrac{(1 + x)^2}{2(1 + x^2)} = -\dfrac{1}{1 + x^2}$.

   $f'(x) = \dfrac{1}{1 + x^2} - \dfrac{1}{1 + x^2} = 0$.

   b. $\left]-1, +\infty\right[$ est un intervalle : $f$ est constante, égale à $f(0) = \varphi(0) + \varphi(1) = 0 + \dfrac{\pi}{4}$.

   *Contrôle* : quand $x \to +\infty$, $\varphi(x) \to \dfrac{\pi}{2}$ et $u(x) \to -1$, donc $f(x) \to \dfrac{\pi}{2} - \dfrac{\pi}{4} = \dfrac{\pi}{4}$.

3. $g'(x) = \dfrac{1}{1 + x^2} + \dfrac{-\frac{1}{x^2}}{1 + \frac{1}{x^2}} = \dfrac{1}{1 + x^2} - \dfrac{1}{x^2 + 1} = 0$ sur l'intervalle $\left]0, +\infty\right[$, donc $g(x) = g(1) = 2\varphi(1) = \dfrac{\pi}{2}$.

4. Posons $v(x) = \dfrac{2x}{1 - x^2}$ : $v'(x) = \dfrac{2(1 - x^2) + 4x^2}{(1 - x^2)^2} = \dfrac{2(1 + x^2)}{(1 - x^2)^2}$ et $1 + v(x)^2 = \dfrac{(1 - x^2)^2 + 4x^2}{(1 - x^2)^2} = \dfrac{(1 + x^2)^2}{(1 - x^2)^2}$.

   Donc $\dfrac{v'(x)}{1 + v(x)^2} = \dfrac{2}{1 + x^2}$ et $h'(x) = \dfrac{2}{1 + x^2} - \dfrac{2}{1 + x^2} = 0$ : $h(x) = h(0) = 0$.

### Partie C

5. $f\left(\dfrac{1}{2}\right) = \dfrac{\pi}{4}$ et $u\left(\dfrac{1}{2}\right) = \dfrac{1/2}{3/2} = \dfrac{1}{3}$.

6.
   a. $h\left(\dfrac{1}{5}\right) = 0$ avec $v\left(\dfrac{1}{5}\right) = \dfrac{2/5}{24/25} = \dfrac{5}{12}$ : $2\varphi\left(\dfrac{1}{5}\right) = \varphi\left(\dfrac{5}{12}\right)$.

   $h\left(\dfrac{5}{12}\right) = 0$ avec $v\left(\dfrac{5}{12}\right) = \dfrac{5/6}{119/144} = \dfrac{120}{119}$ : $2\varphi\left(\dfrac{5}{12}\right) = \varphi\left(\dfrac{120}{119}\right)$.

   Donc $4\varphi\left(\dfrac{1}{5}\right) = \varphi\left(\dfrac{120}{119}\right)$.

   b. $f\left(\dfrac{1}{239}\right) = \dfrac{\pi}{4}$ et $u\left(\dfrac{1}{239}\right) = \dfrac{238/239}{240/239} = \dfrac{119}{120}$.

   c. D'après la question 3 : $\varphi\left(\dfrac{120}{119}\right) = \dfrac{\pi}{2} - \varphi\left(\dfrac{119}{120}\right)$. Avec a et b :

   $$\displaystyle 4\varphi\left(\dfrac{1}{5}\right) = \dfrac{\pi}{2} - \left(\dfrac{\pi}{4} - \varphi\left(\dfrac{1}{239}\right)\right) = \dfrac{\pi}{4} + \varphi\left(\dfrac{1}{239}\right)$$

   $$\boxed{\dfrac{\pi}{4} = 4\arctan\dfrac{1}{5} - \arctan\dfrac{1}{239}}$$

:::intuition
Une fonction de dérivée nulle est constante : chaque identité entre arctangentes se démontre en dérivant, puis en calculant la constante en un point simple.
:::

:::trap
Dériver sans vérifier l'intervalle : sur $\left]-\infty, -1\right[$, la fonction $f$ vaut $-\dfrac{3\pi}{4}$, pas $\dfrac{\pi}{4}$.
:::

:::remark[Pour aller plus loin]
La même formule par la trigonométrie : [exercice n°503](/lycee/3eme/mathematiques/trigonometrie#ex-0000503) ; par les nombres complexes : [exercice n°504](/lycee/4eme/mathematiques/nombres-complexes#ex-0000504).
:::
