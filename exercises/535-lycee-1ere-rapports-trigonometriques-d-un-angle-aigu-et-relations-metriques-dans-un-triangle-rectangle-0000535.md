---
uid: "0000535"
school: "lycee"
level: "1ere"
section: null
chapter: "Rapports Trigonométriques d'un Angle Aigu et Relations Métriques dans un Triangle Rectangle"
source: "Axiomaths"
title: "Synthèse : trois formules trigonométriques, puis cos x = 5/13"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["trigonometrie", "formules", "angle-aigu", "pilote"]
provenance: "own"
idea: "sin2-plus-cos2"
dressing: "formules avec 1 ± cos x, puis valeur de cos x donnée"
rung: 2
batch: "2026-12-04-revision-1ere-pilote"
audience: "pilote"
---

Soit $x$ un angle aigu.

1. Démontrer que $\sin^3x+\cos^3x=(\sin x+\cos x)(1-\sin x\cos x)$.

2. Démontrer que $\dfrac{\sin x}{1-\cos x}-\dfrac{\sin x}{1+\cos x}=\dfrac{2}{\tan x}$.

3. Démontrer que $\Big(1+\dfrac{1}{\cos x}\Big)\Big(1-\dfrac{1}{\cos x}\Big)=-\tan^2x$.

4. On suppose que $\cos x=\dfrac{5}{13}$.

   a. Calculer $\sin x$ et $\tan x$.

   b. En déduire les valeurs exactes des trois expressions des questions 1), 2) et 3).

---

## Solution

:::property[Relations fondamentales]
Pour tout angle aigu $x$ : $\boxed{\sin^2x+\cos^2x=1}$ et $\boxed{\tan x=\dfrac{\sin x}{\cos x}}$.
:::

1.
   :::property[Somme de deux cubes]
   $\boxed{u^3+v^3=(u+v)(u^2-uv+v^2)}$ pour tous réels $u$, $v$.
   :::

   Avec $u=\sin x$, $v=\cos x$, et $u^2+v^2=1$ :

   $$\displaystyle \sin^3x+\cos^3x=(\sin x+\cos x)(\sin^2x+\cos^2x-\sin x\cos x)$$

   $$\displaystyle =\boxed{(\sin x+\cos x)(1-\sin x\cos x)}$$

2. Dénominateur commun $(1-\cos x)(1+\cos x)=1-\cos^2x=\sin^2x$ :

   $$\displaystyle \dfrac{\sin x}{1-\cos x}-\dfrac{\sin x}{1+\cos x}=\dfrac{\sin x\,(1+\cos x)-\sin x\,(1-\cos x)}{\sin^2x}$$

   $$\displaystyle =\dfrac{2\sin x\cos x}{\sin^2x}=\dfrac{2\cos x}{\sin x}=\boxed{\dfrac{2}{\tan x}}$$

3. On reconnaît $(1+y)(1-y)=1-y^2$ avec $y=\dfrac1{\cos x}$ :

   $$\displaystyle \Big(1+\dfrac{1}{\cos x}\Big)\Big(1-\dfrac{1}{\cos x}\Big)=1-\dfrac{1}{\cos^2x}=\dfrac{\cos^2x-1}{\cos^2x}$$

   Or $\cos^2x-1=-\sin^2x$ :

   $$\displaystyle \Big(1+\dfrac{1}{\cos x}\Big)\Big(1-\dfrac{1}{\cos x}\Big)=-\dfrac{\sin^2x}{\cos^2x}=\boxed{-\tan^2x}$$

4.
   a.
      $$\displaystyle \sin^2x=1-\cos^2x=1-\dfrac{25}{169}=\dfrac{144}{169}$$

      $x$ est aigu, donc $\sin x>0$ :

      $$\displaystyle \sin x=\boxed{\dfrac{12}{13}}$$

      $$\displaystyle \tan x=\dfrac{\sin x}{\cos x}=\dfrac{12}{13}\times\dfrac{13}{5}=\boxed{\dfrac{12}{5}}$$

   b. **Expression de 1)** : $\sin x+\cos x=\dfrac{17}{13}$ et $\sin x\cos x=\dfrac{60}{169}$.

      $$\displaystyle \sin^3x+\cos^3x=\dfrac{17}{13}\times\Big(1-\dfrac{60}{169}\Big)=\dfrac{17}{13}\times\dfrac{109}{169}=\boxed{\dfrac{1853}{2197}}$$

      **Expression de 2)** :

      $$\displaystyle \dfrac{2}{\tan x}=2\times\dfrac{5}{12}=\boxed{\dfrac56}$$

      **Expression de 3)** :

      $$\displaystyle -\tan^2x=\boxed{-\dfrac{144}{25}}$$

:::intuition
Chaque expression compliquée se ramène, grâce à $\sin^2x+\cos^2x=1$, à une expression simple en $\tan x$ ou en $\sin x\cos x$.
:::

:::trap
À la question 2), chercher le dénominateur commun sans reconnaître $1-\cos^2x=\sin^2x$ : le calcul ne se simplifie plus.
:::
