# 33 · Gradients et boucle d'apprentissage

> [!info] Vocabulaire du chapitre
> perte : mesure de l’erreur à réduire ; gradient : indication de variation de la perte selon un paramètre. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[32 - Tenseurs et modèles PyTorch|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[34 - Diagnostiquer entraînement|Suivant →]] · [[M02 - Droites erreurs et gradients|Mathématiques associées]]


> [!info] Visualiser cette notion
> [Ouvrir l’expérience interactive « Descente du gradient »](Ateliers%20visuels/Descente-gradient.html)

## Objectif

La couche précédente possédait des poids fixés à la main. Tu vas comprendre comment mesurer une erreur, calculer une direction de modification des paramètres puis répéter cette opération. Nous commençons avec un calcul manuel avant d'écrire une boucle PyTorch.

## 1. Un exemple, un poids et un biais

Prenons une entrée `x = 2`, un poids `w = 3`, un biais `b = -1` et une cible `y = 4`. Notre prédiction linéaire est :

```text
prédiction = w × x + b = 3 × 2 - 1 = 5
perte = (prédiction - cible)² = (5 - 4)² = 1
```

La **perte** mesure ici l'écart au carré pour cet exemple. Nous aimerions modifier `w` et `b` pour diminuer cette perte. Le **gradient** indique comment la perte varie localement par rapport à chaque paramètre ; il donne une direction à utiliser pour une petite mise à jour.

Pour cet exemple et cette perte :

```text
gradient du poids = 2 × (prédiction - cible) × x = 2 × 1 × 2 = 4
gradient du biais = 2 × (prédiction - cible) = 2
```

Une descente de gradient soustrait `taux d'apprentissage × gradient` à chaque paramètre. Avec un taux de 0,1 :

```text
nouveau poids = 3 - 0,1 × 4 = 2,6
nouveau biais = -1 - 0,1 × 2 = -1,2
nouvelle prédiction = 2,6 × 2 - 1,2 = 4
```

Dans ce cas fabriqué, une mise à jour atteint la cible pour cette seule observation. Ce n'est pas une garantie générale : plusieurs exemples, un taux différent ou une autre fonction peuvent produire un comportement différent. Le taux d'apprentissage est un **hyperparamètre**, pas un poids appris.

## 2. Les étapes d'une mise à jour

Pour un ensemble d'entraînement, la boucle suit ce trajet :

1. **Calcul avant** : `modele(X)` reçoit les entrées et produit des prédictions.
2. **Perte** : la fonction de perte reçoit prédictions et cibles et renvoie un tenseur de perte.
3. **Effacer les anciens gradients** : `optimiseur.zero_grad()` les remet à zéro. PyTorch accumule autrement les gradients entre appels à `backward`.
4. **Calculer les gradients** : `perte.backward()` calcule les dérivées de cette perte par rapport aux paramètres du modèle.
5. **Mettre à jour** : `optimiseur.step()` utilise ces gradients et son taux d'apprentissage pour modifier les paramètres.

La perte affichée si on appelle `perte.item()` avant un nouveau calcul correspond aux prédictions **avant** la mise à jour de cette étape. `item()` extrait un nombre pour l'affichage ; conserve le tenseur `perte` pour appeler `backward()`.

## 3. Observer une mise à jour à la main

Lis ce programme et compare ses valeurs aux calculs de la section 1. Il utilise une seule entrée et fixe explicitement les paramètres au départ :

```python
import torch
from torch import nn

X = torch.tensor([[2.0]])
y = torch.tensor([[4.0]])
modele = nn.Linear(1, 1)
with torch.no_grad():
    modele.weight.fill_(3.0)
    modele.bias.fill_(-1.0)

optimiseur = torch.optim.SGD(modele.parameters(), lr=0.1)
prediction = modele(X)
perte = nn.MSELoss()(prediction, y)
optimiseur.zero_grad()
perte.backward()
print("Avant mise à jour : prédiction", prediction.item(), "perte", perte.item())
print("Gradients :", modele.weight.grad.item(), modele.bias.grad.item())
optimiseur.step()
print("Après mise à jour : poids", modele.weight.item(), "biais", modele.bias.item())
```

L'optimiseur `SGD` reçoit les paramètres à modifier et le taux `lr`. Les formes de l'entrée, de la prédiction et de la cible sont ici `(1, 1)` : elles représentent une ligne avec une valeur. Les gradients attendus sont 4 pour le poids et 2 pour le biais. Après `step`, les paramètres sont proches de 2,6 et -1,2, avec d'éventuels petits arrondis.

## 4. Une époque et un jeu de données

Une **époque** correspond ici à un passage sur tous les exemples d'entraînement. Notre exercice utilise toutes les lignes d'un seul coup, puis effectue une mise à jour. Sur de grands jeux, une époque peut être divisée en plusieurs lots et comporter plusieurs mises à jour.

Nous fabriquons la relation `y = 2x + 1`. Pour `x` valant 0, 1, 2 et 3, les cibles valent 1, 3, 5 et 7. La forme de `X` est `(4, 1)` ; celle de `y` et des prédictions doit aussi être `(4, 1)`. Une cible `(4,)` ne doit pas être considérée comme équivalente : la diffusion implicite pourrait produire un mauvais calcul de perte.

Nous garderons `x = 4`, cible 9, comme petit exemple de validation pendant l'observation. Après l'entraînement, `x = 5`, cible 11 selon notre règle fictive, servira de test distinct. Ces deux points sont hors de l'intervalle 0 à 3 de l'entraînement : c'est une **extrapolation**, et un seul point de test ne suffit pas à évaluer une généralisation réelle.

## Comprendre les maths derrière cette étape

### Calcul à la main : une mise à jour complète

Pour une perte `L(w) = (w − 3)²`, la dérivée est `2(w − 3)` ; son calcul est expliqué dans [[M02 - Droites erreurs et gradients]]. Si `w = 4`, la perte est 1 et la dérivée vaut 2. Avec un taux d'apprentissage de 0,1, la règle `nouveau = ancien − taux × gradient` donne `4 − 0,1 × 2 = 3,8`. La nouvelle perte vaut `(3,8 − 3)² = 0,64`.

Le gradient est calculé à partir de la perte courante ; une mise à jour s'appuie sur cette valeur. Avec PyTorch, `zero_grad` efface les gradients précédents, `backward` calcule les gradients et `step` utilise l'optimiseur pour mettre à jour les paramètres. Un pas trop grand n'est pas assuré de réduire la perte.

## 5. Exercice guidé · Apprendre une droite

Crée une couche `nn.Linear(1, 1)`. Fais-lui apprendre les quatre paires d'entraînement ci-dessus avec `nn.MSELoss`, un optimiseur SGD de taux 0,01 et 1 000 époques. Affiche périodiquement la perte d'entraînement et celle de validation sur `x = 4` sans mise à jour. À la fin, affiche la prédiction pour le test `x = 5`.

Avant de coder, calcule les cibles attendues pour 4 et 5. Trace les cinq étapes d'une époque. Ici le nombre d'époques est fixé à l'avance ; si tu l'ajustais à partir de la validation, tu garderais le test final à part jusqu'au choix terminé.

> [!tip]- Indice
> `modele.parameters()` fournit les paramètres à l'optimiseur. Utilise `torch.no_grad()` pour les calculs de validation et de test sans construire de graphe de gradients. Vérifie que les formes des prédictions et des cibles correspondent.

> [!success]- Correction détaillée
> ```python
> import torch
> from torch import nn
>
> torch.manual_seed(42)
> X_train = torch.tensor([[0], [1], [2], [3]], dtype=torch.float32)
> y_train = torch.tensor([[1], [3], [5], [7]], dtype=torch.float32)
> X_val = torch.tensor([[4]], dtype=torch.float32)
> y_val = torch.tensor([[9]], dtype=torch.float32)
> modele = nn.Linear(1, 1)
> fonction_perte = nn.MSELoss()
> optimiseur = torch.optim.SGD(modele.parameters(), lr=0.01)
>
> for epoque in range(1000):
>     predictions = modele(X_train)
>     perte = fonction_perte(predictions, y_train)
>     optimiseur.zero_grad()
>     perte.backward()
>     optimiseur.step()
>     if epoque % 200 == 0:
>         with torch.no_grad():
>             perte_val = fonction_perte(modele(X_val), y_val)
>         print("Époque", epoque, "perte entraînement avant étape", perte.item(),
>               "perte validation après étape", perte_val.item())
>
> with torch.no_grad():
>     X_test = torch.tensor([[5]], dtype=torch.float32)
>     print("Prédiction de test :", modele(X_test).item())
> ```
> `manual_seed` rend l'initialisation plus reproductible dans les mêmes conditions ; elle ne garantit pas des résultats identiques dans tous les environnements. À chaque époque, les quatre prédictions sont comparées aux quatre cibles. `backward` calcule les gradients, `step` modifie le poids et le biais. La perte de validation est calculée après cette modification et ne provoque pas de mise à jour. La cible théorique pour 5 est 11 ; la prédiction doit s'en approcher dans cette expérience, sans être forcément exacte.

Pour une couche linéaire seule, `modele.eval()` ne change pas le calcul de cet exemple. Pour d'autres modèles contenant certaines couches comme dropout ou normalisation, il faudra aussi gérer correctement le mode entraînement/évaluation ; `torch.no_grad()` et `eval()` ne font pas la même chose.

## 6. Sans le modèle · Tester une étape manquante

Sur une copie du programme, retire temporairement `optimiseur.step()` et compare les pertes d'entraînement affichées. Rétablis ensuite la ligne. Explique pourquoi `zero_grad()` reste nécessaire quand plusieurs étapes d'entraînement ont lieu.

> [!success]- Proposition de réponse
> Sans `step`, les paramètres ne sont pas modifiés par l'optimiseur : sur les mêmes données et avec cette couche, la perte reste la même. `zero_grad` évite que les gradients calculés au passage précédent s'accumulent avec les nouveaux. La valeur de la perte peut varier différemment dans d'autres expériences ; une diminution parfaitement monotone n'est pas garantie pour tout réglage.

## Point de passage

Suis la prédiction 5 et la perte 1 de l'exemple manuel jusqu'aux gradients 4 et 2. Peux-tu expliquer `zero_grad`, `backward`, `step`, puis distinguer validation et test ? Poursuis avec [[34 - Diagnostiquer entraînement|le diagnostic de l'entraînement]].
