---
uid: "0000597"
school: "college"
level: "7eme"
section: null
chapter: "الزوايا"
source: "Axiomaths"
title: "منصفات وزوايا متقابلة بالرأس"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: 6
tags: ["angles-opposes-par-le-sommet", "bissectrice", "alignement", "perpendicularite"]
provenance: "own"
idea: "bissectrices-perpendiculaires"
dressing: "angles opposés par le sommet, puis alignement"
rung: 3
batch: "2026-12-04-revision-7eme"
---

$(xx')$ و $(yy')$ مستقيمان متقاطعان في $O$ حيث $\widehat{xOy}=50^\circ$. $[Oz)$ منصف الزاوية $\widehat{xOy}$ ، و $[Oz')$ منصف الزاوية $\widehat{x'Oy'}$ ، و $[Ot)$ منصف الزاوية $\widehat{yOx'}$.

1. ارسم الشكل.

2. احسب $\widehat{x'Oy'}$ و $\widehat{yOx'}$ و $\widehat{xOz}$ و $\widehat{x'Oz'}$ و $\widehat{yOt}$.

3. بين أن النقاط $z$ و $O$ و $z'$ على استقامة واحدة.

4. بين أن $(Ot)\perp(zz')$.

5. $A$ نقطة من $[Oz)$ و $(\Delta)$ المستقيم العمودي على $(zz')$ في $A$. بين أن $(\Delta)\parallel(Ot)$.

6. $M$ نقطة من $[Ot)$. بين أن $M$ على نفس البعد من المستقيمين $(xx')$ و $(yy')$.

---

## Solution

1.
   ![Figure : منصفات وزوايا متقابلة بالرأس](/exercises/images/597-college-7eme-angles-0000597.png)

2.
   :::property[زاويتان متقابلتان بالرأس]
   زاويتان متقابلتان بالرأس **متقايستان**.
   :::

   $\widehat{x'Oy'}$ و $\widehat{xOy}$ متقابلتان بالرأس : $\widehat{x'Oy'}=\boxed{50^\circ}$.

   :::property[زاويتان متجاورتان متكاملتان]
   $x$ و $O$ و $x'$ على استقامة واحدة، إذن $\boxed{\widehat{xOy}+\widehat{yOx'}=180^\circ}$.
   :::

   $$\displaystyle \widehat{yOx'}=180^\circ-50^\circ=\boxed{130^\circ}$$

   المنصف يقسم الزاوية إلى نصفين :

   $$\displaystyle \widehat{xOz}=\dfrac{50^\circ}{2}=\boxed{25^\circ}$$

   $$\displaystyle \widehat{x'Oz'}=\dfrac{50^\circ}{2}=\boxed{25^\circ}$$

   $$\displaystyle \widehat{yOt}=\dfrac{130^\circ}{2}=\boxed{65^\circ}$$

3. نمرّ من $[Oz)$ إلى $[Oz')$ عبر $[Oy)$ ثم $[Ox')$ : الزوايا $\widehat{zOy}$ و $\widehat{yOx'}$ و $\widehat{x'Oz'}$ متجاورة.

   $$\displaystyle \widehat{zOy}+\widehat{yOx'}+\widehat{x'Oz'}=25^\circ+130^\circ+25^\circ=180^\circ$$

   الزاوية $\widehat{zOz'}$ مستقيمة، إذن **$z$ و $O$ و $z'$ على استقامة واحدة**.

4. $[Oy)$ يقع بين $[Oz)$ و $[Ot)$ :

   $$\displaystyle \widehat{zOt}=\widehat{zOy}+\widehat{yOt}=25^\circ+65^\circ=90^\circ$$

   الزاوية قائمة، و $(zz')$ مستقيم (السؤال 3)، إذن $\boxed{(Ot)\perp(zz')}$.

5.
   :::property[التعامد والتوازي]
   **مستقيمان عموديان على نفس المستقيم متوازيان**.
   :::

   $(\Delta)\perp(zz')$ (معطى) و $(Ot)\perp(zz')$ (السؤال 4)، إذن $\boxed{(\Delta)\parallel(Ot)}$.

6.
   :::property[منصف زاوية : خاصية]
   كل نقطة من منصف زاوية **متساوية البعد عن ضلعي الزاوية**.
   :::

   $M\in[Ot)$ منصف $\widehat{yOx'}$ ، وضلعا هذه الزاوية محمولان على $(yy')$ و $(xx')$ : **بعد $M$ عن $(xx')$ يساوي بعدها عن $(yy')$**.

:::intuition
منصفا زاويتين متقابلتين بالرأس على استقامة واحدة، لأن مجموع الزوايا الثلاث المتجاورة $25^\circ+130^\circ+25^\circ$ يساوي $180^\circ$.
:::

:::trap
لا نستنتج الاستقامة من الرسم : نحسب $\widehat{zOz'}$.
:::
