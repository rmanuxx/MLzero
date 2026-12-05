# 20 · Apprentissage, validation et test

> [!info] Vocabulaire du chapitre
> entraînement : données utilisées pour apprendre ; test : données réservées à l’évaluation finale. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[19 - Classification|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[21 - Mesurer les erreurs|Suivant →]]

## Objectif

Tu as vu un modèle ajusté à des exemples puis utilisé pour prédire. Tu vas apprendre à garder des données à part pour examiner son comportement sur des exemples non utilisés pendant l'apprentissage, et à reconnaître une fuite de données.

## 1. Pourquoi garder des exemples cachés ?

Imagine apprendre des exercices avec leurs corrections puis vérifier tes réponses sur exactement les mêmes questions. Un bon résultat peut montrer que tu connais ces exemples ; il ne suffit pas à montrer comment tu répondras à des questions nouvelles.

Un modèle peut lui aussi bien fonctionner sur les données qui ont servi à l'ajuster et moins bien sur d'autres données. Nous séparons donc les exemples avant d'apprendre, en conservant l'alignement entre les caractéristiques et leurs cibles.

## 2. Trois rôles différents

| Partie | Utilisation |
|---|---|
| Entraînement | Ajuster les paramètres du modèle et les transformations apprises. |
| Validation | Comparer des modèles ou choisir des réglages pendant le développement. |
| Test final | Évaluer le choix terminé sur des exemples tenus à part. |

Si on regarde souvent le test pour choisir un modèle ou ajuster ses réglages, ce test contribue aux décisions et n'est plus un contrôle indépendant du processus. On réserve donc le test final, puis on le consulte lorsque le choix est terminé.

Dans l'exercice ci-dessous, nous ne comparons aucun réglage : nous fixons à l'avance le modèle et utilisons seulement entraînement et test pour découvrir le partage. La validation deviendra nécessaire dès que nous chercherons à choisir des modèles ou hyperparamètres à partir des données. La validation croisée sera approfondie au [[27 - Validation croisée|chapitre 27]].

## 3. Séparer correctement les exemples

Prenons dix mesures de 0 à 9 : les cinq premières appartiennent à la classe 0, les cinq suivantes à la classe 1. Chaque ligne de `X` est une mesure, et chaque valeur de `y` à la même position est sa classe.

Avec 40 % réservés au test, on attend 4 exemples de test et 6 d'entraînement. Il faut séparer les deux listes **ensemble** pour ne pas attribuer la classe d'une observation à une autre. Dans certains cas, une séparation aléatoire simple peut être inadaptée : des mesures successives d'une même personne, ou des observations dans le temps, peuvent nécessiter une séparation par personne ou chronologique.

`train_test_split` est une fonction scikit-learn qui reçoit `X` et `y` et renvoie quatre parties alignées : `X_train`, `X_test`, `y_train`, `y_test`. Le paramètre `test_size=0.4` demande ici 40 % des exemples pour le test. `random_state=42` fixe l'aléa pour rendre ce partage reproductible dans les mêmes conditions.

Le paramètre `stratify=y` cherche à préserver approximativement les proportions des classes dans les parties produites. Il ne garantit pas qu'un partage est possible pour n'importe quel très petit jeu : chaque classe doit avoir assez d'exemples et les tailles demandées doivent être compatibles.

## 4. Une fuite peut apparaître avant même `fit`

Supposons qu'on calcule une moyenne sur **toutes** les données, y compris le test, pour transformer ensuite les valeurs. Cette moyenne contient une information du test. L'évaluation n'imite plus correctement la situation où les futurs exemples sont inconnus : c'est une **fuite de données**.

La règle : séparer d'abord, puis apprendre les paramètres d'une transformation sur l'entraînement uniquement, avant d'appliquer la transformation apprise aux autres parties. Le chapitre [[26 - Pipelines et transformations|26]] expliquera comment automatiser cette démarche. La même vigilance concerne les informations qui ne sont connues qu'après la prédiction.

## Complément mathématique : comprendre avant de calculer

### Vérifier les tailles et l'alignement

Avec 10 exemples, `0,4 × 10 = 4` exemples sont réservés au test dans cet exercice et `10 - 4 = 6` restent pour l'entraînement. Les cinq premiers exemples sont de classe 0 et les cinq autres de classe 1 ; la stratification vise à préserver ces proportions dans les limites des tailles possibles.

`train_test_split(X, y, ...)` sépare ensemble caractéristiques et cibles : la première ligne de `X_test` correspond toujours à la première valeur de `y_test`. Ces nombres concernent ce cas de dix exemples ; pour d'autres tailles, l'arrondi et le nombre d'exemples par classe comptent. Un résultat sur quatre cas reste incertain. Voir [[M01 - Mathématiques pour les données]].

## 5. Exercice guidé · Un premier partage

Tu disposes des mesures entières de 0 à 9. Les mesures de 0 à 4 ont la classe 0 et celles de 5 à 9 la classe 1. Construis `X` avec une ligne par mesure et `y` avec sa classe. Sépare les exemples en 60 % entraînement et 40 % test avec `random_state=42` et `stratify=y`.

Affiche la taille des deux parties et les classes du test. Ajuste un classifieur à un voisin seulement sur l'entraînement. Affiche ensuite ses prédictions pour `X_test` et les vraies classes `y_test`. Avant d'écrire, prédis les tailles et explique pourquoi il ne faut pas entraîner le modèle sur le test.

> [!tip]- Indice
> `train_test_split(X, y, ...)` renvoie quatre valeurs dans l'ordre `X_train, X_test, y_train, y_test`. Utilise `len` pour les tailles et appelle `fit` uniquement avec les deux parties d'entraînement.

> [!success]- Correction détaillée
> ```python
> from sklearn.model_selection import train_test_split
> from sklearn.neighbors import KNeighborsClassifier
>
> X = [[0], [1], [2], [3], [4], [5], [6], [7], [8], [9]]
> y = [0, 0, 0, 0, 0, 1, 1, 1, 1, 1]
> X_train, X_test, y_train, y_test = train_test_split(
>     X, y, test_size=0.4, random_state=42, stratify=y
> )
> print("Tailles :", len(X_train), len(X_test))
> print("Classes du test :", y_test)
>
> modele = KNeighborsClassifier(n_neighbors=1)
> modele.fit(X_train, y_train)
> predictions = modele.predict(X_test)
> print("Prédictions :", predictions)
> print("Vraies classes :", y_test)
> ```
> Les tailles sont 6 et 4. Le partage conserve les correspondances entre chaque mesure et sa classe. `fit` reçoit seulement les exemples d'entraînement ; `predict` reçoit les quatre lignes de test et renvoie une classe pour chacune. Chaque prédiction se compare à la classe de `y_test` placée au même indice. Les résultats d'un si petit test sont très incertains et ne prouvent pas une performance générale.

## 6. Sans le modèle · Repérer la fuite

Un ami calcule la moyenne des dix mesures avant de séparer les données, soustrait cette moyenne à chaque mesure, puis entraîne un modèle sur la partie d'entraînement. Explique quelle information du test a été utilisée. Propose l'ordre correct des opérations, sans écrire de code.

> [!success]- Proposition de réponse
> La moyenne calculée sur les dix valeurs dépend aussi des quatre valeurs réservées au test. Il faut d'abord séparer les exemples, calculer la moyenne sur les six valeurs d'entraînement, puis utiliser cette moyenne d'entraînement pour transformer aussi bien les données d'entraînement que celles de test. Les cibles restent alignées avec les exemples.

## 7. D'autres façons d'apprendre

En supervisé, des cibles connues accompagnent les exemples ; en non supervisé, on explore des caractéristiques sans cible fournie, par exemple pour chercher des groupes. En apprentissage par renforcement, un agent choisit des actions dans un environnement et reçoit des récompenses. Certains algorithmes acceptent également des mises à jour progressives ; d'autres sont ajustés sur un ensemble disponible en une fois. Ces distinctions ne remplacent pas la nécessité de définir ce qu'on souhaite évaluer.


## Point de passage

Peux-tu expliquer le rôle des trois parties, pourquoi `X` et `y` doivent rester alignés et pourquoi une moyenne calculée avant le partage peut être une fuite ? Poursuis avec [[21 - Mesurer les erreurs|les mesures d'erreur]]. [Référence scikit-learn : train_test_split](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.train_test_split.html).

> [!tip] Visualiser une fuite
> L’activité « Entraînement, test et fuite » des [[V00 - Ateliers visuels Python et ML|ateliers visuels]] montre l’effet d’une préparation avec les mauvaises données.
