---
uid: "0000453"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Calcul dans IR"
source: "Manuel CNP 1986, 5ème année secondaire (Math-Sciences et Math-Technique)"
title: "Valeur absolue : cas d'égalité"
country: "Tunisie"
year: 1986
professor: null
difficulty: "Moyen"
points: null
tags: ["valeur-absolue", "inegalite-triangulaire", "cas-d-egalite"]
provenance: "scan"
adapted_from: "question 2 de l'exercice 1 ; la question 1 renvoie à une remarque du cours absente de la photo"
dressing: "cas d'égalité de l'inégalité triangulaire"
rung: 2
---

Soient $x$ et $y$ deux réels. Dans quels cas a-t-on :

1. $|x+y| = |x| + |y|$ ?

2. $|x-y| = |x| - |y|$ ?

---
## Solution

:::property[Valeur absolue et carré]
Pour tout réel $a$ : $|a| \geq 0$ et $|a|^2 = a^2$.

Deux réels **positifs** $A$ et $B$ sont égaux si et seulement si leurs carrés sont égaux : $\boxed{A = B \iff A^2 = B^2 \quad (A \geq 0,\ B \geq 0)}$

Pour tous réels $x$ et $y$ : $|x|\,|y| = |xy|$, et $xy = |xy| \iff xy \geq 0$.
:::

1. Les deux membres $|x+y|$ et $|x|+|y|$ sont positifs. D'après le rappel :

   $$\displaystyle |x+y| = |x|+|y| \iff (x+y)^2 = \left(|x|+|y|\right)^2$$

   On développe chaque membre :

   $$\displaystyle (x+y)^2 = x^2 + 2xy + y^2 \qquad \left(|x|+|y|\right)^2 = x^2 + 2|xy| + y^2$$

   L'égalité équivaut donc à $2xy = 2|xy|$, c'est-à-dire à $xy = |xy|$, c'est-à-dire à $xy \geq 0$.

   $$\boxed{|x+y| = |x|+|y| \iff xy \geq 0}$$

   Autrement dit : $x$ et $y$ sont de même signe (l'un d'eux peut être nul).

   *Contrôle :* $x = 2$, $y = 3$ : $|5| = 5 = 2 + 3$. Mais $x = 2$, $y = -3$ : $|-1| = 1 \neq 5$.

2. Le membre de gauche $|x-y|$ est positif. Il faut donc d'abord que $|x| - |y| \geq 0$, c'est-à-dire $|y| \leq |x|$.

   Sous cette condition, les deux membres sont positifs et on compare les carrés :

   $$\displaystyle |x-y| = |x|-|y| \iff (x-y)^2 = \left(|x|-|y|\right)^2$$

   $$\displaystyle \iff x^2 - 2xy + y^2 = x^2 - 2|xy| + y^2 \iff xy = |xy| \iff xy \geq 0$$

   Conclusion :

   $$\boxed{|x-y| = |x|-|y| \iff xy \geq 0 \ \text{ et } \ |y| \leq |x|}$$

   Autrement dit : $y$ est compris entre $0$ et $x$.

   *Contrôle :* $x = 5$, $y = 2$ : $|3| = 3 = 5 - 2$. Mais $x = 2$, $y = 5$ : $|-3| = 3 \neq -3$ ; et $x = 5$, $y = -2$ : $|7| = 7 \neq 3$.

:::intuition
$|x+y| < |x|+|y|$ dès que $x$ et $y$ se « compensent », c'est-à-dire sont de signes contraires.
:::

:::trap
Au 2., oublier la condition $|y| \leq |x|$ : sans elle, le membre de droite est négatif et l'égalité est impossible.
:::
