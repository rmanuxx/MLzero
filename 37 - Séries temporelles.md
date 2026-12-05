# 37 · Séries temporelles : prévoir sans regarder le futur

> [!info] Vocabulaire du chapitre
> série temporelle : observations ordonnées dans le temps ; horizon : délai entre la prévision et la valeur visée. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[36 - Texte et langage|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[38 - Mettre un modèle à disposition|Suivant →]]

## Objectif

Une série temporelle contient des observations ordonnées dans le temps. Tu vas construire des exemples « valeur de la veille → valeur du jour », séparer les exemples chronologiquement et comparer une règle simple à une régression. Tu préciseras ce qui est réellement connu au moment de chaque prévision.

## 1. La question et les données

Une boutique suit une mesure quotidienne fictive, par exemple le nombre de commandes :

| Jour | Valeur |
|---|---:|
| J1 | 10 |
| J2 | 11 |
| J3 | 13 |
| J4 | 12 |
| J5 | 15 |
| J6 | 16 |
| J7 | 18 |
| J8 | 17 |
| J9 | 20 |
| J10 | 21 |

Notre question : « Une fois la valeur de la veille connue, quelle valeur prévoir pour le jour suivant ? » Un exemple utilise la valeur de J1, `10`, pour prévoir la cible de J2, `11`. Le suivant utilise `11 → 13`, et ainsi de suite. La valeur de la cible n'est pas fournie à la prédiction du même jour.

## 2. Garder l'ordre et définir l'horizon

Mélanger aléatoirement les dates pourrait placer des observations futures dans l'entraînement et des observations antérieures dans le test. Cela ne correspondrait pas au scénario « apprendre avec le passé pour prévoir la suite ».

Ce chapitre suppose une prévision à **un jour d'avance**, répétée chaque jour : lorsque nous prévoyons J10, la valeur réelle de J9 est déjà connue. Ce n'est pas le même problème que prévoir J8, J9 et J10 d'un seul coup à partir de J7, sans recevoir les nouvelles mesures entre-temps.

Nous utiliserons les six premiers couples pour l'entraînement et les trois derniers comme démonstration de contrôle final, sans sélectionner de réglage sur ces trois couples. Le dernier couple d'entraînement est `(16, 18)` ; le premier couple de contrôle est `(18, 17)`. Dans un projet où l'on compare des réglages pour choisir, il faut intercaler une validation chronologique avant un test final et vérifier la disponibilité effective des mesures, les délais et les recouvrements de fenêtres.

## 3. Une règle simple à la main

La baseline « demain ressemble à aujourd'hui » prédit que la cible sera égale à la dernière valeur connue. Sur les trois couples de contrôle, ses prédictions sont 18, 17 et 20 ; les vraies cibles sont 17, 20 et 21.

Les erreurs absolues sont 1, 3 et 1. Leur moyenne, la MAE, vaut `(1 + 3 + 1) / 3 = 5 / 3`, soit environ 1,67 unité. Cette règle fournit un point de comparaison simple. Trois exemples seulement ne permettent pas d'établir la robustesse d'un modèle.

## Comprendre les maths derrière cette étape

### Calcul à la main : suivre le temps et l'erreur

Si les valeurs observées sur trois jours sont 10, 12 et 11, on peut former deux couples « valeur précédente → valeur suivante » : `10 → 12`, puis `12 → 11`. Une règle qui prédit la dernière valeur connue donne 10 puis 12. Les erreurs absolues sont `|12 − 10| = 2` et `|11 − 12| = 1` ; leur moyenne vaut `(2 + 1) / 2 = 1,5`.

Cette petite illustration suppose que chaque valeur précédente est connue au moment de la prédiction. Une prévision faite pour plusieurs jours d'un seul coup n'a pas nécessairement accès aux observations intermédiaires. Respecte la chronologie lors des découpages. Voir [[M01 - Mathématiques pour les données]] et [[M02 - Droites erreurs et gradients]].

## 4. Exercice guidé · Comparer deux prévisions

Construis les couples entrée → cible à partir de la liste des dix mesures. Garde les six premiers couples pour entraîner une `LinearRegression`. Sur les trois suivants, calcule la MAE de la baseline et celle de la régression. Affiche pour chaque couple la cible réelle, la prédiction simple et la prédiction du modèle.

Avant de coder, note le dernier couple d'entraînement, le premier couple de contrôle et les trois erreurs de la baseline. Nous fixons cette expérience avant de consulter le contrôle ; elle ne sert pas ici à choisir un réglage.

> [!tip]- Indice
> `mesures[:-1]` contient toutes les valeurs sauf la dernière ; `mesures[1:]` contient les valeurs à partir de la deuxième. `zip` associe les éléments correspondants. Pour scikit-learn, chaque entrée doit être une ligne contenant une caractéristique.

> [!success]- Correction détaillée
> ```python
> from sklearn.linear_model import LinearRegression
> from sklearn.metrics import mean_absolute_error
>
> mesures = [10, 11, 13, 12, 15, 16, 18, 17, 20, 21]
> X = []
> y = []
> for veille, jour in zip(mesures[:-1], mesures[1:]):
>     X.append([veille])
>     y.append(jour)
> X_train, X_test = X[:6], X[6:]
> y_train, y_test = y[:6], y[6:]
>
> baseline = []
> for ligne in X_test:
>     baseline.append(ligne[0])
> modele = LinearRegression()
> modele.fit(X_train, y_train)
> predictions = modele.predict(X_test)
> print("MAE baseline :", mean_absolute_error(y_test, baseline))
> print("MAE régression :", mean_absolute_error(y_test, predictions))
> for vraie, simple, predite in zip(y_test, baseline, predictions):
>     print("Réel :", vraie, "baseline :", simple, "modèle :", round(predite, 2))
> ```
> La boucle construit neuf couples alignés. `fit` reçoit les six premiers uniquement. `predict` reçoit les trois dernières valeurs de veille ; la baseline renvoie ces valeurs elles-mêmes et sa MAE est environ 1,67. La comparaison concerne uniquement ces trois observations et ce protocole.

## 5. Sans le modèle · Deux horizons différents

À la fin de J7, tu connais 18 et veux prévoir J8, J9 et J10 en une seule fois. Pourrais-tu utiliser les vraies valeurs 17 de J8 et 20 de J9 comme entrées pour les deux dernières prévisions ? Explique pourquoi ce n'est pas le même scénario que l'exercice.

> [!success]- Proposition de réponse
> Non, ces valeurs futures ne sont pas encore connues à la fin de J7. L'exercice prévoit chaque jour après réception de la mesure de la veille. Pour un horizon multiple dès J7, il faudrait définir une autre stratégie et l'évaluer en respectant les informations réellement disponibles.

## Point de passage

Peux-tu construire les couples sans décaler les cibles, calculer la MAE de la baseline et expliquer quand chaque entrée est connue ? Poursuis avec [[38 - Mettre un modèle à disposition|la mise à disposition d'un modèle]]. [Guide scikit-learn : TimeSeriesSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html).
