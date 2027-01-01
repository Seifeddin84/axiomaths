---
uid: "0000533"
school: "lycee"
level: "1ere"
section: null
chapter: "Rapports Trigonométriques d'un Angle Aigu et Relations Métriques dans un Triangle Rectangle"
source: "Axiomaths"
title: "Synthèse : trois formules trigonométriques, puis tan x = 2"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["trigonometrie", "formules", "angle-aigu", "pilote"]
provenance: "own"
idea: "sin2-plus-cos2"
dressing: "formules avec 1/tan x, puis valeur de tan x donnée"
rung: 2
batch: "2026-12-04-revision-1ere-pilote"
audience: "pilote"
---

Soit $x$ un angle aigu.

1. Démontrer que $1+\dfrac{1}{\tan^2x}=\dfrac{1}{\sin^2x}$.

2. Démontrer que $(\sin x+\cos x)\Big(\tan x+\dfrac{1}{\tan x}\Big)=\dfrac{1}{\sin x}+\dfrac{1}{\cos x}$.

3. Démontrer que $\tan^2x-\sin^2x=\tan^2x\cdot\sin^2x$.

4. On suppose que $\tan x=2$.

   a. En utilisant 1), calculer $\sin x$, puis $\cos x$.

   b. En déduire la valeur de $\dfrac{1}{\sin x}+\dfrac{1}{\cos x}$ et celle de $\tan^2x-\sin^2x$.

---

## Solution

:::property[Relations fondamentales]
Pour tout angle aigu $x$ : $\boxed{\sin^2x+\cos^2x=1}$ et $\boxed{\tan x=\dfrac{\sin x}{\cos x}}$.
:::

1. $\dfrac{1}{\tan x}=\dfrac{\cos x}{\sin x}$, donc :

   $$\displaystyle 1+\dfrac{1}{\tan^2x}=1+\dfrac{\cos^2x}{\sin^2x}=\dfrac{\sin^2x+\cos^2x}{\sin^2x}=\boxed{\dfrac{1}{\sin^2x}}$$

2. On simplifie d'abord la deuxième parenthèse :

   $$\displaystyle \tan x+\dfrac{1}{\tan x}=\dfrac{\sin x}{\cos x}+\dfrac{\cos x}{\sin x}=\dfrac{\sin^2x+\cos^2x}{\sin x\cos x}=\dfrac{1}{\sin x\cos x}$$

   Donc :

   $$\displaystyle (\sin x+\cos x)\Big(\tan x+\dfrac{1}{\tan x}\Big)=\dfrac{\sin x+\cos x}{\sin x\cos x}=\dfrac{\sin x}{\sin x\cos x}+\dfrac{\cos x}{\sin x\cos x}$$

   $$\displaystyle =\boxed{\dfrac{1}{\cos x}+\dfrac{1}{\sin x}}$$

3. On factorise par $\sin^2x$ :

   $$\displaystyle \tan^2x-\sin^2x=\dfrac{\sin^2x}{\cos^2x}-\sin^2x=\sin^2x\cdot\dfrac{1-\cos^2x}{\cos^2x}$$

   Or $1-\cos^2x=\sin^2x$ :

   $$\displaystyle \tan^2x-\sin^2x=\sin^2x\cdot\dfrac{\sin^2x}{\cos^2x}=\boxed{\tan^2x\cdot\sin^2x}$$

4.
   a. D'après 1) avec $\tan x=2$ :

      $$\displaystyle \dfrac{1}{\sin^2x}=1+\dfrac14=\dfrac54$$

      $$\displaystyle \text{donc}\quad \sin^2x=\dfrac45$$

      $x$ est aigu, donc $\sin x>0$ :

      $$\displaystyle \sin x=\dfrac{2}{\sqrt5}=\boxed{\dfrac{2\sqrt5}{5}}$$

      Puis $\cos x=\dfrac{\sin x}{\tan x}$ :

      $$\displaystyle \cos x=\dfrac{2\sqrt5}{5}\times\dfrac12=\boxed{\dfrac{\sqrt5}{5}}$$

   b. D'après 2), avec $\sin x+\cos x=\dfrac{3\sqrt5}{5}$ et $\tan x+\dfrac1{\tan x}=2+\dfrac12=\dfrac52$ :

      $$\displaystyle \dfrac{1}{\sin x}+\dfrac{1}{\cos x}=\dfrac{3\sqrt5}{5}\times\dfrac52=\boxed{\dfrac{3\sqrt5}{2}}$$

      D'après 3) :

      $$\displaystyle \tan^2x-\sin^2x=\tan^2x\cdot\sin^2x=4\times\dfrac45=\boxed{\dfrac{16}{5}}$$

      Contrôle direct : $\tan^2x-\sin^2x=4-\dfrac45=\dfrac{16}{5}$.

:::intuition
Chaque formule se démontre en tout écrivant avec $\sin x$ et $\cos x$, puis en utilisant $\sin^2x+\cos^2x=1$.
:::

:::trap
Écrire $\sin x=\pm\dfrac{2\sqrt5}{5}$ : l'angle est aigu, le sinus est positif.
:::
