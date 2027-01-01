---
uid: "0000541"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Quand le premier terme est de rang 1"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["suites", "suite-arithmetique", "terme-general", "recherche-d-erreur"]
provenance: "own"
idea: "suite-arithmetique-bases"
dressing: "recherche de l'erreur, premier terme de rang 1"
rung: 4
batch: "2027-01-01-suites-2sc-arithmetiques"
---

$(U_n)$ est la suite arithmétique définie pour tout entier $n \geq 1$, de premier terme $U_1 = 4$ et de raison $r = 3$.

1. Calculer $U_2$, $U_3$ et $U_4$.

2. Un élève écrit : « $U_n = 4 + 3n$ ». Calculer $4 + 3n$ pour $n = 1$. Que peut-on conclure ?

3. Combien de fois ajoute-t-on la raison pour passer de $U_1$ à $U_4$ ? Et pour passer de $U_1$ à $U_n$ ?

4. En déduire que $U_n = 3n + 1$ pour tout $n \geq 1$, puis vérifier cette formule pour $n = 4$.

5. Calculer $U_{20}$.

---

## Solution

1. On ajoute $3$ à chaque étape :

   $$\displaystyle U_2 = 4 + 3 = 7$$

   $$\displaystyle U_3 = 7 + 3 = 10$$

   $$\displaystyle U_4 = 10 + 3 = 13$$

2. Pour $n = 1$ :

   $$\displaystyle 4 + 3 \times 1 = 7$$

   Or $U_1 = 4$, et $7 \neq 4$.

   La formule de l'élève est donc **fausse**.

3. De $U_1$ à $U_4$, on passe par $U_2$, $U_3$ et $U_4$ : on ajoute la raison $3$ fois, et $3 = 4 - 1$.

   De $U_1$ à $U_n$, on ajoute donc la raison $(n - 1)$ fois.

4.
   :::property[Terme général à partir de $U_1$]
   Si le premier terme est $U_1$, alors pour tout $n \geq 1$ :

   $\boxed{U_n = U_1 + (n - 1)\,r}$
   :::

   On remplace $U_1$ par $4$ et $r$ par $3$ :

   $$\displaystyle U_n = 4 + (n - 1) \times 3$$

   On développe :

   $$\displaystyle U_n = 4 + 3n - 3$$

   $\boxed{U_n = 3n + 1}$

   Vérification pour $n = 4$ : $3 \times 4 + 1 = 13$. C'est bien la valeur de $U_4$ trouvée à la question 1.

5. Pour $n = 20$ :

   $$\displaystyle U_{20} = 3 \times 20 + 1 = 61$$

:::intuition
Le nombre de pas est la différence des rangs. De $U_1$ à $U_n$, il y a $n - 1$ pas.
:::

:::trap
La formule $U_n = U_0 + n\,r$ ne s'utilise qu'avec $U_0$. Il suffit de tester la formule sur le premier terme pour repérer l'erreur.
:::
