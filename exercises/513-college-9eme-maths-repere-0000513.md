---
uid: "0000513"
school: "college"
level: "9eme"
section: null
chapter: "التعيين في المستوي"
source: "Axiomaths"
title: "مقارنة أبعاد نقطة عن الرؤوس وعن الأضلاع"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["repere", "distance", "pythagore", "erdos-mordell"]
provenance: "adapted"
adapted_from: "inégalité d'Erdős–Mordell (Erdős 1935, Mordell et Barrow 1937) ; énoncé et solution Axiomaths"
idea: "erdos-mordell"
dressing: "vérification numérique"
rung: 1
---

المستوي مزوّد بمعيّن متعامد ومتجانس. نعتبر النقاط $A(0\,;\,0)$ ، $B(6\,;\,0)$ ، $C(0\,;\,8)$ و $P(2\,;\,2)$. $D$ ، $E$ ، $F$ هي المساقط العمودية لـ $P$ على $(BC)$ ، $(CA)$ ، $(AB)$.

![Figure](/exercises/images/513-college-9eme-maths-repere-0000513.png)

1. احسب $AB$ ، $AC$ ، $BC$ ومساحة المثلث $ABC$.

2.
   أ - احسب $PE$ و $PF$.

   ب - باستعمال المساحات، احسب $PD$.

3. احسب $PA$ ، $PB$ و $PC$.

4. علمًا أن $\sqrt{2} > 1{,}4$ و $\sqrt{5} > 2{,}2$ و $\sqrt{10} > 3{,}1$ ، بيّن أن :

   $$PA + PB + PC > 2\,(PD + PE + PF)$$

5. $G$ مركز ثقل مثلث متقايس الأضلاع طول ضلعه $6$. نعلم أن $GA = GB = GC = 2\sqrt{3}$ وأن بعد $G$ عن كل ضلع هو $\sqrt{3}$ ([exercice n°512](/college/9eme/%D8%A7%D9%84%D8%B9%D9%84%D8%A7%D9%82%D8%A7%D8%AA-%D8%A7%D9%84%D9%82%D9%8A%D8%A7%D8%B3%D9%8A%D8%A9-%D9%81%D9%8A-%D8%A7%D9%84%D9%85%D8%AB%D9%84%D8%AB-%D8%A7%D9%84%D9%82%D8%A7%D8%A6%D9%85#ex-0000512)). قارن مجموع أبعاد $G$ عن الرؤوس وضعف مجموع أبعاده عن الأضلاع.

---
## Solution

:::property[المسافة بين نقطتين]
$$\boxed{MN = \sqrt{(x_N - x_M)^2 + (y_N - y_M)^2}}$$
:::

1. $AB = 6$ ، $AC = 8$ ، $BC = \sqrt{36 + 64} = 10$. المثلث قائم في $A$ : مساحته $\dfrac{6 \times 8}{2} = 24$.

2.
   أ - $(AC)$ هو محور الترتيبات : $PE = 2$ (فاصلة $P$). $(AB)$ هو محور الفواصل : $PF = 2$ (ترتيبة $P$).

   ب - مساحة $ABC$ = مساحة $PAB$ + مساحة $PCA$ + مساحة $PBC$ :

   $$24 = \dfrac{6 \times 2}{2} + \dfrac{8 \times 2}{2} + \dfrac{10 \times PD}{2} = 6 + 8 + 5\,PD$$

   إذن $PD = 2$.

3. $PA = \sqrt{4 + 4} = 2\sqrt{2}$ ، $PB = \sqrt{16 + 4} = 2\sqrt{5}$ ، $PC = \sqrt{4 + 36} = 2\sqrt{10}$.

4. $PA + PB + PC = 2(\sqrt{2} + \sqrt{5} + \sqrt{10}) > 2(1{,}4 + 2{,}2 + 3{,}1) = 13{,}4$.

   $2(PD + PE + PF) = 2 \times 6 = 12$ ، و $13{,}4 > 12$.

5. $GA + GB + GC = 6\sqrt{3}$ و $2 \times 3\sqrt{3} = 6\sqrt{3}$ : **تساوٍ**.

:::intuition
مجموع أبعاد نقطة عن الرؤوس لا يقلّ أبدًا عن ضعف مجموع أبعادها عن الأضلاع (متراجحة إردوش–موردل)، والتساوي يحدث في مركز مثلث متقايس الأضلاع.
:::

:::trap
$PD$ لا يُقرأ مباشرة على المعيّن لأن $(BC)$ مائل : المساحات تعطيه دون أي قانون جديد.
:::

:::remark[للمزيد]
البرهان في مثلث متقايس الأضلاع في السنة الثانية : [exercice n°515](/lycee/2eme/sciences/trigonometrie#ex-0000515) ؛ البرهان العام في السنة الثالثة : [exercice n°516](/lycee/3eme/mathematiques/trigonometrie#ex-0000516).
:::
