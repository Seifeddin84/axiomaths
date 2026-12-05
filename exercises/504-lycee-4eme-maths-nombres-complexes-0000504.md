---
uid: "0000504"
school: "lycee"
level: "4eme"
section: ["Mathématiques", "Sciences Expérimentales", "Informatique"]
chapter: "Nombres Complexes"
source: "Axiomaths"
title: "Arguments et formule de Machin"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Moyen"
points: null
tags: ["nombres-complexes", "argument", "machin", "forme-trigonometrique"]
provenance: "adapted"
adapted_from: "arctan 1 + arctan 2 + arctan 3 = π et formule de Machin (vu sur Instagram @xyzmath21) ; énoncé et solution Axiomaths"
idea: "arctan-somme"
dressing: "arguments de nombres complexes"
rung: 3
---

Pour un nombre complexe $z$ non nul de partie réelle strictement positive, on note $\theta(z)$ son argument appartenant à $\left]-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right[$.

1.
   a. Calculer $(2 + i)(3 + i)$.

   b. En déduire que $\theta(2 + i) + \theta(3 + i) = \dfrac{\pi}{4}$.

2.
   a. Calculer $(5 + i)^2$ puis $(5 + i)^4$.

   b. Montrer que $(5 + i)^4 (239 - i) = 114244\,(1 + i)$.

   c. *Contrôle* : vérifier que les modules des deux membres sont égaux.

3. On pose $\varphi = \theta(5 + i)$ et $\psi = \theta(239 + i)$.

   a. Montrer que $4\varphi - \psi \equiv \dfrac{\pi}{4} \ [2\pi]$.

   b. Justifier que $0 < \varphi < \dfrac{\pi}{6}$ et $0 < \psi < \dfrac{\pi}{4}$.

   c. En déduire que $4\varphi - \psi = \dfrac{\pi}{4}$.

---
## Solution

:::property[Argument d'un produit]
$$\boxed{\arg(z z') \equiv \arg z + \arg z' \ [2\pi]} \qquad \arg \bar{z} \equiv -\arg z \ [2\pi] \qquad \arg z^n \equiv n \arg z \ [2\pi]$$
:::

1.
   a. $(2 + i)(3 + i) = 6 + 2i + 3i + i^2 = 5 + 5i$.

   b. $5 + 5i = 5\sqrt{2}\,e^{i\pi/4}$, donc $\theta(2 + i) + \theta(3 + i) \equiv \dfrac{\pi}{4} \ [2\pi]$.

   Les deux arguments sont dans $\left]0, \dfrac{\pi}{2}\right[$ (parties réelle et imaginaire positives), leur somme est dans $\left]0, \pi\right[$ : elle vaut exactement $\dfrac{\pi}{4}$.

2.
   a. $(5 + i)^2 = 25 + 10i - 1 = 24 + 10i$.

   $(5 + i)^4 = (24 + 10i)^2 = 576 + 480i - 100 = 476 + 480i$.

   b. $(476 + 480i)(239 - i) = 476 \times 239 + 480 + i\,(480 \times 239 - 476)$.

   $476 \times 239 + 480 = 113764 + 480 = 114244$ et $480 \times 239 - 476 = 114720 - 476 = 114244$.

   Donc $(5 + i)^4 (239 - i) = 114244\,(1 + i)$.

   c. $|5 + i|^4 = 26^2 = 676$ et $|239 - i| = \sqrt{57122}$ ; $|114244\,(1 + i)| = 114244\sqrt{2}$.

   $676^2 \times 57122 = 26\,103\,383\,072 = 2 \times 114244^2$ : les modules sont égaux.

3.
   a. $\arg(239 - i) \equiv -\psi$. D'après le rappel :

   $$\displaystyle 4\varphi - \psi \equiv \arg\left[(5 + i)^4(239 - i)\right] \equiv \arg\left[114244\,(1 + i)\right] \equiv \dfrac{\pi}{4} \ [2\pi]$$

   b. $\tan\varphi = \dfrac{1}{5} < \dfrac{1}{\sqrt{3}} = \tan\dfrac{\pi}{6}$ et $\tan\psi = \dfrac{1}{239} < 1 = \tan\dfrac{\pi}{4}$, avec $\varphi, \psi > 0$ ; $\tan$ est croissante sur $\left]0, \dfrac{\pi}{2}\right[$.

   c. $0 < 4\varphi < \dfrac{2\pi}{3}$ et $0 < \psi < \dfrac{\pi}{4}$, donc $-\dfrac{\pi}{4} < 4\varphi - \psi < \dfrac{2\pi}{3}$.

   Cet intervalle a une longueur inférieure à $2\pi$ et contient $\dfrac{\pi}{4}$ : c'est le seul réel congru à $\dfrac{\pi}{4}$ modulo $2\pi$ qu'il contient.

   $$\boxed{\dfrac{\pi}{4} = 4\varphi - \psi}$$

:::intuition
Multiplier des complexes, c'est additionner leurs angles : une égalité entre angles devient un simple calcul de produit.
:::

:::trap
Un argument n'est défini qu'à $2\pi$ près : sans l'encadrement de la question 3.b, on n'a qu'une congruence.
:::

:::remark[Pour aller plus loin]
La même formule par la trigonométrie (3ème) : [exercice n°503](/lycee/3eme/mathematiques/trigonometrie#ex-0000503) ; par l'analyse : [exercice n°505](/lycee/4eme/mathematiques/fonctions-reciproques#ex-0000505).
:::
