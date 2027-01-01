---
uid: "0000596"
school: "college"
level: "7eme"
section: null
chapter: "الزوايا"
source: "Axiomaths"
title: "منصفا زاويتين متجاورتين متكاملتين"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: 6
tags: ["angles-supplementaires", "bissectrice", "perpendicularite", "parallelisme"]
provenance: "own"
idea: "bissectrices-perpendiculaires"
dressing: "angles adjacents supplémentaires, puis parallèles"
rung: 3
batch: "2026-12-04-revision-7eme"
---

$\widehat{xOy}$ زاوية قيسها $70^\circ$ و $[Ox')$ نصف المستقيم المقابل لـ $[Ox)$. $[Oz)$ منصف الزاوية $\widehat{xOy}$ و $[Ow)$ منصف الزاوية $\widehat{yOx'}$.

1. ارسم الشكل.

2. احسب $\widehat{xOz}$ و $\widehat{yOx'}$ و $\widehat{yOw}$ ، ثم بين أن $(Oz)\perp(Ow)$.

3. $A$ نقطة من $[Oz)$ حيث $OA=4\,\mathrm{cm}$ ، و $\Delta$ المستقيم المارّ من $A$ والعمودي على $(Oz)$. بين أن $\Delta\parallel(Ow)$.

4. $H$ و $K$ المسقطان العموديان للنقطة $A$ على $(Ox)$ وعلى $(Oy)$. بين أن $AH=AK$ دون قيس.

5. $(L)$ المستقيم العمودي على $(Ox)$ في النقطة $O$. بين أن $(L)\parallel(AH)$.

---

## Solution

1. نرسم $[Ox)$ و $[Ox')$ على نفس المستقيم، ثم $[Oy)$ بالمنقلة ($70^\circ$)، ثم المنصفين ($35^\circ$ و $55^\circ$ كما في السؤال 2) :

   ![Figure : منصفا زاويتين متجاورتين متكاملتين](/exercises/images/596-college-7eme-angles-0000596.png)

   ($(L)$ هو المستقيم المنقّط العمودي على $(Ox)$ في $O$.)

2.
   :::property[تعريف منصف زاوية]
   منصف زاوية يقسمها إلى **زاويتين متقايستين** : قيس كل منهما نصف قيس الزاوية.
   :::

   $$\displaystyle \widehat{xOz}=\dfrac{70^\circ}{2}=\boxed{35^\circ}$$

   :::property[زاويتان متجاورتان متكاملتان]
   $x$ و $O$ و $x'$ على استقامة واحدة ($O$ بين $x$ و $x'$) ، إذن $\boxed{\widehat{xOy}+\widehat{yOx'}=180^\circ}$.
   :::

   $$\displaystyle \widehat{yOx'}=180^\circ-70^\circ=\boxed{110^\circ}$$

   $$\displaystyle \widehat{yOw}=\dfrac{110^\circ}{2}=\boxed{55^\circ}$$

   $[Oy)$ يقع بين $[Oz)$ و $[Ow)$ ، فالزاويتان $\widehat{zOy}$ و $\widehat{yOw}$ متجاورتان :

   $$\displaystyle \widehat{zOw}=\widehat{zOy}+\widehat{yOw}=35^\circ+55^\circ=90^\circ$$

   الزاوية $\widehat{zOw}$ قائمة، إذن $\boxed{(Oz)\perp(Ow)}$.

3.
   :::property[التعامد والتوازي]
   **مستقيمان عموديان على نفس المستقيم متوازيان**.
   :::

   $\Delta\perp(Oz)$ (معطى) و $(Ow)\perp(Oz)$ (السؤال 2) ، إذن $\boxed{\Delta\parallel(Ow)}$.

4.
   :::property[منصف زاوية : خاصية]
   كل نقطة من منصف زاوية **متساوية البعد عن ضلعي الزاوية**.
   :::

   $A\in[Oz)$ و $[Oz)$ منصف $\widehat{xOy}$. بعد $A$ عن $(Ox)$ هو $AH$ وبعدها عن $(Oy)$ هو $AK$ ، إذن $\boxed{AH=AK}$.

5. $(AH)\perp(Ox)$ لأن $H$ المسقط العمودي لـ $A$ على $(Ox)$ ، و $(L)\perp(Ox)$ (معطى). مستقيمان عموديان على نفس المستقيم $(Ox)$ ، إذن (نفس الخاصية) $\boxed{(L)\parallel(AH)}$.

:::intuition
منصفا زاويتين متجاورتين متكاملتين متعامدان دائما : $\dfrac{a}{2}+\dfrac{180^\circ-a}{2}=90^\circ$ ، ومنه تأتي كل التوازيات.
:::

:::trap
لا نستنتج التعامد بالقيس على الرسم : نحسب $\widehat{zOw}$.
:::
