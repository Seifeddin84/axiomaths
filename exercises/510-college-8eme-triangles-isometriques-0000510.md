---
uid: "0000510"
school: "college"
level: "8eme"
section: null
chapter: "المثلثات المتقايسة"
source: "Axiomaths"
title: "مجموع الأبعاد في مثلث متقايس الأضلاع : برهان بالمثلثات المتقايسة"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["triangles-isometriques", "angles", "viviani", "parallelisme"]
provenance: "adapted"
adapted_from: "théorème de Viviani (triangle équilatéral) ; énoncé et solution Axiomaths"
idea: "viviani"
dressing: "triangles isométriques"
rung: 2
---

### الجزء الأول : نقطة على قاعدة مثلث متقايس الضلعين

$ABC$ مثلث متقايس الضلعين قمته الرئيسية $A$. $M$ نقطة من $[BC]$ ، و $P$ و $Q$ المسقطان العموديان لـ $M$ على $(AB)$ و $(AC)$ ، و $K$ المسقط العمودي لـ $B$ على $(AC)$. المستقيم المارّ من $M$ والموازي لـ $(AC)$ يقطع $[BK]$ في $R$.

![Figure : مثلث متقايس الضلعين ونقطة على قاعدته](/exercises/images/510-college-8eme-triangles-isometriques-0000510.png)

1. بيّن أن الرباعي $MRKQ$ مستطيل. استنتج أن $RK = MQ$.

2. بيّن أن $\widehat{RMB} = \widehat{ACB}$ ، ثم أن $\widehat{RMB} = \widehat{PBM}$.

3. بيّن أن المثلثين $BPM$ و $MRB$ متقايسان. استنتج أن $MP = BR$.

4. استنتج أن $MP + MQ = BK$.

### الجزء الثاني : نقطة داخل مثلث متقايس الأضلاع

$ABC$ مثلث متقايس الأضلاع ارتفاعه $h$ ، و $M$ نقطة داخله، و $D$ ، $E$ ، $F$ مساقطها العمودية على $(BC)$ ، $(CA)$ ، $(AB)$.

![Figure : مثلث متقايس الأضلاع ونقطة داخله](/exercises/images/510-college-8eme-triangles-isometriques-0000510-2.png)

المستقيم المارّ من $M$ والموازي لـ $(BC)$ يقطع $[AB]$ في $B'$ و $[AC]$ في $C'$.

5. بيّن أن المثلث $AB'C'$ متقايس الأضلاع.

6. باستعمال الجزء الأول، بيّن أن $ME + MF = h'$ حيث $h'$ ارتفاع المثلث $AB'C'$.

7. بيّن أن $h' + MD = h$ ، واستنتج أن $MD + ME + MF = h$.

---
## Solution

:::property[حالة تقايس مثلثين : زاويتان والضلع المحصور بينهما]
إذا كان لمثلثين ضلع متقايس محصور بين زاويتين متقايستين على التوالي، فهما متقايسان، وأضلاعهما المتناظرة متقايسة.
:::

:::property[الزاويتان المتماثلتان]
مستقيمان متوازيان يقطعهما قاطع : الزاويتان المتماثلتان متقايستان.
:::

1. $(MQ) \perp (AC)$ و $(BK) \perp (AC)$ ، و $(MR) \parallel (AC)$ إذن $(MR) \perp (BK)$.

   للرباعي $MRKQ$ ثلاث زوايا قائمة (في $Q$ و $K$ و $R$) : هو مستطيل، ومنه $RK = MQ$.

2. $(MR) \parallel (CA)$ و $(BC)$ قاطع : الزاويتان $\widehat{RMB}$ و $\widehat{ACB}$ متماثلتان، إذن متقايستان.

   المثلث متقايس الضلعين في $A$ : $\widehat{ACB} = \widehat{ABC} = \widehat{PBM}$. إذن $\widehat{RMB} = \widehat{PBM}$.

3. المثلث $BPM$ قائم في $P$ والمثلث $MRB$ قائم في $R$. لنسمِّ $\beta = \widehat{PBM} = \widehat{RMB}$.

   في $BPM$ : الزاوية في $B$ هي $\beta$ والزاوية في $M$ هي $90° - \beta$.

   في $MRB$ : الزاوية في $M$ هي $\beta$ والزاوية في $B$ هي $90° - \beta$.

   الضلع $[BM]$ مشترك ومحصور بين زاويتين متقايستين على التوالي : المثلثان متقايسان.

   $[MP]$ يقابل الزاوية $\beta$ في $BPM$ ، و $[BR]$ يقابل الزاوية $\beta$ في $MRB$ : إذن $MP = BR$.

4. $R$ بين $B$ و $K$ : $BK = BR + RK = MP + MQ$.

5. $(B'C') \parallel (BC)$ : $\widehat{AB'C'} = \widehat{ABC} = 60°$ و $\widehat{AC'B'} = \widehat{ACB} = 60°$ (زوايا متماثلة). للمثلث $AB'C'$ ثلاث زوايا قيسها $60°$ : هو متقايس الأضلاع.

6. $M$ على القاعدة $[B'C']$ للمثلث $AB'C'$ المتقايس الضلعين، و $(AB') = (AB)$ ، $(AC') = (AC)$. حسب الجزء الأول :

   $$MF + ME = h'$$

   حيث $h'$ هو ارتفاع المثلث $AB'C'$ النازل من $B'$.

   (في مثلث متقايس الأضلاع الارتفاعات الثلاثة متقايسة.)

7. الارتفاع $[AH]$ للمثلث $ABC$ يقطع $[B'C']$ في $H'$ ، و $AH' = h'$. المستقيمان $(B'C')$ و $(BC)$ متوازيان والمسافة بينهما هي $H'H = MD$.

   إذن $h = AH = AH' + H'H = h' + MD$ ، ومنه $\boxed{MD + ME + MF = h}$.

:::intuition
نقطة على القاعدة : المجموع يساوي ارتفاعًا. نقطة داخل المثلث : نرسم قاعدة جديدة تمر منها، ثم نضيف المسافة الباقية.
:::

:::trap
لا يكفي أن يكون المثلثان قائمين ولهما الوتر نفسه : يجب أيضًا زاوية حادة متقايسة في الموضع المناسب.
:::

:::remark[للمزيد]
نفس النتيجة بالمساحات في السابعة : [exercice n°509](/college/7eme/%D8%A7%D9%84%D9%85%D8%AB%D9%84%D8%AB%D8%A7%D8%AA#ex-0000509) ؛ بالجيب في الأولى ثانوي : [exercice n°514](/lycee/1ere/toutes-sections/rapports-trigonometriques-d-un-angle-aigu-et-relations-metriques-dans-un-triangle-rectangle#ex-0000514).
:::
