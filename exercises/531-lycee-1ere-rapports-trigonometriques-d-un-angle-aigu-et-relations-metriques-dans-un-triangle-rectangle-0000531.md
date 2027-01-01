---
uid: "0000531"
school: "lycee"
level: "1ere"
section: null
chapter: "Rapports Trigonométriques d'un Angle Aigu et Relations Métriques dans un Triangle Rectangle"
source: "Axiomaths"
title: "Synthèse : puissances 4 et 6 du sinus et du cosinus"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["trigonometrie", "formules", "angle-aigu", "pilote"]
provenance: "own"
idea: "sin2-plus-cos2"
dressing: "puissances 4 et 6 ramenées au produit sin x cos x"
rung: 3
batch: "2026-12-04-revision-1ere-pilote"
audience: "pilote"
---

Dans ce problème, $x$ désigne un angle aigu.

1. Démontrer que $\sin^4x+\cos^4x=1-2\sin^2x\cos^2x$ et $\sin^6x+\cos^6x=1-3\sin^2x\cos^2x$. (On pourra utiliser $u^3+v^3=(u+v)^3-3uv(u+v)$.)

2. En déduire que le nombre $2(\sin^6x+\cos^6x)-3(\sin^4x+\cos^4x)$ ne dépend pas de $x$.

3. Démontrer que $1+\tan^2x=\dfrac{1}{\cos^2x}$ et que $\tan x+\dfrac{1}{\tan x}=\dfrac{1}{\sin x\cos x}$.

4. On sait que $\sin x+\cos x=\dfrac75$ et que $x<45^\circ$. Calculer $\sin x\cos x$, $\tan x+\dfrac{1}{\tan x}$ et $\sin^4x+\cos^4x$, puis $\sin x$, $\cos x$ et $\tan x$.

---

## Solution

:::property[Relations fondamentales]
Pour tout angle aigu $x$ : $\boxed{\sin^2x+\cos^2x=1}$ et $\boxed{\tan x=\dfrac{\sin x}{\cos x}}$.
:::

1. On pose $u=\sin^2x$, $v=\cos^2x$ et $p=uv=\sin^2x\cos^2x$. On a $u+v=1$.

   **Puissance 4.** $u^2+v^2=(u+v)^2-2uv$ :

   $$\displaystyle \sin^4x+\cos^4x=1^2-2p=\boxed{1-2\sin^2x\cos^2x}$$

   **Puissance 6.** Avec la formule donnée :

   $$\displaystyle \sin^6x+\cos^6x=u^3+v^3=(u+v)^3-3uv(u+v)=1-3p=\boxed{1-3\sin^2x\cos^2x}$$

2. On remplace :

   $$\displaystyle 2(\sin^6x+\cos^6x)-3(\sin^4x+\cos^4x)=2(1-3p)-3(1-2p)=2-6p-3+6p=\boxed{-1}$$

   Le nombre vaut toujours $-1$ : il ne dépend pas de $x$.

3.
   $$\displaystyle 1+\tan^2x=1+\dfrac{\sin^2x}{\cos^2x}=\dfrac{\cos^2x+\sin^2x}{\cos^2x}=\boxed{\dfrac{1}{\cos^2x}}$$

   $$\displaystyle \tan x+\dfrac{1}{\tan x}=\dfrac{\sin x}{\cos x}+\dfrac{\cos x}{\sin x}=\dfrac{\sin^2x+\cos^2x}{\sin x\cos x}=\boxed{\dfrac{1}{\sin x\cos x}}$$

4.
   :::property[Carré d'une somme]
   $(\sin x+\cos x)^2=\sin^2x+\cos^2x+2\sin x\cos x$, donc $\boxed{(\sin x+\cos x)^2=1+2\sin x\cos x}$.
   :::

   $$\displaystyle \dfrac{49}{25}=1+2\sin x\cos x$$

   $$\displaystyle \text{donc}\quad \sin x\cos x=\dfrac12\times\dfrac{24}{25}=\boxed{\dfrac{12}{25}}$$

   Avec 3) :

   $$\displaystyle \tan x+\dfrac{1}{\tan x}=\dfrac{1}{\sin x\cos x}=\boxed{\dfrac{25}{12}}$$

   Avec 1) :

   $$\displaystyle \sin^4x+\cos^4x=1-2\Big(\dfrac{12}{25}\Big)^2=1-\dfrac{288}{625}=\boxed{\dfrac{337}{625}}$$

   **Différence.** $(\sin x-\cos x)^2=1-2\sin x\cos x=1-\dfrac{24}{25}=\dfrac{1}{25}$.

   Pour $x<45^\circ$ : $\sin x<\sin45^\circ=\dfrac{\sqrt2}2=\cos45^\circ<\cos x$ (le sinus croît, le cosinus décroît). Donc $\sin x-\cos x<0$ :

   $$\displaystyle \sin x-\cos x=-\dfrac15$$

   On résout le système :

   $$\displaystyle \left\{\begin{aligned}\sin x+\cos x&=\dfrac75\\ \sin x-\cos x&=-\dfrac15\end{aligned}\right.$$

   On additionne : $2\sin x=\dfrac65$, donc $\boxed{\sin x=\dfrac35}$.

   On soustrait : $2\cos x=\dfrac85$, donc $\boxed{\cos x=\dfrac45}$.

   Enfin $\tan x=\dfrac{\sin x}{\cos x}$, donc $\boxed{\tan x=\dfrac34}$.

   Contrôle : $\dfrac34+\dfrac43=\dfrac{25}{12}$.

:::intuition
La somme et la différence de $\sin x$ et $\cos x$ se calculent par leurs carrés, qui ne dépendent que du produit $\sin x\cos x$.
:::

:::trap
Prendre $\sin x-\cos x=+\dfrac15$ sans réfléchir : on trouverait $\sin x=\dfrac45$, ce qui correspond à $x>45^\circ$.
:::
