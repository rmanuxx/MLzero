# 21 · Mesurer les erreurs d'un modèle

> [!info] Vocabulaire du chapitre
> métrique : mesure de qualité ; erreur : écart ou désaccord entre prédiction et réalité. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[20 - Apprentissage validation et test|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[22 - Surapprentissage et sous-apprentissage|Suivant →]]

## Objectif

Une prédiction n'est pas automatiquement juste. Tu vas comparer des prédictions aux réponses connues et calculer des mesures pour une régression puis pour une classification. Nous calculons d'abord à la main pour comprendre ce que chaque nombre raconte.

La comparaison doit utiliser des valeurs et prédictions alignées : la première prédiction correspond à la première réponse observée, etc. Pour estimer le comportement sur des exemples nouveaux, elles doivent provenir d'une partie séparée selon la démarche du chapitre 20.

## 1. Régression : l'erreur absolue moyenne

Imaginons des durées de trajet en minutes :

| Trajet | Durée réelle | Prédiction | Écart réel moins prédit | Écart absolu |
|---|---:|---:|---:|---:|
| A | 10 | 12 | -2 | 2 |
| B | 20 | 17 | 3 | 3 |
| C | 30 | 30 | 0 | 0 |

L'**erreur absolue moyenne**, souvent abrégée MAE, est la moyenne des écarts absolus : `(2 + 3 + 0) / 3 = 5 / 3`, soit environ `1,67` minute. `abs` enlève le signe d'un nombre : `abs(-2)` vaut 2. La MAE utilise la même unité que la cible.

L'erreur quadratique moyenne, ou **MSE**, fait la moyenne des carrés des écarts : `(4 + 9 + 0) / 3 = 13 / 3`, soit environ `4,33` minutes au carré. Le carré donne davantage de poids aux grandes erreurs. Il ne faut pas interpréter directement `4,33` comme un nombre de minutes ; sa dimension est différente.

Ces deux mesures résument plusieurs écarts ; elles ne disent pas à elles seules quels trajets sont systématiquement sous-estimés ou surestimés. Le signe des écarts peut aussi intéresser l'analyse.

## 2. Classification : compter les quatre situations

Supposons que 1 signifie « message indésirable » et 0 « message normal ». Sur dix messages, les résultats sont :

| Réalité | Prédit 1 | Prédit 0 |
|---|---:|---:|
| Classe réelle 1 | 3 vrais positifs | 1 faux négatif |
| Classe réelle 0 | 2 faux positifs | 4 vrais négatifs |

Un **vrai positif** est un indésirable prédit indésirable ; un **faux positif** est un message normal signalé à tort. Un **faux négatif** est un indésirable manqué ; un **vrai négatif** est un message normal correctement reconnu. La classe désignée comme positive doit être précisée.

À partir du tableau :

- **Exactitude ou accuracy** : `(3 + 4) / 10 = 0,7` ; 70 % de toutes les prédictions sont correctes.
- **Précision** pour la classe 1 : `3 / (3 + 2) = 0,6` ; parmi les messages prédits indésirables, 60 % le sont réellement.
- **Rappel** pour la classe 1 : `3 / (3 + 1) = 0,75` ; parmi les indésirables réels, 75 % sont retrouvés.

La précision regarde l'ensemble des prédictions positives ; le rappel regarde l'ensemble des positifs réels. Si manquer un message indésirable coûte cher, le rappel peut être important ; bloquer à tort un message normal peut également coûter cher. On choisit les mesures en fonction du problème. Si un dénominateur vaut zéro, la mesure correspondante nécessite un traitement explicite : elle ne se calcule pas par la formule ordinaire.

## 3. Lire une matrice scikit-learn

Avec l'ordre des classes `[0, 1]`, `confusion_matrix` de scikit-learn place les **classes réelles en lignes** et les **classes prédites en colonnes**. La matrice de notre tableau s'affiche donc `[[4, 2], [1, 3]]` :

| | Prédit 0 | Prédit 1 |
|---|---:|---:|
| Réel 0 | 4 | 2 |
| Réel 1 | 1 | 3 |

Nous avons réordonné les lignes et colonnes du tableau précédent pour utiliser l'ordre 0 puis 1. Les quatre nombres décrivent les mêmes observations.

## Complément mathématique : comprendre avant de calculer

### Contrôle numérique et unités

Pour les durées réelles `[10, 20, 30]` et prédites `[12, 17, 30]`, les écarts réel moins prédit sont `[-2, 3, 0]`. Leur somme signée vaut 1 : des signes différents se compensent. Avec les valeurs absolues, on obtient `[2, 3, 0]`, puis une MAE de `5 / 3 ≈ 1,67` minute. Avec les carrés, on obtient `[4, 9, 0]`, puis une MSE de `13 / 3 ≈ 4,33` minutes au carré.

`mean_absolute_error` reçoit les vraies valeurs et prédictions alignées et renvoie la moyenne des écarts absolus. La MAE est dans l'unité des durées ; la MSE est dans l'unité au carré. Ces résumés ne montrent pas individuellement quels trajets sont sous-estimés.

Dans la matrice de classification du chapitre, il y a 3 vrais positifs, 2 faux positifs et 1 faux négatif. La précision est `3 / (3 + 2) = 0,6` et le rappel `3 / (3 + 1) = 0,75` ; les dénominateurs décrivent deux ensembles différents. Voir [[M02 - Droites erreurs et gradients]].

## 4. Exercice guidé · Vérifier les mesures

Pour la régression, utilise les valeurs réelles 10, 20, 30 et les prédictions 12, 17, 30. Calcule la MAE avec une boucle, puis compare avec la fonction `mean_absolute_error` de scikit-learn.

Pour la classification, utilise les dix classes réelles `1, 1, 1, 1, 0, 0, 0, 0, 0, 0` et les prédictions `1, 1, 1, 0, 1, 1, 0, 0, 0, 0`. Retrouve la matrice, l'accuracy, la précision et le rappel. Avant de coder, vérifie le tableau à la main.

> [!tip]- Indice
> `zip(vraies, predites)` permet de parcourir les paires de même position ; `abs` renvoie la valeur absolue. Pour la matrice, indique `labels=[0, 1]` afin de fixer l'ordre.

> [!success]- Correction détaillée
> ```python
> from sklearn.metrics import (
>     accuracy_score, confusion_matrix, mean_absolute_error,
>     precision_score, recall_score,
> )
>
> vraies = [10, 20, 30]
> predites = [12, 17, 30]
> total = 0
> for vraie, predite in zip(vraies, predites):
>     total = total + abs(vraie - predite)
> mae = total / len(vraies)
> print("MAE manuelle :", mae)
> print("MAE bibliothèque :", mean_absolute_error(vraies, predites))
>
> y = [1, 1, 1, 1, 0, 0, 0, 0, 0, 0]
> p = [1, 1, 1, 0, 1, 1, 0, 0, 0, 0]
> print("Matrice :", confusion_matrix(y, p, labels=[0, 1]))
> print("Accuracy :", accuracy_score(y, p))
> print("Précision :", precision_score(y, p))
> print("Rappel :", recall_score(y, p))
> ```
> La boucle additionne 2, 3 et 0 puis divise par 3. Les deux MAE valent environ 1,67. La matrice est `[[4, 2], [1, 3]]`, l'accuracy `0.7`, la précision `0.6` et le rappel `0.75`. Les entrées des deux listes doivent avoir la même longueur et être alignées ; `zip` seul ne signale pas des longueurs différentes.

## 5. Sans le modèle · Corriger des faux positifs

Suppose que les deux messages normaux prédits indésirables deviennent des vrais négatifs. Les quatre messages réellement indésirables ne changent pas. Recalcule la précision et le rappel. Laquelle des deux mesures change ?

> [!success]- Proposition de réponse
> Il reste 3 vrais positifs, 0 faux positif et 1 faux négatif. La précision devient `3 / (3 + 0) = 1`. Le rappel reste `3 / (3 + 1) = 0,75`, car on n'a pas retrouvé davantage de messages réellement indésirables.


## Point de passage

Explique les unités de MAE et MSE, la différence entre précision et rappel et l'orientation de la matrice. Continue avec [[22 - Surapprentissage et sous-apprentissage|les écarts entre entraînement et validation]]. [Métriques scikit-learn](https://scikit-learn.org/stable/modules/model_evaluation.html).
