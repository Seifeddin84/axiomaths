---
title: "Le crible d'Ératosthène : trouver les nombres premiers sans faire une seule division"
date: "2026-12-04"
author: "Seif"
excerpt: "Une méthode vieille de plus de 2 000 ans, née chez nos voisins libyens, qui trie les nombres premiers en barrant au lieu de diviser. Avec une animation pour la voir travailler, et des colonnes qui se vident d'elles-mêmes."
tags: ["nombres-premiers", "arithmetique", "algorithme", "eratosthene"]
slug: "crible-eratosthene"
---

Quels sont les nombres premiers jusqu'à $100$ ? La méthode naïve consiste à prendre chaque nombre et à essayer de le diviser par tout ce qui est plus petit. C'est long, et surtout c'est bête : on refait sans arrêt le même travail.

Il y a plus de deux mille ans, Ératosthène a eu une meilleure idée : **ne rien diviser, mais barrer**.

## 1. Le crible en action

Lance l'animation. Tu peux la mettre en pause, avancer étape par étape, changer la vitesse, la valeur de $n$ et le nombre de colonnes.

<ax-sieve n="100" cols="10">
</ax-sieve>

La recette tient en trois lignes :

1. On écrit les entiers de $2$ à $n$ ($1$ n'est pas premier : il n'a qu'un seul diviseur).
2. Le plus petit nombre qui n'est pas barré est premier : on l'entoure et on barre tous ses multiples.
3. On recommence avec le suivant.

Pourquoi le plus petit nombre non barré est-il premier ? S'il avait un diviseur autre que $1$ et lui-même, il aurait un diviseur **premier** plus petit que lui, et il aurait été barré en même temps que les multiples de ce diviseur. Il n'a pas été barré : il est premier. Le crible ne teste rien, il **élimine**.

## 2. Deux économies qui changent tout

**On commence à $p^2$.** Quand on arrive à $7$, inutile de barrer $14$, $21$, $28$, $35$ ou $42$ : ce sont $7 \times 2$, $7 \times 3$, $7 \times 4$, $7 \times 5$, $7 \times 6$, et chacun a un facteur plus petit que $7$, donc il est déjà barré. Le premier multiple de $7$ encore « neuf » est $7 \times 7 = 49$. Regarde l'animation : au passage de $7$, elle saute directement à $49$.

**On s'arrête dès que $p^2 > n$.** Pour $n = 100$, après le passage de $7$, le nombre suivant non barré est $11$, et $11^2 = 121 > 100$. On peut s'arrêter : **tout ce qui reste est premier**. Pourquoi ? Si un nombre composé $m \leq 100$ s'écrit $m = a \times b$ avec $1 < a \leq b$, alors
$$a \times a \leq a \times b = m \leq 100,$$
donc son plus petit facteur $a$ vérifie $a^2 \leq 100$, c'est-à-dire $a \leq 10$. Son plus petit diviseur premier est donc $2$, $3$, $5$ ou $7$ : $m$ a déjà été barré.

C'est le même argument qui sert à tester un seul nombre : pour savoir si $1\,907$ est premier, il suffit d'essayer les nombres premiers jusqu'à $43$, car $44^2 = 1\,936 > 1\,907$. (Il l'est.)

Résultat pour $n = 100$ : on n'a barré que les multiples de **quatre** nombres premiers ($2, 3, 5, 7$), et il reste $25$ nombres premiers.

## 3. Les colonnes qui se vident

Change le nombre de colonnes de l'animation, et regarde ce qui se passe à la fin de chaque passage.

- **Avec $10$ colonnes**, après le passage de $5$, il ne reste des candidats que dans les colonnes de $1$, $3$, $7$ et $9$. Normal : un nombre qui se termine par $0, 2, 4, 6, 8$ est pair, et un nombre qui se termine par $5$ est multiple de $5$.
- **Avec $6$ colonnes**, après le passage de $3$, il ne reste que **deux** colonnes : celles de $1$ et de $5$. Tout nombre premier $p \geq 5$ s'écrit donc $6k + 1$ ou $6k + 5$.
- **Avec $30$ colonnes**, après le passage de $5$, il reste huit colonnes : $1, 7, 11, 13, 17, 19, 23, 29$.

<ax-sieve n="300" cols="30">
</ax-sieve>

L'explication est toujours la même. Dans une grille à $c$ colonnes, la colonne d'un nombre, c'est son reste dans la division par $c$ (la dernière colonne correspond au reste $0$). Un nombre premier $p$ plus grand que tous les diviseurs premiers de $c$ n'a aucun diviseur commun avec $c$ (autre que $1$), donc son reste non plus. Les colonnes qui survivent sont exactement celles dont le numéro est **premier avec $c$**.

Attention au sens de la flèche : être dans une bonne colonne ne suffit pas. $49$ est dans la colonne $19$ de la grille à $30$ colonnes, et $49 = 7 \times 7$. Les colonnes donnent des **candidats**, c'est le crible qui tranche.

## 4. De moins en moins, mais jamais fini

Il y a $25$ nombres premiers jusqu'à $100$, $46$ jusqu'à $200$ et $168$ jusqu'à $1\,000$ : vérifie-le avec l'animation. Ils se raréfient, mais ils ne s'arrêtent jamais. C'est le théorème d'Euclide, démontré lui aussi il y a plus de deux mille ans : si on avait une liste finie $p_1, \ldots, p_k$ de **tous** les nombres premiers, le nombre $p_1 \times \cdots \times p_k + 1$ aurait un diviseur premier qui n'est pas dans la liste, puisque chacun des $p_i$ laisse un reste $1$.

Piège classique : ce nombre n'est pas forcément premier lui-même.
$$2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30\,031 = 59 \times 509.$$

## 5. Ératosthène, notre voisin

Ératosthène est né vers $276$ av. J.-C. à **Cyrène**, aujourd'hui Shahhat, dans l'est de la Libye : un voisin. Il est devenu bibliothécaire en chef de la grande bibliothèque d'Alexandrie, et il est surtout célèbre pour avoir estimé la circonférence de la Terre en comparant l'ombre du Soleil à Syène (Assouan) et à Alexandrie.

Ses livres de mathématiques sont perdus. Si nous connaissons son crible, c'est grâce à Nicomaque de Gérase, qui l'a décrit dans son *Introduction arithmétique*, vers l'an $100$, en l'attribuant à Ératosthène. Ce livre a été traduit en arabe au IXe siècle par Thābit ibn Qurra.

Deux mille deux cents ans plus tard, des versions améliorées du crible servent toujours en recherche et en informatique. Pas mal pour une idée qui tient en une phrase : **ne cherche pas les premiers, enlève tout le reste.**

## Pour aller plus loin sur AxioMath

Le crible animé se trouve aussi dans les cours de chaque classe où l'on étudie les nombres premiers :

- 8ème : [أنشطة في الحساب](/college/8eme/%D8%A3%D9%86%D8%B4%D8%B7%D8%A9-%D9%81%D9%8A-%D8%A7%D9%84%D8%AD%D8%B3%D8%A7%D8%A8.-%D9%82%D8%A7%D8%A8%D9%84%D9%8A%D8%A9-%D8%A7%D9%84%D9%82%D8%B3%D9%85%D8%A9-%D8%B9%D9%84%D9%89-8#cours-college-8eme-anshita-fil-hisab)
- 9ème : [التعداد والحساب](/college/9eme/%D8%A7%D9%84%D8%AA%D8%B9%D8%AF%D8%A7%D8%AF-%D9%88%D8%A7%D9%84%D8%AD%D8%B3%D8%A7%D8%A8#cours-college-9eme-denombrement-et-calcul)
- 1ère année : [Activités numériques](/lycee/1ere/toutes-sections/activites-numeriques#cours-lycee-1ere-activites-numeriques)
- 2ème Sciences et Informatique : [Arithmétique](/lycee/2eme/sciences/arithmetique#cours-lycee-2eme-sciences-arithmetique)
- 3ème Mathématiques : [Nombres premiers](/lycee/3eme/mathematiques/nombres-premiers#cours-lycee-3eme-maths-nombres-premiers)
- 4ème Mathématiques : [Divisibilité dans ℤ](/lycee/4eme/mathematiques/divisibilite-dans-z#cours-lycee-4eme-maths-divisibilite-dans-z)
