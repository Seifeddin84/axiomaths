---
uid: "0000563"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Une formule, quatre inconnues"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-arithmetique", "terme-general", "raison", "rang"]
provenance: "own"
idea: "suite-arithmetique-bases"
dressing: "retrouver U0, r, n ou Un dans un tableau"
rung: 1
batch: "2027-01-01-suites-2sc-applications-arithmetiques"
---

Chaque ligne du tableau concerne une suite arithmétique de premier terme $U_0$ et de raison $r$. Calculer le nombre manquant.

| Cas | $U_0$ | $r$ | $n$ | $U_n$ |
|---|---|---|---|---|
| a | $4$ | $3$ | $10$ | $\square$ |
| b | $\square$ | $5$ | $8$ | $33$ |
| c | $50$ | $\square$ | $12$ | $14$ |
| d | $-6$ | $4$ | $\square$ | $70$ |
| e | $\square$ | $-2$ | $20$ | $-15$ |

---

## Solution

:::property[Terme général d'une suite arithmétique]
Si $(U_n)$ est arithmétique de raison $r$, alors pour tout $n \in \mathbb{N}$ :

$\boxed{U_n = U_0 + n\,r}$
:::

On remplace dans cette égalité les trois nombres connus, puis on calcule le quatrième.

**Cas a.** On cherche $U_{10}$.

$$U_{10} = 4 + 10 \times 3 = 4 + 30$$

$\boxed{U_{10} = 34}$

**Cas b.** On cherche $U_0$.

$$33 = U_0 + 8 \times 5$$

$$U_0 = 33 - 40$$

$\boxed{U_0 = -7}$

**Cas c.** On cherche $r$.

$$14 = 50 + 12r$$

$$12r = 14 - 50 = -36$$

$$r = \dfrac{-36}{12}$$

$\boxed{r = -3}$

**Cas d.** On cherche le rang $n$.

$$70 = -6 + 4n$$

$$4n = 70 + 6 = 76$$

$$n = \dfrac{76}{4}$$

$\boxed{n = 19}$

**Cas e.** On cherche $U_0$.

$$-15 = U_0 + 20 \times (-2)$$

$$-15 = U_0 - 40$$

$$U_0 = -15 + 40$$

$\boxed{U_0 = 25}$

:::intuition
Une seule formule relie les quatre nombres $U_0$, $r$, $n$ et $U_n$ : trois d'entre eux donnent toujours le quatrième.
:::

:::trap
Au cas c, la suite passe de $50$ à $14$ : elle diminue, donc la raison doit être négative. C'est un contrôle gratuit.
:::
