---
uid: "0000502"
school: "college"
level: "9eme"
section: null
chapter: "العلاقات القياسية في المثلث القائم"
source: "Axiomaths"
title: "ثلاثة مربّعات ومجموع ثلاث زوايا"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["rapports-trigonometriques", "pythagore", "angles", "carres"]
provenance: "adapted"
adapted_from: "arctan 1 + arctan 2 + arctan 3 = π et formule de Machin (vu sur Instagram @xyzmath21) ; énoncé et solution Axiomaths"
idea: "arctan-somme"
dressing: "trois carrés"
rung: 1
---

في الشكل ثلاثة مربّعات متقايسة متجاورة طول ضلع كل منها $1$ ، رؤوسها $H$ ، $B$ ، $C$ ، $D$ في الأسفل و $A$ ، $K$ في الأعلى (انظر الشكل). $G$ هي النقطة الواقعة على المستقيم $(DK)$ فوق $K$ بحيث $DG = 2$.

![Figure](/exercises/images/502-college-9eme-relations-metriques-0000502.png)

نريد أن نبيّن أن $\widehat{ABH} + \widehat{ACH} + \widehat{ADH} = 90°$.

1. احسب $AB$ ، $AC$ و $AD$ ، ثم احسب $\widehat{ABH}$.

2. احسب $CG$ و $AG$.

3. بيّن أن المثلث $ACG$ قائم الزاوية في $C$ ومتقايس الضلعين. استنتج $\widehat{CAG}$.

4.
   أ - احسب $\tan\widehat{ADH}$ و $\tan\widehat{KAG}$. استنتج أن $\widehat{KAG} = \widehat{ADH}$.

   ب - بيّن أن $\widehat{KAC} = \widehat{ACH}$.

5. استنتج أن $\widehat{ACH} + \widehat{ADH} = 45°$ ، ثم أن $\widehat{ABH} + \widehat{ACH} + \widehat{ADH} = 90°$.

---
## Solution

:::property[الظل في مثلث قائم]
في مثلث قائم، ظل زاوية حادّة هو :

$$\boxed{\tan \widehat{x} = \dfrac{a}{b}}$$

حيث $a$ طول الضلع المقابل للزاوية و $b$ طول الضلع المجاور لها.

زاويتان حادّتان لهما نفس الظل متقايستان.
:::

1. حسب مبرهنة بيتاغور في المثلثات القائمة في $H$ :

   $AB = \sqrt{1^2 + 1^2} = \sqrt{2}$ ، $AC = \sqrt{1^2 + 2^2} = \sqrt{5}$ ، $AD = \sqrt{1^2 + 3^2} = \sqrt{10}$.

   المثلث $ABH$ قائم في $H$ ومتقايس الضلعين ($AH = HB = 1$) : $\widehat{ABH} = 45°$.

2. المثلث $CDG$ قائم في $D$ : $CG = \sqrt{CD^2 + DG^2} = \sqrt{1 + 4} = \sqrt{5}$.

   المثلث $AKG$ قائم في $K$ ، $AK = 3$ و $KG = 2 - 1 = 1$ : $AG = \sqrt{9 + 1} = \sqrt{10}$.

3. $AC = CG = \sqrt{5}$ : المثلث $ACG$ متقايس الضلعين.

   $AC^2 + CG^2 = 5 + 5 = 10 = AG^2$ : حسب عكس مبرهنة بيتاغور، هو قائم في $C$.

   إذن $\widehat{CAG} = 45°$.

4.
   أ - في المثلث $AHD$ القائم في $H$ : $\tan\widehat{ADH} = \dfrac{AH}{HD} = \dfrac{1}{3}$.

   في المثلث $AKG$ القائم في $K$ : $\tan\widehat{KAG} = \dfrac{KG}{AK} = \dfrac{1}{3}$.

   زاويتان حادّتان لهما نفس الظل : $\widehat{KAG} = \widehat{ADH}$.

   ب - $(AK) \parallel (HC)$ و $(AC)$ قاطع لهما : $\widehat{KAC}$ و $\widehat{ACH}$ زاويتان متبادلتان داخليًا، إذن متقايستان.

5. $C$ تحت $(AK)$ و $G$ فوقه، إذن :

   $$\widehat{CAG} = \widehat{KAC} + \widehat{KAG} = \widehat{ACH} + \widehat{ADH}$$

   ومنه $\widehat{ACH} + \widehat{ADH} = 45°$ ، و :

   $$\boxed{\widehat{ABH} + \widehat{ACH} + \widehat{ADH} = 45° + 45° = 90°}$$

:::intuition
لم نحسب أي زاوية من الزاويتين الصغيرتين ! بنينا مثلثًا قائمًا ومتقايس الضلعين ($ACG$) زاويته في $A$ هي مجموعهما بالضبط.
:::

:::trap
الآلة الحاسبة تعطي $26{,}57° + 18{,}43° = 45°$ تقريبًا، لكن هذا ليس برهانًا : المطلوب إثبات المساواة بالضبط.
:::

:::remark[للمزيد]
نفس النتيجة بصيغة جمع الظلّ في السنة الثالثة : [exercice n°503](/lycee/3eme/mathematiques/trigonometrie#ex-0000503).
:::
