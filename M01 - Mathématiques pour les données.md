# M01 · Mathématiques pour les données

[[00 - Parcours Python et ML|Sommaire]] · [[13 - Moyenne médiane et valeurs extrêmes|Chapitre 13]] · [[M02 - Droites erreurs et gradients|Suite mathématique →]]

## Pourquoi ce chapitre ?

Un modèle apprend à partir de nombres, mais avant de l’entraîner il faut comprendre ce qu’ils racontent. Comment décrire le prix habituel d’un trajet ? Comment savoir si les prix sont proches ou très différents ? Nous allons construire des réponses à la main, puis les vérifier avec Python. Tu as seulement besoin de l’addition, la soustraction, la multiplication et la division.

## 1. Une liste de mesures

Quatre trajets coûtent respectivement **2 €, 4 €, 4 € et 6 €**. Chaque nombre est une observation. L’**effectif** est le nombre d’observations : ici 4. Une **statistique** résume un aspect de ces observations ; une seule statistique ne décrit pas tout le groupe.

## 2. La moyenne : partager le total

Additionne les quatre prix : `2 + 4 + 4 + 6 = 16 €`. Partage ce total en quatre parts égales : `16 / 4 = 4 €`. La moyenne est **4 €**. Formule : moyenne = somme des valeurs / nombre de valeurs. Elle répond ici à « quel prix identique donnerait le même total ? ».

Attention : la moyenne de prix n’est pas forcément le prix réellement payé pour un trajet particulier. Sur une liste vide, on ne peut pas calculer cette moyenne : le nombre de valeurs est zéro et la division par zéro n’est pas définie.

## 3. La médiane : trouver le milieu

Trie d’abord les valeurs du plus petit au plus grand : `2, 4, 4, 6`. Avec un nombre **pair** de valeurs, deux nombres occupent le centre ; prends leur moyenne : `(4 + 4) / 2 = 4`. La médiane est donc 4 €.

Avec un nombre **impair**, on prend directement la valeur centrale après tri : pour `2, 4, 9`, c’est 4. L’ordre initial ne change pas la médiane, mais le tri est nécessaire pour identifier le milieu.

## 4. Comparer après une valeur extrême

Remplaçons 6 par 90. Les observations deviennent `2, 4, 4, 90`. La somme est 100 et la moyenne `100 / 4 = 25 €`. La médiane reste `(4 + 4) / 2 = 4 €`. La moyenne a beaucoup changé : le prix de 90 tire le total vers le haut. La médiane décrit ici mieux le centre des observations, mais elle ne donne pas leur total et ne remplace pas automatiquement la moyenne.

Un nombre extrême peut être une erreur de saisie ou un trajet réellement exceptionnel. Avant de l’écarter, vérifie sa provenance et l’objectif de l’étude.

## 5. Étendue, variance et écart-type

L’**étendue** est `maximum − minimum`. Pour `2, 4, 4, 6`, elle vaut `6 − 2 = 4 €`. Elle ne décrit que les extrémités.

La **variance** étudie les écarts de toutes les observations autour de la moyenne. Ici, supposons que ces quatre trajets constituent toute la **population étudiée** : nous décrivons exactement ces quatre trajets, sans extrapoler à d’autres.

| Prix | Écart au prix moyen 4 | Écart au carré |
|---:|---:|---:|
| 2 | 2 − 4 = −2 | (−2)² = 4 |
| 4 | 0 | 0 |
| 4 | 0 | 0 |
| 6 | 6 − 4 = 2 | 2² = 4 |

Les écarts signés s’annuleraient ici. Pour mesurer leur ampleur, on les met au carré : un carré est positif **ou nul**. Leur somme vaut `4 + 0 + 0 + 4 = 8`. La variance de cette population vaut `8 / 4 = 2 €²`. L’unité est au carré.

L’**écart-type** est la racine carrée de la variance : le nombre non négatif qui, multiplié par lui-même, donne cette variance. Ici `√2 ≈ 1,41 €`. Il retrouve l’unité des prix. Un écart-type nul signifie ici que toutes les valeurs sont égales.

Si les observations sont un **échantillon** utilisé pour estimer la variance d’une population plus grande, on utilise souvent `n − 1` au dénominateur : ici `8 / 3 ≈ 2,67 €²`. Ce n’est pas le même objectif que décrire exactement nos quatre trajets. Pour un échantillon de taille 1, cette estimation avec `n − 1` n’est pas définie. En Python, `statistics.pvariance` et `statistics.variance` correspondent respectivement à ces deux calculs.

## 6. Exercice guidé · Deux façons de résumer

Une boutique a enregistré trois achats : 2 €, 3 € et 4 €. Un quatrième client dépense 11 €. Calcule **à la main** la moyenne et la médiane avant, puis après l’ajout. Explique quelle statistique change le plus et ce que tu demanderais avant d’écarter le dernier achat.

> [!tip]- Indice
> Avant l’ajout il y a trois valeurs : la médiane est celle du milieu. Après l’ajout il y a quatre valeurs : utilise les deux du milieu.

> [!success]- Correction détaillée
> Avant : somme `2 + 3 + 4 = 9`, moyenne `9 / 3 = 3 €`, médiane `3 €`. Après : somme `2 + 3 + 4 + 11 = 20`, moyenne `20 / 4 = 5 €`, médiane `(3 + 4) / 2 = 3,5 €`. La moyenne augmente de 2 €, la médiane de 0,5 €. Avant d’écarter 11, vérifie s’il s’agit d’une erreur ou d’un achat réel.

## 7. Vérification facultative en Python

```python
from statistics import mean, median, pvariance, pstdev

prix = [2, 4, 4, 6]
print("Moyenne :", mean(prix))
print("Médiane :", median(prix))
print("Variance de population :", pvariance(prix))
print("Écart-type de population :", pstdev(prix))
```

Chaque fonction reçoit la liste `prix` et **retourne** un nombre ; `print` reçoit ce nombre et l’affiche. Les deux premiers résultats valent 4, la variance vaut 2 et l’écart-type est environ 1,414. `pstdev` est le nom de l’écart-type de population dans ce module ; ne confonds pas avec `stdev`, qui utilise le calcul d’échantillon.

## Défi sans modèle

Pour `3, 3, 3`, calcule la moyenne, l’étendue et la variance de population. Pourquoi l’écart-type est-il zéro ?

> [!success]- Correction
> Moyenne `9 / 3 = 3`, étendue `3 − 3 = 0`. Chaque écart à la moyenne vaut 0 ; la moyenne de leurs carrés vaut 0, donc `√0 = 0`.

**Prêt pour la suite ?** Explique la différence entre une moyenne et une médiane, effectue une variance sur une petite liste, et indique l’unité de l’écart-type. [[M02 - Droites erreurs et gradients|Continuer avec les erreurs →]]
