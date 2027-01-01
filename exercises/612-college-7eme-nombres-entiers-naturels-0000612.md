---
uid: "0000612"
school: "college"
level: "7eme"
section: null
chapter: "الأعداد الصحيحة الطبيعية"
source: "Axiomaths"
title: "قواسم 30 و 45"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Facile"
points: 5
tags: ["decomposition", "diviseurs", "table-de-pythagore", "pgcd", "probleme"]
provenance: "own"
idea: "diviseurs-par-tableau"
dressing: "tableau à faire seul, rubans à couper"
rung: 2
batch: "2026-12-04-revision-7eme-facile-3"
---

1. فكّك العددين $30$ و $45$ إلى جذاء عوامل أولية.

2. أنجز جدول فيثاغور لقواسم $45$ ، ثم اكتب قائمة قواسم $45$ وعددها.

3. اكتب قائمة قواسم $30$ ، ثم استنتج ق.م.أ $(30\,;45)$.

4. أوجد م.م.أ $(30\,;45)$.

5. لدينا شريطان طولهما $30\,\mathrm{cm}$ و $45\,\mathrm{cm}$. نريد قصّهما إلى قطع لها نفس الطول، أطول ما يمكن، دون بقايا. ما هو طول القطعة ؟ كم قطعة نحصل عليها ؟

---

## Solution

1.
   $$\displaystyle 30=2\times15=\boxed{2\times3\times5}$$

   $$\displaystyle 45=3\times15=3\times3\times5=\boxed{3^2\times5}$$

2.
   :::property[جدول فيثاغور]
   $45=3^2\times5$ : قواسم $45$ هي جذاءات **قاسم من $1,3,9$** في **قاسم من $1,5$**.
   :::

   | $\times$ | $\mathbf{1}$ | $\mathbf{5}$ |
   |---|---|---|
   | $\mathbf{1}$ | $1$ | $5$ |
   | $\mathbf{3}$ | $3$ | $15$ |
   | $\mathbf{9}$ | $9$ | $45$ |

   قواسم $45$ : $1,\ 3,\ 5,\ 9,\ 15,\ 45$ ، عددها $3\times2=\boxed{6}$.

3. قواسم $30$ : $1,\ 2,\ 3,\ 5,\ 6,\ 10,\ 15,\ 30$.

   القواسم المشتركة : $1,\ 3,\ 5,\ 15$. أكبرها :

   ق.م.أ $(30\,;45)=\boxed{15}$

4. مضاعفات $45$ : $45,\ 90,\dots$ ؛ $45$ لا يقبل القسمة على $30$ ، و $90=30\times3$ :

   م.م.أ $(30\,;45)=\boxed{90}$

5. طول القطعة يقسم $30$ ويقسم $45$ (دون بقايا)، وهو أطول ما يمكن : هو ق.م.أ $(30\,;45)=15$.

   $$\displaystyle 30\div15=2$$

   $$\displaystyle 45\div15=3$$

   طول القطعة $\boxed{15\,\mathrm{cm}}$ ، ونحصل على $2+3=$ **$5$ قطع**.
