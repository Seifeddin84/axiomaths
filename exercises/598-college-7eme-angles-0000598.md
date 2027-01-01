---
uid: "0000598"
school: "college"
level: "7eme"
section: null
chapter: "الزوايا"
source: "Axiomaths"
title: "حساب زوايا واستنتاج التعامد والمنصف"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Facile"
points: 6
tags: ["angles-adjacents", "angles-supplementaires", "perpendicularite", "bissectrice"]
provenance: "own"
idea: "calcul-d-angles"
dressing: "somme d'angles adjacents, angle droit"
rung: 1
batch: "2026-12-04-revision-7eme-facile-1"
---

في الشكل، $x$ و $O$ و $x'$ على استقامة واحدة. $\widehat{xOy}=40^\circ$ و $\widehat{yOz}=50^\circ$ و $\widehat{x'Ot}=45^\circ$.

![Figure : حساب زوايا واستنتاج التعامد والمنصف](/exercises/images/598-college-7eme-angles-0000598.png)

1. احسب $\widehat{xOz}$.

2. استنتج أن المستقيمين $(Oz)$ و $(xx')$ متعامدان.

3. احسب $\widehat{zOx'}$.

4. احسب $\widehat{zOt}$ ، ثم بين أن $[Ot)$ منصف الزاوية $\widehat{zOx'}$.

5. احسب $\widehat{yOx'}$.

---

## Solution

1.
   :::property[زاويتان متجاورتان]
   إذا كان $[Oy)$ بين $[Ox)$ و $[Oz)$ فإن $\boxed{\widehat{xOz}=\widehat{xOy}+\widehat{yOz}}$.
   :::

   $$\displaystyle \widehat{xOz}=40^\circ+50^\circ=\boxed{90^\circ}$$

2. الزاوية $\widehat{xOz}$ قائمة، إذن $\boxed{(Oz)\perp(xx')}$.

3.
   :::property[زاويتان متكاملتان]
   $x$ و $O$ و $x'$ على استقامة واحدة، إذن $\boxed{\widehat{xOz}+\widehat{zOx'}=180^\circ}$.
   :::

   $$\displaystyle \widehat{zOx'}=180^\circ-90^\circ=\boxed{90^\circ}$$

4. $[Ot)$ بين $[Oz)$ و $[Ox')$ :

   $$\displaystyle \widehat{zOt}=\widehat{zOx'}-\widehat{x'Ot}=90^\circ-45^\circ=\boxed{45^\circ}$$

   :::property[منصف زاوية]
   $[Ot)$ منصف الزاوية إذا قسمها إلى **زاويتين متقايستين**.
   :::

   $\widehat{zOt}=\widehat{tOx'}=45^\circ$ ، إذن **$[Ot)$ منصف الزاوية $\widehat{zOx'}$**.

5. $\widehat{xOy}$ و $\widehat{yOx'}$ متكاملتان :

   $$\displaystyle \widehat{yOx'}=180^\circ-40^\circ=\boxed{140^\circ}$$

   تحقق : $\widehat{yOz}+\widehat{zOx'}=50^\circ+90^\circ=140^\circ$ $\checkmark$.

:::intuition
نجمع الزوايا المتجاورة، ونطرح من $180^\circ$ على المستقيم.
:::

:::trap
زاوية قيسها $90^\circ$ تعني أن المستقيمين متعامدان، وزاويتان متساويتان تعني أن نصف المستقيم منصف.
:::
