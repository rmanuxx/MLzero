# M03 · Vecteurs, matrices et probabilités

[[M02 - Droites erreurs et gradients|← Droites et gradients]] · [[00 - Parcours Python et ML|Sommaire]] · [[15 - Tableaux NumPy|Tableaux NumPy]] · [[30 - Classes rares et seuils|Classes et seuils]]

## Objectif et prérequis

Nous allons ranger plusieurs nombres, calculer une prédiction à partir de plusieurs caractéristiques, puis distinguer une probabilité estimée d’une fréquence observée. Tu connais déjà les variables, les listes, les tableaux et les multiplications. Aucun outil supplémentaire n’est nécessaire pour les calculs à la main.

## 1. Un vecteur : des valeurs dans un ordre

Une maison fictive a une surface de 40 m² et deux pièces. Nous représentons ces deux informations par le **vecteur** `x = [40, 2]`. L’ordre est une convention : ici la première position est la surface, la seconde le nombre de pièces. Chaque position a un sens et une unité ; sans cette légende, `[40, 2]` est ambigu.

Un autre vecteur `w = [2, 10]` contient des poids pour un modèle fictif. Le premier poids s’applique à la surface et le second au nombre de pièces. Supposons un prix en milliers d’euros : les poids sont respectivement en milliers d’euros par m² et en milliers d’euros par pièce.

## 2. Multiplier les bonnes positions

Le **produit scalaire** de deux vecteurs de même longueur multiplie les valeurs correspondantes, puis additionne les produits :

```text
x = [40, 2]      w = [2, 10]
surface : 40 × 2  = 80
pièces  :  2 × 10 = 20
produit scalaire   = 80 + 20 = 100
```

Avec un biais `b = 5`, le modèle prédit `100 + 5 = 105`, soit 105 milliers d’euros. C’est une règle inventée pour comprendre le calcul, pas une estimation immobilière fiable. Changer l’ordre de `x` sans changer l’ordre de `w` applique les mauvais poids aux caractéristiques.

## 3. Une matrice pour plusieurs exemples

Une **matrice** est un tableau organisé en lignes et colonnes. Prenons trois maisons :

```text
X = [[40, 2],
     [50, 3],
     [30, 1]]
```

Chaque ligne est une maison ; les colonnes sont surface et pièces. La forme de `X` est `(3, 2)` : trois lignes, deux colonnes. Le vecteur `w` contient deux poids, un par colonne. `X @ w` applique le produit scalaire de chaque ligne avec les mêmes poids :

| Maison | Produit scalaire | Avec biais 5 |
|---|---|---:|
| `[40, 2]` | 40×2 + 2×10 = 100 | 105 |
| `[50, 3]` | 50×2 + 3×10 = 130 | 135 |
| `[30, 1]` | 30×2 + 1×10 = 70 | 75 |

Le résultat contient donc trois prédictions. Pour ces opérations, le nombre de colonnes de `X` doit correspondre au nombre de poids de `w`. Dans NumPy, un tableau 1D de trois nombres a la forme `(3,)`, tandis qu’une matrice de trois lignes et une colonne a la forme `(3, 1)` : ce n’est pas la même forme.

## 4. Probabilité estimée et fréquence observée

Une **probabilité** est un nombre entre 0 et 1. Une valeur de 0,8 correspond à 80 % : `0,8 × 100 = 80`. Dans un problème de classification, un modèle peut produire un score présenté comme une probabilité estimée pour une classe. Cette estimation dépend du modèle et des données ; elle ne prouve pas qu’un événement individuel se produira.

Une **fréquence observée** se calcule sur des cas effectivement observés : si 16 événements positifs sont présents parmi 20 cas, la fréquence est `16 / 20 = 0,8`, soit 80 %. Ce calcul décrit ces 20 cas ; un autre groupe peut avoir une fréquence différente.

## 5. Que signifie une probabilité calibrée ?

Un modèle est bien **calibré** si, parmi un grand ensemble représentatif de cas auxquels il attribue environ 0,8 de probabilité, la proportion de positifs est proche de 0,8 ; on examine aussi d’autres niveaux de probabilité. Par exemple, 16 positifs sur 20 cas à 0,8 donne une fréquence de 0,8 dans ce petit groupe. Cela **ne prouve pas** à lui seul la calibration globale : 20 cas sont peu nombreux et les autres niveaux de probabilité n’ont pas été examinés.

Une probabilité de 0,8 ne garantit pas que chaque groupe de cinq cas contiendra exactement quatre positifs. La calibration est une propriété évaluée sur des ensembles de prédictions, avec suffisamment de données appropriées.

## Exercice guidé · Une autre maison et une fréquence

1. Avec `x = [50, 3]`, `w = [2, 10]` et `b = 5`, calcule chaque produit puis la prédiction.
2. Si 6 cas sur 10 sont positifs, quelle est leur fréquence ? Peut-on en conclure que toutes les prédictions du modèle sont calibrées ?

> [!tip]- Indice
> Multiplie chaque caractéristique par le poids de même position ; additionne les deux résultats et le biais. Pour la fréquence, divise le nombre de cas positifs par le nombre total de cas.

> [!success]- Correction détaillée
> `50 × 2 = 100` et `3 × 10 = 30` ; produit scalaire `130`, puis `130 + 5 = 135` milliers d’euros. La fréquence est `6 / 10 = 0,6`, soit 60 %. Un seul groupe de dix cas ne permet pas de conclure à la calibration globale.

## Vérification facultative avec NumPy

```python
import numpy as np

maisons = np.array([[40, 2], [50, 3], [30, 1]])
poids = np.array([2, 10])
predictions = maisons @ poids + 5
print("Formes :", maisons.shape, poids.shape, predictions.shape)
print("Prédictions :", predictions)
```

`np.array` reçoit les listes et crée des tableaux. L’opérateur `@` calcule ici un produit matriciel : chaque ligne de `maisons` est combinée avec `poids`. `+ 5` ajoute le biais à chaque résultat. Les formes affichées sont `(3, 2)`, `(2,)` et `(3,)`, et les prédictions sont `[105 135 75]`.

## Défi sans modèle

Un camarade inverse les caractéristiques de la deuxième maison : il écrit `[3, 50]`, mais garde les poids `[2, 10]`. Calcule le résultat avec le biais. Pourquoi n’est-ce pas une prédiction valable pour la convention initiale ?

> [!success]- Correction
> Le calcul numérique donne `3 × 2 + 50 × 10 + 5 = 511`. Mais il attribue le poids de la surface au nombre de pièces et celui des pièces à la surface. La convention et les unités ne sont plus respectées ; le résultat ne correspond donc pas au même modèle appliqué correctement.

**Pour continuer :** sois capable d’expliquer une ligne, une colonne, un poids et le sens d’une fréquence. Les [[32 - Tenseurs et modèles PyTorch|tenseurs PyTorch]] réutiliseront ces formes.
