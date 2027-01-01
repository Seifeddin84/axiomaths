---
uid: "0000616"
school: "college"
level: "7eme"
section: null
chapter: "التناظر المحوري"
source: "Axiomaths"
title: "محور تناظر مثلث متقايس الضلعين"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Difficile"
points: 4
tags: ["symetrie-axiale", "triangle-isocele", "bissectrice", "parallelisme"]
provenance: "own"
idea: "bissectrice-axe-de-symetrie"
dressing: "triangle isocèle"
rung: 3
batch: "2026-12-04-revision-7eme"
---

$ABC$ مثلث متقايس الضلعين رأسه $A$ حيث $AB=AC=6\,\mathrm{cm}$ و $\widehat{BAC}=40^\circ$ ، و $(\Delta)$ منصف الزاوية $\widehat{BAC}$. نقبل أن **منصف زاوية هو محور تناظر لها**. $M$ نقطة من $[AB]$ حيث $AM=2\,\mathrm{cm}$ ، و $N$ مناظرتها بالنسبة إلى $(\Delta)$.

![Figure : محور تناظر مثلث متقايس الضلعين](/exercises/images/616-college-7eme-symetrie-axiale-0000616.png)

1. بين أن $C$ مناظرة $B$ بالنسبة إلى $(\Delta)$. [ما هو مناظر نصف المستقيم $[AB)$ ؟]

2. بين أن $N$ تنتمي إلى $[AC]$ وأن $AN=2\,\mathrm{cm}$.

3. بين أن $(MN)\parallel(BC)$.

4. بين أن $MC=NB$ وأن $\widehat{BMC}=\widehat{CNB}$.

---

## Solution

:::property[ماذا يحفظ التناظر المحوري ؟]
**الأطوال** و **قيس الزوايا** و **الاستقامة** ؛ كل نقطة من المحور **مناظرة نفسها** ؛ و $N$ مناظرة $M$ معناه **$(\Delta)$ محور $[MN]$**.
:::

1. $A\in(\Delta)$ فمناظرتها $A$. منصف الزاوية $\widehat{BAC}$ محور تناظر لها، فمناظر نصف المستقيم $[AB)$ هو $[AC)$.

   إذن مناظرة $B$ هي نقطة $B'$ من $[AC)$ حيث $AB'=AB=6\,\mathrm{cm}$ (حفظ الأطوال). والنقطة الوحيدة من $[AC)$ التي تبعد $6\,\mathrm{cm}$ عن $A$ هي $C$ ، إذن $\boxed{B'=C}$.

2. $M\in[AB]$ ، ومناظر $[AB]$ هو $[AC]$ (السؤال 1)، إذن $\boxed{N\in[AC]}$. و $[AN]$ مناظرة $[AM]$ :

   $$\displaystyle AN=AM=\boxed{2\,\mathrm{cm}}$$

3. $N$ مناظرة $M$ ، إذن $(\Delta)$ محور $[MN]$ ، ومنه $(MN)\perp(\Delta)$.

   $C$ مناظرة $B$ (السؤال 1)، إذن $(\Delta)$ محور $[BC]$ ، ومنه $(BC)\perp(\Delta)$.

   :::property[التعامد والتوازي]
   **مستقيمان عموديان على نفس المستقيم متوازيان**.
   :::

   إذن $\boxed{(MN)\parallel(BC)}$.

4. التناظر يحوّل $M$ إلى $N$ و $C$ إلى $B$ و $B$ إلى $C$ :

   - القطعة $[MC]$ مناظرتها $[NB]$ ، إذن $\boxed{MC=NB}$ ؛

   - الزاوية $\widehat{BMC}$ مناظرتها $\widehat{CNB}$ ، إذن $\boxed{\widehat{BMC}=\widehat{CNB}}$.

:::intuition
منصف زاوية الرأس هو محور تناظر المثلث المتقايس الضلعين : يكفي أن نعرف صورة كل نقطة لنحصل على كل المساواة.
:::

:::trap
صورة $B$ ليست «$C$ من الرسم» : نبرر بنصف المستقيم $[AC)$ وبحفظ الطول $AB=AC$.
:::
