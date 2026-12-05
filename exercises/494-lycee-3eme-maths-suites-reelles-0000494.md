---
uid: "0000494"
school: "lycee"
level: "3eme"
section: "Mathématiques"
chapter: "Suites Réelles"
source: "Axiomaths"
title: "Une suite d'égalités entre nombres triangulaires"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["suites", "recurrence", "nombres-triangulaires", "sommes"]
provenance: "adapted"
adapted_from: "nombres triangulaires (exercices d'un livre de théorie des nombres, vus sur Instagram @xyzmath21) ; énoncé et solution Axiomaths"
idea: "nombres-triangulaires"
dressing: "suite d'égalités, démonstration générale"
rung: 5
---

Pour tout entier $n \geq 0$, on pose $t_n = \dfrac{n(n+1)}{2}$ ($t_n = 1 + 2 + \dots + n$). On observe :

$$t_1 + t_2 + t_3 = t_4 \qquad t_5 + t_6 + t_7 + t_8 = t_9 + t_{10} \qquad t_{11} + \dots + t_{15} = t_{16} + t_{17} + t_{18}$$

### Partie A : la somme des nombres triangulaires

1. Montrer par récurrence que, pour tout $m \geq 1$ : $t_1 + t_2 + \dots + t_m = \dfrac{m(m+1)(m+2)}{6}$.

2. Vérifier la première égalité observée à l'aide de cette formule.

### Partie B : le cas général

Soit $k \geq 1$. On pose $m = k^2 + 2k$. On veut montrer que :

$$t_{m-k-1} + t_{m-k} + \dots + t_m = t_{m+1} + t_{m+2} + \dots + t_{m+k} \qquad (E_k)$$

3. Vérifier que $(E_1)$, $(E_2)$ et $(E_3)$ sont les trois égalités observées.

4. Soit $i \in \{1, \dots, k\}$. Montrer que $t_{m+i} - t_{m+1-i} = (2i - 1)(m + 1)$.

5. En déduire que $\displaystyle\sum_{i=1}^{k}\left(t_{m+i} - t_{m+1-i}\right) = k^2(k+1)^2$.

6. Montrer que $t_n + t_{n-1} = n^2$ pour tout $n \geq 1$, puis que $t_{m-k} + t_{m-k-1} = k^2(k+1)^2$.

7. Conclure que $(E_k)$ est vraie pour tout $k \geq 1$, et écrire l'égalité $(E_4)$.

---
## Solution

:::property[Raisonnement par récurrence]
Si $P(1)$ est vraie et si, pour tout $m \geq 1$, $P(m) \Rightarrow P(m+1)$, alors $P(m)$ est vraie pour tout $m \geq 1$.
:::

### Partie A

1. **Initialisation** : $t_1 = 1$ et $\dfrac{1 \times 2 \times 3}{6} = 1$.

   **Hérédité** : si $t_1 + \dots + t_m = \dfrac{m(m+1)(m+2)}{6}$, alors

   $$\displaystyle t_1 + \dots + t_{m+1} = \dfrac{m(m+1)(m+2)}{6} + \dfrac{(m+1)(m+2)}{2} = \dfrac{(m+1)(m+2)(m+3)}{6}$$

   ce qui est la formule au rang $m + 1$.

2. $t_1 + t_2 + t_3 = \dfrac{3 \times 4 \times 5}{6} = 10 = t_4$.

### Partie B

3. $k = 1$ : $m = 3$, $t_1 + t_2 + t_3 = t_4$. $k = 2$ : $m = 8$, $t_5 + \dots + t_8 = t_9 + t_{10}$. $k = 3$ : $m = 15$, $t_{11} + \dots + t_{15} = t_{16} + t_{17} + t_{18}$.

4. $t_{m+i} - t_{m+1-i}$ est la somme des entiers de $m + 2 - i$ à $m + i$ : il y en a $2i - 1$, de moyenne $\dfrac{(m + 2 - i) + (m + i)}{2} = m + 1$. Donc :

   $$\displaystyle t_{m+i} - t_{m+1-i} = (2i - 1)(m + 1)$$

5. $\displaystyle\sum_{i=1}^{k}(2i - 1) = k^2$ (somme des $k$ premiers impairs), et $m + 1 = k^2 + 2k + 1 = (k+1)^2$ :

   $$\displaystyle \sum_{i=1}^{k}\left(t_{m+i} - t_{m+1-i}\right) = k^2(k+1)^2$$

6. $t_n + t_{n-1} = \dfrac{n(n+1) + (n-1)n}{2} = n^2$. Avec $n = m - k = k^2 + k = k(k+1)$ : $t_{m-k} + t_{m-k-1} = k^2(k+1)^2$.

7. Le membre de gauche de $(E_k)$ est $t_{m-k-1} + t_{m-k} + (t_{m-k+1} + \dots + t_m)$, et la parenthèse vaut $\displaystyle\sum_{i=1}^{k} t_{m+1-i}$. Donc :

   $$\displaystyle \text{droite} - \text{gauche} = \sum_{i=1}^{k}\left(t_{m+i} - t_{m+1-i}\right) - \left(t_{m-k} + t_{m-k-1}\right) = k^2(k+1)^2 - k^2(k+1)^2 = 0$$

   $(E_k)$ est vraie pour tout $k \geq 1$. Pour $k = 4$ ($m = 24$) :

   $$t_{19} + t_{20} + \dots + t_{24} = t_{25} + t_{26} + t_{27} + t_{28} \quad (= 1460)$$

:::intuition
On apparie chaque terme de droite avec un terme de gauche : chaque différence est un « bloc » d'entiers consécutifs centré sur $m + 1$. Les deux termes de gauche restants compensent exactement.
:::

:::remark[Pour aller plus loin]
La version de collège de cette suite d'égalités : [exercice n°490](/college/7eme/%D8%A7%D9%84%D8%A3%D8%B9%D8%AF%D8%A7%D8%AF-%D8%A7%D9%84%D8%B5%D8%AD%D9%8A%D8%AD%D8%A9-%D8%A7%D9%84%D8%B7%D8%A8%D9%8A%D8%B9%D9%8A%D8%A9#ex-0000490).
:::
