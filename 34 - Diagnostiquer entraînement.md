# 34 · Diagnostiquer l'entraînement

> [!info] Vocabulaire du chapitre
> époque : passage sur les exemples d’entraînement ; taux d’apprentissage : taille du pas de mise à jour. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[33 - Gradients et boucle apprentissage|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[35 - Vision par ordinateur|Suivant →]]

## Objectif

Tu sais calculer une perte, des gradients et mettre à jour les paramètres. Tu vas maintenant suivre l'entraînement et la validation dans le temps, expliquer ce que peuvent indiquer leurs courbes et examiner l'effet d'un taux d'apprentissage. Un diagnostic est une hypothèse à vérifier, pas une conclusion certaine fondée sur un seul chiffre.

## 1. Suivre les deux pertes

Pendant l'entraînement, les paramètres sont ajustés pour réduire une perte sur les exemples d'entraînement. La perte de **validation** est calculée sur des exemples séparés, sans modifier les paramètres avec ces exemples.

| Observation au fil des époques | Piste à examiner |
|---|---|
| Les deux pertes restent élevées | modèle trop limité, données difficiles ou entraînement insuffisant parmi d'autres causes possibles |
| Perte d'entraînement en baisse, validation qui remonte | surapprentissage possible, à examiner avec les données et le protocole |
| Les deux pertes baissent | comportement encourageant sur ces ensembles, mais pas preuve de généralisation universelle |
| Perte qui oscille ou devient très grande | taux trop élevé ou autre problème numérique possible |

Pour la MSE, plus petit signifie une erreur quadratique moyenne plus faible. Compare les deux pertes au **même état des paramètres** : une mesure avant la mise à jour et l'autre après ne décrivent pas exactement le même modèle.

## 2. Taux d'apprentissage, lots et époques

Le taux d'apprentissage `lr` contrôle l'ampleur des mises à jour. Un taux trop faible peut ralentir les progrès ; un taux trop élevé peut rendre l'entraînement instable. L'effet dépend des données et du modèle. Pour comparer deux taux, garde autant que possible les autres conditions identiques.

Un **lot** est un groupe d'observations utilisé pour calculer une mise à jour. Une **époque** correspond à un passage sur l'ensemble d'entraînement ; si celui-ci est découpé en plusieurs lots, une époque comprend plusieurs mises à jour. Dans l'exercice, les quatre lignes d'entraînement forment un seul lot par époque.

## 3. Mode évaluation et absence de gradients

`modele.train()` place le modèle en mode entraînement ; `modele.eval()` le place en mode évaluation. Certains composants, tels que dropout, réagissent à ce mode. `torch.no_grad()` indique à PyTorch de ne pas construire de graphe de gradients dans son bloc. Les deux mécanismes ne sont pas identiques.

Pour la simple couche `nn.Linear` de cet exercice, `train()` et `eval()` produisent le même calcul. Nous les utilisons pour comprendre le protocole : la validation ne fait ni `backward()` ni `optimiseur.step()` et ne modifie pas les poids. Si tu choisis un réglage en observant la validation, garde un autre ensemble comme test final indépendant.

## Comprendre les maths derrière cette étape

### Calcul à la main : comparer deux pertes

Supposons que les erreurs sur deux exemples d'entraînement soient 1 et −1. Leur moyenne des carrés est `(1² + (−1)²) / 2 = 1`. Sur deux exemples de validation, supposons des erreurs 2 et −2 : la moyenne des carrés vaut `(4 + 4) / 2 = 4`.

Le modèle est ici plus précis sur ces exemples d'entraînement que sur ces exemples de validation. Cet écart seul ne suffit pas à identifier sa cause : taille des jeux, bruit ou différence de distribution comptent aussi. Pour comparer les courbes, calcule les deux pertes avec les mêmes poids, la même métrique et des jeux séparés. Les pertes de ce tableau sont des valeurs d'illustration, pas les sorties garanties du programme. Voir [[M02 - Droites erreurs et gradients]].

## 4. Exercice guidé · Suivre une droite

On reprend la relation fictive `y = 2x + 1`. Entraîne une couche sur les entrées 0, 1, 2 et 3 et leurs cibles. Réserve les entrées 4 et 5, et leurs cibles, pour la validation. Utilise 500 époques, un taux de 0,01 et affiche les deux pertes après les mêmes mises à jour toutes les 100 époques.

Avant de coder, calcule les cibles de validation à la main. Explique pourquoi ces deux lignes ne doivent pas intervenir dans `backward` ou `step`. Ce jeu de validation est minuscule et situé en dehors de l'intervalle d'entraînement ; il illustre une extrapolation, pas une évaluation complète.

> [!tip]- Indice
> Dans chaque époque, calcule la perte d'entraînement, remets les gradients à zéro, appelle `backward`, puis `step`. Pour comparer au même état, recalcule ensuite les deux pertes dans un bloc `torch.no_grad()`.

> [!success]- Correction détaillée
> ```python
> import torch
> from torch import nn
>
> torch.manual_seed(42)
> X_train = torch.tensor([[0.0], [1.0], [2.0], [3.0]])
> y_train = 2 * X_train + 1
> X_val = torch.tensor([[4.0], [5.0]])
> y_val = 2 * X_val + 1
> modele = nn.Linear(1, 1)
> critere = nn.MSELoss()
> optimiseur = torch.optim.SGD(modele.parameters(), lr=0.01)
>
> for epoque in range(1, 501):
>     modele.train()
>     perte = critere(modele(X_train), y_train)
>     optimiseur.zero_grad()
>     perte.backward()
>     optimiseur.step()
>     if epoque % 100 == 0:
>         modele.eval()
>         with torch.no_grad():
>             train_mesure = critere(modele(X_train), y_train)
>             val_mesure = critere(modele(X_val), y_val)
>         print(epoque, "train", train_mesure.item(), "validation", val_mesure.item())
> ```
> Les cibles de validation sont 9 et 11. La mise à jour utilise uniquement `X_train` et `y_train`. Les deux mesures affichées sont recalculées après la même mise à jour ; leur comparaison correspond donc au même état des poids. La graine facilite la reproduction dans des conditions semblables, sans garantie universelle entre tous les environnements.

## 5. Sans le modèle · Une seule modification

Sur une copie du programme, change seulement le taux d'apprentissage à `0.5` et observe les pertes. Compare-les au premier essai, en gardant les mêmes données et la même graine. Que ferais-tu si les valeurs deviennent énormes ou non finies ? Pourquoi ne faut-il pas choisir le taux en inspectant un test final ?

> [!success]- Proposition de réponse
> Des pertes énormes ou non finies suggèrent une instabilité numérique à investiguer : on arrête l'essai, vérifie les entrées et compare des taux plus petits sur la validation. Le test final doit rester réservé jusqu'à ce que le taux et la procédure soient choisis ; sinon son résultat participe au choix et cesse d'être une évaluation indépendante.

## Point de passage

Explique le rôle de `train`, `eval` et `no_grad`, ce qu'est une époque ici et pourquoi deux pertes doivent être observées au même état des paramètres. Poursuis avec [[35 - Vision par ordinateur|la vision]]. [Tutoriel PyTorch : optimisation](https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html).
