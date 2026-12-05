---
uid: "0000495"
school: "college"
level: "9eme"
section: null
chapter: "التعيين في المستوي"
source: "Axiomaths"
title: "وتران متعامدان في دائرة"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["repere", "distance", "cercle", "cordes-perpendiculaires"]
provenance: "adapted"
adapted_from: "cordes perpendiculaires d'un cercle (vu sur Instagram @xyzmath21) ; énoncé et solution Axiomaths"
idea: "cordes-perpendiculaires"
dressing: "calcul dans un repère"
rung: 1
---

المستوي مزوّد بمعيّن متعامد ومتجانس $(O, I, J)$. نعتبر النقاط :

$$A(-4\,;\,3) \qquad B(4\,;\,3) \qquad C(3\,;\,4) \qquad D(3\,;\,-4) \qquad P(3\,;\,3)$$

![Figure](/exercises/images/495-college-9eme-maths-repere-0000495.png)

1. احسب $OA$ ، $OB$ ، $OC$ و $OD$. استنتج أن النقاط $A$ ، $B$ ، $C$ و $D$ تنتمي إلى دائرة $\mathscr{C}$ مركزها $O$ يُطلب تحديد شعاعها $r$.

2.
   أ - بيّن أن النقاط $A$ ، $P$ ، $B$ على استقامة واحدة وأن النقاط $C$ ، $P$ ، $D$ على استقامة واحدة.

   ب - بيّن أن المستقيمين $(AB)$ و $(CD)$ متعامدان.

3. احسب $PA$ ، $PB$ ، $PC$ و $PD$.

4. تحقّق من أن $PA^2 + PB^2 + PC^2 + PD^2 = (2r)^2$ ، ومن أن $PA \times PB = PC \times PD$.

5. احسب $AC$ و $BD$ ثم تحقّق من أن $AC^2 + BD^2 = (2r)^2$.

---
## Solution

:::property[المسافة بين نقطتين في معيّن متعامد ومتجانس]
$$\boxed{MN = \sqrt{(x_N - x_M)^2 + (y_N - y_M)^2}}$$
:::

1. $OA = \sqrt{(-4)^2 + 3^2} = \sqrt{16 + 9} = \sqrt{25} = 5$.

   بنفس الطريقة : $OB = \sqrt{16 + 9} = 5$ ، $OC = \sqrt{9 + 16} = 5$ ، $OD = \sqrt{9 + 16} = 5$.

   النقاط الأربع تبعد عن $O$ نفس المسافة $5$ : هي تنتمي إلى الدائرة $\mathscr{C}$ التي مركزها $O$ وشعاعها $\boxed{r = 5}$.

2.
   أ - للنقاط $A$ ، $P$ ، $B$ نفس الترتيبة $3$ : هي على المستقيم الموازي لمحور الفواصل والمارّ من $J'(0\,;\,3)$.

   للنقاط $C$ ، $P$ ، $D$ نفس الفاصلة $3$ : هي على المستقيم الموازي لمحور الترتيبات.

   ب - $(AB)$ موازٍ لمحور الفواصل و $(CD)$ موازٍ لمحور الترتيبات، والمحوران متعامدان : إذن $(AB) \perp (CD)$.

3. $A$ و $P$ لهما نفس الترتيبة، إذن $PA = |3 - (-4)| = 7$ و $PB = |4 - 3| = 1$.

   $C$ و $P$ لهما نفس الفاصلة، إذن $PC = |4 - 3| = 1$ و $PD = |3 - (-4)| = 7$.

4. $PA^2 + PB^2 + PC^2 + PD^2 = 49 + 1 + 1 + 49 = 100 = 10^2 = (2r)^2$.

   $PA \times PB = 7 \times 1 = 7$ و $PC \times PD = 1 \times 7 = 7$.

5. $AC = \sqrt{(3 + 4)^2 + (4 - 3)^2} = \sqrt{50}$ و $BD = \sqrt{(3 - 4)^2 + (-4 - 3)^2} = \sqrt{50}$.

   $AC^2 + BD^2 = 50 + 50 = 100 = (2r)^2$.

:::intuition
وتران متعامدان يتقاطعان في $P$ : مجموع مربّعات القطع الأربع يساوي دائمًا مربّع القطر، أينما كانت $P$ داخل الدائرة.
:::

:::trap
حساب $PA$ بالقانون الكامل للمسافة ممكن، لكن عندما تكون للنقطتين نفس الترتيبة تكفي القيمة المطلقة لفرق الفاصلتين.
:::

:::remark[للمزيد]
البرهان العام بالإحداثيات في السنة الأولى ثانوي : [exercice n°496](/lycee/1ere/toutes-sections/activites-dans-un-repere#ex-0000496).
:::
