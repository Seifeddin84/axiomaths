---
uid: "0000526"
school: "lycee"
level: "1ere"
section: null
chapter: "Fonctions Linéaires et Affines"
source: "Axiomaths"
title: "Synthèse : une fonction linéaire et les puissances de 1+√3"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["fonctions-lineaires", "radicaux", "puissances", "composition", "encadrement", "pilote"]
provenance: "own"
idea: "abaissement-des-puissances"
dressing: "relation a² = 2a+2 pour abaisser les puissances"
rung: 3
batch: "2026-12-28-fonctions-lineaires-1ere-pilote"
audience: "pilote"
---

Soit $f$ la fonction linéaire telle que $f(\sqrt3-1)=2$, et $a$ son coefficient.

1. Démontrer que $a=1+\sqrt3$. Calculer $f(\sqrt3)$, puis déterminer l'antécédent de $4$ par $f$.

2.
   a. Démontrer que $a^2=2a+2$.

   b. En déduire que, pour tout réel $x$, $f(f(x))=2f(x)+2x$.

3.
   a. Démontrer que, pour tout réel $x$, $f(f(f(x)))=6f(x)+4x$.

   b. En déduire l'écriture de $(1+\sqrt3)^3$ sous la forme $\alpha+\beta\sqrt3$, où $\alpha$ et $\beta$ sont des entiers.

4. On pose $b=1-\sqrt3$.

   a. Vérifier que $b^2=2b+2$. Démontrer que $a^4=16a+12$ et $b^4=16b+12$, puis calculer $a^4+b^4$.

   b. Démontrer que $0<b^4<1$. En déduire, sans calculatrice, le plus grand entier inférieur à $(1+\sqrt3)^4$.

---

## Solution

:::property[Fonction linéaire]
$f$ est linéaire de coefficient $a$ : $\boxed{f(x)=ax}$ pour tout réel $x$. En particulier $\boxed{f(1)=a}$.
:::

1. On traduit $f(\sqrt3-1)=2$ :

   $$\displaystyle a(\sqrt3-1)=2$$

   $$\displaystyle \text{donc}\quad a=\dfrac{2}{\sqrt3-1}$$

   On multiplie en haut et en bas par le conjugué $\sqrt3+1$ :

   $$\displaystyle a=\dfrac{2(\sqrt3+1)}{(\sqrt3-1)(\sqrt3+1)}=\dfrac{2(\sqrt3+1)}{3-1}=\boxed{1+\sqrt3}$$

   Image de $\sqrt3$ :

   $$\displaystyle f(\sqrt3)=(1+\sqrt3)\times\sqrt3=\boxed{3+\sqrt3}$$

   Antécédent de $4$ : on sait que $f(\sqrt3-1)=2$. On double :

   $$\displaystyle f\big(2(\sqrt3-1)\big)=2\times f(\sqrt3-1)=2\times2=4$$

   L'antécédent de $4$ est donc $\boxed{2\sqrt3-2}$ (il est unique, car $a\neq0$).

2.
   a. On calcule les deux membres séparément.

      $$\displaystyle a^2=(1+\sqrt3)^2=1+2\sqrt3+3=4+2\sqrt3$$

      $$\displaystyle 2a+2=2(1+\sqrt3)+2=4+2\sqrt3$$

      Donc $\boxed{a^2=2a+2}$.

   b. $f(f(x))$ est l'image de $f(x)$ : on multiplie $f(x)$ par $a$.

      $$\displaystyle f(f(x))=a\times f(x)=a\times ax=a^2x$$

      On remplace $a^2$ par $2a+2$ :

      $$\displaystyle f(f(x))=(2a+2)x=2ax+2x=\boxed{2f(x)+2x}$$

3.
   a. L'égalité précédente est vraie pour tout réel. On l'applique au réel $f(x)$ :

      $$\displaystyle f(f(f(x)))=2f(f(x))+2f(x)$$

      On remplace $f(f(x))$ par $2f(x)+2x$ :

      $$\displaystyle f(f(f(x)))=2\big(2f(x)+2x\big)+2f(x)=4f(x)+4x+2f(x)$$

      $$\displaystyle f(f(f(x)))=\boxed{6f(x)+4x}$$

   b. On prend $x=1$. Partir de $1$ et multiplier trois fois par $a$ donne $a^3$ :

      $$\displaystyle f(f(f(1)))=a^3$$

      $$\displaystyle \text{et}\quad 6f(1)+4=6a+4$$

      Donc

      $$\displaystyle (1+\sqrt3)^3=6(1+\sqrt3)+4=\boxed{10+6\sqrt3}$$

4.
   a. On calcule les deux membres :

      $$\displaystyle b^2=(1-\sqrt3)^2=4-2\sqrt3$$

      $$\displaystyle \text{et}\quad 2b+2=2-2\sqrt3+2=4-2\sqrt3$$

      Donc $\boxed{b^2=2b+2}$.

      Pour $a^4$, on élève au carré $a^2=2a+2$ :

      $$\displaystyle a^4=(2a+2)^2=4a^2+8a+4$$

      On remplace encore $a^2$ par $2a+2$ :

      $$\displaystyle a^4=4(2a+2)+8a+4=8a+8+8a+4=\boxed{16a+12}$$

      Ce calcul n'utilise que $a^2=2a+2$. Or $b$ vérifie la même égalité, donc $\boxed{b^4=16b+12}$.

      On additionne, avec $a+b=(1+\sqrt3)+(1-\sqrt3)=2$ :

      $$\displaystyle a^4+b^4=16(a+b)+24=32+24=\boxed{56}$$

   b. On a $1<3<4$, donc $1<\sqrt3<2$, puis

      $$\displaystyle -1<1-\sqrt3<0$$

      $$\displaystyle \text{c'est-à-dire}\quad -1<b<0$$

      :::property[Carré et encadrement]
      Si $-1<b<0$, alors $\boxed{0<b^2<1}$.
      :::

      On élève encore au carré des nombres positifs : $\boxed{0<b^4<1}$.

      Or $a^4=56-b^4$. On retranche à $56$ un nombre strictement compris entre $0$ et $1$ :

      $$\displaystyle 55<a^4<56$$

      Le plus grand entier inférieur à $(1+\sqrt3)^4$ est donc $\boxed{55}$.

:::intuition
L'égalité $a^2=2a+2$ fait baisser les puissances : $a^3$ et $a^4$ s'écrivent avec $a$ seul, sans rien développer. Le nombre $b$ vérifie la même égalité, et il est si petit que $b^4$ ne compte presque pas.
:::

:::trap
Confondre $f(f(x))$ avec $(f(x))^2$. On a $f(f(x))=a^2x$, alors que $(f(x))^2=a^2x^2$.
:::
