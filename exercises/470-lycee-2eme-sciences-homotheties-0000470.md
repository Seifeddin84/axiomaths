---
uid: "0000470"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Homothéties"
source: "Manuel CNP 1986, 5ème année secondaire (Math-Sciences et Math-Technique), p. 316, Ex. 3.30"
title: "Théorème de Ménélaüs par les homothéties"
country: "Tunisie"
year: 1986
professor: null
difficulty: "Difficile"
points: null
tags: ["homothetie", "menelaus", "alignement", "mesure-algebrique"]
recommended: true
provenance: "scan"
idea: "menelaus"
dressing: "composée de deux homothéties centrées sur une sécante"
rung: 3
---

Soit un triangle $ABC$. Une droite $\Delta$ coupe les droites $(BC)$, $(AC)$ et $(AB)$ respectivement aux points $P$, $Q$ et $R$. On suppose que ces points sont distincts des points $A$, $B$ et $C$.

1. Quel est le rapport de l'homothétie de centre $P$ qui transforme $B$ en $C$ ? Quel est le rapport de l'homothétie de centre $Q$ qui transforme $C$ en $A$ ?

2. Montrer que $\dfrac{\overline{RA}}{\overline{RB}} = \dfrac{\overline{PC}}{\overline{PB}} \cdot \dfrac{\overline{QA}}{\overline{QC}}$.

   En déduire que :

   $$\dfrac{\overline{PB}}{\overline{PC}} \cdot \dfrac{\overline{QC}}{\overline{QA}} \cdot \dfrac{\overline{RA}}{\overline{RB}} = 1 \qquad (1)$$

3. Montrer que si trois points $P$, $Q$ et $R$ appartenant respectivement aux droites $(BC)$, $(AC)$ et $(AB)$, distincts des sommets, vérifient la relation $(1)$, alors ils sont alignés (théorème de Ménélaüs).

---
## Solution

:::property[Homothétie]
L'homothétie $h$ de centre $\Omega$ et de rapport $k \neq 0$ associe à tout point $M$ le point $M'$ tel que $\overrightarrow{\Omega M'} = k\,\overrightarrow{\Omega M}$.

- Si $h(M) = M'$ et $h(N) = N'$, alors $\boxed{\overrightarrow{M'N'} = k\,\overrightarrow{MN}}$.
- L'image d'une droite est une droite **parallèle** ; une droite passant par $\Omega$ est **globalement invariante**.
- L'image d'un cercle de centre $\omega$ et de rayon $r$ est le cercle de centre $h(\omega)$ et de rayon $|k|\,r$.
:::

1. $P$, $B$, $C$ sont alignés, donc $\overrightarrow{PC} = k_1\,\overrightarrow{PB}$ avec :

   $$\boxed{k_1 = \dfrac{\overline{PC}}{\overline{PB}}}$$

   L'homothétie $h_1$ de centre $P$ et de rapport $k_1$ transforme $B$ en $C$.

   De même, $\overrightarrow{QA} = k_2\,\overrightarrow{QC}$ : l'homothétie $h_2$ de centre $Q$ et de rapport $\boxed{k_2 = \dfrac{\overline{QA}}{\overline{QC}}}$ transforme $C$ en $A$.

2. **Image de $R$ par $h_1$.** Soit $R_1 = h_1(R)$.

   $R$ est sur $\Delta$, et $\Delta$ passe par le centre $P$ : $\Delta$ est invariante, donc $R_1 \in \Delta$.

   $h_1(B) = C$ et $h_1(R) = R_1$, donc d'après le rappel :

   $$\displaystyle \overrightarrow{CR_1} = k_1\,\overrightarrow{BR}$$

   Ainsi $(CR_1)$ est parallèle à $(AB)$ : $R_1$ est le point d'intersection de $\Delta$ avec la parallèle à $(AB)$ passant par $C$.

   **Image de $R_1$ par $h_2$.** $R_1 \in \Delta$ et $\Delta$ passe par $Q$ : $h_2(R_1) \in \Delta$.

   $h_2$ transforme la droite $(CR_1)$ en la parallèle à $(CR_1)$ passant par $h_2(C) = A$, c'est-à-dire en $(AB)$.

   Donc $h_2(R_1)$ est sur $\Delta$ et sur $(AB)$ : $h_2(R_1) = R$. D'après le rappel :

   $$\displaystyle \overrightarrow{AR} = k_2\,\overrightarrow{CR_1} = k_2 k_1\,\overrightarrow{BR}$$

   Donc $\overrightarrow{RA} = k_1 k_2\,\overrightarrow{RB}$, c'est-à-dire :

   $$\boxed{\dfrac{\overline{RA}}{\overline{RB}} = \dfrac{\overline{PC}}{\overline{PB}} \cdot \dfrac{\overline{QA}}{\overline{QC}}}$$

   **Déduction.** On multiplie les deux membres par $\dfrac{\overline{PB}}{\overline{PC}} \cdot \dfrac{\overline{QC}}{\overline{QA}}$ (non nul) : on obtient la relation $(1)$.

3. Supposons que $P$, $Q$, $R$ vérifient $(1)$.

   **La droite $(PQ)$ coupe $(AB)$.** Si $(PQ)$ était parallèle à $(AB)$, le théorème de Thalès dans le triangle $CAB$ donnerait $\dfrac{\overline{PB}}{\overline{PC}} = \dfrac{\overline{QA}}{\overline{QC}}$, donc $\dfrac{\overline{PB}}{\overline{PC}} \cdot \dfrac{\overline{QC}}{\overline{QA}} = 1$, et $(1)$ donnerait $\overline{RA} = \overline{RB}$, soit $A = B$ : impossible.

   Soit donc $R' = (PQ) \cap (AB)$. On vérifie que $R' \neq A$ : sinon $(PQ)$ passerait par $A$ et par $Q$, donc serait $(AC)$, et $P$ serait sur $(AC)$ et $(BC)$, donc $P = C$, exclu. De même $R' \neq B$.

   **Partie directe.** $P$, $Q$, $R'$ sont alignés et distincts des sommets : d'après le 2.,

   $$\displaystyle \dfrac{\overline{PB}}{\overline{PC}} \cdot \dfrac{\overline{QC}}{\overline{QA}} \cdot \dfrac{\overline{R'A}}{\overline{R'B}} = 1$$

   En comparant avec $(1)$ : $\dfrac{\overline{R'A}}{\overline{R'B}} = \dfrac{\overline{RA}}{\overline{RB}} = \lambda$, avec $\lambda \neq 1$.

   **Unicité.** $\overrightarrow{MA} = \lambda\,\overrightarrow{MB}$ s'écrit $\overrightarrow{MA} = \lambda\left(\overrightarrow{MA} + \overrightarrow{AB}\right)$, soit $\overrightarrow{AM} = \dfrac{\lambda}{\lambda - 1}\,\overrightarrow{AB}$ : un seul point $M$ convient. Donc $R' = R$.

   Les points $P$, $Q$ et $R$ sont alignés.

:::intuition
On « transporte » $B$ jusqu'à $A$ en deux homothéties centrées sur $\Delta$ : $\Delta$ reste fixe et le rapport total se lit sur $(AB)$, au point $R$.
:::

:::trap
Utiliser des longueurs au lieu de mesures algébriques : avec des longueurs, la réciproque est fausse (la relation ne voit pas de quel côté des sommets sont les points).
:::

:::remark[Pour aller plus loin]
Le même travail avec trois droites concourantes au lieu d'une droite sécante donne le théorème de Céva : voir l'[exercice n°239](/lycee/1ere/toutes-sections/theoreme-de-thales-et-sa-reciproque#ex-0000239).
:::
