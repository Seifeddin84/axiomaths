---
uid: "0000573"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Une formule, quatre inconnues (suite géométrique)"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-geometrique", "terme-general", "raison", "rang"]
provenance: "own"
idea: "suite-geometrique-bases"
dressing: "retrouver U0, q, n ou Un dans un tableau"
rung: 1
batch: "2027-01-01-suites-2sc-applications-geometriques"
---

Chaque ligne du tableau concerne une suite géométrique de premier terme $U_0$ et de raison $q > 0$. Calculer le nombre manquant.

| Cas | $U_0$ | $q$ | $n$ | $U_n$ |
|---|---|---|---|---|
| a | $3$ | $2$ | $5$ | $\square$ |
| b | $\square$ | $3$ | $4$ | $162$ |
| c | $5$ | $\square$ | $2$ | $80$ |
| d | $7$ | $2$ | $\square$ | $448$ |
| e | $\square$ | $\dfrac{1}{2}$ | $3$ | $6$ |

---

## Solution

:::property[Terme général d'une suite géométrique]
Si $(U_n)$ est géométrique de raison $q$ non nulle, alors pour tout $n \in \mathbb{N}$ :

$\boxed{U_n = U_0 \times q^n}$
:::

On remplace dans cette égalité les trois nombres connus, puis on calcule le quatrième.

**Cas a.** On cherche $U_5$.

$$U_5 = 3 \times 2^5 = 3 \times 32$$

$\boxed{U_5 = 96}$

**Cas b.** On cherche $U_0$.

$$162 = U_0 \times 3^4 = 81\,U_0$$

$$U_0 = \dfrac{162}{81}$$

$\boxed{U_0 = 2}$

**Cas c.** On cherche $q$, avec $q > 0$.

$$80 = 5 \times q^2$$

$$q^2 = 16$$

$\boxed{q = 4}$

**Cas d.** On cherche le rang $n$.

$$448 = 7 \times 2^n$$

$$2^n = \dfrac{448}{7} = 64$$

Or $64 = 2^6$.

$\boxed{n = 6}$

**Cas e.** On cherche $U_0$.

$$6 = U_0 \times \left(\dfrac{1}{2}\right)^3 = \dfrac{U_0}{8}$$

$$U_0 = 6 \times 8$$

$\boxed{U_0 = 48}$

:::intuition
Une seule formule relie les quatre nombres $U_0$, $q$, $n$ et $U_n$ : trois d'entre eux donnent le quatrième.
:::

:::trap
Au cas c, $q^2 = 16$ donne aussi $q = -4$ : c'est la condition $q > 0$ qui permet de choisir.
:::
