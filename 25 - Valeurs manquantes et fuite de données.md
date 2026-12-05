# 25 · Valeurs manquantes et fuite de données

> [!info] Vocabulaire du chapitre
> valeur manquante : donnée absente ; fuite de données : utilisation indue d’informations, par exemple venant du test ou du futur, dans l’apprentissage ou le choix. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[24 - Projet de régression et classification|← Projet précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[26 - Pipelines et transformations|Suivant →]]


> [!info] Visualiser cette notion
> [Ouvrir l’expérience interactive « Fuite de données »](Ateliers%20visuels/Fuite-de-donnees.html)

## Objectif et prérequis

Tu sais séparer entraînement, validation et test. Tu vas maintenant préparer des données incomplètes sans laisser les données réservées influencer les calculs appris sur l'entraînement. Nous commencerons avec des nombres calculés à la main, puis utiliserons `SimpleImputer`.

## 1. Une valeur absente n'est pas zéro

Une boutique relève le prix de certains produits. Si un prix n'a pas été saisi, il est **manquant** : cela ne signifie pas que le produit est gratuit. Dans un tableau numérique NumPy ou scikit-learn, `np.nan` est fréquemment utilisé pour représenter un manque.

Avant de le remplacer, demande-toi pourquoi il manque : saisie oubliée, donnée non disponible à la date de la prédiction, ou situation particulière ? Le manque peut lui-même être informatif. Selon le problème, on peut enquêter, exclure certaines lignes ou utiliser une règle d'**imputation**, c'est-à-dire de remplacement. Aucun choix n'est automatiquement correct pour tous les jeux de données.

## 2. Calculer une médiane sans regarder le test

Supposons que les observations d'entraînement soient `10`, `12` et une valeur manquante. Les valeurs connues sont 10 et 12 : leur médiane est `(10 + 12) / 2 = 11`. Nous pouvons décider de remplacer le manque de cette colonne par 11.

Le test contient ensuite `100` et une valeur manquante. Une fois la règle apprise, nous appliquons **la même valeur 11** au manque du test : les données transformées sont `100` et `11`. Le 100 reste 100.

Si on calculait la médiane sur les valeurs connues des deux parties réunies, on utiliserait `[10, 12, 100]` et la médiane deviendrait 12. L'information du test aurait alors influencé la préparation de l'entraînement : c'est une **fuite de données**. Elle peut rendre une évaluation trompeuse, parfois trop optimiste, mais son effet précis n'est pas garanti.

## 3. Reconnaître d'autres fuites

Une fuite peut aussi venir d'une colonne connue seulement après la décision à prédire, de doublons d'un même événement répartis entre entraînement et test, ou de l'utilisation répétée du test final pour choisir un modèle. La bonne séparation dépend des individus, du temps et de la question posée : un partage aléatoire ne résout pas automatiquement ces situations.

## 4. Apprendre puis appliquer une règle

`SimpleImputer(strategy="median")` crée un objet qui remplacera les manques numériques par une médiane. `fit(X_train)` apprend cette statistique sur l'entraînement ; `transform` utilise la statistique déjà apprise sur les données qu'on lui fournit et renvoie un nouveau tableau transformé.

Pour une seule colonne, les données sont présentées sous forme de lignes : `[[10], [12], [np.nan]]` représente trois observations et une caractéristique. L'attribut `statistics_` permet de voir la statistique apprise. On ne refait pas `fit` sur le test : cela remplacerait la règle basée sur l'entraînement par une règle dépendant du test.

## Complément mathématique : comprendre avant de calculer

### Tracer la médiane apprise

Les seules valeurs connues de l'entraînement sont 10 et 12. Elles sont déjà triées ; comme il y en a deux, la médiane est `(10 + 12) / 2 = 11`. Si on ajoutait illicitement la valeur 100 du test, la liste triée serait `[10, 12, 100]` et sa valeur centrale serait 12.

`SimpleImputer(strategy="median").fit(X_train)` apprend 11 ; `transform(X_test)` utilise ensuite 11 pour les manques sans recalculer avec 100. La valeur manquante n'est pas zéro et la pertinence de la médiane dépend des données et de la question. Voir [[M01 - Mathématiques pour les données]].

## 5. Exercice guidé · Imputer des prix

Prépare les trois prix d'entraînement 10, 12 et une valeur manquante ; prépare un test contenant 100 et une valeur manquante. Apprends une médiane sur l'entraînement uniquement, affiche-la, puis affiche les deux tableaux après transformation. Avant d'écrire le programme, prédis les remplacements et explique pourquoi 100 ne doit pas modifier la médiane.

> [!tip]- Indice
> Importe NumPy sous `np` et utilise `np.nan` pour le manque. Donne une liste d'une valeur par ligne. `SimpleImputer` s'importe depuis `sklearn.impute`.

> [!success]- Correction détaillée
> ```python
> import numpy as np
> from sklearn.impute import SimpleImputer
>
> X_train = [[10], [12], [np.nan]]
> X_test = [[100], [np.nan]]
> imputeur = SimpleImputer(strategy="median")
> imputeur.fit(X_train)
> print("Médiane apprise :", imputeur.statistics_)
> print("Entraînement :", imputeur.transform(X_train))
> print("Test :", imputeur.transform(X_test))
> ```
> `fit` apprend `[11.]` à partir des deux valeurs connues de l'entraînement. `transform(X_train)` renvoie trois lignes contenant 10, 12 et 11 ; `transform(X_test)` renvoie deux lignes contenant 100 et 11. Le test n'a pas participé à l'apprentissage de la médiane.

## 6. Sans le modèle · Une information du futur

Une assurance veut estimer le risque avant un sinistre. Une colonne du fichier indique le montant remboursé **après** un sinistre. Pourquoi cette colonne ne doit-elle pas être utilisée comme entrée pour cette décision ? Que faut-il vérifier pour une autre colonne nommée `date_signalement` ?

> [!success]- Proposition de réponse
> Le remboursement après sinistre n'est pas disponible au moment où l'on cherche à prédire le risque avant l'événement. L'utiliser fournirait une information future. Pour `date_signalement`, il faut déterminer exactement quand et comment la colonne devient disponible ; son nom seul ne suffit pas à savoir si elle est utilisable.


## Point de passage

Explique pourquoi une médiane d'entraînement de 11 devient 12 si on regarde aussi 100, ce que `fit` apprend et pourquoi le manque n'est pas forcément une erreur. Continue avec [[26 - Pipelines et transformations|les pipelines]]. [Guide scikit-learn : fuites](https://scikit-learn.org/stable/common_pitfalls.html#data-leakage).
