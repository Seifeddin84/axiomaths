---
uid: "0000562"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Synthèse : retirer n pour trouver une suite géométrique"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["suites", "suite-geometrique", "suite-auxiliaire", "terme-general", "synthese"]
provenance: "own"
idea: "suite-auxiliaire"
dressing: "suite auxiliaire géométrique, premier terme de rang 1"
rung: 3
batch: "2027-01-01-suites-2sc-trois-termes"
---

On considère la suite $(U_n)$ définie pour tout entier $n \geq 1$ par $U_1 = 3$ et $U_{n+1} = 2U_n - n + 1$.

1. Calculer $U_2$ et $U_3$.

2. En utilisant $U_1$, $U_2$ et $U_3$, montrer que la suite $(U_n)$ n'est ni arithmétique ni géométrique.

3. Pour tout $n \geq 1$, on pose $V_n = U_n - n$.

   a. Calculer $V_1$, $V_2$ et $V_3$. Quelle semble être la nature de la suite $(V_n)$ ?

   b. Montrer que $V_{n+1} = 2V_n$ pour tout $n \geq 1$. Conclure.

   c. Montrer que $V_n = 2^n$ pour tout $n \geq 1$.

4. En déduire $U_n$ en fonction de $n$.

5. Calculer $U_4$ de deux façons, puis calculer $U_{10}$.

---

## Solution

:::property[Ni arithmétique, ni géométrique]
Soit $A$, $B$, $C$ trois termes consécutifs d'une suite.

Si $A + C \neq 2B$, la suite n'est pas arithmétique.

Si $A \times C \neq B^2$, la suite n'est pas géométrique.
:::

:::property[Suite géométrique de premier terme $V_1$]
Si $V_{n+1} = q \times V_n$ pour tout $n \geq 1$, avec $q$ constant et non nul, alors $(V_n)$ est géométrique de raison $q$ et :

$\boxed{V_n = V_1 \times q^{\,n-1}}$
:::

1. On remplace $n$ par $1$, puis par $2$, dans $U_{n+1} = 2U_n - n + 1$ :

   $$\displaystyle U_2 = 2U_1 - 1 + 1 = 2 \times 3 = 6$$

   $$\displaystyle U_3 = 2U_2 - 2 + 1 = 2 \times 6 - 1 = 11$$

2. On prend $A = U_1 = 3$, $B = U_2 = 6$ et $C = U_3 = 11$.

   $$\displaystyle U_1 + U_3 = 3 + 11 = 14$$

   $$\displaystyle 2U_2 = 2 \times 6 = 12$$

   Comme $14 \neq 12$, la suite $(U_n)$ **n'est pas** arithmétique.

   $$\displaystyle U_1 \times U_3 = 3 \times 11 = 33$$

   $$\displaystyle U_2^2 = 6^2 = 36$$

   Comme $33 \neq 36$, la suite $(U_n)$ **n'est pas** géométrique.

3.
   a. On retire à chaque terme son rang :

      $$\displaystyle V_1 = U_1 - 1 = 3 - 1 = 2$$

      $$\displaystyle V_2 = U_2 - 2 = 6 - 2 = 4$$

      $$\displaystyle V_3 = U_3 - 3 = 11 - 3 = 8$$

      On multiplie par $2$ à chaque pas : la suite $(V_n)$ **semble** géométrique de raison $2$. Il reste à le démontrer.

   b. On écrit $V_{n+1}$ en remplaçant $n$ par $(n+1)$ partout :

      $$\displaystyle V_{n+1} = U_{n+1} - (n+1)$$

      On remplace $U_{n+1}$ par $2U_n - n + 1$ :

      $$\displaystyle V_{n+1} = 2U_n - n + 1 - n - 1$$

      $$\displaystyle V_{n+1} = 2U_n - 2n$$

      On met $2$ en facteur :

      $$\displaystyle V_{n+1} = 2(U_n - n)$$

      Or $U_n - n = V_n$. Donc :

      $\boxed{V_{n+1} = 2V_n}$

      $(V_n)$ est géométrique de raison $q = 2$ et de premier terme $V_1 = 2$.

   c. On utilise $V_n = V_1 \times q^{\,n-1}$ :

      $$\displaystyle V_n = 2 \times 2^{n-1} = 2^{1 + n - 1}$$

      $\boxed{V_n = 2^n}$

4. De $V_n = U_n - n$, on tire $U_n = V_n + n$. Donc :

   $\boxed{U_n = 2^n + n}$

5. Avec la relation de départ, pour $n = 3$ :

   $$\displaystyle U_4 = 2U_3 - 3 + 1 = 2 \times 11 - 2 = 20$$

   Avec la formule :

   $$\displaystyle U_4 = 2^4 + 4 = 16 + 4 = 20$$

   Les deux résultats sont égaux. Pour $n = 10$ :

   $$\displaystyle U_{10} = 2^{10} + 10 = 1024 + 10 = 1034$$

:::intuition
On étudie la suite simple $(V_n)$, puis on revient à $(U_n)$ en rajoutant ce que l'on avait retiré.
:::

:::trap
$V_{n+1} = U_{n+1} - (n+1)$ : ne pas oublier les parenthèses, sinon le signe devant $1$ est faux.
:::
