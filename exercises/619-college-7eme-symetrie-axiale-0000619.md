---
uid: "0000619"
school: "college"
level: "7eme"
section: null
chapter: "التناظر المحوري"
source: "Axiomaths"
title: "مناظرة قطعة موازية للمحور"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Facile"
points: 5
tags: ["symetrie-axiale", "quadrillage", "parallelisme", "perpendicularite"]
provenance: "own"
idea: "symetrie-conserve-les-longueurs"
dressing: "segment parallèle à l'axe"
rung: 1
batch: "2026-12-04-revision-7eme-facile-3"
---

في الشبكة، ضلع المربع الصغير $1\,\mathrm{cm}$. $\Delta$ مستقيم و $[AB]$ قطعة.

![Figure : مناظرة قطعة موازية للمحور](/exercises/images/619-college-7eme-symetrie-axiale-0000619-1.png)

1. ابنِ $A'$ و $B'$ مناظرتي $A$ و $B$ بالنسبة إلى $\Delta$.

2. احسب $AB$ ثم استنتج $A'B'$.

3. بين أن $(AB)\parallel(A'B')$.

4. بين أن $(AA')\perp(AB)$.

---

## Solution

1. $A$ و $B$ تبعدان مربعين عن $\Delta$ ، فنعدّ مربعين من الجهة الأخرى على نفس العمود :

   ![Figure : مناظرة قطعة موازية للمحور](/exercises/images/619-college-7eme-symetrie-axiale-0000619-2.png)

2. $AB=5\,\mathrm{cm}$ (عدد المربعات). التناظر المحوري يحفظ الأطوال :

   $$\displaystyle A'B'=AB=\boxed{5\,\mathrm{cm}}$$

3.
   :::property[التوازي]
   **مستقيمان موازيان لنفس المستقيم متوازيان**.
   :::

   على الشبكة $(AB)$ أفقي فهو يوازي $\Delta$ ، و $(A'B')$ أفقي فهو يوازي $\Delta$. إذن $\boxed{(AB)\parallel(A'B')}$.

4. $A'$ مناظرة $A$ ، إذن $(AA')\perp\Delta$.

   :::property[التوازي والتعامد]
   إذا كان مستقيمان متوازيين فإن **كل مستقيم عمودي على أحدهما عمودي على الآخر**.
   :::

   $(AB)\parallel\Delta$ و $(AA')\perp\Delta$ ، إذن $\boxed{(AA')\perp(AB)}$.

:::intuition
مناظرة قطعة موازية للمحور هي قطعة موازية للمحور ولها نفس الطول.
:::

:::trap
المسافة إلى المحور تُعدّ عموديا على المحور (على نفس العمود هنا).
:::
