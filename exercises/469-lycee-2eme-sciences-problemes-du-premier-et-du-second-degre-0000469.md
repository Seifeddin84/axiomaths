---
uid: "0000469"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Problèmes du Premier et du Second Degré"
source: "Manuel CNP 1986, 5ème année secondaire (Math-Sciences et Math-Technique), p. 131, Ex. 5.17"
title: "Former l'équation à partir de relations entre α et β"
country: "Tunisie"
year: 1986
professor: null
difficulty: "Difficile"
points: null
tags: ["second-degre", "parametre", "somme-et-produit", "racine-double", "relation-entre-racines"]
recommended: true
provenance: "scan"
idea: "relation-entre-racines"
dressing: "équation à former à partir de relations"
rung: 3
---

On donne deux réels $\alpha$ et $\beta$ vérifiant les relations :

$$\begin{cases} \dfrac{1}{\alpha} + \dfrac{1}{\beta} = \dfrac{-2m}{m-5} \\[2mm] \alpha\beta + 2(\alpha + \beta) = \dfrac{-10}{m} \end{cases}$$

1. Former une équation du second degré dont les racines sont $\alpha$ et $\beta$.

2. Peut-on trouver $m$ pour que $\alpha = \beta$ ? Calculer alors $\alpha$.

3. Trouver une relation indépendante de $m$ entre $\alpha$ et $\beta$. Retrouver, à l'aide de cette relation, la valeur de la racine double de l'équation formée au 1.

---
## Solution

:::property[Équation de racines données]
Deux réels de somme $S$ et de produit $P$ sont les racines de l'équation

$$\boxed{X^2 - SX + P = 0}$$
:::

On pose $S = \alpha + \beta$ et $P = \alpha\beta$. Les données supposent $\alpha \neq 0$, $\beta \neq 0$, $m \neq 0$ et $m \neq 5$.

1. Comme $\dfrac{1}{\alpha} + \dfrac{1}{\beta} = \dfrac{\alpha + \beta}{\alpha\beta} = \dfrac{S}{P}$, le système s'écrit :

   $$\displaystyle (1)\ \ S = \dfrac{-2m}{m-5}\,P \qquad (2)\ \ P + 2S = \dfrac{-10}{m}$$

   On remplace $S$ dans $(2)$ :

   $$\displaystyle P\left(1 - \dfrac{4m}{m-5}\right) = \dfrac{-10}{m} \iff P \times \dfrac{-3m-5}{m-5} = \dfrac{-10}{m}$$

   Si $m = -\dfrac{5}{3}$, le membre de gauche est nul et celui de droite non : pas de solution. Sinon :

   $$\displaystyle P = \dfrac{10(m-5)}{m(3m+5)} \qquad S = \dfrac{-2m}{m-5} \times P = \dfrac{-20}{3m+5}$$

   D'après le rappel, $\alpha$ et $\beta$ sont les racines de $X^2 + \dfrac{20}{3m+5}X + \dfrac{10(m-5)}{m(3m+5)} = 0$. En multipliant par $m(3m+5)$ :

   $$\boxed{(E) :\ m(3m+5)X^2 + 20mX + 10(m-5) = 0}$$

2. $\alpha = \beta$ signifie que $(E)$ a une racine double : $\Delta' = 0$.

   $$\displaystyle \Delta' = (10m)^2 - 10m(3m+5)(m-5) = 10m\big[10m - (3m^2 - 10m - 25)\big] = -10m(3m^2 - 20m - 25)$$

   Comme $m \neq 0$ : $3m^2 - 20m - 25 = 0$, de discriminant réduit $100 + 75 = 175 = \left(5\sqrt{7}\right)^2$.

   $$\displaystyle m_1 = \dfrac{10 + 5\sqrt{7}}{3} \qquad m_2 = \dfrac{10 - 5\sqrt{7}}{3}$$

   Ces deux valeurs sont différentes de $0$, $5$ et $-\dfrac{5}{3}$ : elles conviennent.

   La racine double vaut $\alpha = \dfrac{S}{2} = \dfrac{-10}{3m+5}$.

   Pour $m_1$ : $3m_1 + 5 = 15 + 5\sqrt{7}$, donc $\alpha = \dfrac{-2}{3+\sqrt{7}} = \dfrac{-2(3-\sqrt{7})}{9 - 7} = \boxed{\sqrt{7} - 3}$.

   Pour $m_2$ : $3m_2 + 5 = 15 - 5\sqrt{7}$, donc $\alpha = \dfrac{-2}{3-\sqrt{7}} = \boxed{-3 - \sqrt{7}}$.

3. De $S = \dfrac{-20}{3m+5}$ on tire $3m + 5 = -\dfrac{20}{S}$, donc $m = -\dfrac{5(4+S)}{3S}$ et $m - 5 = -\dfrac{20(1+S)}{3S}$.

   Puis $P = \dfrac{10(m-5)}{m(3m+5)} = -\dfrac{S}{2} \times \dfrac{m-5}{m} = -\dfrac{S}{2} \times \dfrac{4(1+S)}{4+S}$.

   Donc $P(4 + S) = -2S(1+S)$, soit :

   $$\boxed{4\alpha\beta + \alpha\beta(\alpha+\beta) + 2(\alpha+\beta) + 2(\alpha+\beta)^2 = 0}$$

   **Racine double.** Si $\alpha = \beta$, alors $S = 2\alpha$ et $P = \alpha^2$ :

   $$\displaystyle 4\alpha^2 + 2\alpha^3 + 4\alpha + 8\alpha^2 = 0 \iff 2\alpha\left(\alpha^2 + 6\alpha + 2\right) = 0$$

   Comme $\alpha \neq 0$ : $\alpha^2 + 6\alpha + 2 = 0$, donc $\alpha = -3 + \sqrt{7}$ ou $\alpha = -3 - \sqrt{7}$. On retrouve les valeurs du 2.

:::intuition
Toute l'information est dans le couple $(S, P)$ : on traduit les données en $S$ et $P$, puis on n'utilise plus que $X^2 - SX + P = 0$.
:::

:::trap
Oublier que $\alpha \neq 0$ (à cause de $\dfrac{1}{\alpha}$) : c'est ce qui élimine la solution $\alpha = 0$ au 3.
:::
