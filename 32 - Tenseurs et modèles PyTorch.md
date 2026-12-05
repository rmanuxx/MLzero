# 32 · Tenseurs et modèles PyTorch

> [!info] Vocabulaire du chapitre
> tenseur : tableau de valeurs utilisé par PyTorch ; forme : taille du tenseur sur chaque axe. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[31 - Calculer un neurone à la main|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[33 - Gradients et boucle apprentissage|Suivant →]]

## Objectif et prérequis

Tu as calculé une somme pondérée et une activation à la main. Nous allons organiser plusieurs entrées dans des tenseurs PyTorch, appliquer une couche linéaire et calculer une perte. Nous fixerons volontairement les poids : cette étape montre un calcul, pas encore un apprentissage.

## 1. Vérifier PyTorch

Dans PowerShell, depuis le dossier `atelier_ml` du parcours, vérifie l'environnement existant :

```powershell
.\.venv\Scripts\python.exe -c "import torch; print(torch.__version__)"
```

Si une version s'affiche, PyTorch est importable avec cet interpréteur. Si le module manque, consulte la [page officielle d'installation PyTorch](https://pytorch.org/get-started/locally/) pour sélectionner ton système et une installation CPU adaptée. Vérifie ensuite l'import avec l'interpréteur de l'atelier. N'installe pas automatiquement une autre version si l'environnement fonctionne déjà.

## 2. Un tenseur et sa forme

Un **tenseur** PyTorch est une structure qui organise des valeurs numériques selon zéro, une ou plusieurs dimensions. Sa forme indique la taille de chaque dimension :

| Valeurs | Forme | Lecture |
|---|---|---|
| `torch.tensor(3.0)` | `()` | un scalaire |
| `torch.tensor([1.0, 2.0])` | `(2,)` | un vecteur de deux valeurs |
| `torch.tensor([[2.0, 1.0], [2.0, 2.0]])` | `(2, 2)` | deux lignes et deux colonnes |

Dans la dernière ligne, chaque ligne est une observation et chaque colonne une caractéristique. L'attribut `.shape` indique la forme ; `dtype=torch.float32` demande des nombres flottants sur 32 bits. Un tenseur n'est pas une couche de réseau : il contient les données ; une couche est un objet qui effectue un calcul avec des paramètres.

## 3. Une couche linéaire avec des poids connus

`nn.Linear(2, 1)` construit une couche qui reçoit deux caractéristiques par ligne et produit une valeur par ligne. Pour cet exemple, nous imposons les mêmes poids et biais que dans le chapitre précédent : poids 3 et -4, biais -1.

Pour deux lignes `[2, 1]` et `[2, 2]`, la couche calcule :

| Ligne | Calcul linéaire | Sortie avant activation |
|---|---|---:|
| `[2, 1]` | `3 × 2 - 4 × 1 - 1` | 1 |
| `[2, 2]` | `3 × 2 - 4 × 2 - 1` | -3 |

Le poids d'une telle couche a la forme `(1, 2)` : une sortie et deux entrées. Le biais a la forme `(1,)`. Pour une entrée de forme `(2, 2)`, la sortie a la forme `(2, 1)` : deux observations, une prédiction chacune. `nn.Linear` ne contient pas ReLU automatiquement : après une ReLU séparée, les sorties seraient 1 et 0.

## 4. Une perte pour comparer les sorties

Supposons que les cibles soient `[[1], [0]]`. Pour les sorties **linéaires sans ReLU** `[[1], [-3]]`, les écarts aux cibles sont 0 et -3. Leurs carrés sont 0 et 9 ; la moyenne des deux, appelée perte quadratique moyenne ou MSE, est `4.5`.

`nn.MSELoss()` crée un objet qui calcule cette perte à partir des prédictions et des cibles. Donne-lui des tenseurs de forme identique : ici `(2, 1)` pour les deux. Une cible `(2,)` n'a pas la même forme et peut provoquer une diffusion implicite des dimensions et un calcul incorrect, même si Python ne s'arrête pas. Vérifie les formes avant d'interpréter la perte.

## Comprendre les maths derrière cette étape

### Calcul à la main : formes et perte

Deux observations ayant chacune une caractéristique peuvent être rangées dans `[[1], [2]]` : deux lignes, une colonne, forme `(2, 1)`. Supposons des prédictions `[[2], [4]]` et des cibles `[[1], [3]]`, de même forme. Les écarts sont 1 et 1 ; les carrés sont 1 et 1 ; leur moyenne vaut `(1 + 1) / 2 = 1`.

`MSELoss` reçoit les prédictions puis les cibles et calcule la moyenne des carrés selon sa configuration par défaut. Vérifie les formes avant la perte : `(2,)` et `(2, 1)` peuvent produire une diffusion des dimensions et un calcul différent de celui voulu. Le tableau de formes et la signification des axes sont repris dans [[M03 - Vecteurs matrices probabilités]].

## 5. Exercice guidé · Vérifier les calculs

Construis les deux lignes d'entrée et les deux cibles du tableau. Crée une couche à deux entrées et une sortie ; fixe ses poids à 3 et -4 et son biais à -1. Affiche les formes de l'entrée, des poids, du biais, des prédictions et des cibles, puis la perte MSE. Avant de coder, recalcule la sortie de chaque ligne et la perte sans appliquer ReLU.

> [!tip]- Indice
> `torch.tensor(..., dtype=torch.float32)` construit les tenseurs. `nn.Linear(2, 1)` crée la couche. Le bloc `torch.no_grad()` permet ici de fixer explicitement les paramètres sans enregistrer cette affectation pour le calcul automatique des gradients.

> [!success]- Correction détaillée
> ```python
> import torch
> from torch import nn
>
> X = torch.tensor([[2, 1], [2, 2]], dtype=torch.float32)
> y = torch.tensor([[1], [0]], dtype=torch.float32)
> couche = nn.Linear(2, 1)
> with torch.no_grad():
>     couche.weight.copy_(torch.tensor([[3.0, -4.0]]))
>     couche.bias.fill_(-1.0)
> predictions = couche(X)
> perte = nn.MSELoss()(predictions, y)
> print("Entrée :", X.shape)
> print("Poids :", couche.weight.shape, "biais :", couche.bias.shape)
> print("Prédictions :", predictions)
> print("Formes prédictions et cibles :", predictions.shape, y.shape)
> print("Perte :", perte.item())
> ```
> Les formes sont entrée `(2, 2)`, poids `(1, 2)`, biais `(1,)`, prédictions et cibles `(2, 1)`. Les prédictions sont 1 et -3 ; la perte est 4.5. `item()` extrait le nombre contenu dans le tenseur de perte pour l'afficher. Les poids ont été fixés, pas appris.

## 6. Sans le modèle · Ajouter une observation

Ajoute une troisième ligne `[1, 1]` à l'entrée et une cible `[0]`. Sans exécuter, donne les nouvelles formes de `X`, des prédictions et de `y`. Calcule aussi la sortie linéaire de cette troisième ligne. Vérifie ensuite ton programme.

> [!success]- Vérification
> L'entrée a la forme `(3, 2)` ; les prédictions et cibles ont la forme `(3, 1)`. La troisième sortie linéaire vaut `3 × 1 - 4 × 1 - 1 = -2`. Si on ajoutait une ReLU **après** la couche, cette sortie deviendrait 0 ; ne confonds pas ces deux calculs.

## Point de passage

Peux-tu suivre une ligne à travers la couche, donner les formes des poids et de la sortie, et expliquer pourquoi la cible doit avoir la même forme ? Le prochain chapitre montrera [[33 - Gradients et boucle apprentissage|comment ajuster les paramètres]]. [Tutoriel PyTorch](https://docs.pytorch.org/tutorials/beginner/basics/intro.html).
