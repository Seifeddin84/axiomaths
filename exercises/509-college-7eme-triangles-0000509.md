---
uid: "0000509"
school: "college"
level: "7eme"
section: null
chapter: "المثلثات"
source: "Axiomaths"
title: "نقطة داخل مثلث : المساحات تكشف الأبعاد"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["aires", "triangle", "distance-point-droite", "viviani"]
provenance: "adapted"
adapted_from: "théorème de Viviani (triangle équilatéral) ; énoncé et solution Axiomaths"
idea: "viviani"
dressing: "décomposition des aires"
rung: 1
---

### الجزء الأول

$ABC$ مثلث قائم الزاوية في $A$ حيث $AB = 6\text{ cm}$ و $AC = 8\text{ cm}$ و $BC = 10\text{ cm}$.

$M$ نقطة داخل المثلث تبعد $2\text{ cm}$ عن المستقيم $(AB)$ و $1{,}5\text{ cm}$ عن المستقيم $(AC)$. نرمز بـ $d$ لبعد $M$ عن المستقيم $(BC)$.

![Figure : مثلث قائم ونقطة داخله](/exercises/images/509-college-7eme-triangles-0000509.png)

1. احسب مساحة المثلث $ABC$.

2. احسب مساحة المثلث $MAB$ ومساحة المثلث $MAC$.

3. عبّر عن مساحة المثلث $MBC$ بدلالة $d$.

4. المثلثات $MAB$ و $MBC$ و $MCA$ تغطي المثلث $ABC$ دون تداخل. استنتج قيمة $d$.

### الجزء الثاني

$ABC$ مثلث متقايس الأضلاع طول ضلعه $a$ وارتفاعه $h$. $M$ نقطة داخله، و $MD$ ، $ME$ ، $MF$ أبعادها عن الأضلاع $[BC]$ ، $[CA]$ ، $[AB]$.

![Figure : مثلث متقايس الأضلاع ونقطة داخله](/exercises/images/509-college-7eme-triangles-0000509-2.png)

5. اكتب مساحة كل من المثلثات $MBC$ و $MCA$ و $MAB$ بدلالة $a$ وأحد الأبعاد.

6. بيّن أن $MD + ME + MF = h$.

7. تطبيق : ارتفاع مثلث متقايس الأضلاع طول ضلعه $6\text{ cm}$ يساوي تقريبًا $5{,}2\text{ cm}$ ؛ نأخذ $h = 5{,}2$. إذا كان $MD = 1{,}5$ و $ME = 2{,}1$ ، فاحسب $MF$.

---
## Solution

:::property[مساحة مثلث]
$$\boxed{S = \dfrac{b \times h}{2}}$$

حيث $S$ مساحة المثلث، $b$ طول القاعدة و $h$ الارتفاع الموافق لها.

الارتفاع هو بعد الرأس المقابل عن المستقيم الذي يحمل القاعدة.
:::

1. المثلث قائم في $A$ : القاعدة $AB = 6$ والارتفاع $AC = 8$.

   مساحة $ABC$ = $\dfrac{6 \times 8}{2} = 24\text{ cm}^2$.

2. في المثلث $MAB$ : القاعدة $AB = 6$ والارتفاع هو بعد $M$ عن $(AB)$ أي $2$ : المساحة $= \dfrac{6 \times 2}{2} = 6\text{ cm}^2$.

   في المثلث $MAC$ : القاعدة $AC = 8$ والارتفاع $1{,}5$ : المساحة $= \dfrac{8 \times 1{,}5}{2} = 6\text{ cm}^2$.

3. في المثلث $MBC$ : القاعدة $BC = 10$ والارتفاع $d$ : المساحة $= \dfrac{10 \times d}{2} = 5d$.

4. مجموع المساحات الثلاث يساوي مساحة $ABC$ :

   $$6 + 6 + 5d = 24$$

   إذن $5d = 12$ ، و $\boxed{d = 2{,}4\text{ cm}}$.

5. لكل المثلثات الثلاثة قاعدة طولها $a$ :

   مساحة $MBC = \dfrac{a \times MD}{2}$ ، مساحة $MCA = \dfrac{a \times ME}{2}$ ، مساحة $MAB = \dfrac{a \times MF}{2}$.

6. مساحة $ABC = \dfrac{a \times h}{2}$ ، وهي مجموع المساحات الثلاث :

   $$\dfrac{a \times MD}{2} + \dfrac{a \times ME}{2} + \dfrac{a \times MF}{2} = \dfrac{a \times h}{2}$$

   نضرب الطرفين في $2$ ثم نقسم على $a$ : $\boxed{MD + ME + MF = h}$.

7. $MF = 5{,}2 - 1{,}5 - 2{,}1 = 1{,}6\text{ cm}$.

:::intuition
نقطة داخل مثلث تقطّعه إلى ثلاثة مثلثات صغيرة. في المثلث المتقايس الأضلاع، القواعد الثلاث متساوية، فيبقى مجموع الارتفاعات ثابتًا.
:::

:::trap
في الجزء الأول الأضلاع مختلفة : لا يمكن جمع الأبعاد مباشرة، يجب المرور بالمساحات.
:::

:::remark[للمزيد]
برهان دون مساحات بالمثلثات المتقايسة : [exercice n°510](/college/8eme/%D8%A7%D9%84%D9%85%D8%AB%D9%84%D8%AB%D8%A7%D8%AA-%D8%A7%D9%84%D9%85%D8%AA%D9%82%D8%A7%D9%8A%D8%B3%D8%A9#ex-0000510). نفس الفكرة في الفضاء : [exercice n°511](/college/8eme/%D8%A7%D9%84%D9%87%D8%B1%D9%85-%D9%88%D8%A7%D9%84%D9%85%D8%AE%D8%B1%D9%88%D8%B7-%D9%88%D8%A7%D9%84%D9%83%D8%B1%D8%A9#ex-0000511).
:::
