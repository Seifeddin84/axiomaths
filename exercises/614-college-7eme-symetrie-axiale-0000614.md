---
uid: "0000614"
school: "college"
level: "7eme"
section: null
chapter: "التناظر المحوري"
source: "Axiomaths"
title: "التناظر بالنسبة إلى منصف زاوية"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Difficile"
points: 4
tags: ["symetrie-axiale", "bissectrice", "parallelisme", "alignement"]
provenance: "own"
idea: "bissectrice-axe-de-symetrie"
dressing: "point d'intersection invariant"
rung: 4
batch: "2026-12-04-revision-7eme"
---

$\widehat{xOy}$ زاوية قيسها $50^\circ$ و $[Oz)$ منصفها. نقبل أن **منصف زاوية هو محور تناظر لها**. $A$ و $B$ نقطتان من $[Ox)$ حيث $OA=3\,\mathrm{cm}$ و $OB=7\,\mathrm{cm}$ ، و $A'$ و $B'$ مناظرتاهما بالنسبة إلى $(Oz)$. المستقيمان $(AB')$ و $(A'B)$ يتقاطعان في $P$.

![Figure : التناظر بالنسبة إلى منصف زاوية](/exercises/images/614-college-7eme-symetrie-axiale-0000614.png)

1. بين أن $A'$ و $B'$ تنتميان إلى $[Oy)$ ، ثم احسب $OA'$ و $OB'$ و $A'B'$.

2. بين أن $(AA')\parallel(BB')$.

3. بين أن $P$ تنتمي إلى $(Oz)$. [ما هي مناظرة المستقيم $(AB')$ بالنسبة إلى $(Oz)$ ؟]

4. بين أن $PA=PA'$ و $PB=PB'$ ، ثم أن $AB'=A'B$.

---

## Solution

:::property[ماذا يحفظ التناظر المحوري ؟]
**الأطوال** ، **قيس الزوايا** ، **الاستقامة** ؛ وكل نقطة من المحور **مناظرة نفسها**. و $A'$ مناظرة $A$ معناه : **المحور هو محور القطعة $[AA']$**.
:::

1. $O\in(Oz)$ فمناظرتها $O$. منصف الزاوية محور تناظر لها، فمناظر نصف المستقيم $[Ox)$ بالنسبة إلى $(Oz)$ هو $\boxed{[Oy)}$. و $A\in[Ox)$ و $B\in[Ox)$ ، إذن **$A'\in[Oy)$ و $B'\in[Oy)$**.

   التناظر يحافظ على الأطوال : $[OA']$ مناظرة $[OA]$ و $[OB']$ مناظرة $[OB]$ و $[A'B']$ مناظرة $[AB]$.

   $$\displaystyle OA'=OA=\boxed{3\,\mathrm{cm}}$$

   $$\displaystyle OB'=OB=\boxed{7\,\mathrm{cm}}$$

   $$\displaystyle A'B'=AB=7-3=\boxed{4\,\mathrm{cm}}$$

2. $A'$ مناظرة $A$ بالنسبة إلى $(Oz)$ ، إذن $(Oz)$ هو محور $[AA']$ ، ومنه $(AA')\perp(Oz)$. وبنفس الطريقة $(BB')\perp(Oz)$.

   :::property[التعامد والتوازي]
   **مستقيمان عموديان على نفس المستقيم متوازيان**.
   :::

   إذن $\boxed{(AA')\parallel(BB')}$.

3. التناظر يحوّل $A$ إلى $A'$ و $B'$ إلى $B$ (لأن $B$ مناظرة $B'$) ، ويحافظ على الاستقامة :

   - مناظر المستقيم $(AB')$ هو **المستقيم $(A'B)$** ؛

   - ومناظر المستقيم $(A'B)$ هو المستقيم $(AB')$.

   لتكن $P'$ مناظرة $P$. بما أن $P\in(AB')$ فإن $P'\in(A'B)$ ، وبما أن $P\in(A'B)$ فإن $P'\in(AB')$.

   إذن $P'$ هي أيضا نقطة تقاطع $(AB')$ و $(A'B)$ ، أي $P'=P$. النقطة $P$ مناظرة نفسها، والنقاط الوحيدة التي هي مناظرة نفسها هي نقاط المحور :

   $$\displaystyle \boxed{P\in(Oz)}$$

4. $P$ على المحور فمناظرتها $P$ ، و $A'$ مناظرة $A$ : القطعة $[PA']$ مناظرة $[PA]$ ، إذن $\boxed{PA=PA'}$. وبنفس الطريقة $[PB']$ مناظرة $[PB]$ ، إذن $\boxed{PB=PB'}$.

   وأخيرا $[A'B]$ مناظرة $[AB']$ (لأن $A\mapsto A'$ و $B'\mapsto B$) ، إذن $\boxed{AB'=A'B}$.

:::intuition
الشكل كله متناظر بالنسبة إلى $(Oz)$ : المستقيمان $(AB')$ و $(A'B)$ متناظران، فنقطة تقاطعهما «لا تتحرك» بالتناظر، فهي على المحور.
:::

:::trap
لا نكتفي بالرسم لإثبات أن $P$ على المنصف : القيس يعطي تقريبا فقط.
:::
