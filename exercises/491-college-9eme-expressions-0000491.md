---
uid: "0000491"
school: "college"
level: "9eme"
section: null
chapter: "الجذاءات المعتبرة والعبارات الجبرية"
source: "Axiomaths"
title: "الأعداد المثلثية ومجموع المكعّبات"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["nombres-triangulaires", "identites-remarquables", "calcul-litteral"]
provenance: "adapted"
adapted_from: "nombres triangulaires (exercices d'un livre de théorie des nombres, vus sur Instagram @xyzmath21) ; énoncé et solution Axiomaths"
idea: "nombres-triangulaires"
dressing: "identités et télescopage"
rung: 2
---

لكل عدد صحيح طبيعي $n \geq 1$ نضع $t_n = 1 + 2 + \dots + n$ ، ونضع $t_0 = 0$.

1. باستعمال المساواة $2t_n = (1 + n) + (2 + (n-1)) + \dots + (n + 1)$ ، بيّن أن $t_n = \dfrac{n(n+1)}{2}$.

2. بيّن أنّه لكل $n \geq 1$ :

   أ - $t_n - t_{n-1} = n$.

   ب - $t_n + t_{n-1} = n^2$.

3. استنتج أن $t_n^2 - t_{n-1}^2 = n^3$.

4.
   أ - اكتب المساواة السابقة من أجل $n = 1, 2, 3, 4$ ثم اجمعها طرفًا لطرف.

   ب - استنتج أن $1^3 + 2^3 + 3^3 + 4^3 = (1 + 2 + 3 + 4)^2$.

   ج - بنفس الطريقة، احسب $1^3 + 2^3 + \dots + 10^3$.

---
## Solution

:::property[جذاءات معتبرة]
$$\boxed{a^2 - b^2 = (a - b)(a + b)}$$
:::

1. في الجمع المكتوب يوجد $n$ زوجًا، ومجموع كل زوج هو $n + 1$. إذن $2t_n = n(n + 1)$ ومنه $\boxed{t_n = \dfrac{n(n+1)}{2}}$.

2.
   أ - $t_n - t_{n-1} = \dfrac{n(n+1)}{2} - \dfrac{(n-1)n}{2} = \dfrac{n\,\big[(n+1) - (n-1)\big]}{2} = \dfrac{n \times 2}{2} = n$.

   ب - $t_n + t_{n-1} = \dfrac{n\,\big[(n+1) + (n-1)\big]}{2} = \dfrac{n \times 2n}{2} = n^2$.

3. حسب الجذاء المعتبر ثم السؤال 2 :

   $$t_n^2 - t_{n-1}^2 = (t_n - t_{n-1})(t_n + t_{n-1}) = n \times n^2 = n^3$$

4.
   أ - $t_1^2 - t_0^2 = 1^3$ ، $t_2^2 - t_1^2 = 2^3$ ، $t_3^2 - t_2^2 = 3^3$ ، $t_4^2 - t_3^2 = 4^3$.

   عند الجمع تختزل الحدود الوسطى ($t_1^2$ ، $t_2^2$ ، $t_3^2$) : $t_4^2 - t_0^2 = 1^3 + 2^3 + 3^3 + 4^3$.

   ب - $t_0 = 0$ ، إذن $1^3 + 2^3 + 3^3 + 4^3 = t_4^2 = (1 + 2 + 3 + 4)^2 = 100$.

      تحقّق : $1 + 8 + 27 + 64 = 100$.

   ج - بنفس الطريقة : $1^3 + \dots + 10^3 = t_{10}^2 = 55^2 = \boxed{3025}$.

:::intuition
مجموع المكعّبات هو مربّع مجموع الأعداد : $1^3 + \dots + n^3 = (1 + \dots + n)^2$.
:::

:::trap
الخلط بين $t_n^2$ (مربّع عدد مثلثي) و $t_{n^2}$ (العدد المثلثي ذو الرتبة $n^2$).
:::

:::remark[للمزيد]
نفس النتيجة بمتتالية في السنة الثانية : [exercice n°492](/lycee/2eme/sciences/suites-arithmetiques-et-geometriques#ex-0000492).
:::
