---
uid: "0000527"
school: "lycee"
level: "1ere"
section: null
chapter: "Fonctions Linéaires et Affines"
source: "Axiomaths"
title: "Synthèse : hausses et baisses qui se compensent"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["fonctions-lineaires", "pourcentages", "diviseurs", "facteurs-premiers", "pilote"]
provenance: "own"
idea: "diviseurs-d-un-produit-constant"
dressing: "pourcentages successifs ramenés à un problème de diviseurs"
rung: 3
batch: "2026-12-28-fonctions-lineaires-1ere-pilote"
audience: "pilote"
---

Soit $t$ un réel tel que $0<t<100$. On note $h$ (respectivement $b$) la fonction linéaire qui, à un prix $x$ en dinars, associe le prix obtenu après une hausse (respectivement une baisse) de $t\,\%$.

1. Déterminer, en fonction de $t$, les coefficients de $h$ et de $b$. Après une baisse de $25\,\%$, un article coûte $90$ dinars : calculer son prix initial.

2.
   a. Démontrer que, pour tout $x$, $b(h(x))=h(b(x))=\Big(1-\dfrac{t^2}{10\,000}\Big)x$.

   b. Une hausse de $t\,\%$ suivie d'une baisse de $t\,\%$ fait perdre $4\,\%$ du prix initial. Déterminer $t$.

3. Une baisse de $t\,\%$ suivie d'une hausse de $s\,\%$ ramène un prix non nul à sa valeur initiale.

   a. Démontrer que $(100-t)(100+s)=10\,000$.

   b. Calculer $s$ lorsque $t=20$, puis lorsque $t=50$.

4. On suppose de plus que $t$ et $s$ sont des entiers.

   a. Décomposer $10\,000$ en produit de facteurs premiers et dresser la liste de ses diviseurs inférieurs à $100$.

   b. Démontrer qu'il existe exactement douze couples $(t\,;s)$. Quelle est la plus petite baisse possible ?

---

## Solution

:::property[Pourcentages et fonctions linéaires]
Augmenter de $t\,\%$, c'est multiplier par $\boxed{1+\dfrac{t}{100}}$. Diminuer de $t\,\%$, c'est multiplier par $\boxed{1-\dfrac{t}{100}}$.
:::

1. Le coefficient de $h$ est $\boxed{1+\dfrac{t}{100}}$ et celui de $b$ est $\boxed{1-\dfrac{t}{100}}$.

   Pour $t=25$, le coefficient de $b$ est $1-0{,}25=0{,}75$. On cherche l'antécédent de $90$ :

   $$\displaystyle 0{,}75\,x=90$$

   $$\displaystyle \text{donc}\quad x=\dfrac{90}{0{,}75}=\boxed{120\text{ dinars}}$$

2.
   a. Appliquer $h$ puis $b$, c'est multiplier par les deux coefficients :

      $$\displaystyle b(h(x))=\Big(1-\dfrac{t}{100}\Big)\Big(1+\dfrac{t}{100}\Big)x$$

      L'ordre des facteurs ne change pas un produit, donc $h(b(x))=b(h(x))$.

      On reconnaît $(1-y)(1+y)=1-y^2$ avec $y=\dfrac{t}{100}$ :

      $$\displaystyle b(h(x))=h(b(x))=\boxed{\Big(1-\dfrac{t^2}{10\,000}\Big)x}$$

   b. Perdre $4\,\%$, c'est multiplier par $1-\dfrac{4}{100}$. On compare les coefficients :

      $$\displaystyle \dfrac{t^2}{10\,000}=\dfrac{4}{100}$$

      $$\displaystyle \text{donc}\quad t^2=400$$

      Comme $t>0$ : $\boxed{t=20}$.

3.
   a. Le prix $x$ devient $\Big(1-\dfrac{t}{100}\Big)\Big(1+\dfrac{s}{100}\Big)x$, et ce prix est égal à $x$.

      Comme $x\neq0$, on divise par $x$ :

      $$\displaystyle \dfrac{100-t}{100}\times\dfrac{100+s}{100}=1$$

      On multiplie par $100\times100$ :

      $$\displaystyle \boxed{(100-t)(100+s)=10\,000}$$

   b. Pour $t=20$ :

      $$\displaystyle 100+s=\dfrac{10\,000}{80}=125$$

      $$\displaystyle \text{donc}\quad \boxed{s=25}$$

      Pour $t=50$ :

      $$\displaystyle 100+s=\dfrac{10\,000}{50}=200$$

      $$\displaystyle \text{donc}\quad \boxed{s=100}$$

4.
   a. $10\,000=10^4$ et $10=2\times5$, donc $\boxed{10\,000=2^4\times5^4}$.

      :::property[Diviseurs]
      Les diviseurs de $2^4\times5^4$ sont les nombres $\boxed{2^i\times5^j}$ avec $0\leq i\leq4$ et $0\leq j\leq4$.
      :::

      On garde ceux qui sont inférieurs à $100$ :

      pour $j=0$ : $1,\ 2,\ 4,\ 8,\ 16$ ;

      pour $j=1$ : $5,\ 10,\ 20,\ 40,\ 80$ ;

      pour $j=2$ : $25,\ 50$ (car $25\times4=100$) ;

      pour $j\geq3$ : aucun, car $5^3=125>100$.

      Cela fait $5+5+2=$ $\boxed{12\text{ diviseurs}}$.

   b. $100-t$ et $100+s$ sont des entiers, et $0<100-t<100$. D'après 3) a), $100-t$ divise $10\,000$ : c'est l'un des douze diviseurs de la liste.

      **Réciproquement**, soit $d$ l'un de ces douze diviseurs. On pose

      $$\displaystyle t=100-d$$

      $$\displaystyle \text{et}\quad s=\dfrac{10\,000}{d}-100$$

      $t$ et $s$ sont des entiers, $0<t<100$, et $s>0$ car $d<100$. Chaque diviseur donne donc un couple :

      | $100-t$ | 1 | 2 | 4 | 5 | 8 | 10 | 16 | 20 | 25 | 40 | 50 | 80 |
      |---|---|---|---|---|---|---|---|---|---|---|---|---|
      | $t$ | 99 | 98 | 96 | 95 | 92 | 90 | 84 | 80 | 75 | 60 | 50 | 20 |
      | $s$ | 9900 | 4900 | 2400 | 1900 | 1150 | 900 | 525 | 400 | 300 | 150 | 100 | 25 |

      Il y a $\boxed{\text{exactement douze couples}}$. La plus petite baisse possible est $\boxed{20\,\%}$, compensée par une hausse de $25\,\%$.

:::intuition
Enchaîner des pourcentages, c'est multiplier des coefficients. Le problème de prix devient $(100-t)(100+s)=10\,000$, donc un problème de diviseurs.
:::

:::trap
Croire que $-t\,\%$ puis $+t\,\%$ se compensent. La hausse s'applique à un prix déjà réduit : on perd toujours $\dfrac{t^2}{100}\,\%$.
:::
