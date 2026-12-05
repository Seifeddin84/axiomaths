---
uid: "0000508"
school: "lycee"
level: "4eme"
section: "Mathématiques"
chapter: "Similitudes"
source: "Axiomaths"
title: "Le théorème de Ptolémée par une similitude"
country: "Tunisie"
year: 2026
professor: "Axiomaths"
difficulty: "Difficile"
points: null
tags: ["similitudes", "ptolemee", "angles-inscrits", "nombre-d-or"]
recommended: true
provenance: "adapted"
adapted_from: "théorème de Ptolémée (vu sur Instagram @xyzmath21) ; démonstration par similitude, Axiomaths"
idea: "ptolemee"
dressing: "preuve par similitude"
rung: 3
---

Le plan est orienté. Soit $ABCD$ un quadrilatère convexe inscrit dans un cercle $\mathscr{C}$ (les sommets sont dans cet ordre sur le cercle). Soit $s$ la similitude directe de centre $A$ qui envoie $C$ sur $B$, et $E = s(D)$.

![Figure](/exercises/images/508-lycee-4eme-maths-similitudes-0000508.png)

1. Donner le rapport $k$ de $s$ et une mesure de son angle.

2. Montrer que $BE = \dfrac{AB \times CD}{AC}$.

3.
   a. Montrer que $\left(\overrightarrow{BA}, \overrightarrow{BE}\right) \equiv \left(\overrightarrow{CA}, \overrightarrow{CD}\right) \ [2\pi]$.

   b. En utilisant le fait que $A$, $B$, $C$, $D$ sont cocycliques, en déduire que $B$, $E$, $D$ sont alignés.

4.
   a. Montrer que $\dfrac{AE}{AD} = \dfrac{AB}{AC}$ et $\left(\overrightarrow{AD}, \overrightarrow{AE}\right) \equiv \left(\overrightarrow{AC}, \overrightarrow{AB}\right) \ [2\pi]$.

   b. En déduire que $\left(\overrightarrow{AD}, \overrightarrow{AC}\right) \equiv \left(\overrightarrow{AE}, \overrightarrow{AB}\right) \ [2\pi]$, puis qu'il existe une similitude directe $\sigma$ de centre $A$ qui envoie $D$ sur $C$ et $E$ sur $B$.

   c. Montrer que $ED = \dfrac{AD \times BC}{AC}$.

5. On admet que $E$ appartient au segment $[BD]$ (convexité). Démontrer le **théorème de Ptolémée** :

   $$AC \times BD = AB \times CD + AD \times BC$$

6. Applications.

   a. Que donne le théorème pour un rectangle ?

   b. $A$, $B$, $C$, $D$ sont quatre sommets consécutifs d'un pentagone régulier de côté $1$ ; on note $d$ la longueur d'une diagonale. Montrer que $d^2 = d + 1$ et en déduire $d$.

---
## Solution

:::property[Similitude directe]
La similitude directe de centre $A$, de rapport $k$ et d'angle $\theta$ multiplie les distances par $k$ et conserve les angles orientés : si elle envoie $M$, $N$, $P$ sur $M'$, $N'$, $P'$, alors

$$\boxed{M'N' = k\,MN \qquad \left(\overrightarrow{M'N'}, \overrightarrow{M'P'}\right) \equiv \left(\overrightarrow{MN}, \overrightarrow{MP}\right) \ [2\pi]}$$

et $\left(\overrightarrow{AM}, \overrightarrow{AM'}\right) \equiv \theta \ [2\pi]$ pour $M \neq A$.
:::

:::property[Points cocycliques]
Si $A$, $B$, $C$, $D$ sont sur un même cercle : $\left(\overrightarrow{CA}, \overrightarrow{CD}\right) \equiv \left(\overrightarrow{BA}, \overrightarrow{BD}\right) \ [\pi]$.
:::

1. $s(A) = A$ et $s(C) = B$ : $k = \dfrac{AB}{AC}$ et $\theta \equiv \left(\overrightarrow{AC}, \overrightarrow{AB}\right) \ [2\pi]$.

2. $s$ envoie $C$ sur $B$ et $D$ sur $E$ : $BE = k\,CD = \dfrac{AB \times CD}{AC}$.

3.
   a. $s$ envoie $C$, $A$, $D$ sur $B$, $A$, $E$ et conserve les angles orientés : $\left(\overrightarrow{BA}, \overrightarrow{BE}\right) \equiv \left(\overrightarrow{CA}, \overrightarrow{CD}\right) \ [2\pi]$.

   b. D'après le rappel : $\left(\overrightarrow{BA}, \overrightarrow{BE}\right) \equiv \left(\overrightarrow{BA}, \overrightarrow{BD}\right) \ [\pi]$, donc $\left(\overrightarrow{BE}, \overrightarrow{BD}\right) \equiv 0 \ [\pi]$ : $B$, $E$, $D$ sont alignés.

4.
   a. $AE = k\,AD$, donc $\dfrac{AE}{AD} = \dfrac{AB}{AC}$. Et $\left(\overrightarrow{AD}, \overrightarrow{AE}\right) \equiv \theta \equiv \left(\overrightarrow{AC}, \overrightarrow{AB}\right)$.

   b. Par la relation de Chasles :

   $$\displaystyle \left(\overrightarrow{AD}, \overrightarrow{AC}\right) \equiv \left(\overrightarrow{AD}, \overrightarrow{AE}\right) + \left(\overrightarrow{AE}, \overrightarrow{AC}\right) \equiv \left(\overrightarrow{AC}, \overrightarrow{AB}\right) + \left(\overrightarrow{AE}, \overrightarrow{AC}\right) \equiv \left(\overrightarrow{AE}, \overrightarrow{AB}\right)$$

   De plus $\dfrac{AC}{AD} = \dfrac{AB}{AE}$ (question a). La similitude directe $\sigma$ de centre $A$, de rapport $\dfrac{AC}{AD}$ et d'angle $\left(\overrightarrow{AD}, \overrightarrow{AC}\right)$ envoie $D$ sur $C$, et aussi $E$ sur $B$.

   c. $\sigma$ envoie $D$ sur $C$ et $E$ sur $B$ : $CB = \dfrac{AC}{AD}\,DE$, donc $ED = \dfrac{AD \times BC}{AC}$.

5. $E \in [BD]$, donc $BD = BE + ED = \dfrac{AB \times CD}{AC} + \dfrac{AD \times BC}{AC}$. En multipliant par $AC$ :

   $$\boxed{AC \times BD = AB \times CD + AD \times BC}$$

6.
   a. Rectangle de côtés $a$, $b$ et de diagonale $c$ : $c \times c = a \times a + b \times b$, c'est le théorème de Pythagore.

   b. $AB = BC = CD = 1$ et $AC = BD = AD = d$ : $d \times d = 1 \times 1 + d \times 1$, soit $d^2 = d + 1$.

   $d > 0$, donc $d = \dfrac{1 + \sqrt{5}}{2} \approx 1{,}618$ : le **nombre d'or**.

:::intuition
La similitude « recopie » le triangle $ACD$ en $ABE$ ; le point $E$ coupe la diagonale $[BD]$ en deux morceaux qu'on sait calculer.
:::

:::trap
La cocyclicité donne une égalité d'angles **modulo $\pi$** : c'est exactement ce qu'il faut pour un alignement, pas pour une égalité de vecteurs.
:::

:::remark[Pour aller plus loin]
Claude Ptolémée a utilisé ce théorème pour construire sa table de cordes (l'ancêtre des tables de sinus).
:::
