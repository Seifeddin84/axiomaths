---
uid: "0000604"
school: "college"
level: "7eme"
section: null
chapter: "الأعداد الصحيحة الطبيعية"
source: "Axiomaths"
title: "من التفكيك إلى القواسم"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Facile"
points: 6
tags: ["decomposition", "puissances", "diviseurs", "table-de-pythagore", "carre-parfait"]
provenance: "own"
idea: "diviseurs-par-tableau"
dressing: "nombres donnés par leur décomposition, puis carré parfait"
rung: 3
batch: "2026-12-04-revision-7eme"
---

نعتبر العددين $a=2^3\times5$ و $b=2^2\times5^2$.

1. احسب $a$ و $b$.

2.
   a. دون حساب، اكتب على شكل جذاء عوامل أولية الأعداد $a^2$ و $a\times b$ و $b^3$.

   b. دون حساب $a\times b$ ، بين أنه يقبل القسمة على $16$ وعلى $125$ ، وأنه لا يقبل القسمة على $3$.

3. باستعمال جدول فيثاغور، اكتب قائمة قواسم $a$ ثم قائمة قواسم $b$ ، وحدّد عدد قواسم كل منهما.

4. استنتج ق.م.أ $(a\,;b)$ ثم أوجد م.م.أ $(a\,;b)$ مكتوبين على شكل جذاء عوامل أولية.

5. هل $a\times b$ مربع عدد صحيح طبيعي ؟ أوجد أصغر عدد صحيح طبيعي $k$ بحيث يكون $a\times b\times k$ مربعا، ثم اكتب $a\times b\times k$ على شكل مربع.

---

## Solution

1.
   $$\displaystyle a=2^3\times5=8\times5=\boxed{40}$$

   $$\displaystyle b=2^2\times5^2=4\times25=\boxed{100}$$

2.
   a.
      :::property[قواعد القوى]
      $\boxed{a^m\times a^n=a^{m+n}}$ ، $\boxed{(a^m)^n=a^{m\times n}}$ ، $\boxed{(a\times b)^n=a^n\times b^n}$.
      :::

      $$\displaystyle a^2=(2^3)^2\times5^2=\boxed{2^6\times5^2}$$

      $$\displaystyle a\times b=2^3\times5\times2^2\times5^2=2^{3+2}\times5^{1+2}=\boxed{2^5\times5^3}$$

      $$\displaystyle b^3=(2^2)^3\times(5^2)^3=\boxed{2^6\times5^6}$$

   b. $16=2^4$ و $125=5^3$. في $a\times b=2^5\times5^3$ نجد العامل $2$ خمس مرات (أكثر من $4$) والعامل $5$ ثلاث مرات :

      $$\displaystyle a\times b=2^4\times(2\times5^3)$$

      $$\displaystyle a\times b=5^3\times2^5$$

      إذن $a\times b$ **يقبل القسمة على $16$ وعلى $125$**. العامل $3$ لا يظهر في التفكيك، إذن **لا يقبل القسمة على $3$**.

3.
   :::property[جدول فيثاغور للقواسم]
   إذا كان $n=2^p\times5^q$ فإن كل قاسم لـ $n$ هو جذاء **قاسم من $1,2,\dots,2^p$** في **قاسم من $1,5,\dots,5^q$** ؛ عدد القواسم هو **عدد خانات الجدول**.
   :::

   | $a$ | $\mathbf{1}$ | $\mathbf{5}$ |
   |---|---|---|
   | $\mathbf{1}$ | $1$ | $5$ |
   | $\mathbf{2}$ | $2$ | $10$ |
   | $\mathbf{4}$ | $4$ | $20$ |
   | $\mathbf{8}$ | $8$ | $40$ |

   | $b$ | $\mathbf{1}$ | $\mathbf{5}$ | $\mathbf{25}$ |
   |---|---|---|---|
   | $\mathbf{1}$ | $1$ | $5$ | $25$ |
   | $\mathbf{2}$ | $2$ | $10$ | $50$ |
   | $\mathbf{4}$ | $4$ | $20$ | $100$ |

   قواسم $a=40$ : $1,\ 2,\ 4,\ 5,\ 8,\ 10,\ 20,\ 40$ ، عددها $4\times2=\boxed{8}$.

   قواسم $b=100$ : $1,\ 2,\ 4,\ 5,\ 10,\ 20,\ 25,\ 50,\ 100$ ، عددها $3\times3=\boxed{9}$.

4.
   :::property[ق.م.أ و م.م.أ بالتفكيك]
   ق.م.أ : جذاء العوامل **المشتركة** بأصغر أس. م.م.أ : جذاء **كل العوامل** بأكبر أس.
   :::

   ق.م.أ $(a\,;b)=2^2\times5^1=\boxed{20}$

   م.م.أ $(a\,;b)=2^3\times5^2=\boxed{200}$

   تحقق بالقوائم : أكبر قاسم مشترك بين القائمتين هو $20$.

5.
   :::property[مربع عدد]
   إذا كان $n=2^p\times5^q$ فإن $n^2=2^{2p}\times5^{2q}$ : في تفكيك المربع **كل الأسس زوجية**.
   :::

   $a\times b=2^5\times5^3$ : الأسّان $5$ و $3$ فرديان، إذن **$a\times b$ ليس مربعا**.

   نضرب في $2\times5$ لنجعل الأسين زوجيين (وهذا أصغر ما يمكن) :

   $$\displaystyle a\times b\times10=2^6\times5^4=(2^3\times5^2)^2=200^2$$

   إذن $\boxed{k=10}$ و $\boxed{a\times b\times k=40\,000=200^2}$.
