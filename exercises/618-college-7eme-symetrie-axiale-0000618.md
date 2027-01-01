---
uid: "0000618"
school: "college"
level: "7eme"
section: null
chapter: "التناظر المحوري"
source: "Axiomaths"
title: "مستقيمان عموديان على المحور"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Facile"
points: 5
tags: ["symetrie-axiale", "perpendicularite", "parallelisme", "longueurs"]
provenance: "own"
idea: "symetrie-conserve-les-longueurs"
dressing: "droites perpendiculaires à l'axe"
rung: 2
batch: "2026-12-04-revision-7eme-facile-2"
---

$\Delta$ مستقيم، و $A$ و $B$ نقطتان لا تنتميان إليه. $(d)$ المستقيم المارّ من $A$ والعمودي على $\Delta$ في $H$ ، و $(d')$ المستقيم المارّ من $B$ والعمودي على $\Delta$. $AH=2\,\mathrm{cm}$ و $A'$ مناظرة $A$ بالنسبة إلى $\Delta$. $C$ نقطة من $\Delta$ حيث $CA=3\,\mathrm{cm}$.

![Figure : مستقيمان عموديان على المحور](/exercises/images/618-college-7eme-symetrie-axiale-0000618.png)

1. بين أن $(d)\parallel(d')$.

2. بين أن $A'$ تنتمي إلى $(d)$ ، ثم احسب $HA'$ و $AA'$.

3. احسب $CA'$.

4. ما هو مناظر المستقيم $(d)$ بالنسبة إلى $\Delta$ ؟ علّل.

---

## Solution

1.
   :::property[التعامد والتوازي]
   **مستقيمان عموديان على نفس المستقيم متوازيان**.
   :::

   $(d)\perp\Delta$ و $(d')\perp\Delta$ ، إذن $\boxed{(d)\parallel(d')}$.

2.
   :::property[مناظرة نقطة]
   $A'$ مناظرة $A$ بالنسبة إلى $\Delta$ معناه : **$\Delta$ عمودي على $[AA']$ في منتصفها**.
   :::

   $(AA')\perp\Delta$ ، ومن $A$ يمرّ مستقيم واحد عمودي على $\Delta$ هو $(d)$ ، إذن $\boxed{A'\in(d)}$ ، و $H$ منتصف $[AA']$ :

   $$\displaystyle HA'=HA=\boxed{2\,\mathrm{cm}}$$

   $$\displaystyle AA'=2+2=\boxed{4\,\mathrm{cm}}$$

3. $C\in\Delta$ فمناظرتها $C$ نفسها، و $A'$ مناظرة $A$ : القطعة $[CA']$ مناظرة $[CA]$. التناظر يحفظ الأطوال :

   $$\displaystyle CA'=CA=\boxed{3\,\mathrm{cm}}$$

4. $H\in\Delta$ فمناظرتها $H$ ، و $A$ مناظرتها $A'$. مناظر المستقيم $(AH)$ هو المستقيم $(A'H)$. لكن $A'$ و $H$ تنتميان إلى $(d)$ ، إذن $(A'H)=(d)$ :

   **مناظر $(d)$ هو $(d)$ نفسه**.

:::intuition
مستقيم عمودي على المحور هو مناظر نفسه.
:::

:::trap
$A'$ تبعد عن $\Delta$ بقدر $A$ ($2\,\mathrm{cm}$)، و $AA'$ هو ضعف هذا البعد.
:::
