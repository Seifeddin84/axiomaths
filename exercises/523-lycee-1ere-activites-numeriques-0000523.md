---
uid: "0000523"
school: "lycee"
level: "1ere"
section: null
chapter: "Activités Numériques"
source: "Axiomaths"
title: "Synthèse : PGCD de deux produits"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: 5
tags: ["pgcd", "ppcm", "divisibilite", "parite", "pilote"]
provenance: "own"
idea: "pgcd-par-combinaison"
dressing: "facteur commun sorti du PGCD, discussion sur la parité"
rung: 3
batch: "2026-12-04-revision-1ere-pilote"
audience: "pilote"
---

Soit $n$ un entier naturel. On pose $a=n^2+3n+2$ et $b=n^2+5n+6$. On admet que, pour tous entiers naturels non nuls $x$, $y$, $k$ : $\mathrm{PGCD}(kx,ky)=k\cdot\mathrm{PGCD}(x,y)$.

1. Factoriser $a$ et $b$.

2. Démontrer que $(n+1)(n+2)(n+3)$ est divisible par $6$. En déduire que $a\cdot b$ est divisible par $6$.

3. Démontrer que $\mathrm{PGCD}(n+1,n+3)=1$ si $n$ est pair et $\mathrm{PGCD}(n+1,n+3)=2$ si $n$ est impair.

4. En déduire $\mathrm{PGCD}(a,b)$ en fonction de $n$, puis calculer $\mathrm{PGCD}(a,b)$ et $\mathrm{PPCM}(a,b)$ pour $n=10$.

5. Déterminer les entiers $n$ pour lesquels $\mathrm{PGCD}(a,b)=30$ et donner, dans chaque cas, $\mathrm{PPCM}(a,b)$.

---

## Solution

1. On développe pour vérifier :

   $$\displaystyle (n+1)(n+2)=n^2+2n+n+2=n^2+3n+2$$

   $$\displaystyle (n+2)(n+3)=n^2+3n+2n+6=n^2+5n+6$$

   $$\displaystyle \boxed{a=(n+1)(n+2)}$$

   $$\displaystyle \boxed{b=(n+2)(n+3)}$$

2.
   :::property[Divisibilité par $6$]
   $6=2\times3$ avec $2$ et $3$ premiers entre eux : un entier est divisible par $6$ si et seulement s'il est $\boxed{\text{divisible par }2\text{ et par }3}$.
   :::

   **Par $2$ :** parmi deux entiers consécutifs $n+1$ et $n+2$, l'un est pair. Donc le produit est pair.

   **Par $3$ :** on étudie les trois restes possibles de $n$ dans la division par $3$.

   | Reste de $n$ | Facteur multiple de $3$ |
   |---|---|
   | $n=3k$ | $n+3=3(k+1)$ est multiple de $3$ |
   | $n=3k+1$ | $n+2=3(k+1)$ est multiple de $3$ |
   | $n=3k+2$ | $n+1=3(k+1)$ est multiple de $3$ |

   Dans tous les cas, l'un des trois facteurs est multiple de $3$. Donc $\boxed{6\text{ divise }(n+1)(n+2)(n+3)}$.

   Enfin :

   $$\displaystyle a\cdot b=(n+1)(n+2)\times(n+2)(n+3)=\big[(n+1)(n+2)(n+3)\big]\times(n+2)$$

   C'est un multiple de $(n+1)(n+2)(n+3)$, donc $\boxed{a\cdot b\text{ est divisible par }6}$.

3.
   :::property[Diviseur commun]
   Si $d$ divise $x$ et $y$, alors $\boxed{d\text{ divise }y-x}$.
   :::

   Soit $d=\mathrm{PGCD}(n+1,n+3)$. $d$ divise $(n+3)-(n+1)=2$, donc $d=1$ ou $d=2$.

   - Si $n$ est pair, $n+1$ est impair : $2$ ne le divise pas, donc $\boxed{d=1}$.

   - Si $n$ est impair, $n+1$ et $n+3$ sont pairs : $2$ est un diviseur commun, donc $\boxed{d=2}$.

4. On applique la propriété admise avec $k=n+2$ :

   $$\displaystyle \mathrm{PGCD}(a,b)=\mathrm{PGCD}\big((n+2)(n+1),\,(n+2)(n+3)\big)=(n+2)\times\mathrm{PGCD}(n+1,n+3)$$

   Avec 3) :

   $$\displaystyle \boxed{\mathrm{PGCD}(a,b)=n+2\text{ si }n\text{ est pair}}$$

   $$\displaystyle \boxed{\mathrm{PGCD}(a,b)=2(n+2)\text{ si }n\text{ est impair}}$$

   :::property[PGCD et PPCM]
   Pour deux entiers naturels non nuls $a$ et $b$ : $\boxed{\mathrm{PGCD}(a,b)\times\mathrm{PPCM}(a,b)=a\times b}$.
   :::

   Pour $n=10$ (pair) : $a=11\times12=132$, $b=12\times13=156$ et $\mathrm{PGCD}(a,b)=10+2=\boxed{12}$.

   $$\displaystyle \mathrm{PPCM}(a,b)=\dfrac{132\times156}{12}=11\times156=\boxed{1716}$$

5. On discute selon la parité de $n$.

   - $n$ pair : $n+2=30$, donc $n=28$, qui est bien pair. Alors $a=29\times30=870$, $b=30\times31=930$ et

     $$\displaystyle \mathrm{PPCM}(a,b)=\dfrac{870\times930}{30}=870\times31=\boxed{26\,970}$$

   - $n$ impair : $2(n+2)=30$, donc $n=13$, qui est bien impair. Alors $a=14\times15=210$, $b=15\times16=240$ et

     $$\displaystyle \mathrm{PPCM}(a,b)=\dfrac{210\times240}{30}=210\times8=\boxed{1680}$$

   Les solutions sont $\boxed{n=13\text{ et }n=28}$.

:::intuition
Le facteur commun $n+2$ « sort » du PGCD ; il reste $\mathrm{PGCD}(n+1,n+3)$, qui ne dépend que de la parité de $n$.
:::

:::trap
À la question 5, oublier de vérifier la parité : $n=28$ convient seulement dans le cas pair, $n=13$ seulement dans le cas impair.
:::
