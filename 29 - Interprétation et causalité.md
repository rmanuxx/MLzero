# 29 · Interprétation d'un modèle et causalité

> [!info] Vocabulaire du chapitre
> interprétation : explication de comportements d’un modèle ; causalité : relation où une action produit un effet. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[28 - Réglage des hyperparamètres|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[30 - Classes rares et seuils|Suivant →]]

## Objectif

Un modèle peut utiliser une information pour prédire sans que cette information soit la cause du résultat. Tu vas distinguer association et causalité, puis comprendre comment l'importance par permutation renseigne sur les informations utilisées par un modèle donné.

## 1. Une association n'est pas une preuve de cause

Imagine qu'une ville constate qu'en été les ventes de glaces et le nombre de baignades augmentent ensemble. Observer cette association ne suffit pas à montrer qu'acheter une glace cause une baignade, ni l'inverse. La saison et la température sont des facteurs de contexte possibles à examiner.

Une question de **prédiction** demande si une variable aide à prévoir une autre valeur. Une question **causale** demande ce qui changerait si l'on intervenait sur une cause, toutes les autres conditions pertinentes étant prises en compte. Répondre à la seconde exige des hypothèses, des données et un protocole adaptés ; une simple corrélation ou un modèle prédictif ne suffisent pas.

## 2. Comment tester l'utilisation d'une colonne ?

On dispose d'un modèle déjà entraîné et d'un jeu de validation avec ses vraies réponses. L'**importance par permutation** procède ainsi :

1. Mesurer le score du modèle sur la validation intacte.
2. Mélanger les valeurs d'une colonne entre les lignes de validation, sans modifier les réponses.
3. Mesurer à nouveau le score avec le même modèle, sans le réentraîner.
4. Calculer `score initial - score après mélange`, puis répéter le mélange pour observer sa variabilité.

Exemple inventé : si l'accuracy initiale est 0,90 et qu'elle devient 0,70 après le mélange d'une colonne, la différence est 0,20. Cela suggère que ce modèle utilisait cette colonne sur ces données d'évaluation. Si la différence est négative, le score était meilleur après ce mélange ; cela peut notamment arriver à cause du bruit ou d'un jeu limité et doit être interprété avec prudence.

## 3. Les limites de cette lecture

Si deux colonnes portent des informations similaires, le modèle peut s'appuyer sur l'une quand l'autre est mélangée. Une faible importance individuelle ne prouve donc pas qu'une variable est sans lien avec la cible. Mélanger une colonne peut aussi créer des combinaisons de valeurs peu réalistes.

L'importance mesurée dépend du modèle, de la métrique et du jeu sur lequel on l'examine. Elle ne mesure ni un effet causal ni une explication certaine pour une personne particulière. Si on utilise ces résultats pour choisir des variables ou modifier le modèle, il faut les calculer sur une validation et conserver le test final indépendant pour après ces choix.

## Comprendre les maths derrière cette étape

### Calcul à la main : mesurer l'effet d'une permutation

Imagine une erreur absolue moyenne de 2 avant permutation. Après avoir mélangé une colonne sur le jeu d'évaluation, l'erreur devient 5. Elle a augmenté de `5 − 2 = 3` unités : dans cette expérience, casser le lien entre cette colonne et les lignes a dégradé les prédictions.

Si l'on utilise au contraire un score où plus grand est meilleur, on peut calculer la baisse `score initial − score après permutation` ; vérifie toujours la convention de la fonction utilisée. Une augmentation d'erreur ne prouve pas que la colonne cause le résultat : une autre colonne peut porter une information similaire. Répète la permutation et examine la variabilité. Voir [[M01 - Mathématiques pour les données]] pour la moyenne.

## 4. Exercice guidé · Comprendre les caractéristiques d'Iris

Charge le jeu Iris et réserve 20 % pour un test final que tu ne regarderas pas dans cet exercice. Partage le reste en entraînement et validation. Ajuste une forêt aléatoire sur l'entraînement, calcule l'accuracy sur la validation puis l'importance par permutation de chaque colonne sur cette même validation. Affiche son nom, son importance moyenne et sa dispersion sur dix mélanges.

Avant de coder, explique ce qu'une baisse du score après mélange suggère. Formule ensuite une question causale à laquelle cette expérience ne répond pas.

> [!tip]- Indice
> `permutation_importance` reçoit le modèle déjà ajusté, les données de validation et leurs réponses. Les attributs `importances_mean` et `importances_std` décrivent les différences de score pour chaque colonne. Tu peux parcourir les noms et les valeurs avec `zip`.

> [!success]- Correction détaillée
> ```python
> from sklearn.datasets import load_iris
> from sklearn.ensemble import RandomForestClassifier
> from sklearn.inspection import permutation_importance
> from sklearn.model_selection import train_test_split
>
> iris = load_iris()
> X_dev, X_test, y_dev, y_test = train_test_split(
>     iris.data, iris.target, test_size=0.2, random_state=42,
>     stratify=iris.target,
> )
> X_train, X_val, y_train, y_val = train_test_split(
>     X_dev, y_dev, test_size=0.25, random_state=42, stratify=y_dev,
> )
> modele = RandomForestClassifier(random_state=42)
> modele.fit(X_train, y_train)
> print("Accuracy validation :", modele.score(X_val, y_val))
> importance = permutation_importance(
>     modele, X_val, y_val, scoring="accuracy", n_repeats=10, random_state=42
> )
> for nom, moyenne, dispersion in zip(
>     iris.feature_names, importance.importances_mean, importance.importances_std
> ):
>     print(nom, "moyenne :", round(moyenne, 3),
>           "dispersion :", round(dispersion, 3))
> ```
> `fit` reçoit uniquement l'entraînement. La permutation conserve le modèle ajusté et les réponses de validation ; elle mélange une colonne à la fois et mesure la baisse de score. La moyenne et la dispersion résument les dix mélanges de cette expérience. Le test réservé n'a pas été utilisé pour entraîner ni pour décider des caractéristiques dans cet exemple. Une importance élevée ne prouve pas que modifier la caractéristique causerait un changement d'espèce.

## 5. Sans le modèle · Colonnes redondantes

Imagine deux colonnes identiques fournies à un modèle. Pourquoi mélanger seulement l'une pourrait-il produire une faible baisse de score, même si l'information qu'elles contiennent aide à prédire ? Que faudrait-il éviter de conclure ?

> [!success]- Proposition de réponse
> Le modèle peut encore utiliser l'autre colonne qui conserve une information semblable. Une importance individuelle faible ne prouve donc pas que l'information est inutile ou sans lien avec la cible. Il faudrait étudier les variables ensemble et vérifier les conclusions dans le contexte du problème.

## Point de passage

Explique `score initial - score après permutation`, le rôle de la validation et une raison pour laquelle importance prédictive et causalité diffèrent. Continue avec [[30 - Classes rares et seuils|les classes rares et les seuils]]. [Référence scikit-learn : importance par permutation](https://scikit-learn.org/stable/modules/permutation_importance.html).
