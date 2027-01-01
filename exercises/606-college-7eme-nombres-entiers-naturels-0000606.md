---
uid: "0000606"
school: "college"
level: "7eme"
section: null
chapter: "الأعداد الصحيحة الطبيعية"
source: "Axiomaths"
title: "مربع عدد ومكعبه"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Facile"
points: 6
tags: ["decomposition", "puissances", "diviseurs", "pgcd", "probleme"]
provenance: "own"
idea: "diviseurs-par-tableau"
dressing: "carré et cube d'un nombre, puis carrelage"
rung: 3
batch: "2026-12-04-revision-7eme"
---

نعتبر العدد $a=2^2\times3$ والعدد $b=2^3\times3\times5$.

1. اكتب $a^2$ و $a^3$ على شكل جذاء عوامل أولية، ثم احسب $a$ و $a^2$ و $a^3$.

2. أنجز جدول فيثاغور لقواسم $a^2$ ، ثم اكتب قائمتها وعددها.

3. أوجد ق.م.أ $(a^2\,;b)$ و م.م.أ $(a^2\,;b)$ على شكل جذاء عوامل أولية ثم احسبهما.

4. دون حساب، بين أن $a^3$ يقبل القسمة على $8$ وعلى $27$ ، ثم أنه يقبل القسمة على $216$. احسب خارج القسمة.

5. نريد تبليط أرضية مستطيلة بُعداها $144\,\mathrm{cm}$ و $120\,\mathrm{cm}$ بمربعات متماثلة، دون قصّ، وأكبر ما يمكن. ما هو طول ضلع المربع ؟ كم مربعا نحتاج ؟

---

## Solution

1.
   :::property[قواعد القوى]
   $\boxed{(a\times b)^n=a^n\times b^n}$ و $\boxed{(a^m)^n=a^{m\times n}}$.
   :::

   $$\displaystyle a^2=(2^2)^2\times3^2=\boxed{2^4\times3^2}$$

   $$\displaystyle a^3=(2^2)^3\times3^3=\boxed{2^6\times3^3}$$

   $$\displaystyle a=4\times3=12$$

   $$\displaystyle a^2=16\times9=144$$

   $$\displaystyle a^3=64\times27=1728$$

2.
   :::property[جدول فيثاغور للقواسم]
   $a^2=2^4\times3^2$ : كل قاسم هو جذاء **قاسم من $1,2,4,8,16$** في **قاسم من $1,3,9$**.
   :::

   | $\times$ | $\mathbf{1}$ | $\mathbf{3}$ | $\mathbf{9}$ |
   |---|---|---|---|
   | $\mathbf{1}$ | $1$ | $3$ | $9$ |
   | $\mathbf{2}$ | $2$ | $6$ | $18$ |
   | $\mathbf{4}$ | $4$ | $12$ | $36$ |
   | $\mathbf{8}$ | $8$ | $24$ | $72$ |
   | $\mathbf{16}$ | $16$ | $48$ | $144$ |

   قواسم $144$ :

   $1$ ، $2$ ، $3$ ، $4$ ، $6$ ، $8$ ، $9$ ، $12$ ، $16$ ، $18$ ، $24$ ، $36$ ، $48$ ، $72$ ، $144$

   عددها $5\times3=\boxed{15}$.

3.
   :::property[ق.م.أ و م.م.أ بالتفكيك]
   ق.م.أ : العوامل **المشتركة** بأصغر أس. م.م.أ : **كل العوامل** بأكبر أس.
   :::

   $a^2=2^4\times3^2$ و $b=2^3\times3\times5$ :

   ق.م.أ $(a^2\,;b)=2^3\times3=\boxed{24}$

   م.م.أ $(a^2\,;b)=2^4\times3^2\times5=\boxed{720}$

4. $a^3=2^6\times3^3$ و $8=2^3$ و $27=3^3$ :

   $$\displaystyle a^3=2^3\times(2^3\times3^3)$$

   $$\displaystyle a^3=3^3\times2^6$$

   إذن $a^3$ **يقبل القسمة على $8$ وعلى $27$**. و $216=8\times27=2^3\times3^3$ :

   $$\displaystyle a^3=2^3\times3^3\times2^3=216\times8$$

   إذن **$a^3$ يقبل القسمة على $216$** وخارج القسمة $\boxed{8}$. (تحقق : $216\times8=1728$.)

5. ضلع المربع يقسم $144$ ويقسم $120$ (دون قصّ)، وهو أكبر ما يمكن : هو ق.م.أ $(144\,;120)$. ولاحظ أن $144=a^2$ و $120=b$ ، فحسب السؤال 3 :

   ق.م.أ $(144\,;120)=24$

   ضلع المربع $\boxed{24\,\mathrm{cm}}$. على الطول : $144\div24=6$ مربعات، وعلى العرض : $120\div24=5$ مربعات.

   نحتاج إذن $6\times5=\boxed{30}$ مربعا.
