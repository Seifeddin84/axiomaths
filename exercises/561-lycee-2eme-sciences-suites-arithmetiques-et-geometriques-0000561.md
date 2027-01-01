---
uid: "0000561"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Suites Arithmétiques et Géométriques"
source: "Axiomaths"
title: "Synthèse : trois termes connus pour retrouver toute la suite"
country: "Tunisie"
year: 2027
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["suites", "suite-geometrique", "suite-auxiliaire", "systeme", "terme-general", "synthese"]
provenance: "own"
idea: "suite-auxiliaire"
dressing: "récurrence à déterminer à partir de trois termes"
rung: 3
batch: "2027-01-01-suites-2sc-trois-termes"
---

On considère une suite $(U_n)$ dont on connaît trois termes : $U_0 = 10$, $U_1 = 8$ et $U_2 = 7$. On sait aussi qu'il existe deux réels $a$ et $b$ tels que $U_{n+1} = a\,U_n + b$ pour tout $n \in \mathbb{N}$.

1. Montrer que la suite $(U_n)$ n'est ni arithmétique ni géométrique.

2. Écrire deux équations vérifiées par $a$ et $b$, puis montrer que $a = \dfrac{1}{2}$ et $b = 3$.

3. Pour tout $n \in \mathbb{N}$, on pose $V_n = U_n - 6$.

   a. Montrer que $(V_n)$ est une suite géométrique de raison $\dfrac{1}{2}$. Préciser $V_0$.

   b. Exprimer $V_n$ en fonction de $n$.

4. En déduire $U_n$ en fonction de $n$, puis vérifier la formule pour $n = 2$.

5. Calculer $U_5$.

---

## Solution

:::property[Ni arithmétique, ni géométrique]
Soit $A$, $B$, $C$ trois termes consécutifs d'une suite.

Si $A + C \neq 2B$, la suite n'est pas arithmétique.

Si $A \times C \neq B^2$, la suite n'est pas géométrique.
:::

:::property[Suite géométrique]
Si $V_{n+1} = q \times V_n$ pour tout $n \in \mathbb{N}$, avec $q$ constant et non nul, alors $(V_n)$ est géométrique de raison $q$ et :

$\boxed{V_n = V_0 \times q^n}$
:::

1. On prend $A = 10$, $B = 8$ et $C = 7$.

   $$\displaystyle U_0 + U_2 = 10 + 7 = 17$$

   $$\displaystyle 2U_1 = 2 \times 8 = 16$$

   Comme $17 \neq 16$, la suite $(U_n)$ **n'est pas** arithmétique.

   $$\displaystyle U_0 \times U_2 = 10 \times 7 = 70$$

   $$\displaystyle U_1^2 = 8^2 = 64$$

   Comme $70 \neq 64$, la suite $(U_n)$ **n'est pas** géométrique.

2. On écrit $U_{n+1} = a\,U_n + b$ pour $n = 0$, puis pour $n = 1$ :

   $$\displaystyle U_1 = a\,U_0 + b \quad \text{et} \quad U_2 = a\,U_1 + b$$

   On remplace par les valeurs connues :

   $$\begin{cases} 10a + b = 8 \\ 8a + b = 7 \end{cases}$$

   On soustrait la deuxième équation de la première : $b$ disparaît.

   $$\displaystyle 10a - 8a = 8 - 7$$

   $$\displaystyle 2a = 1$$

   $\boxed{a = \dfrac{1}{2}}$

   On remplace $a$ dans la première équation :

   $$\displaystyle 10 \times \dfrac{1}{2} + b = 8$$

   $$\displaystyle 5 + b = 8$$

   $\boxed{b = 3}$

   Donc $U_{n+1} = \dfrac{1}{2}\,U_n + 3$ pour tout $n \in \mathbb{N}$.

3.
   a. On part de la définition de $V_n$, au rang $n+1$ :

      $$\displaystyle V_{n+1} = U_{n+1} - 6$$

      On remplace $U_{n+1}$ par $\dfrac{1}{2}\,U_n + 3$ :

      $$\displaystyle V_{n+1} = \dfrac{1}{2}\,U_n + 3 - 6 = \dfrac{1}{2}\,U_n - 3$$

      On met $\dfrac{1}{2}$ en facteur, sachant que $3 = \dfrac{1}{2} \times 6$ :

      $$\displaystyle V_{n+1} = \dfrac{1}{2}\,(U_n - 6)$$

      Or $U_n - 6 = V_n$. Donc :

      $\boxed{V_{n+1} = \dfrac{1}{2}\,V_n}$

      $(V_n)$ est géométrique de raison $q = \dfrac{1}{2}$.

      $$\displaystyle V_0 = U_0 - 6 = 10 - 6 = 4$$

   b. On utilise $V_n = V_0 \times q^n$ :

      $\boxed{V_n = 4 \times \left(\dfrac{1}{2}\right)^n}$

4. De $V_n = U_n - 6$, on tire $U_n = V_n + 6$. Donc :

   $\boxed{U_n = 6 + 4 \times \left(\dfrac{1}{2}\right)^n}$

   Vérification pour $n = 2$ : $6 + 4 \times \dfrac{1}{4} = 6 + 1 = 7$. C'est bien $U_2$.

5. Pour $n = 5$, on a $\left(\dfrac{1}{2}\right)^5 = \dfrac{1}{32}$ :

   $$\displaystyle U_5 = 6 + 4 \times \dfrac{1}{32} = 6 + \dfrac{1}{8} = \dfrac{49}{8}$$

:::intuition
Les trois termes servent deux fois : pour éliminer les deux natures simples, puis pour trouver la règle qui fabrique la suite.
:::

:::trap
$V_{n+1} = \dfrac{1}{2}\,U_n - 3$ n'est pas encore la conclusion : il faut factoriser pour faire apparaître $V_n$.
:::

La même idée, sans que la constante soit donnée : [exercice n°588](/lycee/2eme/sciences/suites-arithmetiques-et-geometriques#ex-0000588).
