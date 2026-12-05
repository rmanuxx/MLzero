# 28 · Régler les hyperparamètres sans regarder le test

> [!info] Vocabulaire du chapitre
> hyperparamètre : réglage choisi avant l’apprentissage ; recherche : comparaison organisée de réglages. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[27 - Validation croisée|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[29 - Interprétation et causalité|Suivant →]]

## Objectif

Tu sais comparer des modèles et utiliser des plis de validation. Tu vas choisir un réglage parmi plusieurs possibilités, comprendre ce que la recherche ajuste, et garder un test final indépendant du choix.

## 1. Ce que le modèle apprend et ce qu'on choisit

Les **paramètres appris** sont déterminés par `fit` à partir des données. Par exemple, une régression linéaire apprend des coefficients. Un **hyperparamètre** est un réglage de la méthode fixé avant son apprentissage : pour un classifieur à voisins, `n_neighbors` indique combien de voisins consulter.

Avec 1 voisin, le modèle s'appuie sur un seul exemple proche ; avec 3, une décision peut dépendre de trois exemples. Aucun de ces choix n'est forcément meilleur partout. Notre question est : quelle valeur parmi 1, 3 et 5 fonctionne le mieux selon une règle d'évaluation précisée à l'avance ?

## 2. Une recherche sur validation, pas sur le test

Réserve le test final avant de chercher. Sur le jeu de développement, pour chaque réglage, entraîne et évalue des copies du pipeline sur les plis de validation croisée. Calcule le score moyen pour chaque réglage et choisis selon la métrique annoncée. Ensuite, réajuste le choix sur tout le développement et évalue-le sur le test réservé.

L'accuracy est une proportion correcte : plus elle est élevée, meilleure elle est selon cette mesure. Une autre situation peut demander une autre métrique. Comparer des modèles directement sur le test puis retenir le meilleur utilise le test pour choisir et détruit son rôle de contrôle final indépendant.

## 3. La préparation fait partie de la recherche

Les voisins se fondent sur des distances ; les échelles des caractéristiques peuvent influencer celles-ci. `StandardScaler` apprend une moyenne et une échelle sur les données qu'il reçoit. Pour éviter que le pli de validation influence ces valeurs, il doit être dans le pipeline soumis à la validation croisée, avant le classifieur.

`GridSearchCV` reçoit un pipeline, une liste de réglages candidats, un découpage et une métrique. La clé `voisins__n_neighbors` signifie : paramètre `n_neighbors` de l'étape du pipeline nommée `voisins`. Les deux caractères `_` séparent le nom de l'étape et le nom du paramètre.

## Comprendre les maths derrière cette étape

### Calcul à la main : comparer plusieurs plis

Supposons qu'un réglage donne les scores 0,8, 0,6 et 0,7 sur trois plis de validation. Leur moyenne est `(0,8 + 0,6 + 0,7) / 3 = 0,7`. Un autre réglage donne 0,9, 0,7 et 0,8, soit `2,4 / 3 = 0,8`. Si la métrique choisie est à maximiser, le second a la meilleure moyenne sur ces plis. Ce calcul ne prouve pas qu'il sera meilleur sur de nouvelles données.

Un pli est une partie utilisée pour évaluer pendant que les autres servent à entraîner : on recommence en changeant la partie évaluée. Dans `GridSearchCV`, l'entraînement et le calcul du score se répètent pour chaque réglage et chaque pli. Le test final reste en dehors du choix. Détaille moyenne et dispersion avec [[M01 - Mathématiques pour les données]].

## 4. Exercice guidé · Combien de voisins ?

Charge Iris, réserve 20 % des observations pour le test final et utilise le reste pour comparer 1, 3 et 5 voisins. Utilise un pipeline avec mise à l'échelle et un découpage stratifié à cinq plis. Affiche les réglages essayés, leurs scores moyens, le meilleur réglage et son score moyen de validation. Après sélection, affiche une seule accuracy de test final.

Avant de coder, indique combien de réglages et combien d'évaluations par réglage sont prévus. Explique pourquoi la mise à l'échelle ne doit pas être ajustée sur l'ensemble des données avant la séparation.

> [!tip]- Indice
> Utilise `GridSearchCV` avec le pipeline et la grille `{"voisins__n_neighbors": [1, 3, 5]}`. `StratifiedKFold` peut expliciter le découpage. `cv_results_` contient les résultats de chaque candidat.

> [!success]- Correction détaillée
> ```python
> from sklearn.datasets import load_iris
> from sklearn.model_selection import GridSearchCV, StratifiedKFold, train_test_split
> from sklearn.neighbors import KNeighborsClassifier
> from sklearn.pipeline import Pipeline
> from sklearn.preprocessing import StandardScaler
>
> X, y = load_iris(return_X_y=True)
> X_dev, X_test, y_dev, y_test = train_test_split(
>     X, y, test_size=0.2, random_state=42, stratify=y
> )
> pipeline = Pipeline([
>     ("echelle", StandardScaler()),
>     ("voisins", KNeighborsClassifier()),
> ])
> plis = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
> recherche = GridSearchCV(
>     pipeline,
>     {"voisins__n_neighbors": [1, 3, 5]},
>     scoring="accuracy",
>     cv=plis,
> )
> recherche.fit(X_dev, y_dev)
> for params, score in zip(recherche.cv_results_["params"],
>                          recherche.cv_results_["mean_test_score"]):
>     print(params, "moyenne validation :", score)
> print("Réglage choisi :", recherche.best_params_)
> print("Meilleure moyenne validation :", recherche.best_score_)
> print("Accuracy test final :", recherche.score(X_test, y_test))
> ```
> Trois réglages sont évalués sur cinq plis chacun, soit 15 évaluations. Pour chaque pli, le scaler apprend sa moyenne et son échelle sur l'entraînement de ce pli. Par défaut, après sélection, `GridSearchCV` réajuste le meilleur pipeline sur tout le développement. `best_score_` est le score moyen de validation du candidat sélectionné : comme il a servi à choisir le gagnant, il peut être optimiste et ne constitue pas une évaluation indépendante. `score` utilise ensuite le test réservé. Les valeurs numériques et le meilleur réglage dépendent des données et de l'environnement.

## 5. Sans le modèle · Un test devenu outil de choix

Après avoir vu le score du test final, un collègue ajoute 7, 9 et 11 voisins à la grille, puis garde la configuration ayant le meilleur score de test. Pourquoi son résultat n'est-il plus une évaluation finale indépendante ? Quelle démarche proposerais-tu ?

> [!success]- Proposition de réponse
> Il utilise les résultats du test pour décider des réglages ; le test influence donc le choix. Les candidats et la métrique doivent être comparés sur le développement avec validation appropriée. Une fois les choix terminés, il faut évaluer sur un test indépendant qui n'a pas servi à les prendre ; après avoir exploité un ancien test pour choisir, une nouvelle évaluation indépendante peut demander de nouvelles données.

## Point de passage

Explique ce qui est appris par `fit`, ce qui est fixé dans la grille, pourquoi le scaler est dans le pipeline et pourquoi le test final reste fermé pendant la recherche. Continue avec [[29 - Interprétation et causalité|l'interprétation]]. [Référence GridSearchCV](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GridSearchCV.html).
