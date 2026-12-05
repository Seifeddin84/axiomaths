---
uid: "0000454"
school: "lycee"
level: "2eme"
section: ["Sciences", "Informatique"]
chapter: "Calcul dans IR"
source: "Manuel CNP 1986, 5ème année secondaire (Math-Sciences et Math-Technique), Ex. 3"
title: "Trois valeurs absolues et inégalités triangulaires"
country: "Tunisie"
year: 1986
professor: null
difficulty: "Moyen"
points: null
tags: ["valeur-absolue", "inegalite-triangulaire", "encadrement"]
provenance: "scan"
dressing: "encadrement double à permuter"
rung: 3
---

Soient $a$, $b$, $c$ des réels vérifiant :

$$\big||b|-|c|\big| \leq |a| \leq |b|+|c|$$

Démontrer que :

1. $\big||a|-|c|\big| \leq |b| \leq |a|+|c|$.

2. $\big||a|-|b|\big| \leq |c| \leq |a|+|b|$.

---
## Solution

:::property[Valeur absolue et encadrement]
Pour tout réel $u$ et tout réel $r \geq 0$ :

$$\boxed{|u| \leq r \iff -r \leq u \leq r}$$
:::

Pour alléger, on pose $A = |a|$, $B = |b|$ et $C = |c|$ (trois réels positifs).

**Traduction de l'hypothèse.** D'après le rappel :

$$\displaystyle |B - C| \leq A \iff -A \leq B - C \leq A$$

$-A \leq B - C$ s'écrit $C \leq A + B$ ; et $B - C \leq A$ s'écrit $B \leq A + C$.

L'hypothèse équivaut donc aux trois inégalités :

$$\displaystyle (H_1)\ B \leq A + C \qquad (H_2)\ C \leq A + B \qquad (H_3)\ A \leq B + C$$

1. On veut $|A - C| \leq B \leq A + C$. D'après le rappel, cela équivaut à :

   $$\displaystyle -B \leq A - C \leq B \quad \text{et} \quad B \leq A + C$$

   $-B \leq A - C$ s'écrit $C \leq A + B$ : c'est $(H_2)$.

   $A - C \leq B$ s'écrit $A \leq B + C$ : c'est $(H_3)$.

   $B \leq A + C$ : c'est $(H_1)$.

   Les trois sont vraies, donc $\big||a|-|c|\big| \leq |b| \leq |a|+|c|$.

2. On veut $|A - B| \leq C \leq A + B$, c'est-à-dire :

   $-C \leq A - B$, soit $B \leq A + C$ : c'est $(H_1)$ ;

   $A - B \leq C$, soit $A \leq B + C$ : c'est $(H_3)$ ;

   $C \leq A + B$ : c'est $(H_2)$.

   Donc $\big||a|-|b|\big| \leq |c| \leq |a|+|b|$.

:::intuition
L'hypothèse dit que $|a|$, $|b|$, $|c|$ vérifient les trois « inégalités triangulaires » ($H_1$, $H_2$, $H_3$). Ces trois inégalités sont symétriques : on peut donc échanger les rôles de $a$, $b$, $c$.
:::

:::trap
Ne traduire $\big||b|-|c|\big| \leq |a|$ que par $|b|-|c| \leq |a|$ : on perd la moitié de l'information.
:::
