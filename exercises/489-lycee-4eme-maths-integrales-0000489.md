---
uid: "0000489"
school: "lycee"
level: "4eme"
section: "Mathématiques"
chapter: "Intégrales"
source: "Axiomaths"
title: "Inégalité de Wirtinger pour une fonction périodique"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["integrales", "inegalite", "fonction-periodique", "valeurs-intermediaires", "valeur-moyenne"]
provenance: "adapted"
adapted_from: "inégalité de Wirtinger (vue sur Instagram, @xyzmath21), problème construit par Axiomaths avec les outils du programme"
idea: "inegalite-de-wirtinger"
dressing: "version périodique par un zéro de f − c"
rung: 5
---

Soit $L > 0$ et $f$ une fonction **dérivable sur $\mathbb{R}$, de dérivée $f'$ continue sur $\mathbb{R}$**, périodique de période $L$. On note $c = \dfrac{1}{L}\displaystyle\int_0^L f(x)\, dx$ sa **valeur moyenne** sur une période.

On admet le résultat de l'[exercice n°487](/lycee/4eme/mathematiques/integrales#ex-0000487) : si $h$ est dérivable sur $[0, \pi]$, de dérivée continue, et $h(0) = h(\pi) = 0$, alors

$$\int_0^{\pi} h(t)^2\, dt \leq \int_0^{\pi} h'(t)^2\, dt \qquad (W)$$

### Partie A : intégrale sur une période

1. Soit $k$ une fonction continue sur $\mathbb{R}$, périodique de période $L$, et $K$ une primitive de $k$. Pour $a \in \mathbb{R}$, on pose $\varphi(a) = \displaystyle\int_a^{a+L} k(x)\, dx$.

   a. Exprimer $\varphi(a)$ à l'aide de $K$, puis montrer que $\varphi$ est dérivable et que $\varphi'(a) = 0$.

   b. En déduire que, pour tout réel $a$, $\displaystyle\int_a^{a+L} k(x)\, dx = \int_0^L k(x)\, dx$.

### Partie B : un point où $f$ vaut sa moyenne

2.
   a. Justifier que $f$ admet sur $[0, L]$ un minimum $m$ et un maximum $M$, puis montrer que $m \leq c \leq M$.

   b. En déduire qu'il existe $x_0 \in [0, L]$ tel que $f(x_0) = c$. Que vaut $f(x_0 + L)$ ?

### Partie C : l'inégalité

Pour $t \in [0, \pi]$, on pose $h(t) = f\left(x_0 + \dfrac{L}{\pi}\,t\right) - c$.

3. Montrer que $h$ est dérivable sur $[0, \pi]$, de dérivée continue, que $h(0) = h(\pi) = 0$, et que $h'(t) = \dfrac{L}{\pi}\,f'\left(x_0 + \dfrac{L}{\pi}\,t\right)$.

4. À l'aide de primitives, montrer que :

   $$\int_0^{\pi} h(t)^2\, dt = \dfrac{\pi}{L}\int_{x_0}^{x_0 + L} \big(f(x) - c\big)^2\, dx \qquad \text{et} \qquad \int_0^{\pi} h'(t)^2\, dt = \dfrac{L}{\pi}\int_{x_0}^{x_0 + L} f'(x)^2\, dx$$

5. En déduire que :

   $$\int_0^L \big(f(x) - c\big)^2\, dx \leq \left(\dfrac{L}{\pi}\right)^2 \int_0^L f'(x)^2\, dx$$

### Partie D : la constante est-elle la meilleure ?

6. On prend $f(x) = \sin\left(\dfrac{2\pi x}{L}\right)$.

   a. Calculer $c$, $\displaystyle\int_0^L f^2$ et $\displaystyle\int_0^L f'^2$.

   b. Vérifier l'inégalité de la question 5, puis montrer que pour cette fonction on a même $\displaystyle\int_0^L (f - c)^2 = \left(\dfrac{L}{2\pi}\right)^2\int_0^L f'^2$.

---
## Solution

:::property[Primitives et valeurs intermédiaires]
- Si $K$ est une primitive de $k$ continue, alors $\displaystyle\int_a^b k = K(b) - K(a)$, et $x \mapsto \dfrac{1}{\alpha}K(\alpha x + \beta)$ est une primitive de $x \mapsto k(\alpha x + \beta)$ ($\alpha \neq 0$).
- Une fonction continue sur un segment $[a, b]$ y admet un minimum et un maximum, et prend toutes les valeurs comprises entre eux (théorème des valeurs intermédiaires).
:::

### Partie A

1.
   a. $\varphi(a) = K(a + L) - K(a)$. $K$ est dérivable sur $\mathbb{R}$, donc $\varphi$ aussi, et :

      $$\displaystyle \varphi'(a) = k(a + L) - k(a) = 0$$

      car $k$ est périodique de période $L$.

   b. $\varphi$ a une dérivée nulle sur l'intervalle $\mathbb{R}$ : elle est constante, égale à $\varphi(0) = \displaystyle\int_0^L k$.

### Partie B

2.
   a. $f$ est continue sur le segment $[0, L]$ : elle y admet un minimum $m$ et un maximum $M$. On intègre $m \leq f(x) \leq M$ sur $[0, L]$ :

      $$\displaystyle mL \leq \int_0^L f \leq ML \implies m \leq c \leq M$$

   b. $f$ est continue sur $[0, L]$ et $c$ est compris entre son minimum et son maximum : d'après le théorème des valeurs intermédiaires, il existe $x_0 \in [0, L]$ tel que $f(x_0) = c$.

      Par périodicité, $f(x_0 + L) = f(x_0) = c$.

### Partie C

3. $h$ est la composée de $t \mapsto x_0 + \dfrac{L}{\pi}t$ et de $f$, toutes deux dérivables : $h$ est dérivable et $h'(t) = \dfrac{L}{\pi}\,f'\left(x_0 + \dfrac{L}{\pi}t\right)$, qui est continue.

   $h(0) = f(x_0) - c = 0$ et $h(\pi) = f(x_0 + L) - c = 0$ (question 2.b).

4. Soit $F$ une primitive de $(f - c)^2$. D'après le rappel (avec $\alpha = \dfrac{L}{\pi}$), $t \mapsto \dfrac{\pi}{L}\,F\left(x_0 + \dfrac{L}{\pi}t\right)$ est une primitive de $h^2$ :

   $$\displaystyle \int_0^{\pi} h^2 = \dfrac{\pi}{L}\Big(F(x_0 + L) - F(x_0)\Big) = \dfrac{\pi}{L}\int_{x_0}^{x_0 + L} (f - c)^2$$

   De même, $h'^2(t) = \dfrac{L^2}{\pi^2}\,f'^2\left(x_0 + \dfrac{L}{\pi}t\right)$, donc :

   $$\displaystyle \int_0^{\pi} h'^2 = \dfrac{L^2}{\pi^2} \times \dfrac{\pi}{L}\int_{x_0}^{x_0 + L} f'^2 = \dfrac{L}{\pi}\int_{x_0}^{x_0 + L} f'^2$$

5. D'après $(W)$ appliqué à $h$ et la question 4 :

   $$\displaystyle \dfrac{\pi}{L}\int_{x_0}^{x_0 + L} (f - c)^2 \leq \dfrac{L}{\pi}\int_{x_0}^{x_0 + L} f'^2 \implies \int_{x_0}^{x_0 + L} (f - c)^2 \leq \left(\dfrac{L}{\pi}\right)^2\int_{x_0}^{x_0 + L} f'^2$$

   Les fonctions $(f - c)^2$ et $f'^2$ sont continues et périodiques de période $L$ : d'après la partie A, on peut remplacer $\displaystyle\int_{x_0}^{x_0 + L}$ par $\displaystyle\int_0^L$ :

   $$\boxed{\int_0^L (f - c)^2 \leq \left(\dfrac{L}{\pi}\right)^2\int_0^L f'^2}$$

### Partie D

6.
   a. $\displaystyle\int_0^L \sin\left(\dfrac{2\pi x}{L}\right) dx = \left[-\dfrac{L}{2\pi}\cos\left(\dfrac{2\pi x}{L}\right)\right]_0^L = 0$, donc $c = 0$.

      Avec $\sin^2 u = \dfrac{1 - \cos 2u}{2}$ : $\displaystyle\int_0^L f^2 = \dfrac{L}{2}$.

      $f'(x) = \dfrac{2\pi}{L}\cos\left(\dfrac{2\pi x}{L}\right)$ et $\displaystyle\int_0^L \cos^2\left(\dfrac{2\pi x}{L}\right) dx = \dfrac{L}{2}$, donc $\displaystyle\int_0^L f'^2 = \dfrac{4\pi^2}{L^2} \times \dfrac{L}{2} = \dfrac{2\pi^2}{L}$.

   b. $\left(\dfrac{L}{\pi}\right)^2 \times \dfrac{2\pi^2}{L} = 2L \geq \dfrac{L}{2}$ : l'inégalité est vérifiée.

      Et $\left(\dfrac{L}{2\pi}\right)^2 \times \dfrac{2\pi^2}{L} = \dfrac{L}{2} = \displaystyle\int_0^L (f - c)^2$ : pour cette fonction, la constante $\left(\dfrac{L}{2\pi}\right)^2$, **quatre fois plus petite**, donne déjà l'égalité.

:::intuition
La périodicité fournit un point $x_0$ où $f$ vaut sa moyenne, et donc **deux** zéros de $f - c$ séparés d'une période : on se ramène au cas de l'[exercice n°487](/lycee/4eme/mathematiques/integrales#ex-0000487), où la fonction s'annule aux deux bouts.
:::

:::trap
Appliquer $(W)$ directement sur $[0, L]$ : rien ne dit que $f - c$ s'annule en $0$. Il faut d'abord trouver $x_0$, puis utiliser l'invariance de l'intégrale sur une période.
:::

:::remark[Pour aller plus loin (hors programme)]
La meilleure constante est $\left(\dfrac{L}{2\pi}\right)^2$ : c'est l'**inégalité de Wirtinger** proprement dite, qui se démontre avec les séries de Fourier. On l'a vue réalisée à la question 6. Notre méthode perd un facteur $4$, car elle n'utilise qu'**un** zéro de $f - c$ sur une période, alors qu'il y en a toujours au moins deux. L'encadrement de $\pi^2$ de l'[exercice n°488](/lycee/4eme/mathematiques/integrales#ex-0000488) utilise la même inégalité.
:::
