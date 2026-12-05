---
uid: "0000487"
school: "lycee"
level: "4eme"
section: "Mathématiques"
chapter: "Intégrales"
source: "Axiomaths"
title: "Inégalité de Wirtinger et intégrales de Wallis"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["integrales", "inegalite", "integration-par-parties", "wallis", "limites"]
recommended: true
provenance: "adapted"
adapted_from: "inégalité de Wirtinger (vue sur Instagram, @xyzmath21), problème construit par Axiomaths avec les outils du programme"
idea: "inegalite-de-wirtinger"
dressing: "inégalité de Wirtinger sur [0, π], appliquée aux intégrales de Wallis"
rung: 3
---

Dans tout le problème, $f$ désigne une fonction **dérivable sur $[0, \pi]$, de dérivée $f'$ continue sur $[0, \pi]$**, telle que $f(0) = f(\pi) = 0$.

### Partie A : deux limites

1. Montrer que $\lim\limits_{x \to 0^+} \dfrac{f(x)}{x} = f'(0)$ et que $\lim\limits_{x \to \pi^-} \dfrac{f(x)}{x - \pi} = f'(\pi)$.

2. En déduire que :

   $$\lim\limits_{x \to 0^+} f(x)^2\,\dfrac{\cos x}{\sin x} = 0 \qquad \text{et} \qquad \lim\limits_{x \to \pi^-} f(x)^2\,\dfrac{\cos x}{\sin x} = 0$$

### Partie B : l'inégalité de Wirtinger

Pour $x \in\, ]0, \pi[$, on pose $g(x) = f(x)^2\,\dfrac{\cos x}{\sin x}$.

3. Montrer que $g$ est dérivable sur $]0, \pi[$ et que $g'(x) = 2f(x)f'(x)\,\dfrac{\cos x}{\sin x} - \dfrac{f(x)^2}{\sin^2 x}$.

4. Montrer que, pour tout $x \in\, ]0, \pi[$ :

   $$f'(x)^2 - f(x)^2 - g'(x) = \left(f'(x) - f(x)\,\dfrac{\cos x}{\sin x}\right)^2$$

   En déduire que $f'(x)^2 - f(x)^2 \geq g'(x)$.

5. Soit $\varepsilon \in \left]0, \dfrac{\pi}{2}\right[$.

   a. Montrer que $\displaystyle\int_{\varepsilon}^{\pi - \varepsilon} \left(f'(x)^2 - f(x)^2\right) dx \geq g(\pi - \varepsilon) - g(\varepsilon)$.

   b. En faisant tendre $\varepsilon$ vers $0$, montrer que :

   $$\int_0^{\pi} f(x)^2\, dx \leq \int_0^{\pi} f'(x)^2\, dx \qquad (W)$$

6. Vérifier l'inégalité $(W)$ pour $f(x) = \sin x$, puis pour $f(x) = x(\pi - x)$. Quelle inégalité sur $\pi$ obtient-on dans le second cas ?

### Partie C : les intégrales de Wallis

Pour tout entier naturel $n$, on pose $W_n = \displaystyle\int_0^{\pi} \sin^n x\, dx$.

7.
   a. Calculer $W_0$, $W_1$ et $W_2$.

   b. À l'aide d'une intégration par parties, montrer que pour tout $n \geq 2$ : $W_n = \dfrac{n-1}{n}\,W_{n-2}$.

8. Soit $n \geq 1$ et $f_n(x) = \sin^n x$.

   a. Vérifier que $f_n$ vérifie les hypothèses du problème.

   b. Montrer que $\displaystyle\int_0^{\pi} f_n'(x)^2\, dx = n^2\left(W_{2n-2} - W_{2n}\right)$.

   c. En appliquant $(W)$ à $f_n$, montrer que $(1 + n^2)\,W_{2n} \leq n^2\,W_{2n-2}$.

9.
   a. À l'aide de la question 7.b, montrer que l'inégalité de 8.c équivaut à $-(n-1)^2 \leq 0$.

   b. Pour quelle valeur de $n$ a-t-on l'égalité ? Interpréter.

10. Pour aller jusqu'au bout de la suite $(W_n)$.

    a. Montrer que, pour tout $n \in \mathbb{N}$ : $(n+1)\,W_{n+1}\,W_n = 2\pi$.

    b. Montrer que la suite $(W_n)$ est décroissante.

    c. En déduire que, pour tout $n \geq 1$ : $\dfrac{2\pi n}{n+1} \leq n\,W_n^2 \leq 2\pi$, puis que $\lim\limits_{n \to +\infty} \sqrt{n}\,W_n = \sqrt{2\pi}$.

---
## Solution

:::property[Nombre dérivé, intégrale et ordre]
Si $f$ est dérivable en $a$ : $\boxed{\lim\limits_{x \to a} \dfrac{f(x) - f(a)}{x - a} = f'(a)}$.

Si $u \leq v$ sur $[a, b]$ (avec $a \leq b$), alors $\displaystyle\int_a^b u \leq \int_a^b v$. Si $h$ est continue sur $[a, b]$ et $H$ une primitive, $\displaystyle\int_a^b h = H(b) - H(a)$.
:::

### Partie A

1. $f$ est dérivable en $0$ et $f(0) = 0$ :

   $$\displaystyle \dfrac{f(x)}{x} = \dfrac{f(x) - f(0)}{x - 0} \xrightarrow[x \to 0^+]{} f'(0)$$

   De même, $f(\pi) = 0$ donne $\dfrac{f(x)}{x - \pi} = \dfrac{f(x) - f(\pi)}{x - \pi} \to f'(\pi)$ quand $x \to \pi^-$.

2. **En $0$.** On fait apparaître des limites connues :

   $$\displaystyle f(x)^2\,\dfrac{\cos x}{\sin x} = \left(\dfrac{f(x)}{x}\right)^2 \times \dfrac{x}{\sin x} \times x\cos x$$

   Quand $x \to 0^+$ : $\left(\dfrac{f(x)}{x}\right)^2 \to f'(0)^2$, $\dfrac{x}{\sin x} \to 1$ et $x\cos x \to 0$. Le produit tend vers $0$.

   **En $\pi$.** On pose $u = \pi - x$, qui tend vers $0^+$ ; $\sin x = \sin u$ :

   $$\displaystyle f(x)^2\,\dfrac{\cos x}{\sin x} = \left(\dfrac{f(x)}{x - \pi}\right)^2 \times \dfrac{u}{\sin u} \times u\cos x \longrightarrow f'(\pi)^2 \times 1 \times 0 = 0$$

### Partie B

3. Sur $]0, \pi[$, $\sin x \neq 0$ : $x \mapsto \dfrac{\cos x}{\sin x}$ est dérivable, de dérivée $\dfrac{-\sin^2 x - \cos^2 x}{\sin^2 x} = -\dfrac{1}{\sin^2 x}$. $f^2$ est dérivable, de dérivée $2ff'$. Par la règle du produit :

   $$\displaystyle g'(x) = 2f(x)f'(x)\,\dfrac{\cos x}{\sin x} - \dfrac{f(x)^2}{\sin^2 x}$$

4. On utilise $\dfrac{1}{\sin^2 x} = 1 + \dfrac{\cos^2 x}{\sin^2 x}$ :

   $$\displaystyle f'^2 - f^2 - g' = f'^2 - f^2 - 2ff'\,\dfrac{\cos x}{\sin x} + f^2 + f^2\,\dfrac{\cos^2 x}{\sin^2 x} = \left(f' - f\,\dfrac{\cos x}{\sin x}\right)^2$$

   Un carré est positif, donc $\boxed{f'(x)^2 - f(x)^2 \geq g'(x)}$ sur $]0, \pi[$.

5.
   a. Sur $[\varepsilon, \pi - \varepsilon]$, toutes les fonctions sont continues et $g$ est une primitive de $g'$. On intègre l'inégalité de la question 4 :

      $$\displaystyle \int_{\varepsilon}^{\pi - \varepsilon} \left(f'^2 - f^2\right) dx \geq \int_{\varepsilon}^{\pi - \varepsilon} g'(x)\, dx = g(\pi - \varepsilon) - g(\varepsilon)$$

   b. Soit $H$ une primitive sur $[0, \pi]$ de la fonction continue $f'^2 - f^2$. Le membre de gauche vaut $H(\pi - \varepsilon) - H(\varepsilon)$, qui tend vers $H(\pi) - H(0) = \displaystyle\int_0^{\pi} (f'^2 - f^2)$ ($H$ est continue).

      D'après la partie A, $g(\pi - \varepsilon) \to 0$ et $g(\varepsilon) \to 0$. Par passage à la limite dans l'inégalité :

      $$\displaystyle \int_0^{\pi} \left(f'(x)^2 - f(x)^2\right) dx \geq 0, \quad \text{soit} \quad \boxed{\int_0^{\pi} f^2 \leq \int_0^{\pi} f'^2}$$

6. **Pour $f = \sin$** : $\displaystyle\int_0^{\pi} \sin^2 x\, dx = \int_0^{\pi} \dfrac{1 - \cos 2x}{2}\, dx = \dfrac{\pi}{2}$ et de même $\displaystyle\int_0^{\pi} \cos^2 x\, dx = \dfrac{\pi}{2}$ : c'est une **égalité**.

   **Pour $f(x) = x(\pi - x) = \pi x - x^2$** : $f'(x) = \pi - 2x$.

   $$\displaystyle \int_0^{\pi} (\pi x - x^2)^2\, dx = \int_0^{\pi} \left(\pi^2 x^2 - 2\pi x^3 + x^4\right) dx = \dfrac{\pi^5}{3} - \dfrac{\pi^5}{2} + \dfrac{\pi^5}{5} = \dfrac{\pi^5}{30}$$

   $$\displaystyle \int_0^{\pi} (\pi - 2x)^2\, dx = \left[-\dfrac{(\pi - 2x)^3}{6}\right]_0^{\pi} = \dfrac{\pi^3}{6} + \dfrac{\pi^3}{6} = \dfrac{\pi^3}{3}$$

   $(W)$ donne $\dfrac{\pi^5}{30} \leq \dfrac{\pi^3}{3}$, c'est-à-dire $\boxed{\pi^2 \leq 10}$.

### Partie C

7.
   a. $W_0 = \pi$, $W_1 = \big[-\cos x\big]_0^{\pi} = 2$, $W_2 = \dfrac{\pi}{2}$ (question 6).

   b. Pour $n \geq 2$, on écrit $\sin^n x = \sin^{n-1} x \times \sin x$ et on intègre par parties avec $u = \sin^{n-1} x$, $v' = \sin x$, donc $u' = (n-1)\sin^{n-2} x\cos x$ et $v = -\cos x$ :

      $$\displaystyle W_n = \Big[-\sin^{n-1} x\cos x\Big]_0^{\pi} + (n-1)\int_0^{\pi} \sin^{n-2} x\cos^2 x\, dx$$

      Le crochet est nul. Avec $\cos^2 x = 1 - \sin^2 x$ : $W_n = (n-1)\left(W_{n-2} - W_n\right)$, donc $nW_n = (n-1)W_{n-2}$ et $\boxed{W_n = \dfrac{n-1}{n}\,W_{n-2}}$.

8.
   a. $f_n$ est dérivable sur $[0, \pi]$, de dérivée $f_n'(x) = n\sin^{n-1} x\cos x$ continue, et $f_n(0) = f_n(\pi) = 0$ car $n \geq 1$.

   b. $f_n'(x)^2 = n^2\sin^{2n-2} x\cos^2 x = n^2\left(\sin^{2n-2} x - \sin^{2n} x\right)$. On intègre : $\displaystyle\int_0^{\pi} f_n'^2 = n^2\left(W_{2n-2} - W_{2n}\right)$.

   c. $\displaystyle\int_0^{\pi} f_n^2 = W_{2n}$. D'après $(W)$ : $W_{2n} \leq n^2 W_{2n-2} - n^2 W_{2n}$, d'où $\boxed{(1 + n^2)\,W_{2n} \leq n^2\,W_{2n-2}}$.

9.
   a. D'après 7.b, $W_{2n} = \dfrac{2n-1}{2n}\,W_{2n-2}$ avec $W_{2n-2} > 0$. L'inégalité devient, après division par $W_{2n-2}$ et multiplication par $2n > 0$ :

      $$\displaystyle (1 + n^2)(2n - 1) \leq 2n^3 \iff 2n^3 - n^2 + 2n - 1 \leq 2n^3 \iff -n^2 + 2n - 1 \leq 0 \iff -(n-1)^2 \leq 0$$

      ce qui est toujours vrai : les deux résultats sont cohérents.

   b. Égalité si et seulement si $n = 1$ : c'est le cas $f_1 = \sin$, pour lequel la question 6 a montré que $(W)$ est une égalité. Pour $n \geq 2$, l'inégalité est stricte.

10.
    a. Pour $n = 0$ : $1 \times W_1 \times W_0 = 2\pi$. Si $(n+1)W_{n+1}W_n = 2\pi$, alors, avec 7.b au rang $n + 2$ :

       $$\displaystyle (n+2)\,W_{n+2}\,W_{n+1} = (n+2) \times \dfrac{n+1}{n+2}\,W_n \times W_{n+1} = (n+1)\,W_{n+1}\,W_n = 2\pi$$

       Par récurrence, la propriété est vraie pour tout $n$.

    b. Sur $[0, \pi]$, $0 \leq \sin x \leq 1$, donc $\sin^{n+1} x \leq \sin^n x$ ; en intégrant, $W_{n+1} \leq W_n$.

    c. Les $W_n$ sont strictement positifs. Pour $n \geq 1$ : $W_{n+1} \leq W_n \leq W_{n-1}$. Donc :

       $$\displaystyle n\,W_n^2 \leq n\,W_n\,W_{n-1} = 2\pi \qquad (n+1)\,W_n^2 \geq (n+1)\,W_{n+1}\,W_n = 2\pi$$

       La seconde donne $n\,W_n^2 \geq \dfrac{2\pi n}{n+1}$. Comme $\dfrac{2\pi n}{n+1} \to 2\pi$, le théorème des gendarmes donne $n\,W_n^2 \to 2\pi$, et la racine carrée étant continue, $\boxed{\lim\limits_{n \to +\infty} \sqrt{n}\,W_n = \sqrt{2\pi}}$.

:::intuition
Le carré $\left(f' - f\,\dfrac{\cos x}{\sin x}\right)^2 \geq 0$ fait tout le travail : il est nul exactement quand $\left(\dfrac{f}{\sin}\right)' = 0$, c'est-à-dire quand $f$ est proportionnelle à $\sin$. C'est pour cela que $\sin$ réalise l'égalité.
:::

:::trap
Intégrer directement de $0$ à $\pi$ : $\dfrac{\cos x}{\sin x}$ n'est pas défini en $0$ et en $\pi$. On intègre sur $[\varepsilon, \pi - \varepsilon]$, puis on passe à la limite grâce à la partie A.
:::

:::remark[Pour aller plus loin]
L'inégalité $(W)$ sert ensuite dans l'[exercice n°488](/lycee/4eme/mathematiques/integrales#ex-0000488) pour encadrer $\pi^2$, et dans l'[exercice n°489](/lycee/4eme/mathematiques/integrales#ex-0000489) pour les fonctions périodiques. La limite $\sqrt{2\pi}$ est celle qui mène à la formule de Stirling : voir l'[exercice n°143](/lycee/4eme/mathematiques/integrales#ex-0000143).
:::
