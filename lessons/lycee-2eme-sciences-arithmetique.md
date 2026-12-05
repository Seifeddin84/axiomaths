---
title: "Arithmétique : nombres premiers, PGCD et PPCM"
slug: "lycee-2eme-sciences-arithmetique"
school: "lycee"
level: "2eme"
sections: ["Sciences", "Informatique"]
chapter: "Arithmétique"
summary: "Reconnaître un nombre premier, le crible d'Ératosthène (animé), décomposer un entier en facteurs premiers et s'en servir pour calculer un PGCD et un PPCM."
prerequisites: ["Diviseurs et multiples", "Critères de divisibilité par 2, 3, 5 et 9", "Puissances"]
source: "Manuel officiel 2ème année Sciences – Technologie de l'informatique, Tome 1, chapitre 4 « Arithmétique »"
updated: "2026-12-04"
---

## 1. Nombres premiers

:::definition[Nombre premier]
Un entier naturel $p \geq 2$ est **premier** si ses seuls diviseurs sont $1$ et $p$. Un entier $n \geq 2$ qui n'est pas premier est dit **composé**.
:::

Pour les trouver tous jusqu'à $n$, on utilise le **crible d'Ératosthène** : on entoure le plus petit nombre non barré (il est premier), on barre ses multiples à partir de son carré, et on recommence. Dès que le carré du nombre entouré dépasse $n$, tout ce qui reste est premier.

<ax-sieve n="100" cols="6">
</ax-sieve>

Avec $6$ colonnes, observe la fin du passage de $3$ : il ne reste des candidats que dans **deux colonnes**, celles de $1$ et de $5$. Tout nombre premier $p \geq 5$ s'écrit donc $6k + 1$ ou $6k + 5$.

:::method[Tester si un entier est premier]
On divise $n$ par les nombres premiers $2, 3, 5, 7, 11, \ldots$ dans l'ordre, et on s'arrête dès que $p^2 > n$. Si aucune division ne tombe juste, $n$ est premier.
:::

:::example[211 et 221]
$14^2 = 196 \leq 211 < 225 = 15^2$ : on essaie $2, 3, 5, 7, 11, 13$. Aucun ne divise $211$, donc $211$ est **premier**.

Pour $221$ : $2, 3, 5, 7, 11$ ne le divisent pas, mais $221 = 13 \times 17$. Il est **composé**.
:::

## 2. Décomposition en facteurs premiers

:::theorem[Décomposition en facteurs premiers]
Tout entier $n \geq 2$ s'écrit comme un produit de nombres premiers, et cette écriture est unique à l'ordre des facteurs près (admis).
:::

:::method[Décomposer un entier]
On divise par $2$ autant de fois que possible, puis par $3$, puis par $5$, $7$, … On s'arrête quand le quotient vaut $1$.
:::

:::example[Décomposer 600, 252 et 245]
| $600$ | $300$ | $150$ | $75$ | $25$ | $5$ | $1$ |
|---|---|---|---|---|---|---|
| $\div 2$ | $\div 2$ | $\div 2$ | $\div 3$ | $\div 5$ | $\div 5$ | |

$$600 = 2^3 \times 3 \times 5^2, \qquad 252 = 2^2 \times 3^2 \times 7, \qquad 245 = 5 \times 7^2.$$
:::

## 3. PGCD et PPCM

:::property[PGCD et PPCM par la décomposition]
On décompose $a$ et $b$ en facteurs premiers.
- $\operatorname{PGCD}(a, b)$ : produit des facteurs premiers **communs**, chacun avec son **plus petit** exposant.
- $\operatorname{PPCM}(a, b)$ : produit de **tous** les facteurs premiers, chacun avec son **plus grand** exposant.

$$\boxed{\operatorname{PGCD}(a, b) \times \operatorname{PPCM}(a, b) = a \times b}$$
:::

:::example[252 et 600]
$252 = 2^2 \times 3^2 \times 7$ et $600 = 2^3 \times 3 \times 5^2$.

$\operatorname{PGCD}(252, 600) = 2^2 \times 3 = 12$ (facteurs communs $2$ et $3$, plus petits exposants).

$\operatorname{PPCM}(252, 600) = 2^3 \times 3^2 \times 5^2 \times 7 = 12\,600$ (tous les facteurs, plus grands exposants).

*Contrôle :* $12 \times 12\,600 = 151\,200 = 252 \times 600$ ✓
:::

:::warning
Pour le PGCD, on ne garde que les facteurs **communs** : $5$ n'apparaît pas dans $252$, donc il n'est pas dans le PGCD. Pour le PPCM, on n'oublie **aucun** facteur : $7$ et $5$ y sont tous les deux.
:::

::::summary[À retenir]
- $p$ est **premier** si $p \geq 2$ et si ses seuls diviseurs sont $1$ et $p$. $1$ n'est pas premier ; $2$ est le seul premier pair.
- Pour savoir si $n$ est premier, on le divise par $2, 3, 5, 7, \ldots$ **tant que $p^2 \leq n$**.
- Tout entier $n \geq 2$ se décompose en produit de facteurs premiers, d'une seule façon (à l'ordre près).
- **PGCD** : facteurs communs, chacun avec son **plus petit** exposant. **PPCM** : tous les facteurs, chacun avec son **plus grand** exposant.
- $\operatorname{PGCD}(a, b) \times \operatorname{PPCM}(a, b) = a \times b$.
::::
