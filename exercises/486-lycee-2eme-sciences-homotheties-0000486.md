---
uid: "0000486"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Homothéties"
source: "Axiomaths"
title: "Les diagonales d'un trapèze"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["homothetie", "trapeze", "diagonales", "rapport"]
provenance: "adapted"
adapted_from: "résultat classique (diagonales d'un trapèze), démontré avec une homothétie"
idea: "triangles-semblables"
dressing: "homothétie dans un trapèze"
rung: 5
---

Soit $ABCD$ un trapèze de bases $[AB]$ et $[CD]$, avec $(AB) \parallel (CD)$, $AB = 6$ et $CD = 4$. Ses diagonales $[AC]$ et $[BD]$ se coupent en $O$.

![Figure](/exercises/images/486-lycee-2eme-sciences-homotheties-0000486.png)

Soit $h$ l'homothétie de centre $O$ qui transforme $A$ en $C$.

1. Montrer que $h(B) = D$.

2. Déterminer le rapport $k$ de $h$.

3. On donne $AC = 10$. Calculer $OA$ et $OC$.

4. Montrer que $\dfrac{OC}{OA} = \dfrac{OD}{OB} = \dfrac{CD}{AB}$.

---
## Solution

:::property[Homothétie]
Si $h$ est l'homothétie de centre $O$ et de rapport $k$, et si $h(M) = M'$, $h(N) = N'$, alors $\overrightarrow{M'N'} = k\,\overrightarrow{MN}$ et $M'N' = |k|\,MN$.

L'image d'une droite est une droite parallèle ; une droite passant par $O$ est invariante.
:::

1. $h$ transforme la droite $(AB)$ en la droite parallèle à $(AB)$ passant par $h(A) = C$ : c'est $(CD)$.

   $(BD)$ passe par le centre $O$ : elle est invariante.

   $B$ est sur $(AB)$ et sur $(BD)$, donc $h(B)$ est sur $(CD)$ et sur $(BD)$ : $h(B) = D$.

2. D'après le rappel, $\overrightarrow{CD} = k\,\overrightarrow{AB}$. Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{CD}$ sont de sens contraires (côtés opposés du trapèze), donc $k < 0$ et :

   $$\displaystyle |k| = \dfrac{CD}{AB} = \dfrac{4}{6} = \dfrac{2}{3} \implies \boxed{k = -\dfrac{2}{3}}$$

3. $\overrightarrow{OC} = -\dfrac{2}{3}\,\overrightarrow{OA}$ : $O$ est entre $A$ et $C$, et $OC = \dfrac{2}{3}\,OA$.

   $$\displaystyle AC = OA + OC = OA + \dfrac{2}{3}\,OA = \dfrac{5}{3}\,OA = 10 \implies OA = 6, \quad OC = 4$$

4. D'après le rappel, $OC = |k|\,OA$, $OD = |k|\,OB$ et $CD = |k|\,AB$ : les trois rapports valent $|k| = \dfrac{2}{3}$.

:::intuition
Dans un trapèze, une petite base est l'image de la grande par une homothétie centrée au point de concours des diagonales.
:::

:::remark[Et les côtés non parallèles ?]
Les droites $(AD)$ et $(BC)$ se coupent aussi au centre d'une homothétie, de rapport **positif** cette fois : voir l'[exercice n°476](/lycee/2eme/sciences/homotheties#ex-0000476).
:::

:::remark[Un nom pour ces triangles : triangles semblables]
Les triangles $OAB$ et $OCD$ ont leurs angles égaux deux à deux **et** leurs côtés correspondants proportionnels. On dit qu'ils sont **semblables** : l'un est un « agrandissement » de l'autre, éventuellement retourné. C'est l'objet de l'activité 35 du chapitre « Trigonométrie et mesure des grandeurs ». Ici, on l'a démontré avec les outils du cours, sans utiliser ce mot.
:::
