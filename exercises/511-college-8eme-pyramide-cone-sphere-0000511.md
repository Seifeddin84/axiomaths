---
uid: "0000511"
school: "college"
level: "8eme"
section: null
chapter: "الهرم والمخروط والكرة"
source: "Axiomaths"
title: "نقطة داخل هرم منتظم : مجموع الأبعاد عن الأوجه"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["pyramide", "volume", "viviani", "espace"]
provenance: "adapted"
adapted_from: "théorème de Viviani (triangle équilatéral) ; énoncé et solution Axiomaths"
idea: "viviani"
dressing: "transfert dans l'espace (volumes)"
rung: 5
---

$SABC$ هرم أوجهه الأربعة مثلثات متقايسة الأضلاع ومتقايسة (رباعي أوجه منتظم). نرمز بـ $\mathscr{A}$ لمساحة كل وجه وبـ $h$ لارتفاع الهرم.

$M$ نقطة داخل الهرم، و $d_1$ ، $d_2$ ، $d_3$ ، $d_4$ أبعادها عن الأوجه $ABC$ ، $SAB$ ، $SBC$ ، $SCA$.

![Figure](/exercises/images/511-college-8eme-pyramide-cone-sphere-0000511.png)

1. ذكّر بقانون حجم الهرم، واكتب حجم الهرم $SABC$ بدلالة $\mathscr{A}$ و $h$.

2. الأهرام $MABC$ ، $MSAB$ ، $MSBC$ ، $MSCA$ تملأ الهرم $SABC$ دون تداخل. اكتب حجم كل منها.

3. استنتج أن $d_1 + d_2 + d_3 + d_4 = h$.

4. تطبيق : $h = 6\text{ cm}$ ، $d_1 = 1\text{ cm}$ ، $d_2 = 2\text{ cm}$ ، $d_3 = 1{,}5\text{ cm}$. احسب $d_4$.

5. ما هي النتيجة المماثلة في مثلث متقايس الأضلاع ؟

---
## Solution

:::property[حجم الهرم]
$$\boxed{V = \dfrac{\mathscr{B} \times h}{3}}$$

حيث $\mathscr{B}$ مساحة القاعدة و $h$ الارتفاع.
:::

1. $V(SABC) = \dfrac{\mathscr{A} \times h}{3}$.

2. لكل هرم صغير رأسه $M$ وقاعدته أحد الأوجه، وارتفاعه بعد $M$ عن ذلك الوجه :

   $V(MABC) = \dfrac{\mathscr{A}\, d_1}{3}$ ، $V(MSAB) = \dfrac{\mathscr{A}\, d_2}{3}$ ، $V(MSBC) = \dfrac{\mathscr{A}\, d_3}{3}$ ، $V(MSCA) = \dfrac{\mathscr{A}\, d_4}{3}$.

3. مجموع الأحجام الأربعة يساوي حجم الهرم :

   $$\dfrac{\mathscr{A}\,(d_1 + d_2 + d_3 + d_4)}{3} = \dfrac{\mathscr{A}\, h}{3}$$

   نضرب في $3$ ونقسم على $\mathscr{A}$ : $\boxed{d_1 + d_2 + d_3 + d_4 = h}$.

4. $d_4 = 6 - 1 - 2 - 1{,}5 = 1{,}5\text{ cm}$.

5. في مثلث متقايس الأضلاع، مجموع أبعاد نقطة داخلية عن الأضلاع الثلاثة يساوي الارتفاع (نفس البرهان بالمساحات بدل الأحجام).

:::intuition
ما كان صحيحًا للمساحات في المستوي يصبح صحيحًا للأحجام في الفضاء : القواعد متساوية، فيبقى مجموع الارتفاعات ثابتًا.
:::

:::trap
النتيجة تحتاج أن تكون الأوجه الأربعة متساوية المساحة. في هرم قاعدته مختلفة عن الأوجه الجانبية لا يبقى المجموع ثابتًا.
:::

:::remark[للمزيد]
الصيغة المستوية بالمساحات : [exercice n°509](/college/7eme/%D8%A7%D9%84%D9%85%D8%AB%D9%84%D8%AB%D8%A7%D8%AA#ex-0000509).
:::
