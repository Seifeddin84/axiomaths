---
title: "Activités numériques : nombres premiers, PGCD et PPCM"
slug: "lycee-1ere-activites-numeriques"
school: "lycee"
level: "1ere"
sections: []
chapter: "Activités Numériques"
summary: "La partie arithmétique du chapitre : nombres premiers et crible d'Ératosthène (animé), décomposition en facteurs premiers, PGCD, PPCM, entiers premiers entre eux et fractions irréductibles."
prerequisites: ["Diviseurs et multiples", "Division euclidienne", "Puissances"]
source: "Manuel officiel 1ère année secondaire, Tome 2, « Activités numériques » (Nombres premiers – PGCD – PPCM)"
updated: "2026-12-04"
---

## 1. Nombres premiers

:::definition[Nombre premier]
Un entier naturel est **premier** s'il est différent de $1$ et s'il possède exactement deux diviseurs : $1$ et lui-même.
:::

$1$ n'a qu'un seul diviseur : il n'est pas premier. $2$ est le seul nombre premier pair.

Pour trouver tous les nombres premiers jusqu'à $100$, on utilise le **crible d'Ératosthène** : on entoure le plus petit nombre non barré, on barre tous ses multiples, et on recommence. Lance l'animation, puis essaie avec d'autres valeurs de $n$ :

<ax-sieve n="100" cols="10">
</ax-sieve>

::::check[Les nombres premiers inférieurs à 49]
Donne la liste des nombres premiers inférieurs à $49$.

:::answer
$2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47$ : il y en a $15$. Le crible n'a besoin que de $2$, $3$ et $5$, car $7^2 = 49$.
:::
::::

## 2. Décomposition en facteurs premiers

:::property[Décomposition en facteurs premiers]
Tout entier naturel différent de $0$ et de $1$ se décompose en produit de facteurs premiers.
:::

:::example[Décomposer 126 et 210]
On divise par $2$, puis $3$, puis $5$, puis $7$, … tant que c'est possible :
$$126 = 2 \times 63 = 2 \times 3 \times 21 = 2 \times 3^2 \times 7, \qquad 210 = 2 \times 3 \times 5 \times 7.$$
:::

## 3. PGCD et PPCM

:::definition[PGCD et PPCM]
Le **PGCD** de deux entiers naturels $a$ et $b$ est le plus grand diviseur commun à $a$ et $b$. Le **PPCM** de $a$ et $b$ est le plus petit multiple commun non nul à $a$ et $b$.
:::

:::method[Calculer un PGCD et un PPCM]
On décompose $a$ et $b$ en facteurs premiers.
- PGCD : on garde les facteurs **communs**, chacun avec son **plus petit** exposant.
- PPCM : on garde **tous** les facteurs, chacun avec son **plus grand** exposant.
:::

:::example[126 et 210]
$126 = 2 \times 3^2 \times 7$ et $210 = 2 \times 3 \times 5 \times 7$.

$\operatorname{PGCD}(126, 210) = 2 \times 3 \times 7 = 42$ et $\operatorname{PPCM}(126, 210) = 2 \times 3^2 \times 5 \times 7 = 630$.

*Contrôle :* $42 \times 630 = 26\,460 = 126 \times 210$ ✓
:::

:::property[Produit du PGCD et du PPCM]
$$\boxed{\operatorname{PPCM}(a, b) \times \operatorname{PGCD}(a, b) = a \times b}$$
Si $a$ est un multiple non nul de $b$, alors $\operatorname{PPCM}(a, b) = a$.
:::

## 4. Entiers premiers entre eux, fractions irréductibles

:::definition[Premiers entre eux]
Deux entiers naturels sont **premiers entre eux** si leur seul diviseur commun est $1$, c'est-à-dire si leur PGCD est égal à $1$.
:::

:::warning
« Premiers entre eux » ne veut pas dire « premiers » : $8$ et $15$ ne sont pas premiers, mais leur seul diviseur commun est $1$.
:::

:::example[Rendre une fraction irréductible]
$\operatorname{PGCD}(175, 196) = 7$, avec $175 = 7 \times 25$ et $196 = 7 \times 28$. Comme $25$ et $28$ sont premiers entre eux,
$$\frac{175}{196} = \frac{25}{28} \quad \text{est irréductible.}$$
:::

::::summary[À retenir]
- Un entier naturel est **premier** s'il a **exactement deux diviseurs** : $1$ et lui-même. $1$ n'est pas premier.
- Tout entier naturel différent de $0$ et de $1$ se décompose en produit de facteurs premiers.
- **PGCD** : facteurs communs avec le plus petit exposant. **PPCM** : tous les facteurs avec le plus grand exposant.
- $\operatorname{PPCM}(a, b) \times \operatorname{PGCD}(a, b) = a \times b$.
- $a$ et $b$ sont **premiers entre eux** si $\operatorname{PGCD}(a, b) = 1$ ; alors $\dfrac{a}{b}$ est irréductible.
::::
