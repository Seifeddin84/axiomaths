---
uid: "0000608"
school: "college"
level: "7eme"
section: null
chapter: "الأعداد الصحيحة الطبيعية"
source: "Axiomaths"
title: "قواسم 36 و 48"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Facile"
points: 5
tags: ["decomposition", "diviseurs", "table-de-pythagore", "pgcd", "ppcm"]
provenance: "own"
idea: "diviseurs-par-tableau"
dressing: "tableau à compléter, boîtes identiques"
rung: 1
batch: "2026-12-04-revision-7eme-facile-1"
---

1. فكّك العددين $36$ و $48$ إلى جذاء عوامل أولية.

2. أتمم جدول فيثاغور لقواسم $36$ ، ثم اكتب قائمة قواسم $36$ وعددها.

   | $\times$ | $\mathbf{1}$ | $\mathbf{3}$ | $\mathbf{9}$ |
   |---|---|---|---|
   | $\mathbf{1}$ | $1$ |  | $9$ |
   | $\mathbf{2}$ |  | $6$ |  |
   | $\mathbf{4}$ | $4$ |  |  |

3. من بين قواسم $36$ ، ما هي التي تقسم $48$ ؟ استنتج ق.م.أ $(36\,;48)$.

4. أوجد م.م.أ $(36\,;48)$.

5. لدى خبّاز $36$ قطعة «كرواسون» و $48$ قطعة حلوى. يريد وضعها كلها في أكبر عدد ممكن من العلب المتماثلة. كم علبة يستعمل ؟ وماذا تحتوي كل علبة ؟

---

## Solution

1.
   :::property[التفكيك]
   نقسم على $2$ ما أمكن، ثم على $3$ ، ثم على $5$ ... حتى نصل إلى $1$.
   :::

   $$\displaystyle 36=2\times18=2\times2\times9=2\times2\times3\times3=\boxed{2^2\times3^2}$$

   $$\displaystyle 48=2\times24=2\times2\times12=2\times2\times2\times6=2\times2\times2\times2\times3=\boxed{2^4\times3}$$

2. الجدول المتمَّم :

   | $\times$ | $\mathbf{1}$ | $\mathbf{3}$ | $\mathbf{9}$ |
   |---|---|---|---|
   | $\mathbf{1}$ | $1$ | $3$ | $9$ |
   | $\mathbf{2}$ | $2$ | $6$ | $18$ |
   | $\mathbf{4}$ | $4$ | $12$ | $36$ |

   قواسم $36$ هي أعداد الجدول :

   $1$ ، $2$ ، $3$ ، $4$ ، $6$ ، $9$ ، $12$ ، $18$ ، $36$

   عددها $3\times3=\boxed{9}$.

3. نختبر كل قاسم : $48$ يقبل القسمة على $1,\ 2,\ 3,\ 4,\ 6,\ 12$ ، ولا يقبل القسمة على $9,\ 18,\ 36$ (مجموع أرقام $48$ هو $12$ ، لا يقبل القسمة على $9$).

   أكبر قاسم مشترك هو $12$ :

   ق.م.أ $(36\,;48)=\boxed{12}$

4. مضاعفات $48$ : $48,\ 96,\ 144,\dots$ ؛ نبحث عن أوّلها يقبل القسمة على $36$ :

   $$\displaystyle 48=36\times1+12$$

   $$\displaystyle 96=36\times2+24$$

   $$\displaystyle 144=36\times4$$

   م.م.أ $(36\,;48)=\boxed{144}$

5. كل العلب متماثلة وتُستعمل كل القطع : عدد العلب يقسم $36$ ويقسم $48$ ، وهو أكبر ما يمكن، فهو ق.م.أ $(36\,;48)=12$.

   $$\displaystyle 36\div12=3$$

   $$\displaystyle 48\div12=4$$

   يستعمل **$12$ علبة** ، في كل علبة **$3$ قطع كرواسون و $4$ قطع حلوى**.
