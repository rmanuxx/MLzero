# 22 · Surapprentissage et sous-apprentissage

> [!info] Vocabulaire du chapitre
> surapprentissage : adaptation excessive aux données d’entraînement ; sous-apprentissage : modèle trop limité pour saisir la structure utile. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[21 - Mesurer les erreurs|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[23 - Comparer à une règle naïve|Suivant →]]


> [!info] Visualiser cette notion
> [Ouvrir l’expérience interactive « Surapprentissage »](Ateliers%20visuels/Surapprentissage.html)

## Objectif

Un bon résultat sur les exemples connus ne garantit pas un bon résultat sur d'autres. Tu vas comparer les résultats d'entraînement et de validation, reconnaître deux pistes de diagnostic, puis examiner une expérience contrôlée. Nous utiliserons l'accuracy : pour cette mesure, **plus grand est meilleur**.

## 1. Reconnaître une tendance plutôt que mémoriser

Imagine une personne qui prépare un examen en retenant par cœur les réponses aux exercices vus. Elle peut parfaitement répondre aux mêmes exercices, mais éprouver des difficultés dès que les questions changent. De façon analogue, un modèle peut s'adapter aux détails particuliers du jeu d'entraînement au lieu de saisir une relation utile ailleurs : c'est une piste de **surapprentissage**.

À l'inverse, un modèle peut être trop limité pour saisir une structure présente même dans les exemples d'entraînement : c'est une piste de **sous-apprentissage**. Dans la pratique, ces mots désignent des comportements à examiner, pas des diagnostics automatiques établis par un seul chiffre.

## 2. Comparer deux ensembles

Supposons que nous mesurions des scores d'accuracy sur l'entraînement et sur une validation séparée :

| Entraînement | Validation | Piste à examiner |
|---:|---:|---|
| 0,60 | 0,59 | résultats modestes sur les deux ; modèle trop simple possible, mais aussi caractéristiques peu informatives ou tâche difficile |
| 0,99 | 0,70 | très bon sur entraînement mais nettement moins bon sur validation ; surapprentissage possible |
| 0,92 | 0,90 | scores proches et élevés ; résultat encourageant à confirmer, sans garantie |

L'écart train-validation est un indice, pas une preuve unique. Des différences de distribution, de qualité des données ou une fuite peuvent aussi fausser l'interprétation. Le choix de la métrique compte : pour une erreur comme la MAE, **plus petit** est meilleur, contrairement à l'accuracy.

Ces tableaux sont inventés pour apprendre à lire les situations. Un jeu de validation très petit peut donner un résultat instable. Après les choix de modèles et réglages, on conserve un test final distinct pour évaluer la solution retenue.

## 3. Une idée d'arbre de décision

Un arbre de décision peut séparer des exemples par des questions successives, comme « la mesure est-elle inférieure à une valeur ? ». `max_depth` limite sa profondeur, c'est-à-dire le nombre maximal de branches parcourues depuis la racine jusqu'à une feuille : une faible profondeur limite ses possibilités de séparation ; une profondeur plus grande permet souvent de s'adapter davantage aux données.

Un arbre plus profond peut mieux ajuster l'entraînement, mais il ne généralise pas forcément mieux. Notre question expérimentale est donc : comment changent les scores d'entraînement et de validation lorsque seule la profondeur maximale change ?

## Complément mathématique : comprendre avant de calculer

### Lire une différence de scores

Si l'accuracy d'entraînement est 0,99 et celle de validation 0,70, l'écart est `0,99 - 0,70 = 0,29`, soit 29 points de pourcentage. Cela montre un écart sur ces données, pas une preuve à lui seul de sa cause. Une autre répartition des classes, un jeu de validation trop petit ou une différence de distribution peuvent aussi contribuer au résultat.

Dans l'exemple de classification, `.score(X, y)` retourne l'accuracy : plus grand est meilleur. Une MAE est une erreur, donc le sens de comparaison est inverse. Pour comprendre les fractions et proportions, revois [[M01 - Mathématiques pour les données]].

## 4. Exercice guidé · Comparer deux profondeurs

Utilise un jeu artificiel de 250 points à deux classes créé avec `make_moons`, avec un bruit de 0,3. Réserve 30 % des points à la validation avec un partage reproductible et stratifié. Entraîne deux arbres sur le même entraînement, l'un de profondeur maximale 1 et l'autre 20. Affiche l'accuracy de chacun sur l'entraînement et la validation.

Avant de coder, prédis quel arbre pourra davantage s'adapter aux détails des données d'entraînement. Après l'exécution, note les quatre scores, compare les écarts et indique si une différence observée prouve à elle seule une cause.

> [!tip]- Indice
> `make_moons` renvoie caractéristiques et classes. Fixe `random_state` pour la création des données, le partage et les arbres. `.score(X, y)` renvoie ici l'accuracy de classification. Appelle `fit` uniquement avec la partie d'entraînement.

> [!success]- Correction détaillée
> ```python
> from sklearn.datasets import make_moons
> from sklearn.model_selection import train_test_split
> from sklearn.tree import DecisionTreeClassifier
>
> X, y = make_moons(n_samples=250, noise=0.3, random_state=42)
> X_train, X_validation, y_train, y_validation = train_test_split(
>     X, y, test_size=0.3, random_state=42, stratify=y
> )
> for profondeur in [1, 20]:
>     modele = DecisionTreeClassifier(max_depth=profondeur, random_state=42)
>     modele.fit(X_train, y_train)
>     score_train = modele.score(X_train, y_train)
>     score_validation = modele.score(X_validation, y_validation)
>     print(profondeur, "entraînement", round(score_train, 3),
>           "validation", round(score_validation, 3))
> ```
> `make_moons` renvoie les caractéristiques `X` et les classes `y`. `train_test_split` les partage en gardant les correspondances. Chaque `fit` utilise exactement le même entraînement ; chaque `score` compare des prédictions aux classes de la partie reçue. Un arbre profond peut avoir un meilleur score d'entraînement sans gain comparable sur validation. La graine aide à reproduire une expérience dans les mêmes conditions, mais ne rend pas son résultat généralisable à toutes les données.

## 5. Sans le modèle · Changer une condition

Reprends l'expérience en gardant le même nombre de points, les mêmes profondeurs et les mêmes graines, mais en utilisant un bruit de 0,1. Compare les scores. Pourquoi l'interprétation serait-elle plus difficile si tu changeais aussi simultanément la profondeur et le nombre d'exemples ?

> [!success]- Proposition de réponse
> Avec une seule modification principale, on peut examiner l'effet associé au changement de bruit dans cette expérience, tout en restant prudent car les données générées changent. Si la profondeur et le nombre d'exemples changent aussi, une différence de score peut provenir de plusieurs causes et devient plus difficile à attribuer.


## Point de passage

Explique ce que signifie un écart entre train et validation, pourquoi il ne prouve pas seul sa cause et pourquoi le test final ne sert pas à choisir la profondeur. Continue avec [[23 - Comparer à une règle naïve|les règles de référence]]. [Arbres de décision scikit-learn](https://scikit-learn.org/stable/modules/tree.html).
