---
uid: "0000600"
school: "college"
level: "7eme"
section: null
chapter: "الزوايا"
source: "Axiomaths"
title: "زاوية قائمة ومنصفها"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Facile"
points: 6
tags: ["angles-adjacents", "perpendicularite", "bissectrice", "angles-supplementaires"]
provenance: "own"
idea: "calcul-d-angles"
dressing: "différence d'angles, bissectrice d'un angle droit"
rung: 2
batch: "2026-12-04-revision-7eme-facile-3"
---

في الشكل، $\widehat{xOy}=130^\circ$ و $[Oz)$ بين $[Ox)$ و $[Oy)$ حيث $\widehat{xOz}=40^\circ$. $[Ot)$ منصف الزاوية $\widehat{zOy}$ ، و $[Ox')$ نصف المستقيم المقابل لـ $[Ox)$.

![Figure : زاوية قائمة ومنصفها](/exercises/images/600-college-7eme-angles-0000600.png)

1. احسب $\widehat{zOy}$.

2. استنتج أن $(Oz)\perp(Oy)$.

3. احسب $\widehat{zOt}$ و $\widehat{tOy}$.

4. احسب $\widehat{xOt}$.

5. احسب $\widehat{yOx'}$ ثم $\widehat{x'Ot}$.

---

## Solution

1.
   :::property[زاويتان متجاورتان]
   إذا كان $[Oz)$ بين $[Ox)$ و $[Oy)$ فإن $\boxed{\widehat{xOy}=\widehat{xOz}+\widehat{zOy}}$.
   :::

   $$\displaystyle \widehat{zOy}=130^\circ-40^\circ=\boxed{90^\circ}$$

2. الزاوية $\widehat{zOy}$ قائمة، إذن $\boxed{(Oz)\perp(Oy)}$.

3. $[Ot)$ منصف $\widehat{zOy}$ ، فهو يقسمها إلى زاويتين متقايستين :

   $$\displaystyle \widehat{zOt}=\widehat{tOy}=\dfrac{90^\circ}{2}=\boxed{45^\circ}$$

4. $[Oz)$ بين $[Ox)$ و $[Ot)$ :

   $$\displaystyle \widehat{xOt}=\widehat{xOz}+\widehat{zOt}=40^\circ+45^\circ=\boxed{85^\circ}$$

5.
   :::property[زاويتان متكاملتان]
   $x$ و $O$ و $x'$ على استقامة واحدة : لكل نصف مستقيم $[Om)$ ، $\boxed{\widehat{xOm}+\widehat{mOx'}=180^\circ}$.
   :::

   $$\displaystyle \widehat{yOx'}=180^\circ-130^\circ=\boxed{50^\circ}$$

   $$\displaystyle \widehat{x'Ot}=180^\circ-85^\circ=\boxed{95^\circ}$$

   تحقق : $\widehat{x'Oy}+\widehat{yOt}=50^\circ+45^\circ=95^\circ$ $\checkmark$.

:::intuition
كل زاوية تُحسب بجمع أو طرح زوايا متجاورة، أو بالطرح من $180^\circ$.
:::

:::trap
$[Ot)$ هو منصف الزاوية $\widehat{zOy}$ التي قيسها $90^\circ$ ، وليس منصف الزاوية $\widehat{xOy}$.
:::
