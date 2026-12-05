# 24 · Projet intermédiaire : deux enquêtes sur les données

> [!info] Vocabulaire du chapitre
> protocole : suite d’étapes d’une expérience ; validation : données utilisées pour prendre des décisions de modélisation. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[23 - Comparer à une règle naïve|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[25 - Valeurs manquantes et fuite de données|Niveau avancé →]]

## Ce que tu vas construire

Tu vas mener deux expériences complètes : prédire une quantité par **régression**, puis une catégorie par **classification**. Pour chacune, tu compareras une règle simple à un modèle, examineras des erreurs et rédigeras les limites de tes résultats.

Ce projet est plus long qu'un exercice de chapitre. Avance dossier par dossier : écris d'abord tes prédictions sur papier, puis ton code, puis compare avec le corrigé repliable. Les données sont intégrées à scikit-learn : aucune connexion réseau n'est nécessaire pour les charger si la bibliothèque est déjà installée.

## 1. Préparer l'atelier et le protocole

Dans ton atelier, crée `projet_regression.py` et `projet_classification.py`. Utilise l'interpréteur `.venv` du parcours. Les programmes requièrent scikit-learn et les bibliothèques qu'il utilise. Si nécessaire, vérifie l'import comme au [[18 - Première régression linéaire|chapitre 18]].

Nous utiliserons trois parties séparées :

```text
toutes les données
    ├── test final : 20 % conservés à part
    └── entraînement + validation : 80 %
          ├── entraînement : 60 % du total
          └── validation : 20 % du total
```

On obtient ce partage en réservant d'abord 20 % au test, puis en réservant 25 % du reste à la validation. Pour certains nombres de lignes, les tailles entières sont arrondies. **L'entraînement ajuste les modèles ; la validation sert à choisir entre eux ; le test est consulté après le choix.** On ne modifie pas le choix en fonction de ce dernier résultat.

Après le choix sur validation, on peut réajuster le modèle choisi sur les données d'entraînement **et** de validation réunies, puis l'évaluer sur le test final intact. Nous réajusterons aussi la baseline sur ces mêmes données pour afficher une comparaison descriptive sur le test, sans changer le choix après coup.

## Complément mathématique : comprendre avant de calculer

### Exemple de calcul pour vérifier ton rapport

Avant de lire tes scores réels, entraîne-toi avec un calcul indépendant : si une baseline prédit 20 et que deux cibles de validation sont 15 et 25, les deux écarts absolus valent 5 et la MAE vaut 5. Si un classifieur réussit 7 prédictions sur 10, son accuracy est `7 / 10 = 0,7`.

Ces nombres sont un exemple pédagogique, **pas les résultats attendus de tes jeux de données**. Dans ton programme, `mean_absolute_error` et `accuracy_score` reçoivent les vérités et les prédictions de la même partie. Écris dans ton rapport les valeurs réellement obtenues. Le score de validation sert au choix ; conserve le test pour l'évaluation après ce choix. Voir [[M02 - Droites erreurs et gradients]].

## 2. Dossier A · Prédire une quantité

### La question et les données

Le jeu intégré `load_diabetes` contient des mesures relatives à des personnes et une cible numérique liée à l'évolution d'une maladie un an après. Il s'agit d'un jeu de démonstration : **ces résultats ne sont pas un outil médical ni une aide à une décision de santé**.

Nous cherchons une quantité : c'est une régression. La baseline `DummyRegressor(strategy="mean")` prédit toujours la moyenne des cibles sur lesquelles elle a été ajustée. `LinearRegression()` ajuste une relation linéaire. La mesure de comparaison sera l'**erreur absolue moyenne** ou MAE : plus elle est petite sur le même ensemble, plus les écarts absolus moyens sont faibles.

Pour éviter de considérer comme prétraitement indépendant une mise à l'échelle calculée sur tout le jeu avant le partage, charge ici les caractéristiques non mises à l'échelle avec `scaled=False`. Nous n'appliquons aucune transformation apprise supplémentaire dans cet exercice.

### Énoncé

1. Charge les données et affiche les formes de `X` et `y`. Explique ce qu'une ligne et une cible représentent.
2. Sépare les données selon le protocole ci-dessus avec `random_state=42` pour les deux séparations. Vérifie les nombres de lignes.
3. Ajuste baseline et régression sur le même entraînement. Calcule leur MAE sur la même validation.
4. Choisis sur validation le modèle dont la MAE est la plus faible ; en cas d'égalité, choisis la baseline. N'utilise pas encore le test.
5. Réajuste le modèle choisi sur l'ensemble entraînement + validation et calcule sa MAE sur le test final. Réajuste et évalue également la baseline sur ce même ensemble pour une comparaison descriptive.
6. Affiche jusqu'à cinq couples « cible réelle, prédiction, erreur absolue » du modèle choisi. Note ce que ces exemples ne permettent pas de conclure.

Avant de coder, réponds : que prédit la baseline ? Quelle partie sert à choisir ? Quelle partie n'est consultée qu'après le choix ?

> [!tip]- Indice 1 · Deux partages
> Réserve d'abord `test_size=0.2` au test. Sépare ensuite les données restantes avec `test_size=0.25` pour obtenir la validation. Conserve les données restantes d'origine pour le réajustement après sélection.

> [!tip]- Indice 2 · Comparer
> `mean_absolute_error(y_validation, predictions)` renvoie une erreur. Compare les deux erreurs calculées sur les mêmes lignes ; utilise `<=` pour choisir la baseline en cas d'égalité.

> [!success]- Correction complète du dossier A
> ```python
> from sklearn.datasets import load_diabetes
> from sklearn.dummy import DummyRegressor
> from sklearn.linear_model import LinearRegression
> from sklearn.metrics import mean_absolute_error
> from sklearn.model_selection import train_test_split
>
> X, y = load_diabetes(return_X_y=True, scaled=False)
> print("Formes X, y :", X.shape, y.shape)
> X_reste, X_test, y_reste, y_test = train_test_split(
>     X, y, test_size=0.2, random_state=42
> )
> X_train, X_validation, y_train, y_validation = train_test_split(
>     X_reste, y_reste, test_size=0.25, random_state=42
> )
> print("Lignes train, validation, test :",
>       len(X_train), len(X_validation), len(X_test))
>
> baseline = DummyRegressor(strategy="mean")
> lineaire = LinearRegression()
> baseline.fit(X_train, y_train)
> lineaire.fit(X_train, y_train)
> erreur_baseline = mean_absolute_error(y_validation, baseline.predict(X_validation))
> erreur_lineaire = mean_absolute_error(y_validation, lineaire.predict(X_validation))
> print("MAE validation baseline :", erreur_baseline)
> print("MAE validation linéaire :", erreur_lineaire)
>
> if erreur_baseline <= erreur_lineaire:
>     choisi = DummyRegressor(strategy="mean")
>     nom = "baseline"
> else:
>     choisi = LinearRegression()
>     nom = "linéaire"
> print("Choisi sur validation :", nom)
>
> choisi.fit(X_reste, y_reste)
> reference_finale = DummyRegressor(strategy="mean")
> reference_finale.fit(X_reste, y_reste)
> predictions = choisi.predict(X_test)
> print("MAE test choisi :", mean_absolute_error(y_test, predictions))
> print("MAE test baseline :",
>       mean_absolute_error(y_test, reference_finale.predict(X_test)))
> for vraie, predite in zip(y_test[:5], predictions[:5]):
>     print("Réel :", vraie, "prévu :", round(predite, 1),
>           "erreur absolue :", round(abs(vraie - predite), 1))
> ```
> `X_reste` et `y_reste` contiennent entraînement et validation, mais pas le test. Les deux modèles sont d'abord ajustés sur les mêmes lignes d'entraînement ; le plus petit score de validation détermine le choix. Le modèle choisi est ensuite réajusté sur `X_reste` et évalué sur `X_test`. La baseline finale est réajustée sur les mêmes données. Les écarts individuels aident à voir les erreurs, mais cinq cas ne décrivent pas toute la distribution.

## 3. Dossier B · Prédire une catégorie

### La question et les données

Le jeu intégré Iris contient des mesures de fleurs et trois espèces connues. Nous voulons prédire une espèce : la cible est une **catégorie**, même si elle est codée par un nombre. `DummyClassifier(strategy="most_frequent")` prédit la classe la plus fréquente de son entraînement ; `KNeighborsClassifier(n_neighbors=3)` utilise trois voisins.

La mesure de choix sera l'accuracy, proportion de prédictions correctes. La matrice de confusion aide à voir quelles classes sont confondues. L'accuracy seule ne décrit pas toutes les erreurs.

### Énoncé

1. Charge le jeu Iris et affiche les formes de `X` et `y`.
2. Crée les mêmes trois parties que pour le dossier A. Utilise `stratify` avec les classes de chaque ensemble à séparer pour conserver approximativement leurs proportions.
3. Ajuste la baseline et les trois voisins sur le même entraînement ; compare leur accuracy et leur matrice sur la même validation.
4. Choisis l'accuracy de validation la plus élevée ; en cas d'égalité, choisis la baseline. Ne regarde pas le test avant ce choix.
5. Réajuste le modèle choisi et une baseline sur les données d'entraînement + validation ; affiche les scores et matrices sur le test final, sans modifier le choix.
6. Repère jusqu'à cinq erreurs du modèle choisi : pour chacune, affiche l'indice **dans le jeu de test**, la classe réelle et la prédiction. Si aucune erreur n'existe, explique que cela ne garantit pas l'absence d'erreurs ailleurs.

> [!tip]- Indice 1 · Ordre des classes
> `train_test_split` sépare `X` et `y` ensemble. Pour le second partage, stratifie avec `y_reste`, pas avec la liste initiale complète.

> [!tip]- Indice 2 · Trouver des erreurs
> `enumerate(zip(y_test, predictions))` fournit un indice et chaque couple réel/prédit. Compare les deux classes avec `!=`. La matrice place les classes réelles en lignes et les prédictions en colonnes.

> [!success]- Correction complète du dossier B
> ```python
> from sklearn.datasets import load_iris
> from sklearn.dummy import DummyClassifier
> from sklearn.metrics import accuracy_score, confusion_matrix
> from sklearn.model_selection import train_test_split
> from sklearn.neighbors import KNeighborsClassifier
>
> X, y = load_iris(return_X_y=True)
> print("Formes X, y :", X.shape, y.shape)
> X_reste, X_test, y_reste, y_test = train_test_split(
>     X, y, test_size=0.2, random_state=42, stratify=y
> )
> X_train, X_validation, y_train, y_validation = train_test_split(
>     X_reste, y_reste, test_size=0.25, random_state=42, stratify=y_reste
> )
> print("Lignes train, validation, test :",
>       len(X_train), len(X_validation), len(X_test))
>
> baseline = DummyClassifier(strategy="most_frequent")
> voisins = KNeighborsClassifier(n_neighbors=3)
> baseline.fit(X_train, y_train)
> voisins.fit(X_train, y_train)
> pred_base = baseline.predict(X_validation)
> pred_voisins = voisins.predict(X_validation)
> score_base = accuracy_score(y_validation, pred_base)
> score_voisins = accuracy_score(y_validation, pred_voisins)
> print("Validation baseline :", score_base)
> print(confusion_matrix(y_validation, pred_base, labels=[0, 1, 2]))
> print("Validation voisins :", score_voisins)
> print(confusion_matrix(y_validation, pred_voisins, labels=[0, 1, 2]))
>
> if score_base >= score_voisins:
>     choisi = DummyClassifier(strategy="most_frequent")
>     nom = "baseline"
> else:
>     choisi = KNeighborsClassifier(n_neighbors=3)
>     nom = "voisins"
> print("Choisi sur validation :", nom)
> choisi.fit(X_reste, y_reste)
> reference_finale = DummyClassifier(strategy="most_frequent")
> reference_finale.fit(X_reste, y_reste)
> predictions = choisi.predict(X_test)
> print("Test choisi :", accuracy_score(y_test, predictions))
> print(confusion_matrix(y_test, predictions, labels=[0, 1, 2]))
> pred_reference = reference_finale.predict(X_test)
> print("Test baseline :", accuracy_score(y_test, pred_reference))
> print(confusion_matrix(y_test, pred_reference, labels=[0, 1, 2]))
>
> erreurs_affichees = 0
> for indice, (vraie, predite) in enumerate(zip(y_test, predictions)):
>     if vraie != predite:
>         print("Indice dans le test :", indice, "réelle :", vraie,
>               "prédite :", predite)
>         erreurs_affichees = erreurs_affichees + 1
>         if erreurs_affichees == 5:
>             break
> print("Erreurs affichées :", erreurs_affichees)
> ```
> Le jeu contient 150 observations ; le découpage donne 90 lignes d'entraînement, 30 de validation et 30 de test. Les deux scores de validation servent à sélectionner une méthode. Les matrices utilisent l'ordre fixé 0, 1, 2. L'indice affiché est la position dans `X_test`, pas nécessairement le numéro de ligne original. Une matrice avec une diagonale forte indique beaucoup de bonnes classifications sur cette partie, sans garantie pour d'autres populations.

## 4. Rédiger ton bilan

Pour chaque dossier, écris une courte note avec : la question ; les caractéristiques et la cible ; les tailles des parties ; la baseline ; la métrique et son unité éventuelle ; les deux scores de validation ; le modèle choisi ; son résultat de test ; deux exemples d'erreur quand ils existent ; au moins deux limites.

Explique à une autre personne ce que `fit` reçoit, ce que `predict` renvoie, et pourquoi le test final n'a pas servi au choix. Une séparation et une graine particulières ne représentent pas toutes les variations possibles ; ces jeux intégrés sont limités et ne garantissent pas un comportement en situation réelle.

## 5. Épreuve sans modèle

Un collègue regarde les résultats du test final, change le nombre de voisins de 3 à 5, puis annonce comme résultat indépendant le meilleur des deux scores de test. Explique le problème et propose un ordre de travail correct.

> [!success]- Proposition de réponse
> Le test a servi à choisir le réglage : il n'est plus indépendant de cette décision. Le collègue devrait comparer les réglages sur une validation ou par une procédure de validation croisée conduite sans le test final, choisir, puis évaluer une fois le choix terminé sur un test conservé à part. Une nouvelle évaluation indépendante peut nécessiter de nouvelles données jamais utilisées pour le choix.

## Passage au niveau avancé

Tu es prêt à poursuivre si tu sais expliquer la différence entre régression et classification, construire une référence, choisir sur validation, garder le test indépendant et analyser au moins une erreur sans conclure trop vite. Le chapitre suivant traite des [[25 - Valeurs manquantes et fuite de données|valeurs manquantes et des fuites de données]].


