---
uid: "0000610"
school: "college"
level: "7eme"
section: null
chapter: "الأعداد الصحيحة الطبيعية"
source: "Axiomaths"
title: "من التفكيك إلى ق.م.أ و م.م.أ"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Facile"
points: 5
tags: ["decomposition", "puissances", "diviseurs", "pgcd", "ppcm"]
provenance: "own"
idea: "diviseurs-par-tableau"
dressing: "nombres donnés par leur décomposition, deux phares"
rung: 2
batch: "2026-12-04-revision-7eme-facile-2"
---

نعتبر العددين $a=2^2\times3$ و $b=2\times3^2$.

1. احسب $a$ و $b$ ، ثم اكتب $a^2$ على شكل جذاء عوامل أولية واحسبه.

2. أنجز جدول فيثاغور لقواسم $a$ ، ثم اكتب قائمة قواسم $a$ وعددها.

3. أوجد ق.م.أ $(a\,;b)$ و م.م.أ $(a\,;b)$.

4. منارة تضيء كل $12$ ثانية ومنارة أخرى كل $18$ ثانية. أضاءتا معا الآن. بعد كم ثانية تضيئان معا من جديد ؟

---

## Solution

1.
   $$\displaystyle a=2^2\times3=4\times3=\boxed{12}$$

   $$\displaystyle b=2\times3^2=2\times9=\boxed{18}$$

   :::property[قوى]
   $\boxed{(a\times b)^2=a^2\times b^2}$ و $\boxed{(a^m)^n=a^{m\times n}}$.
   :::

   $$\displaystyle a^2=(2^2)^2\times3^2=\boxed{2^4\times3^2}=16\times9=144$$

2.
   :::property[جدول فيثاغور]
   $a=2^2\times3$ : قواسم $a$ هي جذاءات **قاسم من $1,2,4$** في **قاسم من $1,3$**.
   :::

   | $\times$ | $\mathbf{1}$ | $\mathbf{3}$ |
   |---|---|---|
   | $\mathbf{1}$ | $1$ | $3$ |
   | $\mathbf{2}$ | $2$ | $6$ |
   | $\mathbf{4}$ | $4$ | $12$ |

   قواسم $12$ : $1,\ 2,\ 3,\ 4,\ 6,\ 12$ ، عددها $3\times2=\boxed{6}$.

3.
   :::property[بالتفكيك]
   ق.م.أ : **العوامل المشتركة بأصغر أس**. م.م.أ : **كل العوامل بأكبر أس**.
   :::

   $a=2^2\times3$ و $b=2\times3^2$ :

   ق.م.أ $(a\,;b)=2\times3=\boxed{6}$

   م.م.أ $(a\,;b)=2^2\times3^2=\boxed{36}$

4. المدة مضاعف لـ $12$ ومضاعف لـ $18$ ، وهي أصغر مدة ممكنة : م.م.أ $(12\,;18)=36$.

   تضيئان معا من جديد بعد **$36$ ثانية**.
