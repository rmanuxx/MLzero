# 19 · Classification : prédire une catégorie

> [!info] Vocabulaire du chapitre
> classe : catégorie à prédire ; voisin : exemple proche selon une distance choisie. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[18 - Première régression linéaire|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[20 - Apprentissage validation et test|Suivant →]]


> [!info] Visualiser cette notion
> [Ouvrir l’expérience interactive « Plus proches voisins »](Ateliers%20visuels/Plus-proches-voisins.html)

## Objectif

Après la régression, qui prédit une quantité, nous allons prédire une **catégorie**. Tu suivras d'abord une décision à la main, puis utiliseras un classifieur appelé « plus proches voisins ». Les données de ce chapitre sont fictives et ne décrivent pas de vraies espèces.

## 1. De quelle réponse avons-nous besoin ?

Une bibliothèque veut ranger des cartes dans deux catégories selon une mesure inscrite sur chacune. Les exemples connus sont :

| Mesure | Classe |
|---:|---:|
| 1 | 0 |
| 2 | 0 |
| 3 | 0 |
| 7 | 1 |
| 8 | 1 |
| 9 | 1 |

La mesure est une caractéristique ; la classe est la cible connue des exemples. Les codes 0 et 1 sont ici des noms de catégories, pas des quantités à additionner. Une classification à deux classes est dite **binaire** ; s'il y a plus de deux catégories, on parle de classification multiclasse.

## 2. Une décision avec un seul voisin

Le principe des **plus proches voisins** est de regarder les exemples connus proches d'une nouvelle observation. Dans cet exercice, il n'y a qu'une mesure : nous utilisons la distance absolue, c'est-à-dire la grandeur de la différence entre deux nombres.

Pour une mesure nouvelle de 2,4, la distance à 2 vaut `|2,4 - 2| = 0,4` ; la distance à 3 vaut `0,6`. Le voisin le plus proche est 2, dont la classe est 0. Avec un seul voisin, la prédiction est donc 0.

Pour 8,4, le voisin le plus proche est 8, à une distance de 0,4. Sa classe est 1, donc la prédiction est 1. Nous choisissons ces valeurs pour éviter une égalité de distance dans le premier exercice.

## 3. Et s'il y a plusieurs voisins ?

Avec trois voisins, une méthode courante prend la classe majoritaire parmi les trois. Le choix du nombre de voisins change donc la règle ; ce choix doit être évalué, pas supposé idéal. S'il y a plusieurs caractéristiques, l'échelle et la manière de mesurer la distance influencent aussi les voisins trouvés.

À la mesure 5, les points 3 et 7 sont tous deux à distance 2 mais ont des classes différentes. Avec un seul voisin et une égalité, le résultat peut dépendre de la méthode et de son implémentation, notamment de l'ordre. Ce cas demande donc une attention particulière.

## 4. Le trajet avec scikit-learn

`KNeighborsClassifier(n_neighbors=1)` construit un classifieur configuré pour utiliser un voisin. `fit(X, y)` reçoit les mesures d'exemple et leurs classes ; pour cette méthode, les exemples sont conservés pour permettre la recherche de voisins. `predict` reçoit de nouvelles observations et renvoie une classe par ligne.

Chaque mesure doit être fournie comme une ligne contenant une caractéristique : `[[2.4], [8.4]]` contient deux lignes et une colonne. Le nombre de lignes de `X` et le nombre d'étiquettes de `y` doivent correspondre et conserver le même ordre.

## Complément mathématique : comprendre avant de calculer

### Refaire la décision par distance

Pour la nouvelle mesure 2,4, la distance à 2 est `|2,4 - 2| = 0,4`, tandis que la distance à 3 est `|2,4 - 3| = 0,6`. Le voisin le plus proche est donc l'exemple 2, de classe 0. Pour 8,4, la distance à 8 est 0,4 et celle à 9 est 0,6 : le voisin 8 est de classe 1.

Dans le code, `KNeighborsClassifier(n_neighbors=1)` prévoit une classe par ligne de `predict`. À la mesure 5, les distances à 3 et 7 valent toutes deux 2 ; une égalité entre classes différentes demande de connaître la règle de départage. Les échelles peuvent influencer les distances quand il y a plusieurs caractéristiques. Voir [[M03 - Vecteurs matrices probabilités]].

## 5. Exercice guidé · Classer deux cartes

Utilise les six exemples du tableau pour construire `X` et `y`, crée un classifieur à un voisin, puis prédis les classes pour les mesures 2,4 et 8,4. Affiche le résultat. Avant d'écrire le programme, note le voisin le plus proche et sa classe pour chacun des deux cas.

> [!tip]- Indice
> Importe `KNeighborsClassifier` depuis `sklearn.neighbors`. Chaque ligne de `X` et des nouvelles mesures contient une seule valeur. Appelle `fit` avec `X` et `y`, puis `predict` avec les deux nouvelles lignes.

> [!success]- Correction détaillée
> ```python
> from sklearn.neighbors import KNeighborsClassifier
>
> X = [[1], [2], [3], [7], [8], [9]]
> y = [0, 0, 0, 1, 1, 1]
> modele = KNeighborsClassifier(n_neighbors=1)
> modele.fit(X, y)
> predictions = modele.predict([[2.4], [8.4]])
> print(predictions)
> ```
> L'affichage est `[0 1]`. `fit` reçoit six lignes et six classes correspondantes. `predict` reçoit deux lignes et renvoie deux classes dans le même ordre : 2,4 est proche de 2, de classe 0 ; 8,4 est proche de 8, de classe 1.

## 6. Sans le modèle · Interroger une limite

Pour la mesure 5, calcule à la main les distances jusqu'aux mesures 3 et 7. Leurs classes sont-elles identiques ? Pourquoi cette observation est-elle plus délicate à classer avec un seul voisin ? Que faudrait-il faire avant de conclure que ce modèle est fiable ?

> [!success]- Proposition de réponse
> Les distances `|5 - 3|` et `|5 - 7|` valent toutes deux 2. Les classes sont 0 et 1 : les plus proches sont à égalité mais ne donnent pas la même réponse. Il faut vérifier la règle et l'implémentation utilisées pour départager l'égalité, puis évaluer le modèle sur des exemples séparés et représentatifs. Les six exemples fictifs ne suffisent pas à prouver une bonne performance.

## 7. Prédiction et confiance

Certains classifieurs peuvent fournir des scores ou probabilités en plus d'une classe. Une valeur numérique élevée ne garantit pas à elle seule que la prédiction est juste ou qu'une probabilité est bien calibrée. Nous étudierons les mesures d'évaluation et les erreurs dans les chapitres suivants.


## Point de passage

Peux-tu calculer une distance simple, expliquer le rôle de `n_neighbors`, distinguer les classes 0/1 d'une quantité et suivre les valeurs passant de `fit` à `predict` ? Continue avec [[20 - Apprentissage validation et test|la séparation des données]]. [Guide scikit-learn : voisins](https://scikit-learn.org/stable/modules/neighbors.html).
