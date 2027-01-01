---
uid: "0000615"
school: "college"
level: "7eme"
section: null
chapter: "التناظر المحوري"
source: "Axiomaths"
title: "قانون الانعكاس"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Difficile"
points: 4
tags: ["symetrie-axiale", "angles-opposes-par-le-sommet", "reflexion", "longueurs"]
provenance: "own"
idea: "reflexion-par-symetrie"
dressing: "ligne brisée remplacée par un segment"
rung: 4
batch: "2026-12-04-revision-7eme"
---

$(\Delta)$ مستقيم، و $A$ و $B$ نقطتان في نفس الجهة من $(\Delta)$. $A'$ مناظرة $A$ بالنسبة إلى $(\Delta)$ ، والمستقيم $(A'B)$ يقطع $(\Delta)$ في $M$. $[Mu)$ و $[Mv)$ نصفا المستقيم $(\Delta)$ اللذان أصلهما $M$ (كما في الشكل).

![Figure : قانون الانعكاس](/exercises/images/615-college-7eme-symetrie-axiale-0000615.png)

1. بين أن $MA=MA'$.

2. بين أن $\widehat{AMu}=\widehat{A'Mu}$.

3. بين أن $\widehat{A'Mu}=\widehat{BMv}$ ، ثم استنتج أن $\widehat{AMu}=\widehat{BMv}$. [استعمل زاويتين متقابلتين بالرأس]

4. بين أن $MA+MB=A'B$.

---

## Solution

:::property[ماذا يحفظ التناظر المحوري ؟]
**الأطوال** و **قيس الزوايا** ؛ وكل نقطة من المحور **مناظرة نفسها**. و $A'$ مناظرة $A$ معناه : **$(\Delta)$ هو محور $[AA']$**.
:::

1. $M\in(\Delta)$ و $(\Delta)$ هو محور $[AA']$ ، وكل نقطة من محور قطعة متساوية البعد عن طرفيها : $\boxed{MA=MA'}$.

   (أو : $M$ مناظرة نفسها و $A'$ مناظرة $A$ ، فالقطعة $[MA']$ مناظرة $[MA]$.)

2. $M$ و $u$ على المحور فهما مناظرتا نفسيهما، و $A'$ مناظرة $A$ : الزاوية $\widehat{A'Mu}$ مناظرة الزاوية $\widehat{AMu}$ ، والتناظر يحفظ قيس الزوايا :

   $$\displaystyle \boxed{\widehat{AMu}=\widehat{A'Mu}}$$

3.
   :::property[زاويتان متقابلتان بالرأس]
   زاويتان متقابلتان بالرأس **متقايستان**.
   :::

   $A'$ و $M$ و $B$ على استقامة واحدة ($M$ بينهما)، و $u$ و $M$ و $v$ على استقامة واحدة : $\widehat{A'Mu}$ و $\widehat{BMv}$ متقابلتان بالرأس، إذن $\boxed{\widehat{A'Mu}=\widehat{BMv}}$.

   ومع السؤال 2 :

   $$\displaystyle \boxed{\widehat{AMu}=\widehat{BMv}}$$

   (الشعاع الضوئي الذي ينطلق من $A$ وينعكس على المرآة $(\Delta)$ في $M$ يمرّ من $B$.)

4. $M$ تنتمي إلى القطعة $[A'B]$ ، إذن $A'B=A'M+MB$. ومن السؤال 1 : $A'M=AM$. إذن :

   $$\displaystyle \boxed{MA+MB=A'B}$$

:::intuition
التناظر يحوّل الطريق المنكسر $A\to M\to B$ إلى الطريق المستقيم $A'\to M\to B$ له نفس الطول.
:::

:::trap
في السؤال 2 لا يكفي القيس على الرسم : نستعمل أن التناظر يحفظ قيس الزوايا.
:::
