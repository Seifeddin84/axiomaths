---
uid: "0000498"
school: "college"
level: "9eme"
section: null
chapter: "التعيين في المستوي"
source: "Axiomaths"
title: "مربّع وقطره : زاوية قيسها 45 درجة"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["repere", "distance", "pythagore", "carre"]
provenance: "adapted"
adapted_from: "carré coupé par sa diagonale, a² + b² = c² (vu sur Instagram @xyzmath21) ; énoncé et solution Axiomaths"
idea: "carre-45-degres"
dressing: "calcul dans un repère"
rung: 1
---

المستوي مزوّد بمعيّن متعامد ومتجانس. نعتبر المربّع $ABCD$ حيث :

$$A(0\,;\,0) \qquad B(12\,;\,0) \qquad C(12\,;\,12) \qquad D(0\,;\,12)$$

والنقاط $M(4\,;\,0)$ ، $P(3\,;\,3)$ و $Q(8\,;\,8)$.

![Figure](/exercises/images/498-college-9eme-maths-repere-0000498.png)

1. بيّن أن النقطتين $P$ و $Q$ تنتميان إلى القطر $[AC]$.

2. احسب $DP$ ، $PM$ و $DM$ ، ثم بيّن أن النقاط $D$ ، $P$ ، $M$ على استقامة واحدة.

3. احسب $AP$ ، $PQ$ و $QC$ ، ثم تحقّق من أن $AP^2 + QC^2 = PQ^2$.

4.
   أ - احسب $QD$ ، $QM$ و $QB$.

   ب - بيّن أن المثلث $DQM$ قائم الزاوية ومتقايس الضلعين.

   ج - استنتج قيس الزاوية $\widehat{PDQ}$.

---
## Solution

:::property[عكس مبرهنة بيتاغور]
إذا كان $MN^2 + NK^2 = MK^2$ فإن المثلث $MNK$ قائم الزاوية في $N$.
:::

1. لكل نقطة من القطر $[AC]$ نفس الفاصلة والترتيبة (بين $0$ و $12$). $P(3\,;\,3)$ و $Q(8\,;\,8)$ تحقّقان ذلك : هما على $[AC]$.

2. $DP = \sqrt{3^2 + (3 - 12)^2} = \sqrt{90} = 3\sqrt{10}$.

   $PM = \sqrt{(4 - 3)^2 + (0 - 3)^2} = \sqrt{10}$.

   $DM = \sqrt{4^2 + 12^2} = \sqrt{160} = 4\sqrt{10}$.

   $DP + PM = 3\sqrt{10} + \sqrt{10} = 4\sqrt{10} = DM$ : إذن $P$ تنتمي إلى القطعة $[DM]$ ، والنقاط $D$ ، $P$ ، $M$ على استقامة واحدة.

3. $AP = \sqrt{9 + 9} = 3\sqrt{2}$ ، $PQ = \sqrt{25 + 25} = 5\sqrt{2}$ ، $QC = \sqrt{16 + 16} = 4\sqrt{2}$.

   $AP^2 + QC^2 = 18 + 32 = 50 = PQ^2$.

4.
   أ - $QD = \sqrt{8^2 + 4^2} = \sqrt{80}$ ، $QM = \sqrt{4^2 + 8^2} = \sqrt{80}$ ، $QB = \sqrt{4^2 + 8^2} = \sqrt{80}$.

   ب - $QD = QM$ : المثلث $DQM$ متقايس الضلعين.

   $QD^2 + QM^2 = 80 + 80 = 160 = DM^2$ : حسب عكس مبرهنة بيتاغور، المثلث قائم الزاوية في $Q$.

   ج - في مثلث قائم ومتقايس الضلعين، الزاويتان الحادّتان متقايستان ومجموعهما $90°$ : $\widehat{QDM} = 45°$.

   $P$ على $[DM]$ ، إذن $\widehat{PDQ} = \widehat{QDM} = \boxed{45°}$.

:::intuition
الأطوال الثلاثة على القطر ($3\sqrt{2}$ ، $5\sqrt{2}$ ، $4\sqrt{2}$) هي أضلاع مثلث قائم : $3$ ، $4$ ، $5$ مضروبة في $\sqrt{2}$.
:::

:::trap
لإثبات أن ثلاث نقاط على استقامة واحدة لا يكفي الرسم : يجب أن نتحقّق من $DP + PM = DM$.
:::

:::remark[للمزيد]
البرهان العام بربع دورة في السنة الأولى ثانوي : [exercice n°499](/lycee/1ere/toutes-sections/quart-de-tour#ex-0000499).
:::
