---
uid: "0000524"
school: "lycee"
level: "1ere"
section: null
chapter: "Activités Numériques"
source: "Axiomaths"
title: "Synthèse : le nombre abcabc = 1001 × abc"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: 5
tags: ["divisibilite", "pgcd", "ppcm", "carre-parfait", "pilote"]
provenance: "own"
idea: "ecriture-decimale"
dressing: "nombre de six chiffres répété, 1001 = 7 × 11 × 13"
rung: 3
batch: "2026-12-04-revision-1ere-pilote"
audience: "pilote"
---

Soit $\overline{abc}$ un entier de trois chiffres ($a\neq0$) et $N=\overline{abcabc}$ l'entier de six chiffres obtenu en l'écrivant deux fois. On admet que $\mathrm{PGCD}(kx,ky)=k\cdot\mathrm{PGCD}(x,y)$ pour tous entiers naturels non nuls $x$, $y$, $k$.

1. Démontrer que $N=1001\times\overline{abc}$ et que $1001=7\times11\times13$. En déduire que $N$ est divisible par $7$, par $11$ et par $13$.

2. Démontrer que $\mathrm{PGCD}(N,6006)=1001\times\mathrm{PGCD}(\overline{abc},6)$.

3. On prend $\overline{abc}=123$. Calculer $\mathrm{PGCD}(N,6006)$ et $\mathrm{PPCM}(N,6006)$.

4. Combien existe-t-il d'entiers $N$ de cette forme tels que $\mathrm{PGCD}(N,6006)=2002$ ?

5. Démontrer que $N$ n'est jamais le carré d'un entier. (Si $N=m^2$, que dire de $\overline{abc}$ ?)

---

## Solution

1.
   :::property[Écriture décimale]
   Écrire un nombre « deux fois », c'est le décaler de trois rangs puis l'ajouter : $\boxed{\overline{abcabc}=\overline{abc}\times1000+\overline{abc}}$.
   :::

   On factorise par $\overline{abc}$ :

   $$\displaystyle N=\overline{abc}\times1000+\overline{abc}\times1=\overline{abc}\times(1000+1)=\boxed{1001\times\overline{abc}}$$

   On décompose $1001$ :

   $$\displaystyle 1001=7\times143=7\times11\times13$$

   Donc $N=7\times11\times13\times\overline{abc}$ : $N$ est un multiple de $7$, de $11$ et de $13$.

2. On remarque que $6006=6\times1001$. On applique la propriété admise avec $k=1001$, $x=\overline{abc}$, $y=6$ :

   $$\displaystyle \mathrm{PGCD}(N,6006)=\mathrm{PGCD}(1001\times\overline{abc},\,1001\times6)=\boxed{1001\times\mathrm{PGCD}(\overline{abc},6)}$$

3.
   :::property[PGCD et PPCM]
   Pour deux entiers naturels non nuls $a$ et $b$ : $\boxed{\mathrm{PGCD}(a,b)\times\mathrm{PPCM}(a,b)=a\times b}$.
   :::

   $123=3\times41$ et $6=2\times3$, donc $\mathrm{PGCD}(123,6)=3$. Avec 2) :

   $$\displaystyle \mathrm{PGCD}(N,6006)=1001\times3=\boxed{3003}$$

   Avec $N=123\,123$ :

   $$\displaystyle \mathrm{PPCM}(N,6006)=\dfrac{123\,123\times6006}{3003}=123\,123\times2=\boxed{246\,246}$$

4. D'après 2) :

   $$\displaystyle \mathrm{PGCD}(N,6006)=2002\iff1001\times\mathrm{PGCD}(\overline{abc},6)=2002\iff\mathrm{PGCD}(\overline{abc},6)=2$$

   Les diviseurs de $6$ sont $1$, $2$, $3$, $6$. Le PGCD vaut $2$ exactement quand $\overline{abc}$ est **pair** et **non multiple de $3$**.

   Nombre de pairs entre $100$ et $998$ :

   $$\displaystyle \dfrac{998-100}{2}+1=450$$

   Parmi eux, les multiples de $6$ vont de $102$ à $996$ :

   $$\displaystyle \dfrac{996-102}{6}+1=150$$

   Il reste $450-150=\boxed{300}$ entiers $N$.

5.
   :::property[Carré parfait et décomposition]
   Dans la décomposition en facteurs premiers d'un carré $m^2$, **chaque facteur premier a un exposant pair**.
   :::

   Supposons $N=m^2$. On a $N=7\times11\times13\times\overline{abc}$.

   Dans $1001$, le facteur $7$ apparaît une seule fois. Pour que son exposant dans $N$ soit pair, $7$ doit apparaître aussi dans $\overline{abc}$ : $7$ divise $\overline{abc}$.

   De même, $11$ divise $\overline{abc}$ et $13$ divise $\overline{abc}$.

   $7$, $11$, $13$ sont premiers et distincts, donc leur produit $1001$ divise $\overline{abc}$ :

   $$\displaystyle \overline{abc}\geq1001$$

   C'est impossible, car $\overline{abc}\leq999$. Donc $\boxed{N\text{ n'est jamais un carré}}$.

:::intuition
Tout se lit sur la factorisation $N=7\times11\times13\times\overline{abc}$.
:::

:::trap
Compter « les pairs » et oublier d'enlever les multiples de $6$, pour lesquels le PGCD vaut $6$, pas $2$.
:::
