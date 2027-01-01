---
uid: "0000613"
school: "college"
level: "7eme"
section: null
chapter: "التعامد والتوازي"
source: "Axiomaths"
title: "منصف زاوية قائمة"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: 6
tags: ["bissectrice", "perpendicularite", "parallelisme", "carre", "mediatrice"]
provenance: "own"
idea: "bissectrice-equidistance"
dressing: "angle droit, rectangle puis carré"
rung: 3
batch: "2026-12-04-revision-7eme"
---

$\widehat{xOy}$ زاوية قائمة و $[Oz)$ منصفها. $A$ نقطة من $[Oz)$ حيث $OA=4\,\mathrm{cm}$ ، و $H$ و $K$ المسقطان العموديان للنقطة $A$ على $(Ox)$ وعلى $(Oy)$.

1. ارسم الشكل واحسب $\widehat{xOz}$.

2. بين أن $(AH)\parallel(Oy)$ وأن $(AK)\parallel(Ox)$.

3. بين أن $AH=AK$.

4. بين أن الرباعي $OHAK$ مستطيل، ثم أنه مربع.

5. بين أن $OH=OK$ ، ثم أن $(Oz)$ هو محور القطعة $[HK]$.

6. $(\Delta)$ المستقيم المارّ من $O$ والعمودي على $(Oz)$. بين أن $(\Delta)\parallel(HK)$.

---

## Solution

1. $\widehat{xOz}=\dfrac{90^\circ}{2}=\boxed{45^\circ}$.

   ![Figure : منصف زاوية قائمة](/exercises/images/613-college-7eme-perpendicularite-parallelisme-0000613.png)

2.
   :::property[التعامد والتوازي]
   **مستقيمان عموديان على نفس المستقيم متوازيان**.
   :::

   $(AH)\perp(Ox)$ ($H$ المسقط العمودي) و $(Oy)\perp(Ox)$ (الزاوية قائمة)، إذن $\boxed{(AH)\parallel(Oy)}$.

   $(AK)\perp(Oy)$ و $(Ox)\perp(Oy)$ ، إذن $\boxed{(AK)\parallel(Ox)}$.

3.
   :::property[منصف زاوية : خاصية]
   كل نقطة من منصف زاوية **متساوية البعد عن ضلعيها**.
   :::

   $A\in[Oz)$ ، بعدها عن $(Ox)$ هو $AH$ وبعدها عن $(Oy)$ هو $AK$ : $\boxed{AH=AK}$.

4. للرباعي $OHAK$ ثلاث زوايا قائمة : في $O$ (الزاوية $\widehat{xOy}$) وفي $H$ وفي $K$ (مسقطان عموديان). **رباعي له ثلاث زوايا قائمة مستطيل**.

   وله ضلعان متتاليان متقايسان $AH=AK$ (السؤال 3)، و**المستطيل الذي له ضلعان متتاليان متقايسان مربع**.

5. في المستطيل كل ضلعين متقابلين متقايسان : $OH=KA$ و $OK=HA$. ومع $AH=AK$ نحصل على $\boxed{OH=OK}$.

   :::property[محور قطعة : عكس الخاصية]
   كل نقطة **متساوية البعد عن طرفي قطعة** تنتمي إلى محورها.
   :::

   $OH=OK$ : $O$ على محور $[HK]$. $AH=AK$ : $A$ على محور $[HK]$. $O$ و $A$ نقطتان مختلفتان، إذن محور $[HK]$ هو **المستقيم $(OA)=(Oz)$**.

6. محور قطعة عمودي عليها : $(HK)\perp(Oz)$. و $(\Delta)\perp(Oz)$ (معطى). مستقيمان عموديان على نفس المستقيم، إذن $\boxed{(\Delta)\parallel(HK)}$.

:::intuition
النقطة $A$ من المنصف متساوية البعد عن الضلعين، فالرباعي $OHAK$ مربع، وقطره $(OA)$ هو محور القطر الآخر.
:::

:::trap
لا نقول «مربع» من الرسم : نبرهن أولا أنه مستطيل ثم أن له ضلعين متتاليين متقايسين.
:::
