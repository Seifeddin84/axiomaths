---
uid: "0000455"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Calcul dans IR"
source: "Manuel CNP 1986, 5ème année secondaire (Math-Sciences et Math-Technique), p. 16, Ex. 2"
title: "Comparer deux quotients"
country: "Tunisie"
year: 1986
professor: null
difficulty: "Facile"
points: null
tags: ["comparaison", "quotient", "signe-d-une-difference"]
provenance: "scan"
dressing: "signe d'une différence de quotients"
rung: 1
---

Soit $a$ un réel positif. Démontrer l'inégalité :

$$\dfrac{a}{1+a} < \dfrac{a+1}{2+a}$$

---
## Solution

:::method[Comparer deux réels]
Pour comparer $X$ et $Y$, on étudie le **signe de la différence** :

$$\boxed{X < Y \iff Y - X > 0}$$
:::

Comme $a \geq 0$, les dénominateurs $1 + a$ et $2 + a$ sont strictement positifs : les deux quotients existent.

On calcule la différence en réduisant au même dénominateur :

$$\displaystyle \dfrac{a+1}{2+a} - \dfrac{a}{1+a} = \dfrac{(a+1)(a+1) - a(2+a)}{(2+a)(1+a)}$$

On développe le numérateur :

$$\displaystyle (a+1)^2 - a(2+a) = a^2 + 2a + 1 - 2a - a^2 = 1$$

Donc :

$$\displaystyle \dfrac{a+1}{2+a} - \dfrac{a}{1+a} = \dfrac{1}{(2+a)(1+a)}$$

Le numérateur $1$ est positif et le dénominateur est un produit de deux nombres strictement positifs : la différence est strictement positive.

$$\boxed{\dfrac{a}{1+a} < \dfrac{a+1}{2+a}}$$

*Contrôle :* $a = 1$ : $\dfrac{1}{2} = 0{,}5 < \dfrac{2}{3} \approx 0{,}67$.

:::remark[Pour aller plus loin]
Le second quotient s'obtient à partir du premier en remplaçant $a$ par $a + 1$. L'inégalité dit donc que $n \mapsto \dfrac{n}{n+1}$ augmente quand $n$ augmente de $1$. La preuve marche en fait pour tout $a > -1$.
:::

:::trap
Faire un « produit en croix » sans vérifier le signe des dénominateurs : ici ils sont positifs, mais il faut le dire.
:::
