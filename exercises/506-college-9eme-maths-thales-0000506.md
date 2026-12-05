---
uid: "0000506"
school: "college"
level: "9eme"
section: null
chapter: "مبرهنة طالس وتطبيقاتها"
source: "Axiomaths"
title: "دائرتان داخل دائرة ومجموع الشعاعين"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Facile"
points: null
tags: ["thales", "cercle", "parallelogramme"]
provenance: "adapted"
adapted_from: "cercles tangents intérieurement, r = r1 + r2 (vu sur Instagram @xyzmath21) ; énoncé et solution Axiomaths"
idea: "cercles-tangents-r1-r2"
dressing: "Thalès avec des nombres"
rung: 1
---

$\mathscr{C}$ دائرة مركزها $O$ وشعاعها $6$. $[AB]$ وتر من $\mathscr{C}$ طوله $AB = 9$ ، و $P$ نقطة من $[AB]$ حيث $AP = 6$.

المستقيم المارّ من $P$ والموازي لـ $(OB)$ يقطع $[OA]$ في $O_1$ ، والمستقيم المارّ من $P$ والموازي لـ $(OA)$ يقطع $[OB]$ في $O_2$.

![Figure](/exercises/images/506-college-9eme-maths-thales-0000506.png)

1. بتطبيق مبرهنة طالس في المثلث $AOB$ ، احسب $AO_1$ و $O_1P$. استنتج أن $O_1A = O_1P$.

2. احسب $BP$ ثم $BO_2$ و $O_2P$. استنتج أن $O_2B = O_2P$.

3. $\mathscr{C}_1$ الدائرة التي مركزها $O_1$ وتمرّ من $A$ ، و $\mathscr{C}_2$ الدائرة التي مركزها $O_2$ وتمرّ من $B$ ، وشعاعاهما $r_1$ و $r_2$.

   أ - بيّن أن النقطة $P$ تنتمي إلى الدائرتين.

   ب - تحقّق من أن $r_1 + r_2 = 6$.

4. بيّن أن الرباعي $OO_1PO_2$ متوازي أضلاع واحسب محيطه.

---
## Solution

:::theorem[مبرهنة طالس]
في مثلث $AOB$ ، إذا كانت $O_1 \in [AO]$ و $P \in [AB]$ و $(O_1P) \parallel (OB)$ فإن :

$$\boxed{\dfrac{AO_1}{AO} = \dfrac{AP}{AB} = \dfrac{O_1P}{OB}}$$
:::

1. $(O_1P) \parallel (OB)$ ، حسب مبرهنة طالس : $\dfrac{AO_1}{6} = \dfrac{6}{9} = \dfrac{O_1P}{6}$.

   إذن $AO_1 = \dfrac{6 \times 6}{9} = 4$ و $O_1P = 4$ ، أي $O_1A = O_1P$.

2. $BP = AB - AP = 9 - 6 = 3$.

   $(O_2P) \parallel (OA)$ ، حسب مبرهنة طالس في المثلث $BOA$ : $\dfrac{BO_2}{6} = \dfrac{3}{9} = \dfrac{O_2P}{6}$.

   إذن $BO_2 = 2$ و $O_2P = 2$ ، أي $O_2B = O_2P$.

3.
   أ - $r_1 = O_1A = 4$ و $O_1P = 4$ : $P \in \mathscr{C}_1$. $r_2 = O_2B = 2$ و $O_2P = 2$ : $P \in \mathscr{C}_2$.

   ب - $r_1 + r_2 = 4 + 2 = 6$ : مجموع الشعاعين يساوي شعاع الدائرة الكبيرة.

4. $(O_1P) \parallel (OO_2)$ لأن $(O_1P) \parallel (OB)$ ، و $(O_2P) \parallel (OO_1)$ لأن $(O_2P) \parallel (OA)$ : للرباعي $OO_1PO_2$ ضلعان متقابلان متوازيان مثنى مثنى، فهو متوازي أضلاع.

   $OO_1 = OA - AO_1 = 6 - 4 = 2$ و $O_1P = 4$ ، إذن المحيط $= 2 \times (2 + 4) = \boxed{12}$.

:::intuition
النقطة $P$ تقسم $[AB]$ بنسبة $\dfrac{2}{3}$ و $\dfrac{1}{3}$ ، والشعاعان يقسمان $6$ بنفس النسبة : $4$ و $2$.
:::

:::remark[للمزيد]
البرهان العام بالتحاكي في السنة الثانية : [exercice n°507](/lycee/2eme/sciences/homotheties#ex-0000507).
:::
