# 27 · Validation croisée : observer plusieurs partages

> [!info] Vocabulaire du chapitre
> validation croisée : évaluation répétée sur plusieurs découpages ; pli : une partie utilisée dans un découpage. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[26 - Pipelines et transformations|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[28 - Réglage des hyperparamètres|Suivant →]]

## Objectif

Une seule séparation entraînement-validation donne un résultat qui dépend des exemples choisis. Tu vas comprendre comment répéter l'évaluation sur plusieurs parties du jeu de développement, sans utiliser le test final pour choisir un modèle ni préparer globalement les données avant les plis.

## 1. Les plis, sur papier

Réserve d'abord le test final. Le reste est appelé **jeu de développement**. Pour une validation croisée à cinq plis, divise ce jeu en cinq parties, appelées plis :

```text
Tour 1 : validation A ; entraînement B C D E
Tour 2 : validation B ; entraînement A C D E
Tour 3 : validation C ; entraînement A B D E
Tour 4 : validation D ; entraînement A B C E
Tour 5 : validation E ; entraînement A B C D
```

À chaque tour, un nouveau modèle est ajusté sur quatre plis puis évalué sur le pli restant. Chaque pli sert une fois de validation. On obtient donc **cinq scores**, pas un seul. Le test final est à l'extérieur de ce tableau.

La moyenne de ces scores résume les cinq évaluations ; leur dispersion indique si elles varient selon les plis. Ce sont des résumés descriptifs : les scores des plis ne sont pas tous indépendants et leur dispersion n'est pas automatiquement un intervalle de confiance.

## 2. Attention à la préparation

Si une transformation apprend une moyenne ou une échelle, elle doit être ajustée séparément sur l'entraînement de **chaque tour**. La calculer une fois sur tout le jeu de développement avant les plis ferait entrer des informations de chaque pli de validation dans sa préparation.

Un pipeline contenant la transformation et le modèle permet à `cross_val_score` de créer des copies indépendantes du pipeline, de les ajuster sur les plis d'entraînement et de les évaluer sur le pli de validation correspondant.

## 3. Choisir un découpage adapté

Pour une classification, un découpage stratifié cherche à préserver les proportions de classes dans chaque pli. `StratifiedKFold(n_splits=5, shuffle=True, random_state=42)` précise cinq plis, mélange les exemples avant de les répartir et fixe l'aléa. Il faut assez d'exemples par classe pour ce découpage.

Ce n'est pas toujours la bonne stratégie : pour des séries temporelles, mélanger passé et futur peut être trompeur ; pour plusieurs observations d'une même personne, il peut être nécessaire de garder une personne dans un seul groupe. La validation croisée ne corrige pas automatiquement un mauvais choix de découpage ou une caractéristique indisponible au moment de la prédiction.

## Complément mathématique : comprendre avant de calculer

### Calculer une moyenne de scores de plis

Supposons cinq scores fictifs de validation : `0,8`, `0,9`, `0,8`, `0,9` et `1,0`. Leur somme vaut `4,4` et leur moyenne `4,4 / 5 = 0,88`. Ce calcul est une illustration ; ce ne sont pas les scores promis par le programme sur Iris.

`cross_val_score` renvoie ici cinq scores ; `scores.mean()` calcule leur moyenne. Regarder aussi les scores individuels aide à voir leur variation. Comme les modèles des plis ont des données d'entraînement en grande partie communes, cette dispersion n'est pas automatiquement un intervalle de confiance. Voir [[M01 - Mathématiques pour les données]].

## 4. Exercice guidé · Cinq évaluations sur Iris

Le jeu Iris décrit trois espèces de fleurs. Réserve 20 % des exemples pour un test final stratifié. Sur les données restantes, évalue en cinq plis stratifiés un pipeline avec `StandardScaler` puis une régression logistique de classification. Affiche les cinq accuracies et leur moyenne. Ensuite, sans changer le modèle ou ses réglages à partir du test, ajuste le pipeline sur tout le développement et mesure une seule accuracy sur le test final.

Avant de coder, indique combien de scores de validation sont attendus et pourquoi la mise à l'échelle doit être dans le pipeline. Le nom « régression logistique » peut prêter à confusion : ici cet estimateur prédit des **classes**, c'est donc un classifieur.

> [!tip]- Indice
> Réserve le test avec `train_test_split`. Crée le découpage avec `StratifiedKFold`. `cross_val_score` reçoit le pipeline, les données de développement, le découpage et `scoring="accuracy"`. `scores.mean()` renvoie la moyenne des scores.

> [!success]- Correction détaillée
> ```python
> from sklearn.datasets import load_iris
> from sklearn.linear_model import LogisticRegression
> from sklearn.model_selection import StratifiedKFold, cross_val_score, train_test_split
> from sklearn.pipeline import make_pipeline
> from sklearn.preprocessing import StandardScaler
>
> X, y = load_iris(return_X_y=True)
> X_dev, X_test, y_dev, y_test = train_test_split(
>     X, y, test_size=0.2, random_state=42, stratify=y
> )
> pipeline = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
> plis = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
> scores = cross_val_score(pipeline, X_dev, y_dev, cv=plis, scoring="accuracy")
> print("Scores de validation :", scores)
> print("Moyenne :", scores.mean())
>
> pipeline.fit(X_dev, y_dev)
> print("Accuracy test final :", pipeline.score(X_test, y_test))
> ```
> Le premier partage conserve 30 exemples pour le test et 120 pour le développement. La validation croisée produit cinq scores. À chaque tour, le scaler et le modèle sont ajustés sur les quatre plis d'entraînement, puis évalués sur le cinquième. Une fois la démarche fixée, le `fit` final ajuste le pipeline sur tout le développement et `score` calcule l'accuracy sur le test final. Des scores élevés sur ce jeu ne garantissent pas les mêmes résultats sur toutes les données réelles.

## 5. Sans le modèle · Deux résultats à interpréter

Deux modèles ont des moyennes de validation proches. Le premier a des scores semblables dans tous les plis, le second varie fortement selon le pli. Que voudrais-tu examiner avant de choisir ? Lequel des deux scores faut-il regarder pour décider si on conserve un test final indépendant ?

> [!success]- Proposition de réponse
> Il faut regarder les scores individuels, la composition des plis, la taille et les classes représentées, les erreurs importantes et la pertinence du découpage. Une forte variation signale une sensibilité possible aux exemples, mais n'explique pas à elle seule sa cause. Le choix doit se faire avec les résultats de validation et le contexte du problème ; le test final reste réservé jusqu'à ce que la méthode soit fixée.


## Point de passage

Peux-tu expliquer ce qu'apprend une copie du pipeline lors d'un tour, pourquoi il y a cinq scores et pourquoi leur dispersion n'est pas automatiquement un intervalle de confiance ? Continue avec [[28 - Réglage des hyperparamètres|le réglage des hyperparamètres]]. [Guide scikit-learn : validation croisée](https://scikit-learn.org/stable/modules/cross_validation.html).
