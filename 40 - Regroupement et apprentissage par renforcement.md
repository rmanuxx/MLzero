# 40 · Explorer deux spécialisations : regroupement et renforcement

> [!info] Vocabulaire
> Le regroupement cherche des observations similaires ; l'apprentissage par renforcement étudie les décisions d'un agent recevant des récompenses. Consulte le [[A02 - Glossaire Python et machine learning|glossaire]] si un mot est nouveau.

[[39 - Projet final de bout en bout|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[41 - Modèles génératifs|Suivant →]]


> [!info] Visualiser cette notion
> [Ouvrir l’expérience interactive « K-means »](Ateliers%20visuels/K-means.html)


> [!info] Visualiser cette notion
> [Ouvrir l’expérience interactive « Projection PCA »](Ateliers%20visuels/Projection-PCA.html)

## Objectif et prérequis

Tu sais distinguer caractéristiques et cible et évaluer un modèle supervisé. Ce chapitre ouvre deux pistes différentes : découvrir des groupes **sans étiquettes**, puis comprendre comment un agent prend des décisions en interaction avec un environnement. Nous calculerons à la main et utiliserons un petit exemple local. Ce chapitre est une introduction : il ne suffit pas à maîtriser à lui seul ces spécialisations.

## 1. Regroupement : une question sans catégories fournies

Une librairie observe le nombre d'achats de quatre clients fictifs : 0, 2, 8 et 10. Elle se demande si ces clients forment des groupes proches. Aucun client n'a reçu une catégorie « petit » ou « grand » au préalable : ce sont les données qui servent à explorer une structure.

Une méthode comme **K-means** reçoit les caractéristiques et un nombre de groupes `k` choisi à l'avance. Elle cherche des centres, associe les points à un centre proche et ajuste ces centres. Son objectif habituel est de réduire l'**inertie** : la somme des distances euclidiennes **au carré** entre chaque point et son centre assigné.

## 2. Calculer deux groupes à la main

Si l'on propose les groupes `[0, 2]` et `[8, 10]`, leurs centres moyens sont respectivement `(0 + 2) / 2 = 1` et `(8 + 10) / 2 = 9`. Les distances au carré sont :

| Point | Centre assigné | Différence | Carré |
|---:|---:|---:|---:|
| 0 | 1 | -1 | 1 |
| 2 | 1 | 1 | 1 |
| 8 | 9 | -1 | 1 |
| 10 | 9 | 1 | 1 |

L'inertie de cette affectation est `1 + 1 + 1 + 1 = 4`. Elle décrit la dispersion autour de ces centres selon cette mesure. K-means procède par une méthode itérative et peut aboutir à une solution locale : il ne garantit pas toujours le meilleur regroupement global.

Les numéros des groupes sont arbitraires : appeler le premier groupe 0 et le second 1, ou l'inverse, ne change pas l'affectation. Un groupe découvert n'est pas une vérité connue sur la personnalité des clients. Le choix de `k`, les caractéristiques, leur échelle et la distance influencent le résultat.

## Comprendre les maths derrière cette étape

### Calcul à la main : distance et récompense

Deux positions 1 et 3 ont pour centre leur moyenne `(1 + 3) / 2 = 2`. Leurs distances au carré à ce centre sont `(1 − 2)² = 1` et `(3 − 2)² = 1` ; leur somme vaut 2. Dans k-means, l'inertie additionne les distances euclidiennes au carré de chaque point à son centre attribué, sur tous les groupes.

Pour une interaction par renforcement, une séquence de récompenses `−1, −1, +4` a une somme non actualisée de `−1 − 1 + 4 = 2`. Cette somme est un exemple de retour sur l'épisode ; d'autres formulations pondèrent les récompenses futures. Calculer une récompense ne signifie pas à lui seul que l'agent a appris. Voir [[M01 - Mathématiques pour les données]].

## 3. Exercice guidé · Regrouper quatre clients

Construis les quatre observations sous forme d'une ligne par client, avec une seule caractéristique. Ajuste `KMeans` pour deux groupes, affiche les groupes et leurs centres. Avant de coder, prédis quels clients devraient se retrouver ensemble et recalcule l'inertie proposée ci-dessus.

> [!tip]- Indice
> `KMeans` s'importe depuis `sklearn.cluster`. `fit_predict` reçoit les lignes, ajuste les centres puis renvoie une affectation par ligne. `random_state` aide à reproduire l'initialisation et `n_init` fixe le nombre d'initialisations essayées.

> [!success]- Correction détaillée
> ```python
> from sklearn.cluster import KMeans
>
> clients = [[0], [2], [8], [10]]
> modele = KMeans(n_clusters=2, random_state=42, n_init=10)
> groupes = modele.fit_predict(clients)
> for client, groupe in zip(clients, groupes):
>     print("Achats :", client[0], "groupe :", groupe)
> print("Centres :", modele.cluster_centers_)
> print("Inertie :", modele.inertia_)
> ```
> Les valeurs 0 et 2 devraient partager un groupe, et 8 et 10 un autre. Les centres sont proches de 1 et 9 et l'inertie est proche de 4 ; les numéros peuvent être inversés. `fit_predict` reçoit quatre lignes d'une caractéristique et renvoie quatre numéros alignés sur ces lignes. Une graine facilite la reproduction dans les mêmes conditions, sans garantir un résultat universel pour toute version ou tout jeu.

## 4. Renforcement : apprendre par interaction

Dans un problème d'apprentissage par renforcement, un **agent** observe un état, choisit une action, puis l'**environnement** évolue et lui donne une récompense. Une **politique** est une règle de choix des actions. Un **épisode** est une suite d'interactions ayant un début et, dans notre jeu, une fin. Le **retour** est ici la somme des récompenses obtenues pendant l'épisode.

Considère trois cases 0, 1 et 2. L'agent commence en 0. Les actions sont `gauche` et `droite` : elles déplacent d'une case ; au bord gauche, `gauche` laisse l'agent en 0. Atteindre 2 termine l'épisode et donne +1 ; les autres transitions donnent 0. Aucune action n'est jouée après la fin.

```text
départ : 0 → droite → 1 → droite → 2 : fin
récompenses :          0             +1
```

Le retour total est 1. Une autre suite, droite → gauche → droite → droite, revient en 0 avant d'atteindre 2 et reçoit aussi un total de 1. Avec ces règles, il n'y a aucune pénalité pour prendre davantage de pas. Si on ajoute un coût par déplacement, il faut définir exactement cette nouvelle récompense : l'objectif change et les retours aussi.

L'**exploration** consiste à essayer des actions pour en apprendre les conséquences ; l'**exploitation** consiste à utiliser ce qui paraît déjà fonctionner. Trouver un équilibre entre les deux est un problème en soi. Dans ce chapitre, nous analysons des suites d'actions : nous n'entraînons pas encore un agent de renforcement.

## 5. Exercice guidé · Suivre un épisode

Avec les règles ci-dessus, pars de 0 et suis la séquence gauche → droite → droite. Pour chaque action, note l'état avant, l'état après et la récompense. Quel est le retour ? Que se passe-t-il après l'arrivée en 2 ?

> [!tip]- Indice
> Au bord 0, l'action gauche ne déplace pas l'agent. La récompense +1 est attribuée lors de l'arrivée en 2 ; les autres valent 0.

> [!success]- Correction détaillée
> La première action laisse l'agent en 0 et donne 0. La deuxième mène de 0 à 1 et donne 0. La troisième mène de 1 à 2 et donne +1. Le retour est `0 + 0 + 1 = 1`. L'épisode se termine immédiatement en 2, donc aucune action ultérieure n'est exécutée dans cet épisode.

## 6. Sans le modèle · Comparer les deux problèmes

Explique pourquoi le regroupement des clients ne reçoit pas de cible connue. Puis identifie l'état, les actions et la récompense dans le jeu des cases. Pourquoi le fait de simuler une suite d'actions n'est-il pas encore la preuve qu'un agent a appris une bonne politique ?

> [!success]- Proposition de réponse
> Le regroupement explore la proximité des nombres d'achats sans catégorie vraie fournie. Dans le jeu, l'état est la case, les actions sont gauche ou droite et la récompense est le signal attribué par transition. Une simulation exécute des actions fixées ; pour parler d'apprentissage, il faut définir une méthode qui ajuste une politique à partir d'interactions et l'évaluer sur des épisodes appropriés.

## Pour continuer

Après ce premier contact, étudie les méthodes de choix de groupes, les distances et la validation non supervisée avant d'interpréter des clients réels. Pour le renforcement, approfondis états, politiques, exploration et critères d'évaluation. Continue avec [[41 - Modèles génératifs|les modèles génératifs]]. [Guide scikit-learn : regroupement](https://scikit-learn.org/stable/modules/clustering.html).
