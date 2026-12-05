# 31 · Calculer un neurone à la main

> [!info] Vocabulaire du chapitre
> neurone : calcul combinant entrées et poids ; biais : terme ajouté à cette combinaison. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[30 - Classes rares et seuils|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[32 - Tenseurs et modèles PyTorch|Suivant →]] · [[M02 - Droites erreurs et gradients|Mathématiques associées]]


> [!info] Visualiser cette notion
> [Ouvrir l’expérience interactive « Neurone et activation »](Ateliers%20visuels/Neurone.html)

## Objectif

Avant d'utiliser PyTorch, calculons une petite unité artificielle à la main. Tu vas suivre chaque entrée, chaque poids, le biais et la fonction d'activation. Une seule unité de ce type ne constitue pas à elle seule un réseau complet, mais elle permet de comprendre une brique du calcul.

## 1. Une somme pondérée

Supposons qu'un petit programme reçoive deux nombres `x1` et `x2`. Il leur associe deux poids `w1` et `w2`, puis ajoute un biais `b`. Il calcule :

```text
z = w1 × x1 + w2 × x2 + b
```

Chaque **poids** multiplie une entrée. Un poids positif contribue dans le même sens que son entrée ; un poids négatif inverse le signe de sa contribution. Le **biais** est ajouté à la somme ; il permet de déplacer le résultat même lorsque les entrées sont nulles.

Les valeurs des poids et du biais sont des **paramètres** du modèle : pendant un apprentissage, un algorithme peut les ajuster. Le taux d'apprentissage, lui, est un réglage choisi pour l'algorithme, donc un hyperparamètre. Nous ne les ajustons pas encore ici.

## 2. Une activation après la somme

Une fonction d'**activation** transforme la somme. La fonction ReLU signifie ici :

```text
ReLU(z) = max(0, z)
```

Elle renvoie `z` si `z` est positif, et 0 s'il est négatif ou nul. Elle ne transforme pas automatiquement sa sortie en probabilité : une sortie de 5 est possible, alors qu'une probabilité est comprise entre 0 et 1.

Prenons `x1 = 2`, `x2 = 1`, `w1 = 3`, `w2 = -4` et `b = -1` :

| Étape | Calcul | Valeur |
|---|---|---:|
| Première contribution | `3 × 2` | 6 |
| Deuxième contribution | `-4 × 1` | -4 |
| Somme avec biais | `6 - 4 - 1` | 1 |
| ReLU | `max(0, 1)` | 1 |

Si les nombres représentent des mesures réelles, il faut préciser leurs unités et celles des poids pour donner un sens à la somme. Ici ce sont des valeurs fictives sans unité. Nous utilisons ReLU simplement pour apprendre son calcul.

## Comprendre les maths derrière cette étape

### Calcul à la main : suivre les valeurs d'un neurone

Prends deux entrées `x1 = 2` et `x2 = 3`, les poids `w1 = 0,5`, `w2 = −1` et un biais `b = 1`. La somme pondérée vaut `z = 2 × 0,5 + 3 × (−1) + 1 = 1 − 3 + 1 = −1`. Si l'activation est ReLU, elle renvoie le plus grand de zéro et de `z` : ici `max(0, −1) = 0`.

Le poids indique la contribution de chaque entrée ; le biais est ajouté à leur somme. Si les mêmes entrées produisent une autre somme après modification d'un poids, la sortie peut changer. En code, les multiplications et l'addition précèdent l'activation ; une fonction reçoit ces valeurs et renvoie le résultat du calcul. Voir [[M03 - Vecteurs matrices probabilités]] et [[M02 - Droites erreurs et gradients]].

## 3. Exercice guidé · Calculer puis programmer

Écris une fonction `neurone` qui reçoit deux entrées, deux poids et un biais. Elle doit calculer la somme pondérée puis **renvoyer** sa valeur après ReLU. Utilise les cinq valeurs du tableau ci-dessus. Avant de coder, recalcule la somme et la sortie ; ensuite, exécute ton programme et compare.

> [!tip]- Indice
> Stocke d'abord la somme dans une variable `z`. La fonction Python `max(0, z)` reçoit deux nombres et renvoie le plus grand. Utilise `return` pour transmettre le résultat à l'appelant.

> [!success]- Correction détaillée
> ```python
> def neurone(x1, x2, w1, w2, biais):
>     z = w1 * x1 + w2 * x2 + biais
>     return max(0, z)
>
> resultat = neurone(2, 1, 3, -4, -1)
> print(resultat)
> ```
> Les cinq arguments deviennent les paramètres dans le même ordre. La somme `3*2 + (-4)*1 - 1` vaut 1 ; `max` reçoit 0 et 1 et renvoie 1. `return` transmet 1 à l'appelant, puis `print` l'affiche.

## 4. Sans le modèle · Tester les trois cas

Garde les mêmes poids, biais et première entrée. Calcule la somme et la sortie si `x2` vaut 2, puis si `x2` vaut 1,25. Quel cas donne une somme négative ? Quel cas donne exactement zéro ? Vérifie avec deux appels à ta fonction.

> [!success]- Proposition de correction
> ```python
> print(neurone(2, 2, 3, -4, -1))
> print(neurone(2, 1.25, 3, -4, -1))
> ```
> Pour 2, `z = 6 - 8 - 1 = -3` et ReLU renvoie 0. Pour 1,25, `z = 6 - 5 - 1 = 0` et ReLU renvoie aussi 0. Nous avons ainsi examiné les trois cas : somme positive, négative et nulle.

## Point de passage

Peux-tu distinguer entrées, poids, biais, somme et activation ? Quelle différence y a-t-il entre `z` et `ReLU(z)` ? Poursuis avec [[32 - Tenseurs et modèles PyTorch|les tenseurs et couches PyTorch]].
