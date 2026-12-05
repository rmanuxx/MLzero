# 26 · Pipelines et transformations

> [!info] Vocabulaire du chapitre
> pipeline : enchaînement de transformations et d’un modèle ; ajustement : apprentissage de paramètres à partir de données. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[25 - Valeurs manquantes et fuite de données|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[27 - Validation croisée|Suivant →]]

## Objectif

Tu sais qu'il faut apprendre une règle d'imputation sur l'entraînement uniquement. Tu vas regrouper cette transformation avec un modèle dans un **pipeline**, puis appliquer des traitements différents à des colonnes numériques et catégorielles avec `ColumnTransformer`.

## 1. Le trajet des données

Un modèle qui ne sait pas utiliser des valeurs manquantes a besoin d'une préparation avant l'apprentissage et avant chaque prédiction :

```text
entraînement → apprendre la médiane → remplacer les manques → ajuster le modèle
nouvelles données → appliquer la médiane déjà apprise → prédire
```

Si l'on oublie la transformation au moment de la prédiction, ou si on la réapprend sur les nouvelles données, la procédure change. Un `Pipeline` rassemble ces étapes dans un seul objet. Son `fit` ajuste les transformations dans l'ordre sur l'entraînement, puis ajuste le modèle ; son `predict` applique les transformations déjà apprises avant de demander la prédiction au modèle.

## 2. Un exemple à calculer avant Python

Nous avons une mesure numérique par observation, avec les entrées d'entraînement 1, 2, manquante, 4 et 5. Les cibles correspondantes sont 2, 4, 6, 8 et 10. Les valeurs connues de la caractéristique sont 1, 2, 4 et 5 ; leur médiane est `(2 + 4) / 2 = 3`.

Notre test comporte deux lignes : une valeur 3 et un manque. Après imputation par la médiane d'entraînement, les deux lignes contiennent 3. Le modèle recevra donc deux entrées identiques et produira la même prédiction pour les deux. Dans ce jeu fabriqué, la droite ajustée est proche de `cible = 2 × entrée`, donc la prédiction sera proche de 6.

## Complément mathématique : comprendre avant de calculer

### Suivre les valeurs à travers le pipeline

Dans l'exercice, les entrées connues sont 1, 2, 4 et 5 : leur médiane est `(2 + 4) / 2 = 3`. Après remplacement, les deux entrées de test `3` et `manque` deviennent toutes deux `3`. Le modèle reçoit donc deux lignes identiques et renvoie deux prédictions identiques, proches de 6 dans cet exemple.

Le pipeline apprend la médiane pendant `fit`, puis réutilise cette valeur pendant `predict`. Dans l'exemple à colonnes différentes, les trois distances connues 10, 20 et 30 ont pour médiane 20 ; les indicateurs de catégories ajoutent leurs propres colonnes. Une catégorie inconnue encodée par des zéros n'est pas une catégorie que le modèle a appris à comprendre. Voir [[M01 - Mathématiques pour les données]].

## 3. Exercice guidé · Enchaîner imputation et régression

Crée le pipeline qui apprend une médiane sur les cinq entrées puis ajuste une régression linéaire. Prédits les deux lignes de test décrites ci-dessus. Affiche aussi la statistique apprise et explique pourquoi les deux prédictions sont identiques.

> [!tip]- Indice
> `make_pipeline` reçoit les étapes dans l'ordre : `SimpleImputer(strategy="median")`, puis `LinearRegression()`. `np.nan` représente le manque. Après `fit`, l'imputeur est accessible dans `modele.named_steps["simpleimputer"]`.

> [!success]- Correction détaillée
> ```python
> import numpy as np
> from sklearn.impute import SimpleImputer
> from sklearn.linear_model import LinearRegression
> from sklearn.pipeline import make_pipeline
>
> X_train = [[1], [2], [np.nan], [4], [5]]
> y_train = [2, 4, 6, 8, 10]
> X_test = [[3], [np.nan]]
> modele = make_pipeline(
>     SimpleImputer(strategy="median"),
>     LinearRegression(),
> )
> modele.fit(X_train, y_train)
> imputeur = modele.named_steps["simpleimputer"]
> print("Médiane :", imputeur.statistics_)
> print("Prédictions :", modele.predict(X_test))
> ```
> Le `fit` apprend la médiane 3 sur l'entraînement, transforme les cinq lignes puis ajuste la droite avec `y_train`. `predict` reçoit les deux lignes de test ; leur valeur après imputation est 3 dans les deux cas, donc leurs prédictions sont identiques et proches de 6. `statistics_` affiche la médiane apprise. De petits écarts d'arrondi peuvent apparaître.

## 4. Numérique et catégories : deux traitements

Un tableau peut mélanger une colonne numérique `distance` et une colonne textuelle `zone`. Un modèle numérique ne peut généralement pas utiliser directement des mots comme `"A"` et `"B"` : il faut les représenter sous forme numérique. `OneHotEncoder` construit des colonnes indicatrices à partir des catégories observées pendant son `fit`.

Par exemple, si les catégories apprises sont A et B, leur encodage produit deux indicateurs : A devient `[1, 0]` et B devient `[0, 1]`. L'ordre exact des colonnes est déterminé par l'encodeur. `handle_unknown="ignore"` permet de traiter une catégorie jamais vue au `fit` sans erreur ; pour cette colonne, elle est représentée ici par des zéros. Cela ne signifie pas que le modèle comprend cette nouvelle catégorie.

`ColumnTransformer` choisit les colonnes et le traitement de chacune. On peut l'intégrer dans un `Pipeline` avec le modèle : chaque préparation est alors ajustée uniquement sur les lignes données au `fit` du pipeline.

## 5. Exemple complet · Deux colonnes différentes

Lis le programme avant de l'exécuter. Il utilise des livraisons fictives : la distance est parfois manquante, la zone est une catégorie, et le prix est la cible numérique. Les données et prix sont des nombres inventés, non une règle de tarification réelle.

```python
import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LinearRegression
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder

X_train = pd.DataFrame({
    "distance": [10, 20, np.nan, 30],
    "zone": ["A", "B", "A", "B"],
})
y_train = [100, 200, 180, 300]
X_test = pd.DataFrame({"distance": [np.nan, 15], "zone": ["A", "C"]})

preparation = ColumnTransformer([
    ("nombres", SimpleImputer(strategy="median"), ["distance"]),
    ("categories", OneHotEncoder(handle_unknown="ignore"), ["zone"]),
])
modele = Pipeline([
    ("preparation", preparation),
    ("regression", LinearRegression()),
])
modele.fit(X_train, y_train)
print("Prédictions :", modele.predict(X_test))
```

`X_train` a quatre lignes et deux colonnes ; `y_train` a quatre cibles alignées. `ColumnTransformer` reçoit une liste de trois éléments par traitement : un nom, l'objet de transformation et les colonnes concernées. La médiane des distances connues 10, 20 et 30 est 20 ; la distance manquante du test est remplacée par cette valeur. L'encodeur apprend A et B sur l'entraînement. C, présente seulement dans le test, est inconnue et traitée selon `handle_unknown="ignore"`.

Le résultat transformé a ici trois colonnes : une distance et deux indicateurs de zone. La régression reçoit ces nombres. `predict` renvoie une prédiction pour chacune des deux lignes de `X_test` ; ces nombres ne sont pas une évaluation, car nous n'avons pas fourni ici les vrais prix du test.

## 6. Sans le modèle · Une erreur de procédure

Un collègue ajuste un nouvel imputeur sur le test, remplace les valeurs manquantes par la médiane du test puis utilise le modèle entraîné. Pourquoi cette démarche diffère-t-elle du pipeline ? Est-ce qu'un pipeline protège automatiquement contre une colonne contenant une information du futur ?

> [!success]- Proposition de réponse
> Le collègue utilise une statistique apprise sur le test au lieu de réutiliser celle de l'entraînement : la préparation dépend alors d'informations réservées. Le pipeline applique la même règle apprise pendant `fit`. Il ne corrige pas automatiquement une mauvaise séparation ni une colonne indisponible au moment de la prédiction : ces choix doivent être vérifiés séparément.


## Point de passage

Explique les informations reçues par `fit` et `predict`, pourquoi les deux lignes de test de l'exercice produisent la même prédiction, et ce que fait l'encodeur avec une catégorie inconnue. Continue avec [[27 - Validation croisée|la validation croisée]]. [Documentation scikit-learn : pipelines](https://scikit-learn.org/stable/modules/compose.html).
