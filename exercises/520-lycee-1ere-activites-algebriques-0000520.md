---
uid: "0000520"
school: "lycee"
level: "1ere"
section: null
chapter: "Activités Algébriques"
source: "Axiomaths"
title: "Synthèse : l'identité a³+b³+c³−3abc"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Difficile"
points: 5
tags: ["identites-remarquables", "factorisation", "inegalites", "radicaux", "pilote"]
provenance: "own"
idea: "identite-a3-b3-c3"
dressing: "une factorisation utilisée pour calculer, puis pour comparer"
rung: 3
batch: "2026-12-04-revision-1ere-pilote"
audience: "pilote"
---

1. Démontrer que, pour tous réels $a$, $b$, $c$, $a^3+b^3+c^3-3abc=(a+b+c)(a^2+b^2+c^2-ab-bc-ca)$.

2. En déduire que si $a+b+c=0$, alors $a^3+b^3+c^3=3abc$.

3. Calculer sans calculatrice $\dfrac{2026^3-2025^3-1}{2025\cdot2026}$.

4. Écrire sous la forme $p+q\sqrt2+r\sqrt3$, avec $p$, $q$, $r$ entiers, le nombre $(\sqrt3-\sqrt2)^3+(\sqrt2-1)^3+(1-\sqrt3)^3$.

5. Démontrer que $a^2+b^2+c^2-ab-bc-ca=\dfrac12\left[(a-b)^2+(b-c)^2+(c-a)^2\right]$. En déduire que, si $a$, $b$, $c$ sont positifs, alors $a^3+b^3+c^3\geq3abc$.

6. En déduire que, pour tout réel $x>0$, $x^3+\dfrac{1}{x^3}\geq2$.

---

## Solution

1. On développe le second membre en multipliant chaque terme de $a+b+c$ par la parenthèse :

   $$\displaystyle a(a^2+b^2+c^2-ab-bc-ca)=a^3+ab^2+ac^2-a^2b-abc-a^2c$$

   $$\displaystyle b(a^2+b^2+c^2-ab-bc-ca)=a^2b+b^3+bc^2-ab^2-b^2c-abc$$

   $$\displaystyle c(a^2+b^2+c^2-ab-bc-ca)=a^2c+b^2c+c^3-abc-bc^2-ac^2$$

   En additionnant, les termes $ab^2$, $ac^2$, $a^2b$, $a^2c$, $b^2c$, $bc^2$ s'éliminent deux à deux. Il reste :

   $$\displaystyle (a+b+c)(a^2+b^2+c^2-ab-bc-ca)=\boxed{a^3+b^3+c^3-3abc}$$

2. Si $a+b+c=0$, le second membre est nul :

   $$\displaystyle a^3+b^3+c^3-3abc=0$$

   $$\displaystyle \text{donc}\quad \boxed{a^3+b^3+c^3=3abc}$$

3. On choisit $a=2026$, $b=-2025$, $c=-1$ : $a+b+c=2026-2025-1=0$. Avec 2) :

   $$\displaystyle 2026^3+(-2025)^3+(-1)^3=3\times2026\times(-2025)\times(-1)$$

   $$\displaystyle 2026^3-2025^3-1=3\times2025\times2026$$

   $$\displaystyle \dfrac{2026^3-2025^3-1}{2025\cdot2026}=\boxed{3}$$

4. On pose $a=\sqrt3-\sqrt2$, $b=\sqrt2-1$, $c=1-\sqrt3$. Alors $a+b+c=0$ et, avec 2), le nombre vaut $3abc$.

   $$\displaystyle (\sqrt3-\sqrt2)(\sqrt2-1)=\sqrt6-\sqrt3-2+\sqrt2$$

   $$\displaystyle (\sqrt6-\sqrt3-2+\sqrt2)(1-\sqrt3)=\sqrt6-\sqrt3-2+\sqrt2-\sqrt{18}+3+2\sqrt3-\sqrt6$$

   Avec $\sqrt{18}=3\sqrt2$ : $abc=1-2\sqrt2+\sqrt3$. Donc :

   $$\displaystyle (\sqrt3-\sqrt2)^3+(\sqrt2-1)^3+(1-\sqrt3)^3=3abc=\boxed{3-6\sqrt2+3\sqrt3}$$

   ($p=3$, $q=-6$, $r=3$.)

5.
   :::property[Carré d'une différence]
   $\boxed{(u-v)^2=u^2-2uv+v^2\geq0}$ pour tous réels $u$, $v$.
   :::

   On développe le crochet :

   $$\displaystyle (a-b)^2+(b-c)^2+(c-a)^2=2a^2+2b^2+2c^2-2ab-2bc-2ca$$

   On divise par $2$ :

   $$\displaystyle \dfrac12\big[(a-b)^2+(b-c)^2+(c-a)^2\big]=\boxed{a^2+b^2+c^2-ab-bc-ca}$$

   Une somme de carrés est positive, donc $a^2+b^2+c^2-ab-bc-ca\geq0$. Si $a$, $b$, $c$ sont positifs, $a+b+c\geq0$. Avec 1), le produit de deux nombres positifs est positif :

   $$\displaystyle a^3+b^3+c^3-3abc\geq0$$

   $$\displaystyle \text{donc}\quad \boxed{a^3+b^3+c^3\geq3abc}$$

6. Pour $x>0$, on prend $a=x$, $b=\dfrac1x$, $c=1$, tous positifs :

   $$\displaystyle x^3+\dfrac{1}{x^3}+1\geq3\times x\times\dfrac1x\times1=3$$

   $$\displaystyle \boxed{x^3+\dfrac{1}{x^3}\geq2}$$

   L'égalité a lieu pour $x=1$.

:::intuition
Une seule factorisation sert deux fois : avec $a+b+c=0$ pour calculer, avec une somme de carrés pour comparer.
:::

:::trap
Choisir $c=+1$ à la question 3 : la somme $2026-2025+1$ n'est pas nulle ; il faut $b=-2025$ et $c=-1$.
:::
