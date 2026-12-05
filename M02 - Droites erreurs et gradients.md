# M02 · Droites, erreurs et gradients

[[M01 - Mathématiques pour les données|← Statistiques]] · [[00 - Parcours Python et ML|Sommaire]] · [[18 - Première régression linéaire|Régression linéaire]] · [[M03 - Vecteurs matrices probabilités|Vecteurs et probabilités →]]

## Objectif et prérequis

Tu vas calculer une prédiction avec une droite, mesurer son erreur, puis comprendre une mise à jour de poids à l’aide d’une dérivée. Nous introduisons chaque calcul ; il suffit de savoir additionner, multiplier et calculer un carré. Une prédiction est une estimation, pas nécessairement la vraie valeur.

## 1. Lire une droite

Supposons qu’une petite boutique modélise le prix fictif d’une livraison par `prix = 2 × distance + 1`, où la distance est en kilomètres et le prix en euros. Pour 3 km, la prédiction est `2 × 3 + 1 = 7 €`.

Dans la forme `y = a × x + b`, `x` est l’entrée et `y` la sortie calculée. `a` est la **pente** : ici chaque kilomètre supplémentaire augmente la prédiction de 2 €, soit `2 €/km`. `b` est l’**ordonnée à l’origine** ou biais : ici 1 €, la valeur de la droite quand `x = 0`. Cette valeur peut manquer de sens dans certains problèmes : une formule ne garantit pas que son interprétation hors des données est réaliste.

| Distance x | Calcul | Prédiction y |
|---:|---|---:|
| 1 km | 2 × 1 + 1 | 3 € |
| 2 km | 2 × 2 + 1 | 5 € |
| 3 km | 2 × 3 + 1 | 7 € |

## 2. Prédiction et erreur

Pour un trajet de 3 km, imaginons un prix réellement observé de 9 €. Nous choisissons ici la convention **erreur signée = prédiction − réalité** : `7 − 9 = −2 €`. Une autre convention inverse le signe ; il faut toujours dire laquelle on utilise.

L’**erreur absolue** est la distance à zéro sans signe : `|−2| = 2 €`. L’**erreur au carré** vaut `(−2)² = 4 €²`. Le carré est toujours positif ou nul : une prédiction parfaite a une erreur carrée de zéro. Sur plusieurs observations, la moyenne des erreurs absolues est la MAE ; la moyenne des carrés est la MSE. La MAE est dans l’unité initiale, la MSE dans l’unité au carré. [[21 - Mesurer les erreurs]] approfondit ces mesures.

## 3. Une perte qu’on peut modifier

Pour apprendre, un modèle modifie ses paramètres afin de réduire une **fonction de perte**, une mesure numérique de son erreur sur des données. Prenons un exemple mathématique volontairement simple avec un seul paramètre `w` :

```text
L(w) = (w − 3)²
```

`L` désigne la perte et `w` une valeur que nous allons ajuster. Pour `w = 4`, `L(4) = (4 − 3)² = 1`. Pour `w = 3`, la perte vaut 0. Le minimum de cette perte précise est atteint à 3 ; un problème réel peut être bien plus compliqué.

## 4. La dérivée : une pente locale

La **dérivée** dit comment une fonction varie localement quand on change légèrement une entrée. Pense à la pente de la courbe à un endroit : un signe positif indique que, localement, la perte augmente quand `w` augmente ; un signe négatif indique qu’elle diminue quand `w` augmente.

Pour comprendre la formule dans notre exemple, choisissons un petit changement `h` non nul :

```text
L(w + h) = (w + h − 3)²
          = (w − 3)² + 2(w − 3)h + h²

(L(w + h) − L(w)) / h = 2(w − 3) + h
```

Quand `h` se rapproche de zéro, le dernier terme se rapproche de zéro. La dérivée est donc `2(w − 3)`. Cette explication montre l’origine de la formule ; tu n’as pas besoin de calculer d’autres dérivées pour les exercices de cette fiche.

À `w = 4`, la dérivée vaut `2 × (4 − 3) = 2`. Pour réduire la perte, essayons d’aller dans le sens opposé à cette pente locale, donc de diminuer `w`.

## 5. Une mise à jour guidée

Le **taux d’apprentissage** est un nombre qui règle l’ampleur du déplacement. Avec un taux de 0,1 :

```text
nouveau w = ancien w − taux × dérivée
          = 4 − 0,1 × 2
          = 3,8
```

La perte devient `(3,8 − 3)² = 0,8² = 0,64`, contre 1 au départ. Elle a diminué **dans cet exemple**. Un taux trop grand peut au contraire faire augmenter la perte ; par exemple avec un taux de 3, `w` passerait de 4 à −2 et la perte passerait de 1 à 25.

Avec plusieurs paramètres, le **gradient** rassemble les dérivées par rapport à chacun d’eux. La méthode de mise à jour appelée descente de gradient utilise ces valeurs pour modifier les paramètres. Le gradient décrit une variation locale ; il ne garantit pas à lui seul un résultat parfait.

## Exercice guidé · Partir de l’autre côté

Avec la même perte `L(w) = (w − 3)²`, pars de `w = 2` et utilise un taux de 0,1. Calcule la perte initiale, la dérivée, le nouveau poids puis la nouvelle perte. Avant de calculer, prédis si `w` va augmenter ou diminuer.

> [!tip]- Indice
> La dérivée vaut `2(w − 3)`. Soustraire un nombre négatif revient à ajouter sa valeur positive.

> [!success]- Correction détaillée
> Perte initiale : `(2 − 3)² = 1`. Dérivée : `2(2 − 3) = −2`. Mise à jour : `2 − 0,1 × (−2) = 2,2`. Nouvelle perte : `(2,2 − 3)² = (−0,8)² = 0,64`. Le poids a augmenté et s’est rapproché de 3.

## Vérification facultative en Python

```python
poids = 2.0
taux = 0.1
perte_avant = (poids - 3) ** 2
derivee = 2 * (poids - 3)
nouveau_poids = poids - taux * derivee
perte_apres = (nouveau_poids - 3) ** 2
print(perte_avant, derivee, nouveau_poids, perte_apres)
```

`** 2` calcule un carré. Les noms conservent les résultats des étapes ; `print` reçoit et affiche les quatre nombres. Des affichages proches de `0.64` peuvent comporter de petites différences dues à la représentation des nombres flottants.

## Défi sans modèle

Pour `w = 3`, calcule la perte et la dérivée. Que donne une mise à jour avec le taux 0,1 ? Explique pourquoi cela ne prouve pas que toute dérivée nulle d’une fonction quelconque est un minimum.

> [!success]- Correction
> `L(3) = 0`, dérivée `2(3 − 3) = 0`, nouveau poids `3 − 0,1 × 0 = 3`. Pour cette perte carrée, zéro est le minimum. Une dérivée nulle indique seulement une pente locale nulle ; selon la fonction, ce point peut aussi être un maximum ou un autre point stationnaire.

**Pour continuer :** explique le rôle du signe de l’erreur, puis celui du signe de la dérivée. Le [[33 - Gradients et boucle apprentissage|chapitre 33]] relie ces calculs à PyTorch.
