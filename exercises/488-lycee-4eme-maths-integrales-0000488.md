---
uid: "0000488"
school: "lycee"
level: "4eme"
section: "Mathématiques"
chapter: "Intégrales"
source: "Axiomaths"
title: "Encadrer π² avec l'inégalité de Wirtinger"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["integrales", "inegalite", "cauchy-schwarz", "encadrement", "second-degre"]
provenance: "adapted"
adapted_from: "inégalité de Wirtinger (vue sur Instagram, @xyzmath21), problème construit par Axiomaths avec les outils du programme"
idea: "inegalite-de-wirtinger"
dressing: "encadrement de π² par fonctions tests et Cauchy–Schwarz démontrée"
rung: 5
---

### Partie A : l'inégalité de Cauchy–Schwarz

Soient $a < b$ deux réels et $u$, $v$ deux fonctions continues sur $[a, b]$.

1. Montrer que, pour tout réel $\lambda$ :

   $$P(\lambda) = \lambda^2 \int_a^b v^2 + 2\lambda \int_a^b uv + \int_a^b u^2 \geq 0$$

2. En distinguant les cas $\displaystyle\int_a^b v^2 > 0$ et $\displaystyle\int_a^b v^2 = 0$, montrer que :

   $$\left(\int_a^b u(x)v(x)\, dx\right)^2 \leq \int_a^b u(x)^2\, dx \times \int_a^b v(x)^2\, dx \qquad (CS)$$

Dans la suite, $g$ désigne une fonction **dérivable sur $[0, 1]$, de dérivée $g'$ continue sur $[0, 1]$**, telle que $g(0) = g(1) = 0$.

### Partie B : une première inégalité

3. Soit $x \in\, ]0, 1]$. Justifier que $g(x) = \displaystyle\int_0^x g'(t)\, dt$ et, en appliquant $(CS)$ sur $[0, x]$, montrer que $g(x)^2 \leq x \displaystyle\int_0^x g'(t)^2\, dt$.

4. En déduire que, pour $x \in \left[0, \dfrac12\right]$, $g(x)^2 \leq x \displaystyle\int_0^{1/2} g'(t)^2\, dt$, puis que $\displaystyle\int_0^{1/2} g^2 \leq \dfrac18 \int_0^{1/2} g'^2$.

5. Montrer de même, en écrivant $g(x) = -\displaystyle\int_x^1 g'(t)\, dt$, que $\displaystyle\int_{1/2}^{1} g^2 \leq \dfrac18 \int_{1/2}^{1} g'^2$.

6. Conclure que :

   $$\int_0^1 g(x)^2\, dx \leq \dfrac18 \int_0^1 g'(x)^2\, dx \qquad (K)$$

### Partie C : la constante $\dfrac{1}{\pi^2}$

On admet le résultat de l'[exercice n°487](/lycee/4eme/mathematiques/integrales#ex-0000487) : si $f$ est dérivable sur $[0, \pi]$, de dérivée continue, et $f(0) = f(\pi) = 0$, alors $\displaystyle\int_0^{\pi} f^2 \leq \int_0^{\pi} f'^2$ $(W)$.

7. Soit $f$ définie sur $[0, \pi]$ par $f(x) = g\left(\dfrac{x}{\pi}\right)$.

   a. Soit $G$ une primitive de $g^2$ sur $[0, 1]$. Montrer que $x \mapsto \pi\,G\left(\dfrac{x}{\pi}\right)$ est une primitive de $f^2$, et en déduire que $\displaystyle\int_0^{\pi} f^2 = \pi \int_0^1 g^2$.

   b. Montrer de même que $\displaystyle\int_0^{\pi} f'^2 = \dfrac{1}{\pi}\int_0^1 g'^2$.

   c. En déduire que :

   $$\int_0^1 g(x)^2\, dx \leq \dfrac{1}{\pi^2}\int_0^1 g'(x)^2\, dx \qquad (W_1)$$

### Partie D : encadrer $\pi^2$

8.
   a. Calculer $\displaystyle\int_0^1 \sin^2(\pi x)\, dx$ et $\displaystyle\int_0^1 \pi^2\cos^2(\pi x)\, dx$.

   b. En appliquant $(K)$ à $g(x) = \sin(\pi x)$, montrer que $\pi^2 \geq 8$.

9.
   a. En appliquant $(W_1)$ à $g_1(x) = x(1-x)$, montrer que $\pi^2 \leq 10$.

   b. On pose $g_2(x) = x(1-x) + x^2(1-x)^2$. On admet que $\displaystyle\int_0^1 g_2^2 = \dfrac{31}{630}$ et $\displaystyle\int_0^1 g_2'^2 = \dfrac{17}{35}$. En déduire que $\pi^2 \leq \dfrac{306}{31}$.

   c. Donner un encadrement de $\pi$ d'amplitude inférieure à $0{,}32$, puis comparer la borne supérieure avec $\pi \approx 3{,}14159$.

---
## Solution

:::property[Trinôme de signe constant]
Si $A > 0$, le trinôme $A\lambda^2 + 2B\lambda + C$ est positif pour tout réel $\lambda$ si et seulement si son discriminant réduit vérifie $\boxed{B^2 - AC \leq 0}$.
:::

:::property[Primitive d'une fonction composée]
Si $G$ est une primitive de $h$, alors $x \mapsto \dfrac{1}{k}\,G(kx)$ est une primitive de $x \mapsto h(kx)$ ($k \neq 0$).
:::

### Partie A

1. Pour tout $\lambda$, $(u + \lambda v)^2 \geq 0$ sur $[a, b]$, donc son intégrale est positive (avec $a < b$). En développant et par linéarité :

   $$\displaystyle \int_a^b (u + \lambda v)^2 = \int_a^b u^2 + 2\lambda\int_a^b uv + \lambda^2\int_a^b v^2 = P(\lambda) \geq 0$$

2. **Si $\displaystyle\int_a^b v^2 > 0$** : $P$ est un trinôme positif pour tout $\lambda$. D'après le rappel, $\left(\displaystyle\int_a^b uv\right)^2 - \displaystyle\int_a^b v^2 \int_a^b u^2 \leq 0$, ce qui est $(CS)$.

   **Si $\displaystyle\int_a^b v^2 = 0$** : $P(\lambda) = 2\lambda\displaystyle\int_a^b uv + \int_a^b u^2$ est une fonction affine positive sur tout $\mathbb{R}$. Son coefficient directeur est donc nul (sinon elle prendrait des valeurs négatives) : $\displaystyle\int_a^b uv = 0$, et $(CS)$ s'écrit $0 \leq 0$.

### Partie B

3. $g'$ est continue et $g$ est une primitive de $g'$ : $\displaystyle\int_0^x g'(t)\, dt = g(x) - g(0) = g(x)$.

   On applique $(CS)$ sur $[0, x]$ avec $u = 1$ et $v = g'$ :

   $$\displaystyle g(x)^2 = \left(\int_0^x 1 \times g'(t)\, dt\right)^2 \leq \int_0^x 1^2\, dt \times \int_0^x g'(t)^2\, dt = x\int_0^x g'(t)^2\, dt$$

4. Pour $x \in \left]0, \dfrac12\right]$, $\displaystyle\int_0^x g'^2 \leq \int_0^{1/2} g'^2$ (on intègre une fonction positive sur un intervalle plus grand), donc $g(x)^2 \leq x\displaystyle\int_0^{1/2} g'^2$ ; c'est vrai aussi pour $x = 0$.

   On intègre de $0$ à $\dfrac12$ :

   $$\displaystyle \int_0^{1/2} g^2 \leq \left(\int_0^{1/2} x\, dx\right)\int_0^{1/2} g'^2 = \dfrac18\int_0^{1/2} g'^2$$

5. $g(1) = 0$ donne $g(x) = -\displaystyle\int_x^1 g'(t)\, dt$. $(CS)$ sur $[x, 1]$ : $g(x)^2 \leq (1 - x)\displaystyle\int_x^1 g'^2 \leq (1 - x)\int_{1/2}^1 g'^2$ pour $x \in \left[\dfrac12, 1\right]$. Comme $\displaystyle\int_{1/2}^1 (1 - x)\, dx = \dfrac18$ :

   $$\displaystyle \int_{1/2}^1 g^2 \leq \dfrac18\int_{1/2}^1 g'^2$$

6. On additionne les inégalités des questions 4 et 5 (relation de Chasles) : $\displaystyle\int_0^1 g^2 \leq \dfrac18\int_0^1 g'^2$.

### Partie C

7.
   a. $f^2(x) = g^2\left(\dfrac{x}{\pi}\right)$. D'après le rappel avec $k = \dfrac{1}{\pi}$, $x \mapsto \pi\,G\left(\dfrac{x}{\pi}\right)$ est une primitive de $f^2$ :

      $$\displaystyle \int_0^{\pi} f^2 = \pi\,G(1) - \pi\,G(0) = \pi\int_0^1 g^2$$

   b. $f'(x) = \dfrac{1}{\pi}\,g'\left(\dfrac{x}{\pi}\right)$, donc $f'^2(x) = \dfrac{1}{\pi^2}\,g'^2\left(\dfrac{x}{\pi}\right)$. Le même calcul donne :

      $$\displaystyle \int_0^{\pi} f'^2 = \dfrac{1}{\pi^2} \times \pi\int_0^1 g'^2 = \dfrac{1}{\pi}\int_0^1 g'^2$$

   c. $f$ est dérivable sur $[0, \pi]$, de dérivée continue, et $f(0) = g(0) = 0$, $f(\pi) = g(1) = 0$. D'après $(W)$ : $\pi\displaystyle\int_0^1 g^2 \leq \dfrac{1}{\pi}\int_0^1 g'^2$, d'où $(W_1)$ en divisant par $\pi$.

### Partie D

8.
   a. $\sin^2(\pi x) = \dfrac{1 - \cos(2\pi x)}{2}$, donc $\displaystyle\int_0^1 \sin^2(\pi x)\, dx = \dfrac12$. De même $\displaystyle\int_0^1 \pi^2\cos^2(\pi x)\, dx = \dfrac{\pi^2}{2}$.

   b. $g(x) = \sin(\pi x)$ vérifie les hypothèses, avec $g'(x) = \pi\cos(\pi x)$. $(K)$ donne $\dfrac12 \leq \dfrac18 \times \dfrac{\pi^2}{2}$, soit $\boxed{\pi^2 \geq 8}$.

9.
   a. $g_1(x) = x - x^2$, $g_1'(x) = 1 - 2x$ :

      $$\displaystyle \int_0^1 (x - x^2)^2\, dx = \dfrac13 - \dfrac12 + \dfrac15 = \dfrac{1}{30} \qquad \int_0^1 (1 - 2x)^2\, dx = 1 - 2 + \dfrac43 = \dfrac13$$

      $(W_1)$ donne $\dfrac{1}{30} \leq \dfrac{1}{3\pi^2}$, soit $\boxed{\pi^2 \leq 10}$.

   b. $(W_1)$ donne $\dfrac{31}{630} \leq \dfrac{1}{\pi^2} \times \dfrac{17}{35}$, soit $\pi^2 \leq \dfrac{17}{35} \times \dfrac{630}{31} = \dfrac{17 \times 18}{31} = \dfrac{306}{31}$.

   c. $8 \leq \pi^2 \leq \dfrac{306}{31}$, donc $2\sqrt2 \leq \pi \leq \sqrt{\dfrac{306}{31}}$, soit $2{,}828 \leq \pi \leq 3{,}1419$ (arrondis par défaut puis par excès). L'amplitude vaut environ $0{,}314 < 0{,}32$.

      La borne supérieure $3{,}1419$ ne dépasse $\pi \approx 3{,}14159$ que d'environ $0{,}0002$ : la fonction $g_2$ « ressemble » beaucoup à $\sin(\pi x)$.

:::intuition
Toute fonction test donne une **borne supérieure** de $\pi^2$, d'autant meilleure qu'elle ressemble à $\sin(\pi x)$, qui réalise l'égalité dans $(W_1)$. La constante $\dfrac18$ de $(K)$, elle, n'est pas la meilleure : elle donne seulement $\pi^2 \geq 8$.
:::

:::trap
Au 2., oublier le cas $\displaystyle\int_a^b v^2 = 0$ : le « discriminant » n'a de sens que pour un vrai trinôme du second degré.
:::

:::remark[Pour aller plus loin]
La version périodique de l'inégalité est dans l'[exercice n°489](/lycee/4eme/mathematiques/integrales#ex-0000489).
:::
