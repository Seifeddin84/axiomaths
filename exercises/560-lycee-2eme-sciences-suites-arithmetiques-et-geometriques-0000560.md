---
uid: "0000560"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Synthèse : passer à l'inverse pour trouver une suite arithmétique"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["suites", "suite-arithmetique", "suite-auxiliaire", "inverse", "terme-general", "synthese"]
provenance: "own"
idea: "suite-auxiliaire"
dressing: "suite auxiliaire arithmétique obtenue par l'inverse"
rung: 3
batch: "2027-01-01-suites-2sc-trois-termes"
---

On considère la suite $(U_n)$ définie par $U_0 = 3$ et $U_{n+1} = \dfrac{3U_n}{U_n + 3}$ pour tout $n \in \mathbb{N}$. On admet que $U_n > 0$ pour tout $n \in \mathbb{N}$.

1. Montrer que $U_1 = \dfrac{3}{2}$ et $U_2 = 1$.

2. En utilisant ces trois termes, montrer que la suite $(U_n)$ n'est ni arithmétique ni géométrique.

3. Pour tout $n \in \mathbb{N}$, on pose $V_n = \dfrac{1}{U_n}$.

   a. Calculer $V_0$, $V_1$ et $V_2$, puis vérifier que $V_0 + V_2 = 2V_1$. Cela suffit-il pour affirmer que $(V_n)$ est arithmétique ?

   b. Montrer que $V_{n+1} = V_n + \dfrac{1}{3}$ pour tout $n \in \mathbb{N}$. Conclure.

   c. Exprimer $V_n$ en fonction de $n$.

4. En déduire que $U_n = \dfrac{3}{n + 1}$ pour tout $n \in \mathbb{N}$.

5. Déterminer l'entier $n$ tel que $U_n = \dfrac{1}{4}$.

---

## Solution

:::property[Ni arithmétique, ni géométrique]
Soit $A$, $B$, $C$ trois termes consécutifs d'une suite.

Si $A + C \neq 2B$, la suite n'est pas arithmétique.

Si $A \times C \neq B^2$, la suite n'est pas géométrique.
:::

:::property[Suite arithmétique]
Si $V_{n+1} = V_n + r$ pour tout $n \in \mathbb{N}$, avec $r$ constant, alors $(V_n)$ est arithmétique de raison $r$ et :

$\boxed{V_n = V_0 + n\,r}$
:::

1. On remplace $U_0$ par $3$ :

   $$\displaystyle U_1 = \dfrac{3 \times 3}{3 + 3} = \dfrac{9}{6} = \dfrac{3}{2}$$

   On remplace $U_1$ par $\dfrac{3}{2}$. Le numérateur vaut $3 \times \dfrac{3}{2} = \dfrac{9}{2}$.

   Le dénominateur vaut $\dfrac{3}{2} + 3 = \dfrac{3}{2} + \dfrac{6}{2} = \dfrac{9}{2}$.

   Le numérateur et le dénominateur sont égaux, donc $U_2 = 1$.

2. On prend $A = U_0 = 3$, $B = U_1 = \dfrac{3}{2}$ et $C = U_2 = 1$.

   $$\displaystyle U_0 + U_2 = 3 + 1 = 4$$

   $$\displaystyle 2U_1 = 2 \times \dfrac{3}{2} = 3$$

   Comme $4 \neq 3$, la suite $(U_n)$ **n'est pas** arithmétique.

   $$\displaystyle U_0 \times U_2 = 3 \times 1 = 3$$

   $$\displaystyle U_1^2 = \left(\dfrac{3}{2}\right)^2 = \dfrac{9}{4}$$

   Comme $3 \neq \dfrac{9}{4}$, la suite $(U_n)$ **n'est pas** géométrique.

3.
   a. On prend l'inverse de chaque terme :

      $$\displaystyle V_0 = \dfrac{1}{U_0} = \dfrac{1}{3}$$

      $$\displaystyle V_1 = \dfrac{1}{U_1} = \dfrac{2}{3}$$

      $$\displaystyle V_2 = \dfrac{1}{U_2} = 1$$

      On vérifie :

      $$\displaystyle V_0 + V_2 = \dfrac{1}{3} + 1 = \dfrac{4}{3}$$

      $$\displaystyle 2V_1 = 2 \times \dfrac{2}{3} = \dfrac{4}{3}$$

      L'égalité est vraie, mais elle **ne suffit pas** : elle ne concerne que trois termes. Il faut une preuve pour tout $n$.

   b. On part de $V_{n+1}$, l'inverse de $U_{n+1}$ :

      $$\displaystyle V_{n+1} = \dfrac{1}{U_{n+1}} = \dfrac{U_n + 3}{3U_n}$$

      On sépare la fraction en deux :

      $$\displaystyle V_{n+1} = \dfrac{U_n}{3U_n} + \dfrac{3}{3U_n}$$

      On simplifie chaque fraction :

      $$\displaystyle V_{n+1} = \dfrac{1}{3} + \dfrac{1}{U_n}$$

      Or $\dfrac{1}{U_n} = V_n$. Donc :

      $\boxed{V_{n+1} = V_n + \dfrac{1}{3}}$

      $(V_n)$ est arithmétique de raison $r = \dfrac{1}{3}$ et de premier terme $V_0 = \dfrac{1}{3}$.

   c. On utilise $V_n = V_0 + n\,r$ :

      $$\displaystyle V_n = \dfrac{1}{3} + n \times \dfrac{1}{3}$$

      $\boxed{V_n = \dfrac{n + 1}{3}}$

4. De $V_n = \dfrac{1}{U_n}$, on tire $U_n = \dfrac{1}{V_n}$. Donc :

   $\boxed{U_n = \dfrac{3}{n + 1}}$

   Contrôle : pour $n = 1$, on trouve $\dfrac{3}{2}$, et pour $n = 2$, on trouve $\dfrac{3}{3} = 1$.

5. On résout l'équation $U_n = \dfrac{1}{4}$ :

   $$\displaystyle \dfrac{3}{n + 1} = \dfrac{1}{4}$$

   On fait le produit en croix :

   $$\displaystyle n + 1 = 3 \times 4 = 12$$

   $\boxed{n = 11}$

:::intuition
$U_n$ est au numérateur et au dénominateur ; en prenant l'inverse, la fraction se sépare en deux morceaux simples.
:::

:::trap
L'inverse de $\dfrac{3U_n}{U_n + 3}$ est $\dfrac{U_n + 3}{3U_n}$ : on retourne **toute** la fraction.
:::

Une autre suite étudiée par l'inverse : [exercice n°105](/lycee/2eme/sciences/suites-arithmetiques-et-geometriques#ex-0000105).
