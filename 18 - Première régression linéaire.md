# 18 · Première régression linéaire

> [!info] Vocabulaire du chapitre
> modèle : règle apprise à partir des données ; prédiction : résultat fourni par cette règle. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[17 - Régression classification et regroupement|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[19 - Classification|Suivant →]] · [[M02 - Droites erreurs et gradients|Mathématiques associées]]


> [!info] Visualiser cette notion
> [Ouvrir l’expérience interactive « Régression linéaire »](Ateliers%20visuels/Regression-lineaire.html)

## Objectif

Tu sais qu'une régression cherche une quantité numérique. Tu vas comprendre comment une droite relie une surface à un prix, calculer une prédiction et son erreur à la main, puis entraîner ton premier modèle avec scikit-learn. Les chiffres de ce chapitre sont fictifs et volontairement simples : ils servent à comprendre le mécanisme, pas à estimer de vrais logements.

## 1. Une question et trois exemples

Nous voulons estimer le prix d'un logement à partir de sa surface. Pour trois ventes déjà connues :

| Maison | Surface, en m² | Prix, en milliers d'unités |
|---|---:|---:|
| A | 40 | 80 |
| B | 60 | 120 |
| C | 80 | 160 |

La surface est la caractéristique disponible, le prix est la cible connue. À chaque fois que la surface augmente de 20 m², le prix augmente ici de 40 milliers. La relation a été fabriquée pour être parfaitement régulière ; de vraies données comportent souvent beaucoup d'autres facteurs et des écarts.

## 2. Lire une droite sans magie

Une droite peut s'écrire `prix prévu = pente × surface + intercept`.

- La **pente** indique combien la prédiction varie quand la surface augmente d'une unité, en maintenant les autres caractéristiques constantes s'il y en a.
- L'**intercept**, ou ordonnée à l'origine, est la prédiction donnée lorsque la surface vaut zéro. Cette valeur mathématique n'a pas nécessairement un sens immobilier si les données ne couvrent pas cette zone.

Dans notre exemple, la droite `prix prévu = 2 × surface + 0` passe par les trois points : pour 40 m², elle prévoit 80 ; pour 60, elle prévoit 120 ; pour 80, elle prévoit 160. La pente 2 indique ici deux milliers d'unités de prix prévus par m² supplémentaire.

**Prédiction à la main :** pour 50 m², `2 × 50 + 0 = 100`. Pour 70 m², la même règle donne 140. Ces valeurs sont les sorties de la droite, pas des garanties sur le prix réel.

## 3. Mesurer un écart

Supposons que le prix réellement observé pour la maison de 50 m² soit 110 milliers. La droite avait prévu 100. L'écart réel moins prévu est `110 - 100 = 10`. Son **erreur absolue** est `|110 - 100| = 10` : on garde la grandeur de l'écart sans son signe.

Une régression linéaire ordinaire ajuste ses coefficients afin de minimiser la somme des carrés des écarts sur les exemples d'entraînement. Ici la droite peut passer exactement par les trois observations. Un écart nul sur ces exemples n'est pas une preuve que les prédictions futures seront bonnes. Nous étudierons des jeux séparés au [[20 - Apprentissage validation et test|chapitre 20]].

## 4. Préparer le code

Scikit-learn est une bibliothèque Python de machine learning. Depuis PowerShell dans le dossier de l'atelier, vérifie l'interpréteur du parcours :

```powershell
.\.venv\Scripts\python.exe -c "import sklearn; print(sklearn.__version__)"
```

Si le module manque dans cet environnement, tu peux installer le paquet avec `.\.venv\Scripts\python.exe -m pip install scikit-learn`. Le paquet s'appelle `scikit-learn` à l'installation et s'importe sous le nom `sklearn`. L'installation et l'exécution doivent viser le même environnement.

## 5. Les étapes d'un modèle

Un modèle scikit-learn suit souvent ce trajet :

```text
exemples X + cibles y → fit : ajuster → predict : calculer une prédiction
```

`X` contient une ligne par observation et une colonne par caractéristique. Ici `[[40], [60], [80]]` comporte trois lignes et une colonne. `y` contient les trois prix dans le même ordre : `[80, 120, 160]`.

`LinearRegression()` crée un modèle non ajusté. `modele.fit(X, y)` reçoit les exemples et leurs réponses et ajuste le modèle. `modele.predict([[50]])` reçoit **une ligne avec une caractéristique** et renvoie un tableau de prédictions : on peut prendre sa première valeur avec l'indice 0. `[[50]]` n'est pas la même forme que `[50]` : le premier représente une ligne et une colonne, ce qu'attend cette interface.

## Complément mathématique : comprendre avant de calculer

### Calculer la prédiction, puis l'écart

Avec la droite pédagogique `prix prévu = 2 × surface + 0`, une surface de 50 m² produit `2 × 50 = 100` milliers d'unités. Si le prix observé est 110, l'écart choisi ici, réel moins prédit, vaut `110 - 100 = 10` milliers ; son écart absolu vaut aussi 10. Pour une valeur réelle de 90, l'écart signé serait -10 mais l'écart absolu resterait 10.

Dans le corrigé, `predict([[50]])` reçoit une ligne à une colonne et renvoie un tableau de prédictions ; `predictions[0]` extrait la valeur puis `abs(110 - prix_prevu)` donne l'écart sans signe. La pente et la prédiction peuvent présenter de petits arrondis ; la droite parfaitement régulière de cet exemple ne garantit pas la qualité sur des logements réels. Revoir [[M02 - Droites erreurs et gradients]].

## 6. Exercice guidé · Estimer un prix

Les trois surfaces et prix sont ceux du tableau. Écris un programme qui prépare `X` et `y`, crée une régression linéaire, l'ajuste sur ces trois exemples, puis prédit le prix d'une maison de 50 m². Calcule l'erreur absolue si son prix observé est 110 milliers.

Avant de coder, note la prédiction de la droite simple et l'erreur attendues. Après exécution, explique ce que reçoit et ce que produit chacune des étapes `fit` et `predict`.

> [!tip]- Indice
> Importe `LinearRegression` depuis `sklearn.linear_model`. La nouvelle surface doit être présentée comme une ligne contenant une colonne. `abs` reçoit un nombre et renvoie sa valeur absolue.

> [!success]- Correction détaillée
> ```python
> from sklearn.linear_model import LinearRegression
>
> X = [[40], [60], [80]]
> y = [80, 120, 160]
> modele = LinearRegression()
> modele.fit(X, y)
> predictions = modele.predict([[50]])
> prix_prevu = predictions[0]
> erreur = abs(110 - prix_prevu)
> print("Prix prévu :", prix_prevu)
> print("Erreur absolue :", erreur)
> ```
> `fit` reçoit trois surfaces et leurs prix et ajuste la droite. `predict` reçoit une nouvelle ligne et renvoie un tableau contenant une prédiction. L'indice 0 récupère sa valeur. La prédiction est proche de 100 et l'erreur proche de 10 ; de petits écarts d'arrondi peuvent apparaître. Un seul exemple de comparaison ne permet pas de conclure à la qualité générale du modèle.

## 7. Sans le modèle · Une autre surface

À partir du modèle ajusté dans l'exercice, estime le prix pour 70 m². Avant de coder, calcule la prédiction avec la droite. Compare ensuite avec celle pour 400 m² : laquelle se situe en dehors de l'intervalle des surfaces observées ?

> [!success]- Proposition de correction
> ```python
> prediction_70 = modele.predict([[70]])
> print(prediction_70[0])
> ```
> La prédiction est proche de 140. Les surfaces d'entraînement vont de 40 à 80 : 70 est dans l'intervalle, 400 est très en dehors. Cette extrapolation demande particulièrement de prudence ; même la prédiction à 70 n'est pas garantie par trois exemples fictifs.


## Point de passage

Explique pente, intercept, différence entre cible et prédiction, rôle de `fit` et forme de l'entrée de `predict`. Dans le prochain chapitre, nous prédirons une [[19 - Classification|catégorie]]. [Référence scikit-learn : LinearRegression](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LinearRegression.html).

> [!tip] Voir la droite
> Dans les [[V00 - Ateliers visuels Python et ML|ateliers visuels]], modifie la pente et le biais, puis compare la prédiction à l’observation.
