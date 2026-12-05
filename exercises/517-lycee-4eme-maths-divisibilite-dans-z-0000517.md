---
uid: "0000517"
school: "lycee"
level: "4eme"
section: ["Mathématiques", "Informatique"]
chapter: "Divisibilité dans Z"
source: "Axiomaths"
title: "Défi : les nombres premiers de la forme x² + 3y²"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["divisibilite", "congruences", "nombres-premiers", "principe-des-tiroirs", "defi"]
provenance: "adapted"
adapted_from: "nombres premiers 3n + 1 = x² + 3y² (Fermat, Euler ; vu sur Instagram @xyzmath21) ; énoncé et solution Axiomaths"
idea: "representation-x2-3y2"
dressing: "défi guidé, principe des tiroirs"
rung: 3
defi: true
---

Soit $p$ un nombre premier, $p > 3$. On veut montrer :

$$p \equiv 1 \ [3] \iff \text{il existe des entiers } x \text{ et } y \text{ tels que } p = x^2 + 3y^2$$

### Partie A : échauffement

1. Écrire $7$, $13$, $19$, $31$, $37$ et $43$ sous la forme $x^2 + 3y^2$.

2. On suppose que $p = x^2 + 3y^2$. Montrer que $3$ ne divise pas $x$, puis que $p \equiv 1 \ [3]$.

### Partie B : la réciproque

On suppose maintenant $p \equiv 1 \ [3]$. **On admet** qu'il existe un entier $a$ tel que $a^2 \equiv -3 \ [p]$.

3. Vérifier cette propriété pour $p = 7$, $p = 13$ et $p = 19$.

4. On pose $m = E(\sqrt{p})$ (partie entière). Justifier que $m < \sqrt{p} < m + 1$.

5. On considère les $(m+1)^2$ entiers $u + av$, où $u$ et $v$ sont des entiers de $\{0, 1, \dots, m\}$.

   a. Montrer que deux d'entre eux, obtenus avec des couples $(u_1, v_1) \neq (u_2, v_2)$, ont le même reste dans la division par $p$.

   b. On pose $u = u_1 - u_2$ et $v = v_1 - v_2$. Montrer que $u \equiv -av \ [p]$, que $|u| < \sqrt{p}$, $|v| < \sqrt{p}$, et que $u$ et $v$ ne sont pas tous les deux nuls.

6. Montrer que $u^2 + 3v^2 \equiv 0 \ [p]$ et que $0 < u^2 + 3v^2 < 4p$. En déduire que $u^2 + 3v^2$ vaut $p$, $2p$ ou $3p$.

7. Montrer que $u^2 + 3v^2 \neq 2p$ (étudier la parité de $u$ et de $v$).

8. Si $u^2 + 3v^2 = 3p$, montrer que $3$ divise $u$ et que $p = v^2 + 3w^2$ avec $u = 3w$.

9. Conclure, puis appliquer la méthode à $p = 13$ avec $a = 6$.

---
## Solution

:::property[Congruences]
$a \equiv b \ [n]$ signifie que $n$ divise $a - b$. Les congruences se multiplient et s'additionnent membre à membre ; si un nombre premier $p$ divise un produit, il divise l'un des facteurs.
:::

:::method[Principe des tiroirs]
Si l'on range plus de $p$ objets dans $p$ tiroirs, un tiroir contient au moins deux objets. Ici, les « tiroirs » sont les $p$ restes possibles de la division par $p$.
:::

### Partie A

1. $7 = 2^2 + 3 \times 1^2$ ; $13 = 1^2 + 3 \times 2^2$ ; $19 = 4^2 + 3 \times 1^2$ ; $31 = 2^2 + 3 \times 3^2$ ; $37 = 5^2 + 3 \times 2^2$ ; $43 = 4^2 + 3 \times 3^2$.

2. Si $3$ divisait $x$, alors $3$ diviserait $x^2 + 3y^2 = p$, donc $p = 3$ : impossible car $p > 3$.

   Donc $x \equiv 1$ ou $x \equiv 2 \ [3]$, et dans les deux cas $x^2 \equiv 1 \ [3]$.

   $p = x^2 + 3y^2 \equiv x^2 \equiv 1 \ [3]$.

### Partie B

3. $p = 7$ : $2^2 = 4 = 7 - 3$. $p = 13$ : $6^2 = 36 = 39 - 3$. $p = 19$ : $4^2 = 16 = 19 - 3$.

4. $m \leq \sqrt{p} < m + 1$ par définition de la partie entière, et $\sqrt{p} \neq m$ car un nombre premier n'est pas un carré.

5.
   a. Il y a $(m+1)^2 > p$ entiers et seulement $p$ restes possibles : d'après le principe des tiroirs, deux d'entre eux ont le même reste.

   b. $u_1 + av_1 \equiv u_2 + av_2 \ [p]$ donne $u + av \equiv 0$, soit $u \equiv -av \ [p]$.

   $u_1, u_2 \in \{0, \dots, m\}$, donc $|u| \leq m < \sqrt{p}$ ; de même $|v| < \sqrt{p}$. Les couples sont différents, donc $(u, v) \neq (0, 0)$.

6. $u^2 \equiv a^2 v^2 \equiv -3v^2 \ [p]$, donc $u^2 + 3v^2 \equiv 0 \ [p]$.

   $u^2 + 3v^2 > 0$ car $u$ et $v$ ne sont pas tous deux nuls, et $u^2 + 3v^2 < p + 3p = 4p$.

   C'est un multiple de $p$ strictement compris entre $0$ et $4p$ : $p$, $2p$ ou $3p$.

7. Si $u$ et $v$ sont de parités différentes, $u^2 + 3v^2$ est impair, donc différent de $2p$.

   Si $u$ et $v$ sont pairs, $u^2 + 3v^2$ est divisible par $4$.

   Si $u$ et $v$ sont impairs, $u^2 \equiv v^2 \equiv 1 \ [4]$ donc $u^2 + 3v^2 \equiv 4 \equiv 0 \ [4]$.

   Or $2p$ n'est pas divisible par $4$ ($p$ est impair) : $u^2 + 3v^2 \neq 2p$.

8. $u^2 = 3p - 3v^2$ est divisible par $3$, et $3$ est premier, donc $3$ divise $u$ : $u = 3w$.

   $9w^2 + 3v^2 = 3p$ donne $p = v^2 + 3w^2$.

9. Dans tous les cas, $p$ s'écrit $x^2 + 3y^2$. Avec la partie A :

   $$\boxed{p \equiv 1 \ [3] \iff p = x^2 + 3y^2}$$

   *Application* ($p = 13$, $a = 6$, $m = 3$) : les couples $(0, 0)$ et $(1, 2)$ donnent $0$ et $1 + 6 \times 2 = 13$, qui ont le même reste $0$. Donc $u = 1$, $v = 2$, et $1^2 + 3 \times 2^2 = 13$.

:::intuition
On cherche deux petits nombres $u$, $v$ « reliés par $a$ » : le principe des tiroirs garantit qu'ils existent, et leur petitesse force $u^2 + 3v^2$ à valoir exactement $p$ (à un facteur près qu'on élimine).
:::

:::trap
Un multiple de $p$ entre $0$ et $4p$ peut valoir $p$, $2p$ **ou** $3p$ : il faut traiter les trois cas.
:::

:::remark[Pour aller plus loin]
Le résultat a été énoncé par Fermat et démontré par Euler. Le point admis ($a^2 \equiv -3$) vient du fait que, lorsque $3$ divise $p - 1$, il existe un $\omega \not\equiv 1$ avec $\omega^3 \equiv 1 \ [p]$, et alors $(2\omega + 1)^2 \equiv -3$. Même méthode pour $p \equiv 1 \ [4] \iff p = x^2 + y^2$ (Fermat).
:::
