---
title: "Nombres premiers"
slug: "lycee-3eme-maths-nombres-premiers"
school: "lycee"
level: "3eme"
sections: ["Mathématiques"]
chapter: "Nombres Premiers"
summary: "Définition, le crible d'Ératosthène (animé), le critère de la racine carrée pour reconnaître un nombre premier, l'infinité des nombres premiers (Euclide) et la décomposition en facteurs premiers."
prerequisites: ["Divisibilité dans IN", "Division euclidienne", "Raisonnement par l'absurde"]
source: "Manuel officiel 3ème année Mathématiques, Tome 2, chapitre 8 « Les nombres premiers »"
updated: "2026-12-04"
---

::::summary[À retenir]
- $p$ est **premier** si $p \geq 2$ et si ses seuls diviseurs sont $1$ et $p$. $1$ n'est pas premier.
- Le plus petit diviseur $d \neq 1$ d'un entier $n \geq 2$ est premier.
- $n > 1$ est composé $\iff$ $n$ a un diviseur premier $p$ avec $p^2 \leq n$. Pour tester $n$, on essaie les premiers $p \leq \sqrt{n}$.
- Le **crible d'Ératosthène** donne tous les premiers $\leq n$ : on barre les multiples de chaque premier à partir de $p^2$, et on s'arrête dès que $p^2 > n$.
- Il y a une **infinité** de nombres premiers (Euclide).
- Tout entier $n \geq 2$ s'écrit $n = p_1^{a_1} \times \cdots \times p_k^{a_k}$, de façon unique à l'ordre près.
::::

## 1. Nombres premiers et nombres composés

:::definition[Nombre premier]
Un entier naturel $p \geq 2$ est dit **premier** si ses seuls diviseurs dans $\mathbb{N}$ sont $1$ et $p$. Un entier $n \geq 2$ qui n'est pas premier est dit **composé**.
:::

Les premiers nombres premiers sont $2, 3, 5, 7, 11, 13, 17, 19, 23, 29$. L'entier $2$ est le seul nombre premier pair : tout autre entier pair est divisible par $2$.

:::theorem[Plus petit diviseur d'un entier]
Soit $n \geq 2$ un entier. Le plus petit diviseur de $n$ distinct de $1$ est un nombre premier. En particulier, tout entier $n \geq 2$ admet au moins un diviseur premier.
:::

:::proof[Plus petit diviseur d'un entier]
| Étape | Justification |
|---|---|
| $n$ est un diviseur de $n$ distinct de $1$ : l'ensemble de ces diviseurs n'est pas vide | $n \geq 2$ |
| Soit $d$ le plus petit d'entre eux. Supposons $d$ composé : $d = ab$ avec $1 < a < d$ | définition de « composé » |
| $a \mid d$ et $d \mid n$, donc $a \mid n$ | transitivité de la divisibilité |
| $a$ est un diviseur de $n$ distinct de $1$ et plus petit que $d$ : contradiction | $d$ est le plus petit |
| Donc $d$ est premier | raisonnement par l'absurde |
:::

## 2. Le crible d'Ératosthène

Pour trouver **tous** les nombres premiers jusqu'à $n$, on ne fait aucune division : on **barre**.

:::method[Le crible]
1. On écrit les entiers de $2$ à $n$.
2. Le plus petit nombre non barré est premier : on l'entoure.
3. On barre tous ses multiples, **à partir de son carré**.
4. On recommence avec le plus petit nombre ni entouré ni barré, et on s'arrête dès que son carré dépasse $n$ : tous les nombres restants sont premiers.
:::

Pourquoi commencer à $p^2$ ? Un multiple $kp$ avec $2 \leq k < p$ a un diviseur premier plus petit que $p$ (un diviseur premier de $k$) : il a déjà été barré. Regarde le crible fonctionner, puis change $n$ ou le nombre de colonnes :

<ax-sieve n="200" cols="10">
</ax-sieve>

Avec $10$ colonnes, après le passage de $5$, il ne reste des candidats que dans les colonnes de $1$, $3$, $7$ et $9$ : un nombre premier supérieur à $5$ se termine par $1$, $3$, $7$ ou $9$. Avec $6$ colonnes, après le passage de $3$, il n'en reste que deux : tout premier $p \geq 5$ s'écrit $6k + 1$ ou $6k + 5$.

::::check[Combien de nombres premiers inférieurs à 200 ?]
Lance le crible avec $n = 200$ et lis le compteur « Premiers trouvés ».

:::answer
$46$. Le crible s'arrête au passage de $17$, car $17^2 = 289 > 200$ : il a suffi de barrer les multiples de $2, 3, 5, 7, 11$ et $13$.
:::
::::

## 3. Reconnaître un nombre premier

:::theorem[Critère de la racine carrée]
Un entier $n > 1$ est composé si et seulement s'il admet un diviseur premier $p$ tel que $p^2 \leq n$.
:::

:::proof[Critère de la racine carrée]
| Étape | Justification |
|---|---|
| Si $n$ a un diviseur premier $p$ avec $p^2 \leq n$, alors $p \neq n$ (sinon $n^2 \leq n$), donc $n$ est composé | $n > 1$ |
| Réciproquement, soit $n$ composé et $p$ son plus petit diviseur distinct de $1$ ; $p$ est premier | théorème du §1 |
| $n = pq$ avec $q \neq 1$ ; $q$ est un diviseur de $n$ distinct de $1$, donc $q \geq p$ | $p$ est le plus petit |
| $n = pq \geq p \times p = p^2$ | on multiplie $q \geq p$ par $p > 0$ |
:::

:::method[Montrer qu'un entier est premier]
On divise $n$ par les nombres premiers $2, 3, 5, 7, \ldots$ dans l'ordre, **tant que $p^2 \leq n$**. Si aucun ne divise $n$, alors $n$ est premier.
:::

:::example[1907 est premier]
$43^2 = 1849 \leq 1907 < 1936 = 44^2$ : il suffit d'essayer les premiers $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43$. Aucun ne divise $1907$, donc $1907$ est premier. À l'inverse, $221$ : on essaie $2, 3, 5, 7, 11$ (pas de diviseur), puis $13$ : $221 = 13 \times 17$, il est composé.
:::

## 4. Une infinité de nombres premiers

:::theorem[Théorème d'Euclide]
Il existe une infinité de nombres premiers.
:::

:::proof[Théorème d'Euclide]
| Étape | Justification |
|---|---|
| Supposons qu'il n'y en ait qu'un nombre fini : $p_1, p_2, \ldots, p_k$ | raisonnement par l'absurde |
| Soit $N = p_1 \times p_2 \times \cdots \times p_k + 1$. Alors $N \geq 3$ | $p_1 = 2$ |
| $N$ admet un diviseur premier $p$, qui est l'un des $p_i$ | théorème du §1 |
| $p_i$ divise $N$ et $p_1 \times \cdots \times p_k$, donc il divise leur différence, $1$ | combinaison linéaire |
| Impossible, car $p_i \geq 2$ : il y a donc une infinité de nombres premiers | contradiction |
:::

:::warning
$N = p_1 \times \cdots \times p_k + 1$ n'est **pas** forcément premier : $2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30\,031 = 59 \times 509$. La preuve dit seulement que ses diviseurs premiers sont **en dehors** de la liste.
:::

## 5. Décomposition en facteurs premiers

:::theorem[Décomposition en facteurs premiers]
Tout entier $n \geq 2$ s'écrit comme un produit de nombres premiers :
$$n = p_1^{a_1} \times p_2^{a_2} \times \cdots \times p_k^{a_k}, \qquad p_1 < p_2 < \cdots < p_k \text{ premiers}, \ a_i \geq 1,$$
et cette écriture est unique (l'unicité est admise).
:::

:::proof[Existence de la décomposition]
| Étape | Justification |
|---|---|
| $2$ est premier : c'est déjà un produit de premiers | initialisation |
| Soit $n \geq 2$ ; on suppose que tout entier $k$ avec $2 \leq k \leq n$ se décompose | hypothèse de récurrence |
| Si $n + 1$ est premier, c'est fini. Sinon $n + 1 = p \times m$ avec $p$ premier et $2 \leq m \leq n$ | théorème du §1 |
| $m$ se décompose, donc $n + 1 = p \times m$ aussi | hypothèse de récurrence |
:::

:::example[Trois décompositions]
On divise par $2$, puis $3$, puis $5$, … tant que c'est possible :
$5\,625 = 3^2 \times 5^4$, $\quad 4\,160 = 2^6 \times 5 \times 13$, $\quad 14\,641 = 11^4$.
:::

:::history[Ératosthène de Cyrène]
Ératosthène (vers 276 – vers 194 av. J.-C.) est né à Cyrène, dans l'actuelle Libye. Bibliothécaire en chef d'Alexandrie, il est aussi connu pour avoir estimé la circonférence de la Terre. Ses écrits mathématiques sont perdus : on connaît son crible par Nicomaque de Gérase (Ier–IIe siècle), dont l'*Introduction arithmétique* fut traduite en arabe par Thābit ibn Qurra au IXe siècle.
:::
