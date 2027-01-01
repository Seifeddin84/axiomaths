---
uid: "0000564"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "De dix en dix"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-arithmetique", "terme-general", "calcul-de-termes"]
provenance: "own"
idea: "suite-arithmetique-bases"
dressing: "calculer U10, U20, U30 et observer le saut"
rung: 1
batch: "2027-01-01-suites-2sc-applications-arithmetiques"
---

1. $(U_n)$ est la suite arithmétique de premier terme $U_0 = 7$ et de raison $r = 6$.

   a. Exprimer $U_n$ en fonction de $n$.

   b. Calculer $U_{10}$, $U_{20}$ et $U_{100}$.

   c. Calculer $U_{20} - U_{10}$. Quel est le lien avec la raison ? En déduire $U_{30}$ à partir de $U_{20}$.

2. $(V_n)$ est la suite arithmétique de premier terme $V_0 = \dfrac{3}{2}$ et de raison $r' = -\dfrac{1}{4}$.

   a. Exprimer $V_n$ en fonction de $n$.

   b. Calculer $V_{10}$ et $V_{20}$, puis vérifier que $V_{20} - V_{10} = 10r'$.

---

## Solution

:::property[Terme général d'une suite arithmétique]
Si $(U_n)$ est arithmétique de raison $r$, alors pour tout $n \in \mathbb{N}$ :

$\boxed{U_n = U_0 + n\,r}$
:::

1.
   a. On remplace $U_0$ par $7$ et $r$ par $6$ :

      $\boxed{U_n = 7 + 6n}$

   b. On remplace $n$ par $10$, par $20$, puis par $100$ :

      $$\displaystyle U_{10} = 7 + 6 \times 10 = 67$$

      $$\displaystyle U_{20} = 7 + 6 \times 20 = 127$$

      $$\displaystyle U_{100} = 7 + 6 \times 100 = 607$$

   c. On calcule :

      $$\displaystyle U_{20} - U_{10} = 127 - 67 = 60 = 10 \times 6$$

      De $U_{10}$ à $U_{20}$, on ajoute $10$ fois la raison.

      De $U_{20}$ à $U_{30}$, on ajoute encore $10$ fois la raison, donc $60$ :

      $\boxed{U_{30} = 127 + 60 = 187}$

2.
   a. On remplace $V_0$ par $\dfrac{3}{2}$ et $r'$ par $-\dfrac{1}{4}$ :

      $\boxed{V_n = \dfrac{3}{2} - \dfrac{n}{4}}$

   b. On remplace $n$ par $10$, puis par $20$ :

      $$\displaystyle V_{10} = \dfrac{3}{2} - \dfrac{10}{4} = \dfrac{6}{4} - \dfrac{10}{4} = \dfrac{-4}{4} = -1$$

      $$\displaystyle V_{20} = \dfrac{3}{2} - \dfrac{20}{4} = \dfrac{3}{2} - 5 = -\dfrac{7}{2}$$

      On calcule la différence :

      $$\displaystyle V_{20} - V_{10} = -\dfrac{7}{2} + 1 = -\dfrac{5}{2}$$

      D'autre part :

      $$\displaystyle 10r' = -\dfrac{10}{4} = -\dfrac{5}{2}$$

      Les deux résultats sont égaux.

:::intuition
Dix pas de longueur $r$ font un grand pas de longueur $10r$ : en avançant de dix en dix, on obtient encore une suite arithmétique.
:::

:::trap
$U_{20}$ n'est pas le double de $U_{10}$ : ici $2 \times 67 = 134$, alors que $U_{20} = 127$.
:::
