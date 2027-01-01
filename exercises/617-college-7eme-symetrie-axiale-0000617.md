---
uid: "0000617"
school: "college"
level: "7eme"
section: null
chapter: "التناظر المحوري"
source: "Axiomaths"
title: "مناظر مثلث على الشبكة"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Facile"
points: 5
tags: ["symetrie-axiale", "quadrillage", "perimetre", "parallelisme"]
provenance: "own"
idea: "symetrie-conserve-les-longueurs"
dressing: "triangle sur un quadrillage"
rung: 1
batch: "2026-12-04-revision-7eme-facile-1"
---

في الشبكة، ضلع المربع الصغير $1\,\mathrm{cm}$. $ABC$ مثلث و $\Delta$ مستقيم، و $BC=5\,\mathrm{cm}$.

![Figure : مناظر مثلث على الشبكة](/exercises/images/617-college-7eme-symetrie-axiale-0000617-1.png)

1. ابنِ $A'$ و $B'$ و $C'$ مناظرات $A$ و $B$ و $C$ بالنسبة إلى $\Delta$ ، ثم المثلث $A'B'C'$.

2. احسب $AB$ و $AC$ بعدّ المربعات، ثم محيط المثلث $ABC$. استنتج محيط $A'B'C'$.

3. ما قيس الزاوية $\widehat{BAC}$ ؟ استنتج قيس $\widehat{B'A'C'}$.

4. بين أن $(AA')\parallel(CC')$.

---

## Solution

:::property[التناظر المحوري]
$A'$ مناظرة $A$ بالنسبة إلى $\Delta$ : $\boxed{(AA')\perp\Delta}$ و $\Delta$ يمرّ من منتصف $[AA']$. التناظر يحفظ **الأطوال** و **قيس الزوايا**.
:::

1. على الشبكة : $A$ تبعد $4$ مربعات عن $\Delta$ ، فنعدّ $4$ مربعات من الجهة الأخرى على نفس السطر. وبنفس الطريقة $B'$ ($1$ مربع) و $C'$ ($4$ مربعات).

   ![Figure : مناظر مثلث على الشبكة](/exercises/images/617-college-7eme-symetrie-axiale-0000617-2.png)

2. $AB=3\,\mathrm{cm}$ و $AC=4\,\mathrm{cm}$ و $BC=5\,\mathrm{cm}$ :

   محيط المثلث $ABC$ هو $3+4+5=\boxed{12\,\mathrm{cm}}$.

   التناظر يحفظ الأطوال : $A'B'=3$ و $A'C'=4$ و $B'C'=5$ ، فمحيط $A'B'C'$ هو أيضا $\boxed{12\,\mathrm{cm}}$.

3. $[AB]$ أفقية و $[AC]$ عمودية على الشبكة : $\widehat{BAC}=\boxed{90^\circ}$. التناظر يحفظ قيس الزوايا :

   $$\displaystyle \widehat{B'A'C'}=\widehat{BAC}=\boxed{90^\circ}$$

4. $(AA')\perp\Delta$ و $(CC')\perp\Delta$ (تعريف المناظرة).

   :::property[التعامد والتوازي]
   **مستقيمان عموديان على نفس المستقيم متوازيان**.
   :::

   إذن $\boxed{(AA')\parallel(CC')}$.

:::intuition
على الشبكة نعدّ المربعات حتى المحور ثم نواصل بنفس العدد.
:::

:::trap
المناظرة ليست انسحابا : $B$ القريبة من $\Delta$ تبقى قريبة منه.
:::
