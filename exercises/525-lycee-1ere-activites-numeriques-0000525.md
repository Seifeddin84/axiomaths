---
uid: "0000525"
school: "lycee"
level: "1ere"
section: null
chapter: "Activités Numériques"
source: "Axiomaths"
title: "Synthèse : PGCD de 2n+3 et n+7"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: 5
tags: ["pgcd", "ppcm", "divisibilite", "premiers-entre-eux", "pilote"]
provenance: "own"
idea: "pgcd-par-combinaison"
dressing: "combinaison 2b − a qui élimine n"
rung: 3
batch: "2026-12-04-revision-1ere-pilote"
audience: "pilote"
---

Soit $n$ un entier naturel. On pose $a=2n+3$ et $b=n+7$, et l'on note $d=\mathrm{PGCD}(a,b)$.

1. Calculer $2b-a$. En déduire que $d=1$ ou $d=11$.

2. Démontrer que $d=11$ si et seulement si $n$ s'écrit $n=11k+4$, avec $k$ entier naturel.

3. Calculer $d$ et $\mathrm{PPCM}(a,b)$ pour $n=15$.

4. Déterminer les entiers $n<50$ pour lesquels $d=11$.

5. Dans cette question, $n=11k+4$.

   a. Démontrer que $a=11(2k+1)$ et $b=11(k+1)$.

   b. Démontrer que $2k+1$ et $k+1$ sont premiers entre eux.

   c. En déduire que $\mathrm{PPCM}(a,b)=11(2k+1)(k+1)$, et retrouver le résultat de 3).

---

## Solution

1.
   $$\displaystyle 2b-a=2(n+7)-(2n+3)=2n+14-2n-3=\boxed{11}$$

   :::property[Diviseur commun]
   Si $d$ divise $a$ et $b$, alors $\boxed{d\text{ divise }\alpha a+\beta b}$ pour tous entiers relatifs $\alpha$, $\beta$.
   :::

   $d$ divise $a$ et $b$, donc $d$ divise $2b-a=11$.

   $11$ est premier : ses seuls diviseurs sont $1$ et $11$. Donc $\boxed{d=1\text{ ou }d=11}$.

2. **Sens direct.** Si $d=11$, alors $11$ divise $b=n+7$. Il existe donc un entier $q$ tel que $n+7=11q$, avec $q\geq1$ (car $n+7\geq7$). Alors :

   $$\displaystyle n=11q-7=11(q-1)+4$$

   On pose $k=q-1\geq0$ : $n=11k+4$.

   **Réciproque.** Si $n=11k+4$ :

   $$\displaystyle b=11k+4+7=11(k+1)$$

   $$\displaystyle a=2(11k+4)+3=22k+11=11(2k+1)$$

   $11$ divise $a$ et $b$, donc $d\geq11$. Avec 1), $d=11$.

   Conclusion : $\boxed{d=11\iff n=11k+4\text{, }k\in\N}$.

3.
   :::property[PGCD et PPCM]
   Pour deux entiers naturels non nuls $a$ et $b$ : $\boxed{\mathrm{PGCD}(a,b)\times\mathrm{PPCM}(a,b)=a\times b}$.
   :::

   Pour $n=15$ : $a=33$, $b=22$. Or $15=11\times1+4$, donc $d=\boxed{11}$ (contrôle : $33=3\times11$, $22=2\times11$).

   $$\displaystyle \mathrm{PPCM}(a,b)=\dfrac{33\times22}{11}=\boxed{66}$$

4. On cherche $n=11k+4<50$, soit $11k<46$, donc $k\in\{0,1,2,3,4\}$ :

   $$\displaystyle \boxed{n\in\{4\,;\,15\,;\,26\,;\,37\,;\,48\}}$$

5.
   a. Calcul fait dans la réciproque de 2) : $\boxed{a=11(2k+1)}$ et $\boxed{b=11(k+1)}$.

   b. Soit $\delta$ un diviseur commun de $2k+1$ et $k+1$. Il divise :

      $$\displaystyle 2(k+1)-(2k+1)=1$$

      Donc $\delta=1$ : $\boxed{2k+1\text{ et }k+1\text{ sont premiers entre eux}}$.

   c. Avec $d=11$ et la propriété du 3) :

      $$\displaystyle \mathrm{PPCM}(a,b)=\dfrac{a\times b}{11}=\dfrac{11(2k+1)\times11(k+1)}{11}=\boxed{11(2k+1)(k+1)}$$

      Pour $n=15$, $k=1$ : $11\times3\times2=66$, c'est le résultat de 3).

:::intuition
Une combinaison bien choisie, $2b-a$, élimine $n$ et laisse une constante : le PGCD ne peut diviser que $11$.
:::

:::trap
Conclure $d=11$ dès que $11$ divise $b$, sans le justifier : il faut vérifier que $11$ divise aussi $a$, ce que donne $a=2b-11$.
:::
